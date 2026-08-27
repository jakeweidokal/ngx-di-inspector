import type { DiAnomalyReport } from '../models/anomaly.model.js';
import type { DiInspectorConfig, DiInstanceRecord, InjectorTreeNode } from '../models/scope.model.js';
import { InstanceRegistry } from './instance-registry.js';
export declare class DiInspectorService {
    private readonly rootEnvInjector;
    private readonly destroyRef;
    readonly registry: InstanceRegistry;
    private evaluator;
    private config;
    readonly isHudOpen: import("@angular/core").WritableSignal<boolean>;
    readonly selectedToken: import("@angular/core").WritableSignal<string | null>;
    readonly filterQuery: import("@angular/core").WritableSignal<string>;
    readonly filterSeverity: import("@angular/core").WritableSignal<"all" | "anomalies-only" | "shadowed-only">;
    readonly anomalies: import("@angular/core").WritableSignal<DiAnomalyReport[]>;
    readonly allTokens: import("@angular/core").WritableSignal<string[]>;
    readonly injectorTree: import("@angular/core").WritableSignal<InjectorTreeNode | null>;
    readonly totalInstancesCount: import("@angular/core").Signal<number>;
    readonly errorAnomaliesCount: import("@angular/core").Signal<number>;
    readonly warningAnomaliesCount: import("@angular/core").Signal<number>;
    readonly filteredTokens: import("@angular/core").Signal<string[]>;
    readonly selectedTokenInstances: import("@angular/core").Signal<DiInstanceRecord[]>;
    readonly selectedTokenSignalDiffs: import("@angular/core").Signal<import("../index.js").SignalDiffProperty[]>;
    readonly selectedTokenAnomalies: import("@angular/core").Signal<DiAnomalyReport[]>;
    constructor();
    configure(config: DiInspectorConfig): void;
    initializeHook(): void;
    private handleResolution;
    private setupRootNode;
    private setupHotkeyListener;
    toggleHud(): void;
    openHud(): void;
    closeHud(): void;
    selectToken(tokenName: string | null): void;
    refresh(): void;
    /**
     * Scans DOM elements in dev mode to build the Element Injector hierarchy
     */
    scanDomInjectors(): void;
}
//# sourceMappingURL=di-interceptor.d.ts.map