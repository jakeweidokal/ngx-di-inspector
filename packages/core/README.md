# @ngx-di-inspector/core

**Runtime Dependency Injection telemetry, Dev HUD overlay, `provideShadowed()` helper, and accidental shadow detection engine for Angular 18+.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://github.com/jakeweidokal/ngx-di-inspector/blob/main/LICENSE)
[![Angular](https://img.shields.io/badge/Angular-18%20|%2019%20|%2020%2B-DD0031.svg?style=flat-square&logo=angular)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6.svg?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

---

## Features

- 🔍 **Real-Time DI Telemetry**: Gain runtime visibility into service instantiation across Root, Environment, Route, and Element Node Injectors.
- 🔴 **Accidental Shadow Detection**: Catch root singleton re-declarations in child injectors before they cause split state bugs.
- 🟢 **Explicit Scoping (`provideShadowed()`)**: Document intentional multi-instance services in components and routes with zero production overhead.
- 🖥️ **Interactive Dev HUD**: Non-intrusive drawer overlay with token filtering, instance counts, file paths, consumer tracking, and signal state diffs.
- 🚀 **Zero Production Overhead**: When `isDevMode() === false`, compile-time and runtime dead code elimination guarantees **0 bytes** added to your production bundle.

---

## Installation

```bash
# Using pnpm
pnpm add -D @ngx-di-inspector/core

# Using npm
npm install -D @ngx-di-inspector/core

# Using yarn
yarn add -D @ngx-di-inspector/core
```

---

## Setup in `app.config.ts`

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideDiInspector } from '@ngx-di-inspector/core';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // Activates DI telemetry & auto-mounts dev HUD in development:
    provideDiInspector({
      hotkey: 'ctrl+shift+d', // Toggle shortcut (Cmd+Shift+D on macOS)
      floatingPill: true,     // Bottom-right floating badge
    }),
  ],
};
```

> **💡 Zero Template Boilerplate**: No modifications to `AppComponent` or root templates are required! `provideDiInspector()` dynamically auto-attaches the HUD in development mode and resolves to an empty provider array in production.

---

## Intentional Scoping with `provideShadowed()`

When a component or route branch intentionally requires an isolated instance of a service, wrap the provider with `provideShadowed()`:

### In Components:
```typescript
import { Component } from '@angular/core';
import { provideShadowed } from '@ngx-di-inspector/core';
import { LoggerService } from './logger.service';

@Component({
  selector: 'app-widget',
  standalone: true,
  providers: [
    provideShadowed(LoggerService, {
      reason: 'Widget requires isolated prefixed logger instance',
    }),
  ],
  template: `<p>Widget View</p>`,
})
export class WidgetComponent {}
```

### In Routes:
```typescript
import { Routes } from '@angular/router';
import { provideShadowed } from '@ngx-di-inspector/core';
import { AdminService } from './admin.service';

export const routes: Routes = [
  {
    path: 'admin',
    providers: [
      provideShadowed(AdminService, {
        reason: 'Route-scoped admin manager isolated to admin section',
      }),
    ],
    loadComponent: () => import('./admin/admin.component'),
  },
];
```

---

## Explicit Scoped Tokens with `createScopedToken()`

For custom injection tokens designed specifically for local or component scopes:

```typescript
import { createScopedToken } from '@ngx-di-inspector/core';

export interface WidgetConfig {
  theme: string;
}

export const WIDGET_CONFIG = createScopedToken<WidgetConfig>('WIDGET_CONFIG', {
  policy: 'component-scoped',
  reason: 'Configured per widget instance in element injector',
});
```

---

## Documentation & Repository

For complete guides, interactive live demo, and source code, visit the [ngx-di-inspector GitHub repository](https://github.com/jakeweidokal/ngx-di-inspector).

---

## License

MIT &copy; 2026 Jake Weidokal
