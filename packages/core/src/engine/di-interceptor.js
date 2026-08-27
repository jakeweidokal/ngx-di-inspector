var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { computed, DestroyRef, EnvironmentInjector, inject, Injectable, Injector, isDevMode, signal, } from '@angular/core';
import { INTENTIONAL_SHADOW_META, SCOPED_TOKEN_META } from '../helpers/symbols.js';
import { getTokenName, InstanceRegistry } from './instance-registry.js';
import { ScopeEvaluator } from './scope-evaluator.js';
import { computeSignalDiff } from './signal-diff.js';
let isHookInstalled = false;
let DiInspectorService = class DiInspectorService {
    constructor() {
        this.rootEnvInjector = inject(EnvironmentInjector);
        this.destroyRef = inject(DestroyRef);
        this.registry = new InstanceRegistry();
        this.config = {
            enabled: true,
            trackSignals: true,
            hotkey: 'ctrl+shift+d',
        };
        // Reactive State Signals
        this.isHudOpen = signal(false);
        this.selectedToken = signal(null);
        this.filterQuery = signal('');
        this.filterSeverity = signal('all');
        this.anomalies = signal([]);
        this.allTokens = signal([]);
        this.injectorTree = signal(null);
        this.totalInstancesCount = computed(() => this.registry.getAllRecords().length);
        this.errorAnomaliesCount = computed(() => this.anomalies().filter(a => a.severity === 'error').length);
        this.warningAnomaliesCount = computed(() => this.anomalies().filter(a => a.severity === 'warning').length);
        this.filteredTokens = computed(() => {
            const query = this.filterQuery().toLowerCase().trim();
            const severity = this.filterSeverity();
            const tokens = this.allTokens();
            const anomalyTokens = new Set(this.anomalies().map(a => a.tokenName));
            return tokens.filter(tok => {
                if (query && !tok.toLowerCase().includes(query))
                    return false;
                if (severity === 'anomalies-only' && !anomalyTokens.has(tok))
                    return false;
                if (severity === 'shadowed-only') {
                    const records = this.registry.getRecordsForToken(tok);
                    if (records.length <= 1)
                        return false;
                }
                return true;
            });
        });
        this.selectedTokenInstances = computed(() => {
            const tok = this.selectedToken();
            if (!tok)
                return [];
            return this.registry.getRecordsForToken(tok);
        });
        this.selectedTokenSignalDiffs = computed(() => {
            const instances = this.selectedTokenInstances();
            return computeSignalDiff(instances);
        });
        this.selectedTokenAnomalies = computed(() => {
            const tok = this.selectedToken();
            if (!tok)
                return [];
            return this.anomalies().filter(a => a.tokenName === tok);
        });
        this.evaluator = new ScopeEvaluator(this.config);
        this.setupRootNode();
        this.setupHotkeyListener();
    }
    configure(config) {
        this.config = { ...this.config, ...config };
        this.evaluator = new ScopeEvaluator(this.config);
        this.refresh();
    }
    initializeHook() {
        if (isHookInstalled || !isDevMode())
            return;
        isHookInstalled = true;
        const self = this;
        const originalGet = Injector.prototype.get;
        // Wrap Injector.prototype.get for real-time resolution capture
        Injector.prototype.get = function (token, notFoundValue, flags) {
            const result = originalGet.apply(this, arguments);
            try {
                if (result && typeof result === 'object' && result !== notFoundValue) {
                    self.handleResolution(this, token, result);
                }
            }
            catch {
                // Safe failover
            }
            return result;
        };
    }
    handleResolution(injector, token, instance) {
        const tokenName = getTokenName(token);
        // Skip internal Angular framework symbols/classes
        if (tokenName.startsWith('Ng') ||
            tokenName === 'ApplicationRef' ||
            tokenName === 'ChangeDetectorRef' ||
            tokenName === 'ElementRef' ||
            tokenName === 'ViewContainerRef' ||
            tokenName === 'RendererFactory2' ||
            tokenName === 'Compiler' ||
            tokenName === 'DiInspectorService') {
            return;
        }
        const existingRecord = this.registry.getRecordByInstance(instance);
        if (existingRecord) {
            return;
        }
        // Determine injector type & details
        const isRoot = injector === this.rootEnvInjector || injector.parent === null;
        const isEnvInjector = 'destroy' in injector && typeof injector.destroy === 'function';
        let injectorType = 'unknown';
        let injectorName = 'Child Injector';
        let hostElementTag;
        let hostComponent;
        if (isRoot) {
            injectorType = 'root-environment';
            injectorName = 'Root EnvironmentInjector';
        }
        else if (isEnvInjector) {
            injectorType = 'route-environment';
            injectorName = 'Route / Feature EnvironmentInjector';
        }
        else {
            injectorType = 'element-node';
            injectorName = 'Element NodeInjector';
            // Try reading DOM element if available
            try {
                const el = injector.elRef?.nativeElement || injector.element?.nativeElement;
                if (el instanceof HTMLElement) {
                    hostElementTag = el.tagName.toLowerCase();
                    injectorName = `<${hostElementTag}> NodeInjector`;
                }
            }
            catch {
                // Ignore
            }
        }
        // Extract scoped token metadata if any
        const scopedMeta = token[SCOPED_TOKEN_META];
        let scopePolicy = 'root-singleton';
        if (scopedMeta?.policy) {
            scopePolicy = scopedMeta.policy;
        }
        else if (token?.ɵprov?.providedIn === 'root') {
            scopePolicy = 'root-singleton';
        }
        else if (token?.ɵprov?.providedIn === 'platform') {
            scopePolicy = 'platform-singleton';
        }
        // Check if intentional shadow metadata is attached to provider
        const shadowMeta = instance[INTENTIONAL_SHADOW_META] ||
            token[INTENTIONAL_SHADOW_META];
        const stack = new Error().stack || '';
        const cleanStack = stack
            .split('\n')
            .slice(2, 6)
            .map(s => s.trim())
            .join('\n');
        this.registry.registerInstance({
            tokenName,
            tokenRef: token,
            instance,
            injectorId: injector.id || `inj-${Math.random().toString(36).slice(2, 8)}`,
            injectorType,
            injectorName,
            hostElementTag,
            hostComponent,
            instantiationTimestamp: Date.now(),
            instantiationStackTrace: cleanStack,
            isIntentionalShadow: !!shadowMeta?.intentional,
            shadowReason: shadowMeta?.reason,
            scopePolicy,
            consumers: new Set(),
        });
        this.refresh();
    }
    setupRootNode() {
        const rootNode = {
            id: 'root-env',
            name: 'Root EnvironmentInjector',
            type: 'root-environment',
            children: [],
            providedTokens: [],
        };
        this.registry.registerInjector(rootNode);
        this.injectorTree.set(rootNode);
    }
    setupHotkeyListener() {
        if (typeof window === 'undefined')
            return;
        const handler = (e) => {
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
    toggleHud() {
        this.isHudOpen.update(v => !v);
    }
    openHud() {
        this.isHudOpen.set(true);
    }
    closeHud() {
        this.isHudOpen.set(false);
    }
    selectToken(tokenName) {
        this.selectedToken.set(tokenName);
    }
    refresh() {
        this.allTokens.set(this.registry.getAllTokens());
        const anomalies = this.evaluator.evaluate(this.registry);
        this.anomalies.set(anomalies);
    }
    /**
     * Scans DOM elements in dev mode to build the Element Injector hierarchy
     */
    scanDomInjectors() {
        if (typeof document === 'undefined' || !window.ng)
            return;
        try {
            const ng = window.ng;
            const allElements = document.querySelectorAll('*');
            for (let i = 0; i < allElements.length; i++) {
                const el = allElements[i];
                if (ng.getComponent && ng.getComponent(el)) {
                    const comp = ng.getComponent(el);
                    const compName = comp.constructor?.name || el.tagName.toLowerCase();
                    const injector = ng.getInjector(el);
                    if (injector) {
                        // Associated with component
                    }
                }
            }
        }
        catch {
            // Ignore
        }
    }
};
DiInspectorService = __decorate([
    Injectable({
        providedIn: 'root',
    })
], DiInspectorService);
export { DiInspectorService };
//# sourceMappingURL=di-interceptor.js.map