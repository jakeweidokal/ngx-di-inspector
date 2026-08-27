import { isSignal } from '@angular/core';
import type { DiInstanceRecord } from '../models/scope.model.js';
import type { SignalDiffProperty } from '../models/anomaly.model.js';

/**
 * Inspects all active instances of a token and diffs their Signal values and state properties.
 */
export function computeSignalDiff(instances: DiInstanceRecord[]): SignalDiffProperty[] {
  if (instances.length <= 1) {
    return [];
  }

  const propertyNames = new Set<string>();

  // Collect all candidate properties across instances
  for (const record of instances) {
    const obj = record.instance;
    if (!obj || typeof obj !== 'object') continue;

    // Get own properties and prototype getters
    const ownProps = Object.getOwnPropertyNames(obj);
    for (const prop of ownProps) {
      if (prop.startsWith('_') || prop.startsWith('__')) continue;
      propertyNames.add(prop);
    }
  }

  const diffs: SignalDiffProperty[] = [];

  for (const prop of propertyNames) {
    const valuesByInstanceId: Record<string, any> = {};
    let isAnySignal = false;
    const distinctValues = new Set<string>();

    for (const record of instances) {
      const obj = record.instance;
      if (!obj) {
        valuesByInstanceId[record.id] = undefined;
        continue;
      }

      let val: any;
      try {
        const rawVal = obj[prop];
        if (isSignal(rawVal)) {
          isAnySignal = true;
          val = (rawVal as () => any)();
        } else if (rawVal && typeof rawVal === 'object' && typeof (rawVal as any).getValue === 'function') {
          // BehaviorSubject support
          val = (rawVal as any).getValue();
        } else if (typeof rawVal !== 'function') {
          val = rawVal;
        } else {
          continue; // Skip methods
        }
      } catch (err) {
        val = `[Error reading: ${err instanceof Error ? err.message : String(err)}]`;
      }

      valuesByInstanceId[record.id] = val;
      try {
        distinctValues.add(JSON.stringify(val));
      } catch {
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
