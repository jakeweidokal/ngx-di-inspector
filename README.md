<div align="center">

# 🔍 ngx-di-inspector

**Runtime Scope Inspector & Accidental Shadow Detection DevTool for Angular 18+**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Angular](https://img.shields.io/badge/Angular-18%20|%2019%20|%2020%2B-DD0031.svg?style=flat-square&logo=angular)](https://angular.dev)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](CONTRIBUTING.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6.svg?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

<p align="center">
  <b>Gain complete runtime visibility into Angular Dependency Injection hierarchies, discover how providers are instantiated across your app, and guard your team from accidental singleton re-provisioning with automated ESLint rules.</b>
</p>

<p align="center">
  <a href="https://github.com/jakeweidokal/ngx-di-inspector"><b>GitHub Repo</b></a> •
  <a href="#-quick-start"><b>Quick Start</b></a> •
  <a href="#-key-features"><b>Key Features</b></a> •
  <a href="#-packages"><b>Packages</b></a> •
  <a href="CONTRIBUTING.md"><b>Contributing</b></a>
</p>

</div>

---

## 🧐 Why ngx-di-inspector?

In Angular applications, Dependency Injection operates across a rich tree of **Root**, **Environment**, **Route**, and **Component Node Injectors**.

As applications grow and multiple team members collaborate:
- ❌ **Accidental Duplicate Instances**: A teammate might unintentionally declare `providers: [AuthService]` inside `@Component({ ... })`, accidentally creating a duplicate child instance that silently disconnects the component from global state.
- ❌ **Opaque Injector Hierarchies**: It's hard to see which services are currently alive in memory, where they were instantiated, and whether they are sharing singletons or creating child instances.
- ❌ **Hard to Catch in Code Reviews**: Angular resolves dependencies without throwing errors, so accidental shadowing frequently slips through reviews and into production.

**`ngx-di-inspector` solves this both at compile-time and runtime**:
1. **Runtime Discovery**: A non-intrusive Dev HUD drawer letting you inspect active instances and injector hierarchies in real time.
2. **Compile-Time ESLint Guardrails**: Alerts teammates in their IDE and CI if they try to provide a root singleton locally, offering 1-click automated quick-fixes.
3. **Explicit Scoping (`provideShadowed()`)**: A clean helper to document and declare intentional multi-instance services.

---

## ✨ Key Features

- 🔍 **Real-Time Instance Telemetry**: Discover and view how every service and token is instantiated across Root, Environment, Route, and Component Node Injectors.
- 🔴 **Accidental Shadow Detection**: Instantly alerts you when root singletons are unintentionally re-provided in child injectors.
- 🛡️ **ESLint Guardrails with Automated Fixers**: `no-unintentional-shadowing` rule for Flat Config & Legacy ESLint configs to warn teammates before code is merged.
- 🟢 **Explicit Intent Scoping via `provideShadowed()`**: Document intentional child instances with zero production overhead.
- 🚀 **Zero-Overhead in Production**: Completely tree-shakes down to no-ops when `isDevMode() === false`.

---

## 📦 Packages

| Package | Description | Version |
| :--- | :--- | :--- |
| **`@ngx-di-inspector/core`** | Runtime DI interceptor, Dev HUD overlay, `provideShadowed()`, `InstanceRegistry`, and anomaly engine. | [![npm](https://img.shields.io/npm/v/@ngx-di-inspector/core?style=flat-square)](https://www.npmjs.com/package/@ngx-di-inspector/core) |
| **`@ngx-di-inspector/eslint-plugin`** | ESLint static analysis rule to warn teammates about accidental shadows with automated IDE quick-fixes. | [![npm](https://img.shields.io/npm/v/@ngx-di-inspector/eslint-plugin?style=flat-square)](https://www.npmjs.com/package/@ngx-di-inspector/eslint-plugin) |

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Using pnpm
pnpm add -D @ngx-di-inspector/core @ngx-di-inspector/eslint-plugin

# Using npm
npm install -D @ngx-di-inspector/core @ngx-di-inspector/eslint-plugin

# Using yarn
yarn add -D @ngx-di-inspector/core @ngx-di-inspector/eslint-plugin
```

### 2. Configure `app.config.ts`

Add `provideDiInspector()` to your application providers:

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

> **💡 Zero Template Boilerplate**: No modifications to `AppComponent` or root templates are required! `provideDiInspector()` dynamically auto-attaches the HUD in development mode and tree-shakes to 0 bytes in production builds.

---

## 🛡️ ESLint Static Analysis Plugin

Keep your entire team aligned. The ESLint plugin warns developers whenever a service marked with `@Injectable({ providedIn: 'root' })` is mistakenly re-declared in component, directive, or route `providers`.

### Flat Config (`eslint.config.js`):

```javascript
import ngxDiPlugin from '@ngx-di-inspector/eslint-plugin';

export default [
  ngxDiPlugin.configs['flat/recommended'],
  // ... other ESLint configs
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

## 🎯 Intentional Shadowing with `provideShadowed()`

When a component or route genuinely needs its own isolated instance of a service (such as a local widget logger or scoped form state), wrap it with `provideShadowed()`:

```typescript
import { Component } from '@angular/core';
import { provideShadowed } from '@ngx-di-inspector/core';
import { LoggerService } from './logger.service';
import { ApiClient } from './api-client.service';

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
      reason: 'Route uses dedicated microservice endpoint',
    }),
  ],
  template: `<widget-view />`,
})
export class FeatureWidgetComponent {}
```

Wrapping intentional overrides with `provideShadowed()`:
1. Prevents `ngx-di-inspector` from raising false anomaly warnings at runtime.
2. Informs fellow developers *why* this service was intentionally multi-instantiated.
3. Automatically satisfies the `@ngx-di-inspector/eslint-plugin` linter rule.

---

## ⌨️ Keyboard Shortcuts & HUD Controls

- <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd> (or <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd> on macOS) — Toggle DI Inspector Drawer
- Click the bottom-right **Floating Pill Badge** to expand the telemetry drawer anytime.

---

## 🧪 Local Development & Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for full instructions on setting up your local environment, running tests, and opening pull requests.

```bash
# Clone and setup
git clone https://github.com/jakeweidokal/ngx-di-inspector.git
cd ngx-di-inspector
pnpm install

# Start local interactive playground
pnpm dev

# Run quality checks
pnpm build
pnpm test
pnpm lint
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE) &copy; 2026 Jake Weidokal.
