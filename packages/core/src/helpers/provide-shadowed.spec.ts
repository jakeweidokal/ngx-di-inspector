import { describe, expect, it } from 'vitest';
import { provideShadowed } from './provide-shadowed.js';
import { INTENTIONAL_SHADOW_META } from './symbols.js';

class MockLoggerService {
  name = 'MockLogger';
}

class MockApiClient {
  constructor(public endpoint: string) {}
}

describe('provideShadowed()', () => {
  it('creates a class provider with intentional shadow metadata', () => {
    const provider: any = provideShadowed(MockLoggerService, {
      reason: 'Local logger with component prefix',
    });

    expect(provider.provide).toBe(MockLoggerService);
    expect(provider.useClass).toBe(MockLoggerService);

    const meta = provider[INTENTIONAL_SHADOW_META];
    expect(meta).toBeDefined();
    expect(meta.intentional).toBe(true);
    expect(meta.reason).toBe('Local logger with component prefix');
    expect(meta.scope).toBe('component');
  });

  it('creates a factory provider with intentional shadow metadata', () => {
    const factory = () => new MockApiClient('/api/v2');
    const provider: any = provideShadowed(MockApiClient, {
      useFactory: factory,
      reason: 'Route uses dedicated microservice endpoint',
      scope: 'route',
    });

    expect(provider.provide).toBe(MockApiClient);
    expect(provider.useFactory).toBe(factory);

    const meta = provider[INTENTIONAL_SHADOW_META];
    expect(meta).toBeDefined();
    expect(meta.intentional).toBe(true);
    expect(meta.reason).toBe('Route uses dedicated microservice endpoint');
    expect(meta.scope).toBe('route');
  });

  it('creates a value provider with intentional shadow metadata', () => {
    const customValue = { apiUrl: 'https://test.local' };
    const provider: any = provideShadowed('API_CONFIG' as any, {
      useValue: customValue,
      reason: 'Test override',
    });

    expect(provider.provide).toBe('API_CONFIG');
    expect(provider.useValue).toBe(customValue);

    const meta = provider[INTENTIONAL_SHADOW_META];
    expect(meta).toBeDefined();
    expect(meta.intentional).toBe(true);
  });
});
