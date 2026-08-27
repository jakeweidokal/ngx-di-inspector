import type { DiInstanceRecord } from './scope.model.js';
export type DiAnomalyType = 'ANOMALY_ROOT_SHADOW' | 'ANOMALY_DUPLICATE_ROUTE' | 'ANOMALY_STATE_DRIFT' | 'ANOMALY_MULTI_MASK' | 'ANOMALY_ORPHAN_LEAK';
export interface SignalDiffProperty {
    propertyName: string;
    valuesByInstanceId: Record<string, any>;
    hasDiverged: boolean;
}
export interface DiAnomalyReport {
    id: string;
    type: DiAnomalyType;
    tokenName: string;
    severity: 'error' | 'warning' | 'info';
    title: string;
    message: string;
    instances: DiInstanceRecord[];
    signalDiffs?: SignalDiffProperty[];
    fixSuggestion?: {
        summary: string;
        codeSnippet?: string;
        eslintRule?: string;
    };
    timestamp: number;
}
//# sourceMappingURL=anomaly.model.d.ts.map