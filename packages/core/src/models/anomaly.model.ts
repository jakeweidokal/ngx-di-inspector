import type { DiInstanceRecord } from './scope.model.js';

export type DiAnomalyType =
  | 'ANOMALY_ROOT_SHADOW'      // Root singleton re-provided without provideShadowed()
  | 'ANOMALY_DUPLICATE_ROUTE'  // Redundant provider across sibling routes
  | 'ANOMALY_STATE_DRIFT'      // Live Signal values have diverged between duplicate instances
  | 'ANOMALY_MULTI_MASK'       // Multi-token child masking parent tokens
  | 'ANOMALY_ORPHAN_LEAK';     // Instance retained after component destruction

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
