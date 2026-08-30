import {
  ApplicationRef,
  computed,
  DestroyRef,
  EnvironmentInjector,
  inject,
  Injectable,
  Injector,
  isDevMode,
  signal,
  type ProviderToken,
  ɵgetLContext as getLContext,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { INTENTIONAL_SHADOW_META, SCOPED_TOKEN_META } from '../helpers/symbols.js';
import { extractProvidedFilePath } from '../helpers/file-path.js';
import { getIntentionalShadow } from '../helpers/provide-shadowed.js';
import { isInternalFrameworkToken, isValidApplicationService } from '../helpers/token-filter.js';
import type { DiAnomalyReport } from '../models/anomaly.model.js';
import type {
  DiInspectorConfig,
  DiInstanceRecord,
  DiScopePolicy,
  InjectorTreeNode,
  IntentionalShadowMetadata,
} from '../models/scope.model.js';
import { getTokenName, InstanceRegistry } from './instance-registry.js';
import { ScopeEvaluator } from './scope-evaluator.js';
import { computeSignalDiff } from './signal-diff.js';

let isHookInstalled = false;

@Injectable({
  providedIn: 'root',
})
export class DiInspectorService {
  private readonly rootEnvInjector = inject(EnvironmentInjector);
  private readonly destroyRef = inject(DestroyRef);
  private readonly appRef = inject(ApplicationRef, { optional: true });
  private readonly router = inject(Router, { optional: true });
  readonly registry = new InstanceRegistry();
  private evaluator: ScopeEvaluator;
  private config: DiInspectorConfig = {
    enabled: true,
    hotkey: 'ctrl+shift+d',
  };

  // Reactive State Signals
  readonly isHudOpen = signal<boolean>(false);
  readonly isPillVisible = signal<boolean>(true);
  readonly selectedToken = signal<string | null>(null);
  readonly filterQuery = signal<string>('');
  readonly filterSeverity = signal<'all' | 'anomalies-only' | 'shadowed-only'>('all');
  readonly anomalies = signal<DiAnomalyReport[]>([]);
  readonly allTokens = signal<string[]>([]);
  readonly injectorTree = signal<InjectorTreeNode | null>(null);

  readonly totalTokensCount = computed(() => this.allTokens().length);
  readonly totalInstancesCount = computed(() => {
    this.allTokens();
    return this.registry.getAllRecords().length;
  });

  readonly accidentalShadowsCount = computed(() => {
    const tokens = this.allTokens();
    const anomalies = this.anomalies();
    let count = 0;

    for (const token of tokens) {
      const records = this.registry.getRecordsForToken(token);
      const accidentalChildShadows = records.filter(
        r =>
          r.injectorType !== 'root-environment' &&
          r.injectorType !== 'platform' &&
          !r.isIntentionalShadow
      );
      if (records.length > 1) {
        count += accidentalChildShadows.length;
      } else if (accidentalChildShadows.length > 0 && anomalies.some(a => a.tokenName === token)) {
        count += accidentalChildShadows.length;
      }
    }
    return count;
  });

  readonly intentionalShadowsCount = computed(() => {
    const tokens = this.allTokens();
    this.anomalies();
    let count = 0;

    for (const token of tokens) {
      const records = this.registry.getRecordsForToken(token);
      const intentionalChildShadows = records.filter(r => r.isIntentionalShadow);
      count += intentionalChildShadows.length;
    }
    return count;
  });

  readonly shadowInstancesCount = computed(() => {
    return this.accidentalShadowsCount() + this.intentionalShadowsCount();
  });

  readonly errorAnomaliesCount = computed(() =>
    this.anomalies().filter(a => a.severity === 'error').length
  );
  readonly warningAnomaliesCount = computed(() =>
    this.anomalies().filter(a => a.severity === 'warning').length
  );

  readonly filteredTokens = computed(() => {
    const query = this.filterQuery().toLowerCase().trim();
    const severity = this.filterSeverity();
    const tokens = this.allTokens();
    const anomalyTokens = new Set(this.anomalies().map(a => a.tokenName));

    return tokens.filter(tok => {
      if (query && !tok.toLowerCase().includes(query)) return false;
      if (severity === 'anomalies-only' && !anomalyTokens.has(tok)) return false;
      if (severity === 'shadowed-only') {
        const records = this.registry.getRecordsForToken(tok);
        if (records.length <= 1) return false;
      }
      return true;
    });
  });

  readonly selectedTokenInstances = computed(() => {
    const tok = this.selectedToken();
    if (!tok) return [];
    return this.registry.getRecordsForToken(tok);
  });

  readonly selectedTokenSignalDiffs = computed(() => {
    const instances = this.selectedTokenInstances();
    return computeSignalDiff(instances);
  });

  readonly selectedTokenAnomalies = computed(() => {
    const tok = this.selectedToken();
    if (!tok) return [];
    return this.anomalies().filter(a => a.tokenName === tok);
  });

  constructor() {
    this.evaluator = new ScopeEvaluator(this.config);
    this.setupRootNode();
    this.setupHotkeyListener();
    this.initializeHook();
    this.initPillPreference();
    this.setupGlobalHelper();
    this.setupRouterListener();

    // Initial scans across bootstrap lifecycle
    if (typeof setTimeout !== 'undefined') {
      setTimeout(() => this.scanAll(), 0);
      setTimeout(() => this.scanAll(), 100);
      setTimeout(() => this.scanAll(), 500);
    }
  }

  private setupRouterListener(): void {
    if (this.router) {
      try {
        this.router.events
          .pipe(filter((e: any) => e instanceof NavigationEnd))
          .subscribe(() => {
            setTimeout(() => this.scanAll(), 0);
            setTimeout(() => this.scanAll(), 100);
            setTimeout(() => this.scanAll(), 350);
          });
      } catch {
        // Ignore
      }
    }
  }

  private initPillPreference(): void {
    try {
      if (typeof localStorage !== 'undefined') {
        const stored = localStorage.getItem('ngx-di-inspector:pill-visible');
        if (stored !== null) {
          this.isPillVisible.set(stored === 'true');
        }
      }
    } catch {
      // Ignore
    }
  }

  private setupGlobalHelper(): void {
    if (typeof window !== 'undefined') {
      (window as any).__ngx_di_inspector = {
        open: () => this.openHud(),
        close: () => this.closeHud(),
        toggle: () => this.toggleHud(),
        hidePill: () => this.setFloatingPillVisible(false),
        showPill: () => this.setFloatingPillVisible(true),
        togglePill: () => this.toggleFloatingPill(),
        scan: () => this.scanAll(),
        getService: () => this,
      };
    }
  }

  configure(config: DiInspectorConfig): void {
    this.config = { ...this.config, ...config };
    this.evaluator = new ScopeEvaluator(this.config);

    const pillOption =
      config.floatingPill !== undefined
        ? config.floatingPill
        : typeof config.hud === 'object'
        ? config.hud.floatingPill
        : undefined;

    if (pillOption !== undefined) {
      // Only override if not already customized in localStorage
      try {
        if (typeof localStorage !== 'undefined' && localStorage.getItem('ngx-di-inspector:pill-visible') === null) {
          this.isPillVisible.set(pillOption);
        }
      } catch {
        this.isPillVisible.set(pillOption);
      }
    } else if (this.config.hud === false) {
      this.isPillVisible.set(false);
    }

    this.scanAll();
  }

  initializeHook(): void {
    if (isHookInstalled) return;
    if (this.config.enabled === false) return;
    isHookInstalled = true;

    const self = this;
    const originalGet = Injector.prototype.get;

    // 1. Wrap abstract Injector.prototype.get
    Injector.prototype.get = function <T>(
      token: ProviderToken<T>,
      notFoundValue?: any,
      flags?: any
    ): T {
      const result = (originalGet as any).apply(this, arguments);

      try {
        if (result && typeof result === 'object' && result !== notFoundValue && isValidApplicationService(token, result)) {
          self.handleResolution(this, token, result);
        }
      } catch {
        // Safe failover
      }

      return result;
    };

    // 2. Wrap R3Injector.prototype.get for EnvironmentInjector / Root resolution capture
    try {
      const r3Proto = Object.getPrototypeOf(this.rootEnvInjector);
      if (r3Proto && typeof r3Proto.get === 'function' && !r3Proto.__ngx_di_hook__) {
        r3Proto.__ngx_di_hook__ = true;
        const originalR3Get = r3Proto.get;
        r3Proto.get = function (token: any, notFoundValue?: any, flags?: any) {
          const result = originalR3Get.apply(this, arguments);
          try {
            if (result && typeof result === 'object' && result !== notFoundValue && isValidApplicationService(token, result)) {
              self.handleResolution(this, token, result);
            }
          } catch {}
          return result;
        };
      }
    } catch {}

    // 3. Also wrap rootEnvInjector instance get method
    try {
      const envInj = this.rootEnvInjector as any;
      if (envInj && typeof envInj.get === 'function' && !envInj.__ngx_di_instance_hook__) {
        envInj.__ngx_di_instance_hook__ = true;
        const originalEnvGet = envInj.get;
        envInj.get = function (token: any, notFoundValue?: any, flags?: any) {
          const result = originalEnvGet.apply(this, arguments);
          if (result && typeof result === 'object' && result !== notFoundValue && isValidApplicationService(token, result)) {
            self.handleResolution(self.rootEnvInjector, token, result);
          }
          return result;
        };
      }
    } catch {
      // Ignore
    }
  }

  public handleResolution(
    injector: Injector,
    token: any,
    instance: any,
    hostComponent?: string,
    hostElementTag?: string
  ): void {
    if (!instance || typeof instance !== 'object' || Array.isArray(instance)) {
      return;
    }

    const tokenName = getTokenName(token);

    // Skip internal Angular framework symbols/classes
    if (isInternalFrameworkToken(token, tokenName, instance)) {
      return;
    }

    const existingRecord = this.registry.getRecordByInstance(instance);
    if (existingRecord) {
      if (hostComponent) {
        existingRecord.consumers.add(hostComponent);
      }
      return;
    }

    // Determine injector type & details
    const isRoot = injector === this.rootEnvInjector || (injector as any).parent === null;
    const isEnvInjector = 'destroy' in injector && typeof (injector as any).destroy === 'function';

    let injectorType: DiInstanceRecord['injectorType'] = 'unknown';
    let injectorName = 'Child Injector';

    if (isRoot) {
      injectorType = 'root-environment';
      injectorName = 'Root EnvironmentInjector';
    } else if (isEnvInjector) {
      injectorType = 'route-environment';
      injectorName = 'Route / Feature EnvironmentInjector';
    } else {
      injectorType = 'element-node';
      injectorName = hostElementTag ? `<${hostElementTag}> NodeInjector` : 'Element NodeInjector';

      if (!hostElementTag) {
        try {
          const el = (injector as any).elRef?.nativeElement || (injector as any).element?.nativeElement;
          if (el instanceof HTMLElement) {
            hostElementTag = el.tagName.toLowerCase();
            injectorName = `<${hostElementTag}> NodeInjector`;
          }
        } catch {
          // Ignore
        }
      }
    }

    // Extract scoped token metadata if any
    const scopedMeta = (token as any)[SCOPED_TOKEN_META];
    let scopePolicy: DiScopePolicy = 'root-singleton';

    if (scopedMeta?.policy) {
      scopePolicy = scopedMeta.policy;
    } else if (token?.ɵprov?.providedIn === 'root') {
      scopePolicy = 'root-singleton';
    } else if (token?.ɵprov?.providedIn === 'platform') {
      scopePolicy = 'platform-singleton';
    }

    // Check if intentional shadow metadata is attached to provider, instance, or token
    let shadowMeta: IntentionalShadowMetadata | undefined;
    if (!isRoot) {
      shadowMeta =
        (instance as any)[INTENTIONAL_SHADOW_META] ||
        (token as any)[INTENTIONAL_SHADOW_META] ||
        (instance?.constructor && (instance.constructor as any)[INTENTIONAL_SHADOW_META]) ||
        getIntentionalShadow(token, instance);
    }

    const stack = new Error().stack || '';
    const cleanStack = stack
      .split('\n')
      .slice(2, 6)
      .map(s => s.trim())
      .join('\n');
    const filePath = extractProvidedFilePath(stack, hostComponent, injectorType);

    const consumers = new Set<string>();
    if (hostComponent) {
      consumers.add(hostComponent);
    }

    const record = this.registry.registerInstance({
      tokenName,
      tokenRef: token,
      instance,
      injectorId: (injector as any).id || `inj-${Math.random().toString(36).slice(2, 8)}`,
      injectorType,
      injectorName,
      injectorRef: injector,
      hostElementTag,
      hostComponent,
      instantiationTimestamp: Date.now(),
      instantiationStackTrace: cleanStack,
      filePath,
      isIntentionalShadow: !!shadowMeta?.intentional,
      shadowReason: shadowMeta?.reason,
      scopePolicy,
      consumers,
    });

    // Auto-cleanup on injector destruction (supports withExperimentalAutoCleanupInjectors)
    if (!isRoot) {
      const self = this;
      const unregister = () => {
        self.registry.unregisterInstance(record.id);
        self.refresh();
      };

      try {
        if (injector && typeof (injector as any).get === 'function') {
          const destroyRef = (injector as any).get(DestroyRef, null, { optional: true });
          if (destroyRef && typeof destroyRef.onDestroy === 'function') {
            destroyRef.onDestroy(unregister);
          }
        }
      } catch {
        // Ignore
      }

      // If instance has ngOnDestroy lifecycle hook
      if (instance && typeof instance.ngOnDestroy === 'function') {
        const originalOnDestroy = instance.ngOnDestroy;
        instance.ngOnDestroy = function (...args: any[]) {
          try {
            unregister();
          } catch {}
          return originalOnDestroy.apply(this, args);
        };
      }

      // If this is a child instance of a root-singleton token and no root instance exists in registry yet,
      // resolve root singleton from rootEnvInjector so both instances are visible and inspectable.
      if (scopePolicy === 'root-singleton' || token?.ɵprov?.providedIn === 'root') {
        const existing = this.registry.getRecordsForToken(tokenName);
        const hasRoot = existing.some(r => r.injectorType === 'root-environment');
        if (!hasRoot && this.rootEnvInjector && typeof (this.rootEnvInjector as any).get === 'function') {
          try {
            const rootInst = (this.rootEnvInjector as any).get(token, null, { optional: true });
            if (
              rootInst &&
              typeof rootInst === 'object' &&
              !Array.isArray(rootInst) &&
              rootInst !== instance &&
              !isInternalFrameworkToken(token, tokenName, rootInst)
            ) {
              this.handleResolution(this.rootEnvInjector, token, rootInst);
            }
          } catch {
            // Ignore
          }
        }
      }
    }

    this.refresh();
  }

  private setupRootNode(): void {
    const rootNode: InjectorTreeNode = {
      id: 'root-env',
      name: 'Root EnvironmentInjector',
      type: 'root-environment',
      children: [],
      providedTokens: [],
    };
    this.registry.registerInjector(rootNode);
    this.injectorTree.set(rootNode);
  }

  private setupHotkeyListener(): void {
    if (typeof window === 'undefined') return;

    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'D' || e.key === 'd')) {
        e.preventDefault();
        this.toggleHud();
      }
    };

    window.addEventListener('keydown', handler);
    this.destroyRef.onDestroy(() => {
      window.removeEventListener('keydown', handler);
    });
  }

  toggleHud(): void {
    if (!this.isHudOpen()) {
      this.openHud();
    } else {
      this.closeHud();
    }
  }

  openHud(): void {
    this.scanAll();
    this.isHudOpen.set(true);
    // Auto-select first token if none selected
    const tokens = this.allTokens();
    if (!this.selectedToken() && tokens.length > 0) {
      // Prefer an anomaly token if present
      const anomaly = this.anomalies()[0];
      this.selectedToken.set(anomaly ? anomaly.tokenName : tokens[0]);
    }
  }

  closeHud(): void {
    this.isHudOpen.set(false);
  }

  setFloatingPillVisible(visible: boolean): void {
    this.isPillVisible.set(visible);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('ngx-di-inspector:pill-visible', String(visible));
      }
    } catch {
      // Ignore
    }
  }

  toggleFloatingPill(): void {
    this.setFloatingPillVisible(!this.isPillVisible());
  }

  selectToken(tokenName: string | null): void {
    this.selectedToken.set(tokenName);
  }

  refresh(): void {
    this.allTokens.set(this.registry.getAllTokens());
    const anomalies = this.evaluator.evaluate(this.registry);
    this.anomalies.set(anomalies);
  }

  /**
   * Scans Root EnvironmentInjector records and all active DOM components.
   * Automatically detects all instantiated services, component-scoped singletons, and intentional/accidental shadows.
   */
  scanAll(): void {
    const activeInstances = new Set<object>();

    // 1. Scan EnvironmentInjector records map (application singletons)
    try {
      const records = (this.rootEnvInjector as any).records;
      if (records instanceof Map) {
        for (const [token, record] of records.entries()) {
          if (record && record.value !== undefined && record.value !== null) {
            const val = record.value;
            if (
              val &&
              typeof val === 'object' &&
              !Array.isArray(val) &&
              isValidApplicationService(token, val)
            ) {
              activeInstances.add(val);
              this.handleResolution(this.rootEnvInjector, token, val);
            }
          }
        }
      }
    } catch {
      // Ignore
    }

    // Helper to inspect a single component instance
    const inspectComponent = (
      comp: any,
      el?: HTMLElement,
      nodeInjector?: Injector | null
    ) => {
      if (!comp || typeof comp !== 'object' || Array.isArray(comp)) return;
      if (comp.constructor === Object || typeof comp.constructor !== 'function') return;

      const compCtor = comp.constructor;
      const compName = compCtor.name || (el ? el.tagName.toLowerCase() : 'AnonymousComponent');
      const hostTag = el ? el.tagName.toLowerCase() : undefined;
      const targetInjector = nodeInjector || this.rootEnvInjector;

      // Attach unmount hook to component for instant auto-cleanup
      if (!(comp as any).__ngx_di_hook__) {
        try {
          (comp as any).__ngx_di_hook__ = true;
          const originalCompDestroy = comp.ngOnDestroy;
          const self = this;
          comp.ngOnDestroy = function (...args: any[]) {
            try {
              setTimeout(() => self.scanAll(), 0);
            } catch {}
            return originalCompDestroy ? originalCompDestroy.apply(this, args) : undefined;
          };
        } catch {
          // Ignore
        }
      }

      // Check if component has declared explicit providers in @Component({ providers: [...] })
      const cmpDef = compCtor.ɵcmp;
      const declaredProviders = cmpDef?.providers || cmpDef?.viewProviders;
      if (Array.isArray(declaredProviders)) {
        for (const provider of declaredProviders) {
          const token = provider?.provide || provider;
          if (token && isValidApplicationService(token)) {
            let instance: any = null;
            if (nodeInjector && typeof nodeInjector.get === 'function') {
              try {
                instance = nodeInjector.get(token, null, { optional: true });
              } catch {}
            }
            if (!instance) {
              for (const key of Object.keys(comp)) {
                try {
                  const val = comp[key];
                  if (val && typeof val === 'object' && (val.constructor === token || val instanceof token)) {
                    instance = val;
                    break;
                  }
                } catch {}
              }
            }
            if (instance && typeof instance === 'object' && isValidApplicationService(token, instance)) {
              activeInstances.add(instance);
              this.handleResolution(
                targetInjector,
                token,
                instance,
                compName,
                hostTag
              );
            }
          }
        }
      }

      // Inspect component properties that are genuine injected application services
      const keys = Object.keys(comp);
      for (const key of keys) {
        try {
          const val = comp[key];
          if (
            val &&
            typeof val === 'object' &&
            !Array.isArray(val) &&
            isValidApplicationService(val.constructor, val)
          ) {
            activeInstances.add(val);
            const isNodeProvided =
              Array.isArray(declaredProviders) &&
              declaredProviders.some((p: any) => (p?.provide || p) === val.constructor);

            this.handleResolution(
              isNodeProvided ? targetInjector : this.rootEnvInjector,
              val.constructor,
              val,
              compName,
              hostTag
            );
          }
        } catch {
          // Ignore property getter errors
        }
      }
    };

    // 2. Scan DOM for active components
    if (typeof document !== 'undefined') {
      try {
        const ng = (window as any).ng;
        const allElements = document.querySelectorAll('*');

        for (let i = 0; i < allElements.length; i++) {
          const el = allElements[i] as HTMLElement;
          let comp: any = null;
          let nodeInjector: any = null;

          // Strategy A: window.ng
          if (ng && typeof ng.getComponent === 'function') {
            try {
              comp = ng.getComponent(el);
              if (ng.getInjector) {
                nodeInjector = ng.getInjector(el);
              }
            } catch {}
          }

          // Strategy B: Angular Ivy ɵgetLContext
          if (!comp && typeof getLContext === 'function') {
            try {
              const ctx = getLContext(el);
              if (ctx && ctx.component) {
                comp = ctx.component;
              }
            } catch {}
          }

          // Strategy C: Direct DOM element __ngContext__ inspection
          if (!comp) {
            try {
              const ngCtx = (el as any).__ngContext__;
              if (ngCtx) {
                if (Array.isArray(ngCtx)) {
                  const candidate = ngCtx[8];
                  if (
                    candidate &&
                    typeof candidate === 'object' &&
                    candidate.constructor &&
                    candidate.constructor !== Object &&
                    typeof candidate.constructor === 'function' &&
                    Boolean((candidate.constructor as any).ɵcmp)
                  ) {
                    comp = candidate;
                  }
                } else if (typeof ngCtx === 'object' && ngCtx.component) {
                  comp = ngCtx.component;
                }
              }
            } catch {}
          }

          if (comp && typeof comp === 'object' && comp.constructor && comp.constructor !== Object) {
            inspectComponent(comp, el, nodeInjector);
          }
        }
      } catch {
        // Ignore
      }
    }

    // 3. Also scan ApplicationRef root component trees if available
    try {
      if (this.appRef && this.appRef.components) {
        for (const compRef of this.appRef.components) {
          if (compRef && compRef.instance) {
            inspectComponent(
              compRef.instance,
              compRef.location?.nativeElement as HTMLElement | undefined,
              compRef.injector
            );
          }
        }
      }
    } catch {
      // Ignore
    }

    // 4. Prune child instances that are truly destroyed
    if (typeof document !== 'undefined') {
      const allRecords = this.registry.getAllRecords();
      for (const rec of allRecords) {
        if (rec.injectorType !== 'root-environment' && rec.injectorType !== 'platform') {
          const isDestroyed =
            rec.injectorRef &&
            (rec.injectorRef.destroyed === true ||
              rec.injectorRef._destroyed === true ||
              (typeof rec.injectorRef.isDestroyed === 'function' && rec.injectorRef.isDestroyed()));

          if (isDestroyed || (activeInstances.size > 0 && !activeInstances.has(rec.instance))) {
            this.registry.unregisterInstance(rec.id);
          }
        }
      }
    }

    this.refresh();
  }
}
