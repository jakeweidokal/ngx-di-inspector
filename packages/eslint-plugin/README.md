# @ngx-di-inspector/eslint-plugin

**ESLint static analysis rules for Angular Dependency Injection safety, detecting accidental provider shadows with automated IDE quick-fixes.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://github.com/jakeweidokal/ngx-di-inspector/blob/main/LICENSE)
[![ESLint](https://img.shields.io/badge/ESLint-8%20|%209%2B-4B32C3.svg?style=flat-square&logo=eslint)](https://eslint.org)

---

## Installation

```bash
pnpm add -D @ngx-di-inspector/eslint-plugin
# or
npm install -D @ngx-di-inspector/eslint-plugin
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

### Legacy Config (`.eslintrc.json`):

```json
{
  "plugins": ["@ngx-di-inspector"],
  "extends": ["plugin:@ngx-di-inspector/recommended"]
}
```

---

## Rules

| Rule | Description | Recommended | Fixable |
| :--- | :--- | :---: | :---: |
| `no-unintentional-shadowing` | Flags unintentional re-provisioning of root singletons in `@Component({ providers })` metadata | ⚠️ Warn / ❌ Error | 🛠️ Yes |

---

## Documentation & Repository

For complete guides, interactive live demo, and source code, visit the [ngx-di-inspector GitHub repository](https://github.com/jakeweidokal/ngx-di-inspector).

---

## License

MIT &copy; 2026 Jake Weidokal
