import { isSignal } from '@angular/core';
/**
 * Inspects all active instances of a token and diffs their Signal values and state properties.
 */
export function computeSignalDiff(instances) {
    if (instances.length <= 1) {
        return [];
    }
    const propertyNames = new Set();
    // Collect all candidate properties across instances
    for (const record of instances) {
        const obj = record.instance;
        if (!obj || typeof obj !== 'object')
            continue;
        // Get own properties and prototype getters
        const ownProps = Object.getOwnPropertyNames(obj);
        for (const prop of ownProps) {
            if (prop.startsWith('_') || prop.startsWith('__'))
                continue;
            propertyNames.add(prop);
        }
    }
    const diffs = [];
    for (const prop of propertyNames) {
        const valuesByInstanceId = {};
        let isAnySignal = false;
        const distinctValues = new Set();
        for (const record of instances) {
            const obj = record.instance;
            if (!obj) {
                valuesByInstanceId[record.id] = undefined;
                continue;
            }
            let val;
            try {
                const rawVal = obj[prop];
                if (isSignal(rawVal)) {
                    isAnySignal = true;
                    val = rawVal();
                }
                else if (rawVal && typeof rawVal === 'object' && typeof rawVal.getValue === 'function') {
                    // BehaviorSubject support
                    val = rawVal.getValue();
                }
                else if (typeof rawVal !== 'function') {
                    val = rawVal;
                }
                else {
                    continue; // Skip methods
                }
            }
            catch (err) {
                val = `[Error reading: ${err instanceof Error ? err.message : String(err)}]`;
            }
            valuesByInstanceId[record.id] = val;
            try {
                distinctValues.add(JSON.stringify(val));
            }
            catch {
                distinctValues.add(String(val));
            }
        }
        if (Object.keys(valuesByInstanceId).length > 0) {
            diffs.push({
                propertyName: prop,
                valuesByInstanceId,
                hasDiverged: distinctValues.size > 1,
            });
        }
    }
    return diffs;
}
//# sourceMappingURL=signal-diff.js.map