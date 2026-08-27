import { type EnvironmentProviders } from '@angular/core';
import type { DiInspectorConfig } from './models/scope.model.js';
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
export declare function provideDiInspector(config?: DiInspectorConfig): EnvironmentProviders;
//# sourceMappingURL=provide-di-inspector.d.ts.map