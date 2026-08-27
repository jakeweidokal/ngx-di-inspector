import { provideHttpClient } from '@angular/common/http';
import { type ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withExperimentalAutoCleanupInjectors } from '@angular/router';
import { provideDiInspector } from '@ngx-di-inspector/core';
import { routes } from './app.routes.js';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withExperimentalAutoCleanupInjectors()
    ),
    provideHttpClient(),
    // Activate the DI Scope & Provider Inspector in development mode:
    provideDiInspector({
      trackSignals: true,
      hotkey: 'ctrl+shift+d',
    }),
  ],
};
