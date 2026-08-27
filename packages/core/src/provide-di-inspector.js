import { ENVIRONMENT_INITIALIZER, inject, isDevMode, makeEnvironmentProviders, } from '@angular/core';
import { DiInspectorService } from './engine/di-interceptor.js';
/**
 * Configures and initializes the Angular DI Scope & Runtime Provider Inspector.
 *
 * In development mode (`isDevMode()`), this activates runtime DI interception,
 * instance telemetry tracking, and anomaly evaluation.
 *
 * In production builds, this resolves to an empty provider array, guaranteeing zero overhead.
 *
 * @example
 * ```typescript
 * // app.config.ts
 * export const appConfig: ApplicationConfig = {
 *   providers: [
 *     provideRouter(routes),
 *     provideDiInspector({
 *       hotkey: 'ctrl+shift+d',
 *       trackSignals: true
 *     })
 *   ]
 * };
 * ```
 */
export function provideDiInspector(config) {
    try {
        if (typeof isDevMode === 'function' && !isDevMode()) {
            return makeEnvironmentProviders([]);
        }
    }
    catch {
        // In testing or non-Angular environment, continue
    }
    return makeEnvironmentProviders([
        DiInspectorService,
        {
            provide: ENVIRONMENT_INITIALIZER,
            multi: true,
            useFactory: () => {
                const inspector = inject(DiInspectorService);
                return () => {
                    inspector.initializeHook();
                    if (config) {
                        inspector.configure(config);
                    }
                };
            },
        },
    ]);
}
//# sourceMappingURL=provide-di-inspector.js.map