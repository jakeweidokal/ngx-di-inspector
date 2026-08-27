# ngx-di-inspector

**Runtime Scope Inspector & Accidental Shadow Detection DevTool for Angular 19+**

`ngx-di-inspector` provides visibility into Angular Dependency Injection hierarchies, runtime provider instances, and reactive state drift. It distinguishes intentional multi-instance provisioning from accidental duplicate provisioning at compile-time and runtime.

---

## Key Features

- 🔍 **Real-Time Instance Telemetry**: Tracks every active provider instance across Root, Route, and DOM Node Injectors.
- 🔴 **Accidental Shadow Detection**: Detects when root singletons are unintentionally re-provided in `@Component({ providers })` or route branches.
- 🟢 **Explicit Intent Scoping via `provideShadowed()`**: Single unified helper to declare and document intentional child instances with zero production overhead.
- ⚡ **Live Signal State Drift Comparison**: Diffs reactive Signal values side-by-side between duplicate instances to spot desynchronized UI state instantly.
- 🛡️ **ESLint Guardrails with Automated Fixers**: `no-unintentional-shadowing` rule for Flat Config & Legacy ESLint configs with one-click IDE quick-fixes.
- 🚀 **Zero-Overhead in Production**: Completely tree-shakes down to no-ops when `isDevMode() === false`.

---

## Packages

| Package | Description |
| :--- | :--- |
| **`@ngx-di-inspector/core`** | Runtime DI interceptor, `provideShadowed()`, `InstanceRegistry`, and anomaly engine. |
| **`@ngx-di-inspector/overlay`** | Standalone Angular 19+ Dev HUD (dockable drawer, dual-tree explorer, live signal diff). |
| **`@ngx-di-inspector/eslint-plugin`** | ESLint static analysis rule with automated IDE quick-fixes. |

---

## Quick Start

### 1. Install Dependencies

```bash
pnpm add -D @ngx-di-inspector/core @ngx-di-inspector/overlay @ngx-di-inspector/eslint-plugin
```

### 2. Configure `app.config.ts`

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideDiInspector } from '@ngx-di-inspector/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // Activates DI telemetry in development mode:
    provideDiInspector({
      trackSignals: true,
      hotkey: 'ctrl+shift+d', // Toggle shortcut
    }),
  ],
};
```

### 3. Embed Dev HUD Overlay in `app.component.ts`

```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DiInspectorHudComponent } from '@ngx-di-inspector/overlay';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DiInspectorHudComponent],
  template: `
    <router-outlet></router-outlet>
    <ngx-di-inspector-hud></ngx-di-inspector-hud>
  `,
})
export class AppComponent {}
```

---

## Intentional Shadowing with `provideShadowed()`

When you intentionally need a separate instance of a service (e.g. a widget-scoped logger or isolated state store), wrap it with `provideShadowed()`:

```typescript
import { Component } from '@angular/core';
import { provideShadowed } from '@ngx-di-inspector/core';
import { LoggerService } from './logger.service';

@Component({
  selector: 'app-feature-widget',
  standalone: true,
  providers: [
    // 1. Direct class provider with documented reason:
    provideShadowed(LoggerService, {
      reason: 'Feature widget requires local logger with prefixed context',
    }),

    // 2. Custom factory / mock override:
    provideShadowed(ApiClient, {
      useFactory: () => new ApiClient({ endpoint: '/feature-api' }),
      reason: 'Route uses dedicated microservice',
    }),
  ],
})
export class FeatureWidgetComponent {}
```

---

## ESLint Configuration

### Modern Flat Config (`eslint.config.js`):

```javascript
import ngxDiPlugin from '@ngx-di-inspector/eslint-plugin';

export default [
  ngxDiPlugin.configs['flat/recommended'],
  // ... other configs
];
```

### Legacy Config (`.eslintrc.json`):

```json
{
  "plugins": ["@ngx-di-inspector"],
  "extends": ["plugin:@ngx-di-inspector/recommended"]
}
```

---

## Keyboard Shortcuts

- Press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd> (or <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd> on macOS) anywhere in the application to toggle the DI Inspector drawer.

---

## Running the Demo Playground

```bash
pnpm install
pnpm start
```
Navigate to `http://localhost:4200` to test the live playground!
