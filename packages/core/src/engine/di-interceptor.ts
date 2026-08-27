import {
  computed,
  DestroyRef,
  EnvironmentInjector,
  inject,
  Injectable,
  Injector,
  isDevMode,
  signal,
  ɵɵdefineInjectable,
  type ProviderToken,
} from '@angular/core';
import { INTENTIONAL_SHADOW_META, SCOPED_TOKEN_META } from '../helpers/symbols.js';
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
  static ɵfac = (t?: any) => new (t || DiInspectorService)();
  static ɵprov = ɵɵdefineInjectable({
    token: DiInspectorService,
    factory: () => new DiInspectorService(),
    providedIn: 'root',
  });

  private readonly rootEnvInjector = inject(EnvironmentInjector);
  private readonly destroyRef = inject(DestroyRef);
  readonly registry = new InstanceRegistry();
  private evaluator: ScopeEvaluator;
  private config: DiInspectorConfig = {
    enabled: true,
    trackSignals: true,
    hotkey: 'ctrl+shift+d',
  };

  // Reactive State Signals
  readonly isHudOpen = signal<boolean>(false);
  readonly selectedToken = signal<string | null>(null);
  readonly filterQuery = signal<string>('');
  readonly filterSeverity = signal<'all' | 'anomalies-only' | 'shadowed-only'>('all');
  readonly anomalies = signal<DiAnomalyReport[]>([]);
  readonly allTokens = signal<string[]>([]);
  readonly injectorTree = signal<InjectorTreeNode | null>(null);

  readonly totalInstancesCount = computed(() => this.registry.getAllRecords().length);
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

    // Initial scan after next microtask
    if (typeof setTimeout !== 'undefined') {
      setTimeout(() => this.scanAll(), 100);
    }
  }

  configure(config: DiInspectorConfig): void {
    this.config = { ...this.config, ...config };
    this.evaluator = new ScopeEvaluator(this.config);
    this.scanAll();
  }

  initializeHook(): void {
    if (isHookInstalled || !isDevMode()) return;
    isHookInstalled = true;

    const self = this;
    const originalGet = Injector.prototype.get;

    // Wrap Injector.prototype.get for real-time resolution capture
    Injector.prototype.get = function <T>(
      token: ProviderToken<T>,
      notFoundValue?: any,
      flags?: any
    ): T {
      const result = (originalGet as any).apply(this, arguments);

      try {
        if (result && typeof result === 'object' && result !== notFoundValue) {
          self.handleResolution(this, token, result);
        }
      } catch {
        // Safe failover
      }

      return result;
    };

    // Also wrap rootEnvInjector instance get method
    try {
      const envInj = this.rootEnvInjector as any;
      if (envInj && typeof envInj.get === 'function') {
        const originalEnvGet = envInj.get;
        envInj.get = function (token: any, notFoundValue?: any, flags?: any) {
          const result = originalEnvGet.apply(this, arguments);
          if (result && typeof result === 'object' && result !== notFoundValue) {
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
    const tokenName = getTokenName(token);

    // Skip internal Angular framework symbols/classes
    if (
      tokenName.startsWith('Ng') ||
      tokenName === 'ApplicationRef' ||
      tokenName === 'ChangeDetectorRef' ||
      tokenName === 'ElementRef' ||
      tokenName === 'ViewContainerRef' ||
      tokenName === 'RendererFactory2' ||
      tokenName === 'Compiler' ||
      tokenName === 'DiInspectorService' ||
      tokenName === 'DiInspectorHudComponent' ||
      tokenName === 'Router' ||
      tokenName === 'ActivatedRoute' ||
      tokenName === 'NavigationHistory'
    ) {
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

    // Check if intentional shadow metadata is attached to provider
    const shadowMeta: IntentionalShadowMetadata | undefined =
      (instance as any)[INTENTIONAL_SHADOW_META] ||
      (token as any)[INTENTIONAL_SHADOW_META] ||
      (instance?.constructor && (instance.constructor as any)[INTENTIONAL_SHADOW_META]);

    const stack = new Error().stack || '';
    const cleanStack = stack
      .split('\n')
      .slice(2, 6)
      .map(s => s.trim())
      .join('\n');

    const consumers = new Set<string>();
    if (hostComponent) {
      consumers.add(hostComponent);
    }

    this.registry.registerInstance({
      tokenName,
      tokenRef: token,
      instance,
      injectorId: (injector as any).id || `inj-${Math.random().toString(36).slice(2, 8)}`,
      injectorType,
      injectorName,
      hostElementTag,
      hostComponent,
      instantiationTimestamp: Date.now(),
      instantiationStackTrace: cleanStack,
      isIntentionalShadow: !!shadowMeta?.intentional,
      shadowReason: shadowMeta?.reason,
      scopePolicy,
      consumers,
    });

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

  selectToken(tokenName: string | null): void {
    this.selectedToken.set(tokenName);
  }

  refresh(): void {
    this.allTokens.set(this.registry.getAllTokens());
    const anomalies = this.evaluator.evaluate(this.registry);
    this.anomalies.set(anomalies);
  }

  /**
   * Scans Root EnvironmentInjector records and all active DOM components
   */
  scanAll(): void {
    // 1. Scan EnvironmentInjector records map
    try {
      const records = (this.rootEnvInjector as any).records;
      if (records instanceof Map) {
        for (const [token, record] of records.entries()) {
          if (record && record.value !== undefined && record.value !== null) {
            this.handleResolution(this.rootEnvInjector, token, record.value);
          }
        }
      }
    } catch {
      // Ignore
    }

    // 2. Scan DOM for components and their injected services
    if (typeof document !== 'undefined') {
      try {
        const ng = (window as any).ng;
        const allElements = document.querySelectorAll('*');

        for (let i = 0; i < allElements.length; i++) {
          const el = allElements[i] as HTMLElement;
          if (ng?.getComponent) {
            const comp = ng.getComponent(el);
            if (comp) {
              const compName = comp.constructor?.name || el.tagName.toLowerCase();
              const nodeInjector = ng.getInjector ? ng.getInjector(el) : null;

              // Inspect component properties for injected services
              const keys = Object.keys(comp);
              for (const key of keys) {
                const val = comp[key];
                if (
                  val &&
                  typeof val === 'object' &&
                  val.constructor &&
                  (val.constructor.name.endsWith('Service') ||
                    val.constructor.name.endsWith('Store') ||
                    val.constructor.name.endsWith('Client') ||
                    val.constructor.name.endsWith('Api'))
                ) {
                  const targetInjector = nodeInjector || this.rootEnvInjector;
                  this.handleResolution(
                    targetInjector,
                    val.constructor,
                    val,
                    compName,
                    el.tagName.toLowerCase()
                  );
                }
              }
            }
          }
        }
      } catch {
        // Ignore
      }
    }

    this.refresh();
  }
}
