import { describe, expect, it } from 'vitest';
import { signal } from '@angular/core';
import { InstanceRegistry } from './instance-registry.js';
import { ScopeEvaluator } from './scope-evaluator.js';

class MockAuthService {
  user = signal<{ name: string } | null>(null);
  token = 'auth-token-123';
}

describe('ScopeEvaluator', () => {
  it('detects accidental root shadowing when a root service is re-provided in an element injector', () => {
    const registry = new InstanceRegistry();
    const evaluator = new ScopeEvaluator();

    const rootInstance = new MockAuthService();
    const childInstance = new MockAuthService();

    // Register root instance
    registry.registerInstance({
      tokenName: 'MockAuthService',
      tokenRef: MockAuthService,
      instance: rootInstance,
      injectorId: 'root-env-inj',
      injectorType: 'root-environment',
      injectorName: 'Root EnvironmentInjector',
      instantiationTimestamp: 1000,
      instantiationStackTrace: 'Error at bootstrap',
      isIntentionalShadow: false,
      scopePolicy: 'root-singleton',
      consumers: new Set(['NavbarComponent']),
    });

    // Register accidental child instance
    registry.registerInstance({
      tokenName: 'MockAuthService',
      tokenRef: MockAuthService,
      instance: childInstance,
      injectorId: 'child-node-inj',
      injectorType: 'element-node',
      injectorName: '<user-profile> NodeInjector',
      hostComponent: 'UserProfileComponent',
      hostElementTag: 'user-profile',
      instantiationTimestamp: 2000,
      instantiationStackTrace: 'Error at UserProfileComponent',
      isIntentionalShadow: false,
      scopePolicy: 'root-singleton',
      consumers: new Set(['UserProfileComponent']),
    });

    const anomalies = evaluator.evaluate(registry);
    expect(anomalies.length).toBe(1);
    expect(anomalies[0].type).toBe('ANOMALY_ROOT_SHADOW');
    expect(anomalies[0].tokenName).toBe('MockAuthService');
    expect(anomalies[0].severity).toBe('error');
    expect(anomalies[0].instances.length).toBe(2);
    expect(anomalies[0].fixSuggestion?.eslintRule).toBe('di-inspector/no-unintentional-shadowing');
  });

  it('does NOT raise an anomaly when child instance is marked as intentional shadow', () => {
    const registry = new InstanceRegistry();
    const evaluator = new ScopeEvaluator();

    const rootInstance = new MockAuthService();
    const intentionalChild = new MockAuthService();

    registry.registerInstance({
      tokenName: 'MockAuthService',
      tokenRef: MockAuthService,
      instance: rootInstance,
      injectorId: 'root-env-inj',
      injectorType: 'root-environment',
      injectorName: 'Root EnvironmentInjector',
      instantiationTimestamp: 1000,
      instantiationStackTrace: '',
      isIntentionalShadow: false,
      scopePolicy: 'root-singleton',
      consumers: new Set(),
    });

    registry.registerInstance({
      tokenName: 'MockAuthService',
      tokenRef: MockAuthService,
      instance: intentionalChild,
      injectorId: 'child-node-inj',
      injectorType: 'element-node',
      injectorName: '<user-profile> NodeInjector',
      hostComponent: 'UserProfileComponent',
      instantiationTimestamp: 2000,
      instantiationStackTrace: '',
      isIntentionalShadow: true,
      shadowReason: 'Isolated sandbox preview',
      scopePolicy: 'root-singleton',
      consumers: new Set(),
    });

    const anomalies = evaluator.evaluate(registry);
    expect(anomalies.length).toBe(0);
  });

  it('detects live Signal state drift between duplicate instances', () => {
    const registry = new InstanceRegistry();
    const evaluator = new ScopeEvaluator();

    const instance1 = new MockAuthService();
    instance1.user.set({ name: 'Alice' });

    const instance2 = new MockAuthService();
    instance2.user.set({ name: 'Bob' }); // Diverged!

    registry.registerInstance({
      tokenName: 'MockAuthService',
      tokenRef: MockAuthService,
      instance: instance1,
      injectorId: 'inj-1',
      injectorType: 'root-environment',
      injectorName: 'Root',
      instantiationTimestamp: 1000,
      instantiationStackTrace: '',
      isIntentionalShadow: true,
      scopePolicy: 'root-singleton',
      consumers: new Set(),
    });

    registry.registerInstance({
      tokenName: 'MockAuthService',
      tokenRef: MockAuthService,
      instance: instance2,
      injectorId: 'inj-2',
      injectorType: 'element-node',
      injectorName: 'Child',
      instantiationTimestamp: 2000,
      instantiationStackTrace: '',
      isIntentionalShadow: true,
      scopePolicy: 'root-singleton',
      consumers: new Set(),
    });

    const anomalies = evaluator.evaluate(registry);
    const driftAnomaly = anomalies.find(a => a.type === 'ANOMALY_STATE_DRIFT');
    expect(driftAnomaly).toBeDefined();
    expect(driftAnomaly?.signalDiffs).toBeDefined();
    expect(driftAnomaly?.signalDiffs?.some(d => d.propertyName === 'user' && d.hasDiverged)).toBe(true);
  });
});
