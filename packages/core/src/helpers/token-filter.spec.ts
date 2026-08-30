import { describe, expect, it } from 'vitest';
import { isInternalFrameworkToken, isValidApplicationService } from './token-filter.js';
import { provideShadowed } from './provide-shadowed.js';

class MockAuthService {
  user = 'Alice';
}

class MockLoggerService {
  log() {}
}

describe('token-filter', () => {
  describe('isInternalFrameworkToken', () => {
    it('rejects internal Angular framework tokens', () => {
      expect(isInternalFrameworkToken('ApplicationRef', 'ApplicationRef')).toBe(true);
      expect(isInternalFrameworkToken('R3Injector', 'R3Injector')).toBe(true);
      expect(isInternalFrameworkToken('ElementRef', 'ElementRef')).toBe(true);
      expect(isInternalFrameworkToken('ChangeDetectorRef', 'ChangeDetectorRef')).toBe(true);
      expect(isInternalFrameworkToken('NoneEncapsulationDomRenderer', 'NoneEncapsulationDomRenderer')).toBe(true);
      expect(isInternalFrameworkToken('LQueries_', 'LQueries_')).toBe(true);
      expect(isInternalFrameworkToken('ChainedInjector', 'ChainedInjector')).toBe(true);
    });

    it('rejects DOM element types and standard JS objects', () => {
      expect(isInternalFrameworkToken('HTMLElement', 'HTMLElement')).toBe(true);
      expect(isInternalFrameworkToken('HTMLAnchorElement', 'HTMLAnchorElement')).toBe(true);
      expect(isInternalFrameworkToken('SVGLineElement', 'SVGLineElement')).toBe(true);
      expect(isInternalFrameworkToken('Text', 'Text')).toBe(true);
      expect(isInternalFrameworkToken('Set', 'Set')).toBe(true);
      expect(isInternalFrameworkToken('Map', 'Map')).toBe(true);
      expect(isInternalFrameworkToken('Subscription', 'Subscription')).toBe(true);
      expect(isInternalFrameworkToken('Observable', 'Observable')).toBe(true);
    });

    it('accepts legitimate application service classes', () => {
      expect(isInternalFrameworkToken(MockAuthService, 'MockAuthService')).toBe(false);
      expect(isInternalFrameworkToken(MockLoggerService, 'MockLoggerService')).toBe(false);
    });
  });

  describe('isValidApplicationService', () => {
    it('validates genuine services and rejects non-service objects', () => {
      expect(isValidApplicationService(MockAuthService, new MockAuthService())).toBe(true);
      expect(isValidApplicationService(MockLoggerService, new MockLoggerService())).toBe(true);

      expect(isValidApplicationService('HTMLElement', {})).toBe(false);
      expect(isValidApplicationService(Set, new Set())).toBe(false);
      expect(isValidApplicationService(Map, new Map())).toBe(false);
      expect(isValidApplicationService(Array, [])).toBe(false);
    });

    it('validates provideShadowed tokens', () => {
      const shadowed = provideShadowed(MockLoggerService, { reason: 'Test isolated' });
      expect(isValidApplicationService(shadowed.provide)).toBe(true);
    });
  });
});
