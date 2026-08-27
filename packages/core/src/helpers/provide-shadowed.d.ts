import { type Provider, type ProviderToken, type Type } from '@angular/core';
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
export type ShadowedProviderOptions<T> = BaseShadowedOptions | ShadowedClassOptions<T> | ShadowedValueOptions<T> | ShadowedFactoryOptions<T> | ShadowedExistingOptions<T>;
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
export declare function provideShadowed<T>(token: ProviderToken<T>, options: ShadowedProviderOptions<T>): Provider;
//# sourceMappingURL=provide-shadowed.d.ts.map