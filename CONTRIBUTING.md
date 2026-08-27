# Contributing to ngx-di-inspector

Thank you for your interest in contributing to `ngx-di-inspector`! 🎉

We welcome contributions of all kinds: bug fixes, new features, documentation improvements, unit tests, and feedback. This guide will help you get your local development environment set up and walk you through our pull request process.

---

## 📋 Code of Conduct

We are committed to providing a welcoming, inclusive, and harassment-free experience for everyone. Please be respectful and constructive in all interactions.

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: `v20.x` or higher
- **pnpm**: `v9.x` or higher (`corepack enable` or `npm i -g pnpm`)
- **Git**: For version control

---

## 🚀 Getting Started

1. **Fork and Clone the Repository**:
   ```bash
   git clone https://github.com/<your-username>/ngx-di-inspector.git
   cd ngx-di-inspector
   ```

2. **Install Dependencies**:
   ```bash
   pnpm install
   ```

3. **Start the Interactive Demo App**:
   ```bash
   pnpm dev
   ```
   Open [http://localhost:4200](http://localhost:4200) in your browser. Any changes made to the packages will trigger instant hot-module reload in the demo playground.

---

## 🏗️ Monorepo Architecture

This project is organized as a `pnpm` monorepo:

```
ngx-di-inspector/
├── apps/
│   └── demo-app/            # Vite + Angular 19+ interactive demo, docs wiki & playground
├── packages/
│   ├── core/                # Runtime DI telemetry, Dev HUD overlay, provideShadowed()
│   └── eslint-plugin/       # ESLint rules (no-unintentional-shadowing) with auto-fixers
├── tsconfig.base.json       # Shared TypeScript base configuration
└── pnpm-workspace.yaml      # Monorepo workspace configuration
```

---

## 🧪 Quality Checks & Testing

Before submitting a pull request, please make sure all tests, builds, and linting checks pass:

### 1. Build All Packages & Demo App
```bash
pnpm build
```

### 2. Run Unit & Integration Tests
```bash
pnpm test
```

### 3. Run Static Analysis (ESLint)
```bash
pnpm lint
```

---

## 📝 Commit Convention

We use [Conventional Commits](https://www.conventionalcommits.org/) to maintain a clean git history and automate changelog generation.

### Format:
`<type>(<scope>): <short description>`

### Examples:
- `feat(core): support custom token filtering in registry`
- `fix(core): resolve z-index stacking context on mobile`
- `docs(readme): add troubleshooting section for standalone routes`
- `refactor(eslint-plugin): simplify AST traversal for route provideShadowed`
- `test(core): add test case for nested route injection token`

---

## 🔄 Pull Request Workflow

1. **Create a Feature Branch**:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. **Make your changes** and write corresponding tests where applicable.
3. **Run quality checks** (`pnpm build`, `pnpm test`, `pnpm lint`).
4. **Commit your changes** following the conventional commit convention.
5. **Push to your fork** and open a Pull Request against the `main` branch.
6. A maintainer will review your PR, provide feedback, and merge once approved!

---

## 💡 Reporting Issues & Requesting Features

- **Bug Reports**: Please include Angular version, reproduction steps, and ideally a minimal reproduction.
- **Feature Requests**: Describe the use case and how it enhances the Angular DI debugging experience.

Thank you for helping make Angular Dependency Injection easier to understand and debug! 🚀
