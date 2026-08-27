import { InjectionToken } from '@angular/core';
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
export declare function createScopedToken<T>(description: string, options: ScopedTokenOptions<T>): InjectionToken<T>;
//# sourceMappingURL=scoped-token.d.ts.map