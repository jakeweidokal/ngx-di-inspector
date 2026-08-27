import { InjectionToken } from '@angular/core';
import { SCOPED_TOKEN_META } from './symbols.js';
import type { ScopedTokenOptions } from '../models/scope.model.js';

/**
 * Creates an InjectionToken decorated with explicit scope policy metadata.
 *
 * @example
 * ```typescript
 * export const WIDGET_CONFIG = createScopedToken<WidgetConfig>('WIDGET_CONFIG', {
 *   policy: 'component-scoped',
 *   reason: 'Configured per widget instance in element injector'
 * });
 * ```
 */
export function createScopedToken<T>(
  description: string,
  options: ScopedTokenOptions<T>
): InjectionToken<T> {
  const token = options.factory
    ? new InjectionToken<T>(description, {
        providedIn: options.policy === 'root-singleton' ? 'root' : undefined as any,
        factory: options.factory,
      })
    : new InjectionToken<T>(description);

  Object.defineProperty(token, SCOPED_TOKEN_META, {
    value: options,
    enumerable: false,
    configurable: true,
    writable: true,
  });

  return token;
}
