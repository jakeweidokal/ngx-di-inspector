import { isDevMode, type Provider, type ProviderToken, type Type } from '@angular/core';
import { INTENTIONAL_SHADOW_META } from './symbols.js';
import type { IntentionalShadowMetadata } from '../models/scope.model.js';

export interface BaseShadowedOptions {
  reason: string;
  scope?: 'component' | 'route';
  multi?: boolean;
}

export interface ShadowedClassOptions<T> extends BaseShadowedOptions {
  useClass?: Type<T>;
}

export interface ShadowedValueOptions<T> extends BaseShadowedOptions {
  useValue: T;
}

export interface ShadowedFactoryOptions<T> extends BaseShadowedOptions {
  useFactory: (...args: any[]) => T;
  deps?: any[];
}

export interface ShadowedExistingOptions<T> extends BaseShadowedOptions {
  useExisting: ProviderToken<T>;
}

export type ShadowedProviderOptions<T> =
  | BaseShadowedOptions
  | ShadowedClassOptions<T>
  | ShadowedValueOptions<T>
  | ShadowedFactoryOptions<T>
  | ShadowedExistingOptions<T>;

const intentionalShadowTokenMap = new Map<any, IntentionalShadowMetadata>();

export function registerIntentionalShadow(token: any, meta: IntentionalShadowMetadata): void {
  intentionalShadowTokenMap.set(token, meta);
}

export function getIntentionalShadow(token: any, instance?: any): IntentionalShadowMetadata | undefined {
  if (instance && typeof instance === 'object' && (instance as any)[INTENTIONAL_SHADOW_META]) {
    return (instance as any)[INTENTIONAL_SHADOW_META];
  }
  if (token && (token as any)[INTENTIONAL_SHADOW_META]) {
    return (token as any)[INTENTIONAL_SHADOW_META];
  }
  if (token && intentionalShadowTokenMap.has(token)) {
    return intentionalShadowTokenMap.get(token);
  }
  return undefined;
}

/**
 * Explicitly provides a shadowed instance of a Dependency Injection token.
 *
 * This marks the child provider as intentional to eliminate false-positive
 * accidental shadowing warnings in the DI Inspector HUD and ESLint rules.
 *
 * @example
 * ```typescript
 * @Component({
 *   selector: 'app-widget',
 *   providers: [
 *     provideShadowed(LoggerService, {
 *       reason: 'Widget requires isolated logger with component-specific context'
 *     })
 *   ]
 * })
 * export class WidgetComponent {}
 * ```
 */
export function provideShadowed<T>(
  token: ProviderToken<T>,
  options: ShadowedProviderOptions<T>
): Provider {
  let providerObj: any;

  if ('useValue' in options) {
    providerObj = {
      provide: token,
      useValue: options.useValue,
      multi: options.multi,
    };
  } else if ('useFactory' in options) {
    providerObj = {
      provide: token,
      useFactory: options.useFactory,
      deps: options.deps,
      multi: options.multi,
    };
  } else if ('useExisting' in options) {
    providerObj = {
      provide: token,
      useExisting: options.useExisting,
      multi: options.multi,
    };
  } else if ('useClass' in options && options.useClass) {
    providerObj = {
      provide: token,
      useClass: options.useClass,
      multi: options.multi,
    };
  } else {
    // Direct class provider: { provide: Token, useClass: Token }
    providerObj = {
      provide: token,
      useClass: token as Type<T>,
      multi: options.multi,
    };
  }

  // Attach runtime dev metadata
  try {
    if (typeof isDevMode !== 'function' || isDevMode()) {
      const metadata: IntentionalShadowMetadata = {
        intentional: true,
        reason: options.reason,
        scope: options.scope || 'component',
        timestamp: Date.now(),
      };

      registerIntentionalShadow(token, metadata);

      Object.defineProperty(providerObj, INTENTIONAL_SHADOW_META, {
        value: metadata,
        enumerable: false,
        configurable: true,
        writable: true,
      });

      if ('useValue' in options && options.useValue && typeof options.useValue === 'object') {
        Object.defineProperty(options.useValue, INTENTIONAL_SHADOW_META, {
          value: metadata,
          enumerable: false,
          configurable: true,
          writable: true,
        });
      }
    }
  } catch {
    // Safe fallback if isDevMode throws or in non-Angular test environment
  }

  return providerObj as Provider;
}
