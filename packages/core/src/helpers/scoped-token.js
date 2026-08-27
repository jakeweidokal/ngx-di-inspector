import { InjectionToken } from '@angular/core';
import { SCOPED_TOKEN_META } from './symbols.js';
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
export function createScopedToken(description, options) {
    const token = options.factory
        ? new InjectionToken(description, {
            providedIn: options.policy === 'root-singleton' ? 'root' : undefined,
            factory: options.factory,
        })
        : new InjectionToken(description);
    Object.defineProperty(token, SCOPED_TOKEN_META, {
        value: options,
        enumerable: false,
        configurable: true,
        writable: true,
    });
    return token;
}
//# sourceMappingURL=scoped-token.js.map