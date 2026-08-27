import type { DiAnomalyReport } from '../models/anomaly.model.js';
import type { DiInspectorConfig } from '../models/scope.model.js';
import type { InstanceRegistry } from './instance-registry.js';
export declare class ScopeEvaluator {
    private readonly config?;
    constructor(config?: DiInspectorConfig | undefined);
    evaluate(registry: InstanceRegistry): DiAnomalyReport[];
}
//# sourceMappingURL=scope-evaluator.d.ts.map