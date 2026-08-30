# @ngx-di-inspector/eslint-plugin

**ESLint static analysis rules for Angular Dependency Injection safety, detecting accidental provider shadows across components, directives, and routes with automated IDE quick-fixes.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://github.com/jakeweidokal/ngx-di-inspector/blob/main/LICENSE)
[![ESLint](https://img.shields.io/badge/ESLint-8%20|%209%2B-4B32C3.svg?style=flat-square&logo=eslint)](https://eslint.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6.svg?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

---

## Why Use This Plugin?

In Angular applications, services declared with `@Injectable({ providedIn: 'root' })` are intended to be application-wide singletons. However, it is easy to accidentally re-provide a singleton in:
- Component metadata (`@Component({ providers: [AuthService] })` or `viewProviders`)
- Directive metadata (`@Directive({ providers: [LoggerService] })`)
- Route definitions (`{ path: 'profile', providers: [UserService], loadComponent: ... }`)

This creates an accidental child injector instance, causing **split state**, out-of-sync signals/observables, and subtle bugs that Angular will not flag at runtime.

`@ngx-di-inspector/eslint-plugin` catches these accidental shadows in your IDE and CI before they reach production, offering **1-click automated quick-fixes** to wrap intentional overrides with `provideShadowed()` or remove accidental providers.

---

## Installation

```bash
# Using pnpm
pnpm add -D @ngx-di-inspector/eslint-plugin

# Using npm
npm install -D @ngx-di-inspector/eslint-plugin

# Using yarn
yarn add -D @ngx-di-inspector/eslint-plugin
```

---

## Configuration

### Modern Flat Config (`eslint.config.js`):

```javascript
import ngxDiPlugin from '@ngx-di-inspector/eslint-plugin';

export default [
  ngxDiPlugin.configs['flat/recommended'],
  // ... other configs
];
```

Or configure the rule explicitly with custom options:

```javascript
import ngxDiPlugin from '@ngx-di-inspector/eslint-plugin';

export default [
  {
    plugins: {
      '@ngx-di-inspector': ngxDiPlugin,
    },
    rules: {
      '@ngx-di-inspector/no-unintentional-shadowing': [
        'error',
        {
          servicePatterns: ['.*Service$', '.*Client$', '.*Api$'],
          exemptTokens: ['CustomMockService'],
        },
      ],
    },
  },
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

## Rule: `@ngx-di-inspector/no-unintentional-shadowing`

| Scope Checked | Description | Recommended | Fixable |
| :--- | :--- | :---: | :---: |
| `@Component({ providers, viewProviders })`<br>`@Directive({ providers })`<br>`Route.providers` | Disallow unintentional re-provisioning of root services in component, directive, and route providers | ❌ Error | 🛠️ Yes (Automated Quick-Fix) |

---

## Examples & Code Snippets

### 1. Accidental Component Provider

#### ❌ Incorrect (Flagged by ESLint)
```typescript
import { Component } from '@angular/core';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  // ⚠️ ESLint Error: "AuthService" is an application singleton. Providing it directly in
  // ProfileComponent.providers creates an accidental child shadow.
  providers: [AuthService],
  template: `<p>Profile View</p>`,
})
export class ProfileComponent {}
```

#### ✅ Correct: Automated IDE Quick-Fix (Intentional Scoping)
Press `Ctrl+.` or `Cmd+.` in VS Code / WebStorm to apply the automated quick-fix:
```typescript
import { Component } from '@angular/core';
import { provideShadowed } from '@ngx-di-inspector/core';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  providers: [
    provideShadowed(AuthService, {
      reason: 'Intentional component-scoped instance',
    }),
  ],
  template: `<p>Profile View</p>`,
})
export class ProfileComponent {}
```

---

### 2. Accidental Route-Level Provider

#### ❌ Incorrect (Flagged by ESLint)
```typescript
import { Routes } from '@angular/router';
import { AdminAuthService } from './admin-auth.service';

export const routes: Routes = [
  {
    path: 'admin',
    // ⚠️ ESLint Error: "AdminAuthService" is an application singleton. Providing it directly in
    // Route('admin').providers creates an accidental child shadow.
    providers: [AdminAuthService],
    loadComponent: () => import('./admin/admin.component'),
  },
];
```

#### ✅ Correct: Automated IDE Quick-Fix (Intentional Route Scoping)
```typescript
import { Routes } from '@angular/router';
import { provideShadowed } from '@ngx-di-inspector/core';
import { AdminAuthService } from './admin-auth.service';

export const routes: Routes = [
  {
    path: 'admin',
    providers: [
      provideShadowed(AdminAuthService, {
        reason: 'Intentional route-scoped instance',
      }),
    ],
    loadComponent: () => import('./admin/admin.component'),
  },
];
```

---

### 3. Object Providers Syntax

#### ❌ Incorrect (Flagged by ESLint)
```typescript
@Component({
  selector: 'app-widget',
  providers: [
    // ⚠️ Flagged: Re-providing singleton via object provider syntax
    { provide: LoggerService, useClass: LoggerService },
  ],
})
export class WidgetComponent {}
```

#### ✅ Correct
```typescript
@Component({
  selector: 'app-widget',
  providers: [
    provideShadowed(LoggerService, {
      reason: 'Widget requires isolated logger instance',
    }),
  ],
})
export class WidgetComponent {}
```

---

## Rule Options

```typescript
interface RuleOptions {
  /**
   * Regex patterns matching names of singleton services to guard against accidental shadowing.
   * Default: ['.*Service$', '.*Client$', '.*Api$']
   */
  servicePatterns?: string[];

  /**
   * Token names explicitly exempt from shadowing checks.
   * Default: []
   */
  exemptTokens?: string[];
}
```

---

## Documentation & Repository

For complete guides, interactive live demo, and source code, visit the [ngx-di-inspector GitHub repository](https://github.com/jakeweidokal/ngx-di-inspector).

---

## License

MIT &copy; 2026 Jake Weidokal
