import {
  ApplicationRef,
  createComponent,
  ENVIRONMENT_INITIALIZER,
  EnvironmentInjector,
  inject,
  isDevMode,
  makeEnvironmentProviders,
  type EnvironmentProviders,
} from '@angular/core';
import { DiInspectorService } from './engine/di-interceptor.js';
import type { DiInspectorConfig } from './models/scope.model.js';

declare const ngDevMode: boolean | undefined;

/**
 * Configures and initializes the Angular DI Scope & Runtime Provider Inspector.
 *
 * - **In development mode (`isDevMode()`)**:
 *   Activates runtime DI interception, instance telemetry tracking, anomaly evaluation,
 *   and dynamically auto-mounts the HUD overlay (split into a separate lazy chunk).
 *
 * - **In production builds (`!isDevMode()`)**:
 *   Resolves to an empty provider array with compile-time dead code elimination,
 *   guaranteeing **0 bytes** added to your main production bundle.
 *
 * @example
 * ```typescript
 * // app.config.ts
 * export const appConfig: ApplicationConfig = {
 *   providers: [
 *     provideRouter(routes),
 *     provideDiInspector({
 *       hotkey: 'ctrl+shift+d',
 *       floatingPill: true,
 *     })
 *   ]
 * };
 * ```
 */
export function provideDiInspector(config?: DiInspectorConfig): EnvironmentProviders {
  // Compile-time & runtime dead code elimination for production builds
  if (
    config?.enabled !== true &&
    ((typeof ngDevMode !== 'undefined' && !ngDevMode) ||
      (typeof isDevMode === 'function' && !isDevMode()))
  ) {
    return makeEnvironmentProviders([]);
  }

  return makeEnvironmentProviders([
    DiInspectorService,
    {
      provide: ENVIRONMENT_INITIALIZER,
      multi: true,
      useFactory: () => {
        const inspector = inject(DiInspectorService);
        const appRef = inject(ApplicationRef, { optional: true });
        const envInj = inject(EnvironmentInjector);

        return () => {
          inspector.initializeHook();
          if (config) {
            inspector.configure(config);
          }

          // Dynamically auto-mount HUD overlay if enabled (enabled by default in dev mode)
          const hudConfig = config?.hud;
          const isHudEnabled = hudConfig !== false && (typeof hudConfig !== 'object' || hudConfig.enabled !== false);
          const autoAttach = typeof hudConfig === 'object' ? hudConfig.autoAttach !== false : true;

          if (isHudEnabled && autoAttach && typeof document !== 'undefined' && appRef) {
            import('./components/di-inspector-hud.component.js')
              .then(mod => {
                const HudComp = mod?.DiInspectorHudComponent;
                if (HudComp && !document.getElementById('ngx-di-inspector-host')) {
                  const hostEl = document.createElement('div');
                  hostEl.id = 'ngx-di-inspector-host';
                  document.body.appendChild(hostEl);

                  const compRef = createComponent(HudComp, {
                    environmentInjector: envInj,
                    hostElement: hostEl,
                  });
                  appRef.attachView(compRef.hostView);
                }
              })
              .catch(err => {
                console.warn('[@ngx-di-inspector] Could not auto-mount HUD overlay:', err);
              });
          }
        };
      },
    },
  ]);
}
