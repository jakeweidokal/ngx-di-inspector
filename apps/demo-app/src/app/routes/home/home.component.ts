import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service.js';
import { LoggerService } from '../../services/logger.service.js';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="space-y-24 max-w-7xl mx-auto py-2">
      <!-- 1. Hero Section (Analog.js style with Terminal Telemetry Preview) -->
      <section class="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950 p-8 sm:p-12 lg:p-16 shadow-2xl">
        <!-- Ambient Glow Gradients -->
        <div class="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-32 right-1/4 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative z-10 space-y-10">
          <!-- Top Row: Headline + CTAs (Left) and Telemetry Engine Terminal (Right) -->
          <div class="grid lg:grid-cols-12 gap-10 items-center">
            <!-- Left Headline & CTAs Column -->
            <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-semibold">
                <span class="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
                <span>Angular 18 &bull; 19 &bull; 20+ DI DevTools</span>
              </div>

              <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Discover & inspect <span class="bg-gradient-to-r from-rose-500 via-purple-400 to-indigo-400 bg-clip-text text-transparent">Angular DI runtime hierarchies</span>
              </h1>

              <p class="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Gain full runtime visibility into how your services and tokens are instantiated across Root, Environment, Route, and Node Injectors. Catch accidental duplicate singletons and guard your team with automated ESLint rules.
              </p>

              <!-- CTA Buttons -->
              <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <a
                  routerLink="/docs"
                  class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-950/60 group"
                >
                  <span>Read Docs Wiki</span>
                  <svg class="w-4 h-4 group-hover:translate-x-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>

                <a
                  routerLink="/profile"
                  class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-semibold text-sm transition-all"
                >
                  <span>Interactive Demos</span>
                </a>

                <a
                  href="https://github.com/jakeweidokal/ngx-di-inspector"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-semibold text-sm transition-all"
                >
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <!-- Right Column: Interactive Terminal Preview (Moved Upward) -->
            <div class="lg:col-span-5">
              <div class="rounded-2xl border border-slate-800 bg-[#0d1117] shadow-2xl overflow-hidden font-mono text-xs">
                <!-- Window Top Bar -->
                <div class="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800 text-slate-400">
                  <div class="flex items-center gap-2">
                    <span class="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
                    <span class="w-3 h-3 rounded-full bg-[#ffbd2e]"></span>
                    <span class="w-3 h-3 rounded-full bg-[#27c93f]"></span>
                    <span class="text-[11px] text-slate-400 ml-2">ngx-di-inspector &bull; Telemetry Engine</span>
                  </div>
                  <span class="text-[10px] px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">LIVE SCAN</span>
                </div>

                <!-- Terminal Body -->
                <div class="p-5 space-y-3 leading-relaxed text-slate-300">
                  <div class="text-slate-500">// Angular Bootstrap DI Scan...</div>
                  <div class="text-emerald-400">✓ [RootInjector] AuthService instantiated (Instance #1)</div>
                  <div class="text-emerald-400">✓ [RootInjector] LoggerService instantiated (Instance #1)</div>
                  <div class="text-slate-500">// Route navigation to /profile...</div>
                  <div class="p-2.5 rounded-lg bg-rose-950/40 border border-rose-800/80 text-rose-300 space-y-1">
                    <div class="font-bold flex items-center gap-1.5">
                      <span class="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping"></span>
                      <span>🔴 ACCIDENTAL SHADOW DETECTED</span>
                    </div>
                    <div class="text-[11px] text-rose-200">
                      &bull; Service: <span class="font-bold text-white">AuthService</span> (Singleton re-provided)<br/>
                      &bull; Location: <span class="text-white">ProfileComponent.providers</span><br/>
                      &bull; Status: <span class="text-amber-300 font-bold">2 active instances in hierarchy</span>
                    </div>
                  </div>
                  <div class="text-slate-400 flex items-center justify-between pt-1">
                    <span>Dev HUD Drawer:</span>
                    <span class="text-indigo-400 font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">Ctrl+Shift+D</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Stretched Out: Two Complementary Tools Section (Full Width across bottom of hero) -->
          <div class="space-y-4 pt-6 border-t border-slate-800/80 text-left">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 class="text-sm font-extrabold uppercase tracking-wider text-white">Two Complementary Tools</h3>
                <p class="text-xs text-slate-400">Install the runtime dev tool for local browser inspection, the ESLint plugin for automated CI/IDE guardrails, or both.</p>
              </div>
              <span class="text-[11px] font-mono text-indigo-300 bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-800/60 w-fit shrink-0">v0.1.0 Ecosystem</span>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <!-- 1. Runtime DevTool Card (@ngx-di-inspector/core) -->
              <div class="p-6 rounded-2xl bg-indigo-950/20 border-2 border-indigo-500/30 shadow-2xl space-y-4 flex flex-col justify-between hover:border-indigo-500/50 transition-colors">
                <div class="space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="px-3 py-1 text-xs font-bold rounded-full bg-indigo-500 text-white flex items-center gap-1.5 shadow-sm">
                      <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      1. Runtime DevTool
                    </span>
                    <span class="text-[11px] font-mono text-emerald-400 font-semibold bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-800">
                      Dev Mode Only (0b in prod)
                    </span>
                  </div>
                  <div class="font-mono text-sm font-bold text-white">&#64;ngx-di-inspector/core</div>
                  <p class="text-xs text-slate-300 leading-relaxed">
                    Interactive browser HUD drawer and live telemetry engine. Automatically mounts in development and tree-shakes to 0 bytes in production builds.
                  </p>
                </div>

                <!-- Install & Snippet -->
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between gap-2 bg-slate-950 rounded-xl px-3.5 py-2.5 font-mono text-xs text-slate-200 border border-slate-800 overflow-hidden">
                    <span class="text-indigo-400 font-bold">$</span>
                    <span class="truncate">pnpm add -D &#64;ngx-di-inspector/core</span>
                    <button
                      type="button"
                      (click)="copyRuntimeCommand()"
                      class="px-2.5 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 hover:text-white border border-indigo-500/40 text-[11px] font-sans font-semibold transition-all shrink-0 ml-1 cursor-pointer"
                    >
                      {{ copiedRuntime() ? '✓ Copied' : 'Copy' }}
                    </button>
                  </div>

                  <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-1 overflow-x-auto">
                    <div class="text-slate-500 text-[10px] border-b border-slate-800/80 pb-1 mb-1 flex items-center justify-between">
                      <span>src/app/app.config.ts</span>
                      <span class="text-indigo-400 font-bold">Angular 18+</span>
                    </div>
                    <div><span class="text-purple-400">import</span> &#123; <span class="text-indigo-300 font-bold">provideDiInspector</span> &#125; <span class="text-purple-400">from</span> <span class="text-emerald-300">'&#64;ngx-di-inspector/core'</span>;</div>
                    <div class="text-slate-400"><span class="text-blue-300">export const</span> appConfig = &#123; providers: [<span class="text-indigo-300 font-bold">provideDiInspector()</span>] &#125;;</div>
                  </div>
                </div>
              </div>

              <!-- 2. Compile-Time Safety Card (@ngx-di-inspector/eslint-plugin) -->
              <div class="p-6 rounded-2xl bg-amber-950/20 border-2 border-amber-500/30 shadow-2xl space-y-4 flex flex-col justify-between hover:border-amber-500/50 transition-colors">
                <div class="space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="px-3 py-1 text-xs font-bold rounded-full bg-amber-500 text-slate-950 flex items-center gap-1.5 shadow-sm">
                      <span class="w-2 h-2 rounded-full bg-slate-950"></span>
                      2. Compile-Time Safety
                    </span>
                    <span class="text-[11px] font-mono text-amber-300 font-semibold bg-amber-950/80 px-2.5 py-0.5 rounded-full border border-amber-800">
                      IDE & CI Guardrail
                    </span>
                  </div>
                  <div class="font-mono text-sm font-bold text-white">&#64;ngx-di-inspector/eslint-plugin</div>
                  <p class="text-xs text-slate-300 leading-relaxed">
                    ESLint static analysis rule <code class="font-mono text-amber-200">no-unintentional-shadowing</code> that catches accidental Component and Route providers before commit.
                  </p>
                </div>

                <!-- Install & Snippet -->
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between gap-2 bg-slate-950 rounded-xl px-3.5 py-2.5 font-mono text-xs text-slate-200 border border-slate-800 overflow-hidden">
                    <span class="text-amber-400 font-bold">$</span>
                    <span class="truncate">pnpm add -D &#64;ngx-di-inspector/eslint-plugin</span>
                    <button
                      type="button"
                      (click)="copyEslintCommand()"
                      class="px-2.5 py-1 rounded-lg bg-amber-600/30 hover:bg-amber-600 text-amber-200 hover:text-white border border-amber-500/40 text-[11px] font-sans font-semibold transition-all shrink-0 ml-1 cursor-pointer"
                    >
                      {{ copiedEslint() ? '✓ Copied' : 'Copy' }}
                    </button>
                  </div>

                  <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-1 overflow-x-auto">
                    <div class="text-slate-500 text-[10px] border-b border-slate-800/80 pb-1 mb-1 flex items-center justify-between">
                      <span>eslint.config.js (Flat Config)</span>
                      <span class="text-amber-400 font-bold">ESLint 9+</span>
                    </div>
                    <div><span class="text-purple-400">import</span> ngxDiPlugin <span class="text-purple-400">from</span> <span class="text-amber-300 font-bold">'&#64;ngx-di-inspector/eslint-plugin'</span>;</div>
                    <div class="text-slate-400"><span class="text-purple-400">export default</span> [ngxDiPlugin.configs[<span class="text-emerald-300">'flat/recommended'</span>]];</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Live HUD Callout with Arrow -->
            <div class="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-slate-900 to-purple-950/40 border border-indigo-500/30 flex items-center justify-between gap-3 text-xs shadow-lg">
              <div class="flex items-center gap-3">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0"></span>
                <span class="text-slate-200 text-xs sm:text-sm">
                  <strong class="text-white font-bold">Experience the Runtime DevTool live on this site:</strong> Click the <span class="text-indigo-300 font-mono font-bold">DI Inspector</span> badge in the bottom-right corner &darr;
                </span>
              </div>
              <span class="hidden sm:inline-block text-[11px] font-mono bg-slate-900 px-3 py-1 rounded-lg border border-slate-700 text-slate-300 shrink-0">
                Ctrl+Shift+D
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Core Value Pillar: Runtime Discovery & Hierarchy Explorer -->
      <section class="space-y-12">
        <div class="text-center max-w-3xl mx-auto space-y-3">
          <p class="text-xs font-bold uppercase tracking-wider text-indigo-400">Runtime Telemetry</p>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white">
            Complete Visibility Into Every Active Injector
          </h2>
          <p class="text-slate-400 text-sm sm:text-base">
            Angular's DI hierarchy can become opaque in large modular applications. The Dev HUD gives you an instant, searchable tree of every token, service, and instance across your application lifecycle.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div class="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3">
            <div class="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-sm">
              1
            </div>
            <h3 class="text-base font-bold text-white">Environment & Root Injectors</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              Track all application-wide singletons configured via <code class="text-indigo-300 font-mono">provideIn: 'root'</code> or <code class="text-indigo-300 font-mono">bootstrapApplication()</code>.
            </p>
          </div>

          <div class="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3">
            <div class="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-sm">
              2
            </div>
            <h3 class="text-base font-bold text-white">Route Branch Scopes</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              Inspect lazy-loaded route providers configured in route definitions, verifying when feature branches instantiate their own scoped services.
            </p>
          </div>

          <div class="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3">
            <div class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm">
              3
            </div>
            <h3 class="text-base font-bold text-white">Component Node Injectors</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              See dynamic DOM component injectors created by <code class="text-emerald-300 font-mono">&#64;Component({{ '{' }} providers {{ '}' }})</code>, mapping parent-to-child instance lineages.
            </p>
          </div>
        </div>
      </section>

      <!-- 3. Feature Section: Accidental Shadowing vs Intentional Scoping (Side-by-Side) -->
      <section class="space-y-12">
        <div class="text-center max-w-3xl mx-auto space-y-3">
          <p class="text-xs font-bold uppercase tracking-wider text-rose-400">Accidental Shadow Detection</p>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white">
            Catch Accidental Re-Provisioning in Child Injectors
          </h2>
          <p class="text-slate-400 text-sm sm:text-base">
            Accidentally re-providing a root singleton in a component creates a disconnected instance. <code class="text-rose-300 font-mono">ngx-di-inspector</code> immediately flags these anomalies.
          </p>
        </div>

        <div class="grid lg:grid-cols-2 gap-8">
          <!-- Card 1: Accidental Shadow -->
          <div class="rounded-2xl border border-rose-900/40 bg-slate-900/40 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  ❌ The Accident
                </span>
                <span class="text-xs text-slate-500 font-mono">ProfileComponent.ts</span>
              </div>
              <h3 class="text-xl font-bold text-white">Accidental Root Shadowing</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Adding <code class="text-rose-300 font-mono">providers: [AuthService]</code> in component metadata creates an unintended second instance. The view disconnects from the global session.
              </p>

              <!-- Code Box -->
              <div class="rounded-xl border border-slate-800 bg-[#0d1117] p-4 font-mono text-xs text-slate-300 space-y-1 overflow-x-auto">
                <span class="text-slate-500">&#64;Component({{ '{' }}</span><br/>
                &nbsp;&nbsp;selector: 'app-profile',<br/>
                &nbsp;&nbsp;<span class="text-rose-400 font-bold bg-rose-950/40 px-1 py-0.5 rounded">providers: [AuthService], // ❌ Accidental Duplicate!</span><br/>
                <span class="text-slate-500">{{ '}' }})</span>
              </div>
            </div>

            <a
              routerLink="/profile"
              class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-lg shadow-rose-950/50"
            >
              <span>Test Accidental Shadow Scenario</span>
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>

          <!-- Card 2: Intentional Scoping -->
          <div class="rounded-2xl border border-emerald-900/40 bg-slate-900/40 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  ✓ The Solution
                </span>
                <span class="text-xs text-slate-500 font-mono">WidgetsComponent.ts</span>
              </div>
              <h3 class="text-xl font-bold text-white">Explicit Intent with provideShadowed()</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                When you genuinely need an isolated child instance (e.g. a widget-scoped logger), wrap it with <code class="text-emerald-300 font-mono">provideShadowed()</code> to document the rationale and suppress warnings.
              </p>

              <!-- Code Box -->
              <div class="rounded-xl border border-slate-800 bg-[#0d1117] p-4 font-mono text-xs text-slate-300 space-y-1 overflow-x-auto">
                <span class="text-slate-500">&#64;Component({{ '{' }}</span><br/>
                &nbsp;&nbsp;selector: 'app-widgets',<br/>
                &nbsp;&nbsp;<span class="text-emerald-400 font-bold bg-emerald-950/40 px-1 py-0.5 rounded">providers: [provideShadowed(LoggerService, {{ '{' }} reason: '...' {{ '}' }})]</span><br/>
                <span class="text-slate-500">{{ '}' }})</span>
              </div>
            </div>

            <a
              routerLink="/widgets"
              class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-lg shadow-emerald-950/50"
            >
              <span>Test Intentional Scope Scenario</span>
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </section>

      <!-- 4. Compile-Time Guardrails: ESLint Static Analysis Plugin -->
      <section class="rounded-3xl border-2 border-amber-500/40 bg-gradient-to-b from-amber-950/30 via-slate-900/80 to-slate-950 p-8 sm:p-12 space-y-10 shadow-2xl">
        <div class="max-w-3xl space-y-3">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold">
            <svg class="w-4 h-4 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
            <span>Compile-Time Team Guardrails & IDE Safety</span>
          </div>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Catch Accidental Shadows <span class="bg-gradient-to-r from-amber-300 via-orange-300 to-amber-500 bg-clip-text text-transparent">Right in Your Editor & CI</span>
          </h2>
          <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
            The <code class="text-amber-300 font-mono font-bold">&#64;ngx-di-inspector/eslint-plugin</code> statically analyzes your TypeScript AST. The moment a developer accidentally puts a root service into <code class="text-amber-200 font-mono">&#64;Component({{ '{' }} providers {{ '}' }})</code> or a route definition, VS Code and WebStorm light up with instant warnings and 1-click automated fixes.
          </p>
        </div>

        <!-- Featured IDE In-Editor Experience -->
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
              <span>🖥️ In-Editor Developer Experience</span>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">VS Code &bull; WebStorm</span>
            </span>
            <span class="text-xs text-slate-400 font-mono hidden sm:inline">Rule: &#64;ngx-di-inspector/no-unintentional-shadowing</span>
          </div>

          <!-- IDE Window Wrapper -->
          <div class="rounded-2xl border border-slate-700/80 bg-[#1e1e1e] overflow-hidden shadow-2xl">
            <!-- IDE Title Bar -->
            <div class="flex items-center justify-between px-4 py-2.5 bg-[#252526] border-b border-[#333333] text-xs text-slate-400">
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
                <span class="w-3 h-3 rounded-full bg-[#ffbd2e]"></span>
                <span class="w-3 h-3 rounded-full bg-[#27c93f]"></span>
                <span class="ml-2 font-mono text-[11px] text-slate-300">src/app/routes/profile/profile.component.ts</span>
              </div>
              <span class="text-[10px] font-mono text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/80">ESLint Diagnostic</span>
            </div>

            <!-- Screenshot / In-Editor View -->
            <div class="relative bg-[#181818] p-2 sm:p-4 overflow-hidden">
              <img
                src="/assets/vscode-eslint-preview.png"
                alt="VS Code in-editor ESLint warning for @ngx-di-inspector/no-unintentional-shadowing"
                class="rounded-xl border border-slate-800 w-full object-cover shadow-2xl hover:scale-[1.01] transition-transform"
              />
            </div>
          </div>
        </div>

        <!-- 3-Pillar Capability Grid -->
        <div class="grid md:grid-cols-3 gap-6">
          <!-- Pillar 1: Automated 1-Click Fixes -->
          <div class="p-6 rounded-2xl bg-slate-900/60 border border-amber-500/20 space-y-3">
            <div class="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-lg">
              ⚡
            </div>
            <h3 class="text-base font-bold text-white">1-Click Automated Quick Fixes</h3>
            <p class="text-xs text-slate-300 leading-relaxed">
              Press <kbd class="px-1.5 py-0.5 bg-slate-800 text-amber-300 rounded font-mono text-[10px]">Ctrl+.</kbd> (or <kbd class="px-1.5 py-0.5 bg-slate-800 text-amber-300 rounded font-mono text-[10px]">Cmd+.</kbd>) in VS Code to automatically strip the redundant provider or wrap it in <code class="text-emerald-300 font-mono">provideShadowed()</code>.
            </p>
          </div>

          <!-- Pillar 2: Route & Component Scope Protection -->
          <div class="p-6 rounded-2xl bg-slate-900/60 border border-amber-500/20 space-y-3">
            <div class="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-lg">
              🛡️
            </div>
            <h3 class="text-base font-bold text-white">Component & Route Guarding</h3>
            <p class="text-xs text-slate-300 leading-relaxed">
              Guards against accidental singleton re-provisioning inside <code class="text-amber-200 font-mono">&#64;Component</code>, <code class="text-amber-200 font-mono">&#64;Directive</code>, and lazy <code class="text-amber-200 font-mono">app.routes.ts</code> route definitions.
            </p>
          </div>

          <!-- Pillar 3: CI/CD Build Gate -->
          <div class="p-6 rounded-2xl bg-slate-900/60 border border-amber-500/20 space-y-3">
            <div class="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-lg">
              🚫
            </div>
            <h3 class="text-base font-bold text-white">Block Faulty Pull Requests</h3>
            <p class="text-xs text-slate-300 leading-relaxed">
              Integrates directly with your continuous integration pipelines (<code class="text-amber-200 font-mono">pnpm lint</code> / GitHub Actions), failing the build before shadowing bugs reach staging.
            </p>
          </div>
        </div>

        <!-- Terminal Output & Setup Snippet Grid -->
        <div class="grid lg:grid-cols-2 gap-6">
          <!-- Terminal Linter Output -->
          <div class="rounded-2xl border border-slate-800 bg-[#0d1117] p-5 font-mono text-xs text-slate-300 space-y-2 flex flex-col justify-between">
            <div class="space-y-2">
              <div class="flex items-center justify-between text-slate-500 border-b border-slate-800 pb-2">
                <span>$ pnpm lint</span>
                <span class="text-amber-400">CI Build Gate</span>
              </div>
              <div class="text-amber-300 leading-relaxed pt-1">
                15:15 <span class="font-bold text-amber-400">warning</span> "AuthService" is an application singleton. Providing it directly in ProfileComponent.providers creates an accidental child shadow. If intentional, wrap with provideShadowed(AuthService, &#123; reason: "..." &#125;) or remove it <span class="text-slate-500">&#64;ngx-di-inspector/no-unintentional-shadowing</span>
              </div>
            </div>
            <div class="text-slate-500 pt-3 border-t border-slate-800/80">✖ 1 problem (0 errors, 1 warning)</div>
          </div>

          <!-- 3-Line ESLint Setup Snippet -->
          <div class="rounded-2xl border border-slate-800 bg-[#0d1117] p-5 font-mono text-xs text-slate-300 space-y-3 flex flex-col justify-between">
            <div class="space-y-2">
              <div class="flex items-center justify-between text-slate-500 border-b border-slate-800 pb-2">
                <span>eslint.config.js</span>
                <span class="text-emerald-400">Flat Config Ready</span>
              </div>
              <div class="text-slate-300 space-y-1 overflow-x-auto text-[11px] leading-relaxed">
                <div><span class="text-purple-400">import</span> ngxDiPlugin <span class="text-purple-400">from</span> <span class="text-amber-300 font-bold">'&#64;ngx-di-inspector/eslint-plugin'</span>;</div>
                <div class="pt-1"><span class="text-purple-400">export default</span> [</div>
                <div>&nbsp;&nbsp;...angularConfigs,</div>
                <div>&nbsp;&nbsp;<span class="text-amber-300 font-bold bg-amber-950/40 px-2 py-0.5 rounded">ngxDiPlugin.configs['flat/recommended'],</span></div>
                <div>];</div>
              </div>
            </div>
            <div class="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800/80 font-sans">
              <span>Also supports legacy <code class="font-mono text-slate-300">.eslintrc.json</code></span>
              <a routerLink="/docs" class="text-amber-300 hover:text-white font-semibold flex items-center gap-1">
                <span>View Rule Options</span> &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Monorepo Ecosystem Packages Grid -->
      <section class="space-y-8">
        <div class="text-center max-w-2xl mx-auto space-y-2">
          <p class="text-xs font-bold uppercase tracking-wider text-purple-400">Modular Architecture</p>
          <h2 class="text-3xl font-extrabold text-white">Two Focused Packages. Complete DI Safety.</h2>
        </div>

        <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <!-- Core -->
          <div class="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 flex flex-col justify-between space-y-6">
            <div class="space-y-3">
              <div class="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-mono font-bold">
                01
              </div>
              <h3 class="text-xl font-bold text-white">&#64;ngx-di-inspector/core</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Runtime DI interceptor, interactive Dev HUD overlay drawer, <code class="text-indigo-300 font-mono">provideShadowed()</code> helper, and telemetry registry with 0-byte production tree-shaking.
              </p>
            </div>
            <div class="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-indigo-300">
              <span class="font-mono">v0.1.0</span>
              <a href="https://github.com/jakeweidokal/ngx-di-inspector/tree/main/packages/core" target="_blank" rel="noopener noreferrer" class="hover:text-white flex items-center gap-1 font-semibold">
                <span>View Source</span> &rarr;
              </a>
            </div>
          </div>

          <!-- ESLint Plugin -->
          <div class="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 flex flex-col justify-between space-y-6">
            <div class="space-y-3">
              <div class="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono font-bold">
                02
              </div>
              <h3 class="text-xl font-bold text-white">&#64;ngx-di-inspector/eslint-plugin</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Compile-time static analysis with <code class="text-emerald-300 font-mono">no-unintentional-shadowing</code> rule guarding Component and Route providers with 1-click IDE automated quick-fixes.
              </p>
            </div>
            <div class="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-emerald-300">
              <span class="font-mono">v0.1.0</span>
              <a href="https://github.com/jakeweidokal/ngx-di-inspector/tree/main/packages/eslint-plugin" target="_blank" rel="noopener noreferrer" class="hover:text-white flex items-center gap-1 font-semibold">
                <span>View Source</span> &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Quick Start in 60 Seconds (Tabbed Config Snippet) -->
      <section class="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/80 to-slate-950 p-8 sm:p-12 space-y-8">
        <div class="max-w-2xl space-y-2">
          <p class="text-xs font-bold uppercase tracking-wider text-indigo-400">Zero-Config Setup</p>
          <h2 class="text-3xl font-extrabold text-white">Up and Running in 60 Seconds</h2>
          <p class="text-xs sm:text-sm text-slate-400">
            No modifications to <code class="font-mono text-slate-300">AppComponent</code> or root templates required. Add one line to <code class="font-mono text-slate-300">app.config.ts</code>:
          </p>
        </div>

        <div class="rounded-2xl border border-slate-800 bg-[#0d1117] overflow-hidden shadow-2xl font-mono text-xs">
          <div class="flex items-center justify-between px-4 py-3 bg-slate-900/60 border-b border-slate-800">
            <span class="text-xs text-slate-400">src/app/app.config.ts</span>
            <span class="text-[10px] text-indigo-400 font-mono">Angular 18+</span>
          </div>
          <pre class="p-5 text-slate-300 overflow-x-auto leading-relaxed"><code><span class="text-purple-400">import</span> {{ '{' }} ApplicationConfig {{ '}' }} <span class="text-purple-400">from</span> <span class="text-emerald-300">'&#64;angular/core'</span>;
<span class="text-purple-400">import</span> {{ '{' }} provideRouter {{ '}' }} <span class="text-purple-400">from</span> <span class="text-emerald-300">'&#64;angular/router'</span>;
<span class="text-purple-400">import</span> {{ '{' }} <span class="text-indigo-300 font-bold">provideDiInspector</span> {{ '}' }} <span class="text-purple-400">from</span> <span class="text-emerald-300">'&#64;ngx-di-inspector/core'</span>;
<span class="text-purple-400">import</span> {{ '{' }} routes {{ '}' }} <span class="text-purple-400">from</span> <span class="text-emerald-300">'./app.routes'</span>;

<span class="text-purple-400">export const</span> <span class="text-blue-300">appConfig</span>: ApplicationConfig = {{ '{' }}
  providers: [
    provideRouter(routes),
    <span class="text-indigo-300 font-bold bg-indigo-950/40 px-2 py-0.5 rounded">provideDiInspector({{ '{' }} hotkey: 'ctrl+shift+d', floatingPill: true {{ '}' }})</span>,
  ],
{{ '}' }};</code></pre>
        </div>
      </section>
    </div>
  `,
})
export class HomeComponent {
  readonly auth = inject(AuthService);
  readonly logger = inject(LoggerService);
  readonly copiedRuntime = signal(false);
  readonly copiedEslint = signal(false);

  copyRuntimeCommand(): void {
    navigator.clipboard.writeText('pnpm add -D @ngx-di-inspector/core');
    this.copiedRuntime.set(true);
    setTimeout(() => this.copiedRuntime.set(false), 2000);
  }

  copyEslintCommand(): void {
    navigator.clipboard.writeText('pnpm add -D @ngx-di-inspector/eslint-plugin');
    this.copiedEslint.set(true);
    setTimeout(() => this.copiedEslint.set(false), 2000);
  }
}
