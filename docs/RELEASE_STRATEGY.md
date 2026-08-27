# Versioning & Release Strategy

This document outlines the versioning and release strategy for the `ngx-di-inspector` monorepo.

---

## 🎯 Semantic Versioning (SemVer)

All packages in this repository strictly adhere to [Semantic Versioning 2.0.0](https://semver.org/):

`MAJOR.MINOR.PATCH` (e.g., `0.1.0`)

- **MAJOR**: Incompatible API breaking changes (e.g. signature changes to `provideDiInspector`, removing exported tokens).
- **MINOR**: Backward-compatible new features (e.g. new HUD metrics, new configuration options).
- **PATCH**: Backward-compatible bug fixes and performance improvements.

---

## 🔒 Monorepo Strategy: Fixed / Synchronized Versions

All packages in the workspace share the **exact same version number**:

- `@ngx-di-inspector/core` (Runtime Engine + Dev HUD Overlay)
- `@ngx-di-inspector/eslint-plugin` (Compile-Time Guardrails)

### Why Fixed Versioning?
1. **Guaranteed Compatibility**: Users know that `@ngx-di-inspector/eslint-plugin@0.1.0` works seamlessly with `@ngx-di-inspector/core@0.1.0`.
2. **Predictable Releases**: Avoids matrix dependency versioning headaches.

---

## 🚀 Release Lifecycle

1. **Initial Release**: `0.1.0` (Public beta / community feedback phase).
2. **Patch / Minor Iterations**: `0.1.1`, `0.2.0`, etc.
3. **General Availability (GA)**: `1.0.0` (When API stability is locked and tested in production Angular apps).

---

## 🛠️ Version Bump Commands

To bump all packages across the monorepo simultaneously:

```bash
# Bump patch (e.g., 0.1.0 -> 0.1.1)
pnpm -r exec npm version patch --no-git-tag-version

# Bump minor (e.g., 0.1.0 -> 0.2.0)
pnpm -r exec npm version minor --no-git-tag-version

# Bump major (e.g., 0.1.0 -> 1.0.0)
pnpm -r exec npm version major --no-git-tag-version
```

---

## 📦 Publishing to NPM

Packages are published under the `@ngx-di-inspector` organization with public access:

```bash
# Verify build & artifacts
pnpm build
pnpm test

# Publish packages
pnpm --filter @ngx-di-inspector/core publish --access public
pnpm --filter @ngx-di-inspector/eslint-plugin publish --access public
```
