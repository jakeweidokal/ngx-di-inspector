import { computeSignalDiff } from './signal-diff.js';
export class ScopeEvaluator {
    constructor(config) {
        this.config = config;
    }
    evaluate(registry) {
        const reports = [];
        const tokens = registry.getAllTokens();
        for (const tokenName of tokens) {
            const records = registry.getRecordsForToken(tokenName);
            if (records.length === 0)
                continue;
            // 1. Evaluate Root Shadowing
            const rootRecords = records.filter(r => r.injectorType === 'root-environment' || r.injectorType === 'platform');
            const childRecords = records.filter(r => r.injectorType === 'element-node' || r.injectorType === 'route-environment');
            // Check if token has an explicit policy from rules or default assumption
            const matchingRule = this.config?.rules?.find(rule => {
                if (rule.token) {
                    const ruleTokenName = typeof rule.token === 'string' ? rule.token : rule.token.name;
                    if (ruleTokenName === tokenName)
                        return true;
                }
                if (rule.tokenPattern && rule.tokenPattern.test(tokenName))
                    return true;
                return false;
            });
            const isRootSingletonExpected = matchingRule
                ? matchingRule.expect === 'root-singleton'
                : records.some(r => r.scopePolicy === 'root-singleton') || rootRecords.length > 0;
            if (isRootSingletonExpected && childRecords.length > 0) {
                // Find child records that are NOT marked intentional
                const unintentionalChildRecords = childRecords.filter(r => !r.isIntentionalShadow);
                if (unintentionalChildRecords.length > 0) {
                    const offendingSite = unintentionalChildRecords[0];
                    const host = offendingSite.hostComponent || offendingSite.injectorName || 'Child Injector';
                    reports.push({
                        id: `shadow-${tokenName}-${offendingSite.id}`,
                        type: 'ANOMALY_ROOT_SHADOW',
                        tokenName,
                        severity: 'error',
                        title: `Accidental Root Shadowing: ${tokenName}`,
                        message: `${tokenName} is provided as an application-wide singleton in the Root Injector, but is re-provided in ${host}. This creates ${records.length} separate instances with split state.`,
                        instances: records,
                        fixSuggestion: {
                            summary: `Remove ${tokenName} from ${host}.providers, or wrap with provideShadowed() if intentional.`,
                            codeSnippet: `// If intentional:\nproviders: [\n  provideShadowed(${tokenName}, {\n    reason: 'Explain why local instance is needed'\n  })\n]`,
                            eslintRule: 'di-inspector/no-unintentional-shadowing',
                        },
                        timestamp: Date.now(),
                    });
                }
            }
            // 2. Evaluate Live Signal State Drift
            if (records.length > 1 && (this.config?.trackSignals !== false)) {
                const signalDiffs = computeSignalDiff(records);
                const divergedDiffs = signalDiffs.filter(d => d.hasDiverged);
                if (divergedDiffs.length > 0) {
                    const divergedPropsList = divergedDiffs.map(d => `"${d.propertyName}"`).join(', ');
                    reports.push({
                        id: `drift-${tokenName}-${Date.now()}`,
                        type: 'ANOMALY_STATE_DRIFT',
                        tokenName,
                        severity: 'error',
                        title: `Live State Drift: ${tokenName}`,
                        message: `${records.length} active instances of ${tokenName} have diverging reactive signal values (${divergedPropsList}). Consumers will see desynchronized UI state.`,
                        instances: records,
                        signalDiffs: divergedDiffs,
                        fixSuggestion: {
                            summary: `Consolidate provider to a single shared ancestor injector to maintain a single reactive source of truth.`,
                        },
                        timestamp: Date.now(),
                    });
                }
            }
        }
        return reports;
    }
}
//# sourceMappingURL=scope-evaluator.js.map