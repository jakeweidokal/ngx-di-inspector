import { describe, expect, it } from 'vitest';
import { signal } from '@angular/core';
import { InstanceRegistry } from './instance-registry.js';
import { ScopeEvaluator } from './scope-evaluator.js';
import { computeSignalDiff } from './signal-diff.js';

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

  it('ignores multi-provider array tokens and internal framework tokens', () => {
    const registry = new InstanceRegistry();
    const evaluator = new ScopeEvaluator();

    const arrayInstance1 = [{ name: 'DomEventsPlugin' }];
    const arrayInstance2 = [{ name: 'DomEventsPlugin' }, { name: 'KeyEventsPlugin' }];

    registry.registerInstance({
      tokenName: 'EventManagerPlugins',
      tokenRef: 'EventManagerPlugins',
      instance: arrayInstance1,
      injectorId: 'root-1',
      injectorType: 'root-environment',
      injectorName: 'Root',
      instantiationTimestamp: 1000,
      instantiationStackTrace: '',
      isIntentionalShadow: false,
      scopePolicy: 'root-singleton',
      consumers: new Set(),
    });

    registry.registerInstance({
      tokenName: 'EventManagerPlugins',
      tokenRef: 'EventManagerPlugins',
      instance: arrayInstance2,
      injectorId: 'root-2',
      injectorType: 'root-environment',
      injectorName: 'Root',
      instantiationTimestamp: 2000,
      instantiationStackTrace: '',
      isIntentionalShadow: false,
      scopePolicy: 'root-singleton',
      consumers: new Set(),
    });

    const anomalies = evaluator.evaluate(registry);
    expect(anomalies.length).toBe(0);
  });

  it('ignores internal Angular tokens starting with underscore or having space-separated names', () => {
    const registry = new InstanceRegistry();
    const evaluator = new ScopeEvaluator();

    registry.registerInstance({
      tokenName: '_Location',
      tokenRef: '_Location',
      instance: { path: () => '/home' },
      injectorId: 'root-1',
      injectorType: 'root-environment',
      injectorName: 'Root',
      instantiationTimestamp: 1000,
      instantiationStackTrace: '',
      isIntentionalShadow: false,
      scopePolicy: 'root-singleton',
      consumers: new Set(),
    });

    registry.registerInstance({
      tokenName: 'bootstrap done indicator',
      tokenRef: 'bootstrap done indicator',
      instance: { done: true },
      injectorId: 'root-1',
      injectorType: 'root-environment',
      injectorName: 'Root',
      instantiationTimestamp: 1000,
      instantiationStackTrace: '',
      isIntentionalShadow: false,
      scopePolicy: 'root-singleton',
      consumers: new Set(),
    });

    const anomalies = evaluator.evaluate(registry);
    expect(anomalies.length).toBe(0);
  });

  it('correctly cleans up child instances and clears anomalies when child injector is destroyed', () => {
    const registry = new InstanceRegistry();
    const evaluator = new ScopeEvaluator();

    const rootInstance = new MockAuthService();
    const childInstance = new MockAuthService();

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
      consumers: new Set(['NavbarComponent']),
    });

    const childRecord = registry.registerInstance({
      tokenName: 'MockAuthService',
      tokenRef: MockAuthService,
      instance: childInstance,
      injectorId: 'child-node-inj',
      injectorType: 'element-node',
      injectorName: '<user-profile> NodeInjector',
      hostComponent: 'UserProfileComponent',
      instantiationTimestamp: 2000,
      instantiationStackTrace: '',
      isIntentionalShadow: false,
      scopePolicy: 'root-singleton',
      consumers: new Set(['UserProfileComponent']),
    });

    // Before cleanup: 1 shadow anomaly detected
    let anomalies = evaluator.evaluate(registry);
    expect(anomalies.length).toBe(1);

    // Simulate withExperimentalAutoCleanupInjectors destroying child injector
    registry.unregisterInstance(childRecord.id);

    // After cleanup: child instance removed, 0 anomalies
    anomalies = evaluator.evaluate(registry);
    expect(anomalies.length).toBe(0);
    expect(registry.getRecordsForToken('MockAuthService').length).toBe(1);
  });
});
