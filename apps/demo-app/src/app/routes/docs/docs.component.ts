import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface DocSection {
  id: string;
  title: string;
  category: string;
}

@Component({
  selector: 'app-docs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-7xl mx-auto py-2">
      <div class="grid lg:grid-cols-12 gap-8 items-start">
        <!-- 1. Left Sidebar Navigation (Analog.js / Angular.dev style) -->
        <aside class="lg:col-span-3 sticky top-24 space-y-6 bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80 backdrop-blur-md">
          <div class="flex items-center justify-between pb-3 border-b border-slate-800">
            <span class="text-xs font-extrabold uppercase tracking-wider text-indigo-400">Documentation</span>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">v0.1.0</span>
          </div>

          <nav class="space-y-6 text-xs">
            <!-- Category: Getting Started -->
            <div class="space-y-1.5">
              <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-2">Getting Started</p>
              <button
                type="button"
                (click)="setSection('introduction')"
                [ngClass]="activeSection() === 'introduction' ? 'bg-indigo-600/20 text-indigo-300 font-bold border-indigo-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-900/60 border-transparent'"
                class="w-full text-left px-2.5 py-1.5 rounded-lg border transition-all flex items-center justify-between"
              >
                <span>Introduction</span>
              </button>
              <button
                type="button"
                (click)="setSection('quickstart')"
                [ngClass]="activeSection() === 'quickstart' ? 'bg-indigo-600/20 text-indigo-300 font-bold border-indigo-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-900/60 border-transparent'"
                class="w-full text-left px-2.5 py-1.5 rounded-lg border transition-all flex items-center justify-between"
              >
                <span>Quick Start</span>
              </button>
              <button
                type="button"
                (click)="setSection('configuration')"
                [ngClass]="activeSection() === 'configuration' ? 'bg-indigo-600/20 text-indigo-300 font-bold border-indigo-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-900/60 border-transparent'"
                class="w-full text-left px-2.5 py-1.5 rounded-lg border transition-all flex items-center justify-between"
              >
                <span>Configuration Options</span>
              </button>
            </div>

            <!-- Category: Runtime Telemetry -->
            <div class="space-y-1.5">
              <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-2">Runtime Telemetry</p>
              <button
                type="button"
                (click)="setSection('injector-hierarchy')"
                [ngClass]="activeSection() === 'injector-hierarchy' ? 'bg-indigo-600/20 text-indigo-300 font-bold border-indigo-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-900/60 border-transparent'"
                class="w-full text-left px-2.5 py-1.5 rounded-lg border transition-all flex items-center justify-between"
              >
                <span>Injector Hierarchies</span>
              </button>
              <button
                type="button"
                (click)="setSection('dev-hud')"
                [ngClass]="activeSection() === 'dev-hud' ? 'bg-indigo-600/20 text-indigo-300 font-bold border-indigo-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-900/60 border-transparent'"
                class="w-full text-left px-2.5 py-1.5 rounded-lg border transition-all flex items-center justify-between"
              >
                <span>Dev HUD Drawer</span>
              </button>
              <button
                type="button"
                (click)="setSection('accidental-shadows')"
                [ngClass]="activeSection() === 'accidental-shadows' ? 'bg-indigo-600/20 text-indigo-300 font-bold border-indigo-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-900/60 border-transparent'"
                class="w-full text-left px-2.5 py-1.5 rounded-lg border transition-all flex items-center justify-between"
              >
                <span>Accidental Shadowing</span>
              </button>
            </div>

            <!-- Category: Intentional Scoping -->
            <div class="space-y-1.5">
              <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-2">Scoping APIs</p>
              <button
                type="button"
                (click)="setSection('provide-shadowed')"
                [ngClass]="activeSection() === 'provide-shadowed' ? 'bg-indigo-600/20 text-indigo-300 font-bold border-indigo-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-900/60 border-transparent'"
                class="w-full text-left px-2.5 py-1.5 rounded-lg border transition-all flex items-center justify-between"
              >
                <span>provideShadowed()</span>
              </button>
            </div>

            <!-- Category: Compile-Time Safety -->
            <div class="space-y-1.5">
              <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-2">Compile-Time Safety</p>
              <button
                type="button"
                (click)="setSection('eslint-plugin')"
                [ngClass]="activeSection() === 'eslint-plugin' ? 'bg-indigo-600/20 text-indigo-300 font-bold border-indigo-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-900/60 border-transparent'"
                class="w-full text-left px-2.5 py-1.5 rounded-lg border transition-all flex items-center justify-between"
              >
                <span>ESLint Plugin & Rules</span>
              </button>
              <button
                type="button"
                (click)="setSection('route-guardrails')"
                [ngClass]="activeSection() === 'route-guardrails' ? 'bg-indigo-600/20 text-indigo-300 font-bold border-indigo-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-900/60 border-transparent'"
                class="w-full text-left px-2.5 py-1.5 rounded-lg border transition-all flex items-center justify-between"
              >
                <span>Route & Component Safety</span>
              </button>
            </div>

            <!-- Category: Reference -->
            <div class="space-y-1.5">
              <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-2">Reference</p>
              <button
                type="button"
                (click)="setSection('packages')"
                [ngClass]="activeSection() === 'packages' ? 'bg-indigo-600/20 text-indigo-300 font-bold border-indigo-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-900/60 border-transparent'"
                class="w-full text-left px-2.5 py-1.5 rounded-lg border transition-all flex items-center justify-between"
              >
                <span>Packages & APIs</span>
              </button>
              <button
                type="button"
                (click)="setSection('faq')"
                [ngClass]="activeSection() === 'faq' ? 'bg-indigo-600/20 text-indigo-300 font-bold border-indigo-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-900/60 border-transparent'"
                class="w-full text-left px-2.5 py-1.5 rounded-lg border transition-all flex items-center justify-between"
              >
                <span>FAQ & Tree-Shaking</span>
              </button>
            </div>
          </nav>
        </aside>

        <!-- 2. Main Documentation Content Area -->
        <main class="lg:col-span-9 space-y-10 bg-slate-900/40 p-6 sm:p-10 rounded-3xl border border-slate-800">
          
          <!-- SECTION 1: Introduction -->
          @if (activeSection() === 'introduction') {
            <article class="space-y-6">
              <div class="space-y-2 border-b border-slate-800 pb-6">
                <span class="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-wider">Getting Started</span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-white">Introduction</h1>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                  <strong class="text-white">ngx-di-inspector</strong> is a comprehensive developer toolset for Angular 18+ that provides complete runtime visibility into Dependency Injection hierarchies and enforces compile-time safety across engineering teams.
                </p>
              </div>

              <div class="space-y-4 text-sm text-slate-300 leading-relaxed">
                <h2 class="text-xl font-bold text-white">The Problem: Silent Dependency Shadowing</h2>
                <p>
                  Angular's Dependency Injection system is powerful and hierarchical. However, as applications scale and multiple engineers contribute:
                </p>
                <ul class="list-disc list-inside space-y-2 pl-2 text-slate-400">
                  <li><strong class="text-white">Accidental Re-Provisioning:</strong> A developer might unintentionally add a singleton service like <code class="text-rose-300 font-mono">&#64;Component({{ '{' }} providers: [AuthService] {{ '}' }})</code> or inside a route definition <code class="text-rose-300 font-mono">{{ '{' }} path: 'feature', providers: [AuthService] {{ '}' }}</code>.</li>
                  <li><strong class="text-white">Opaque Injector Tree:</strong> Angular creates a brand-new child instance in that injector branch without throwing errors, causing state decoupling and mysterious bugs.</li>
                  <li><strong class="text-white">Review Blindspots:</strong> Because Angular resolves DI cleanly by design, accidental shadows are rarely caught during code reviews.</li>
                </ul>

                <div class="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 space-y-2 text-xs">
                  <span class="font-bold text-indigo-300 flex items-center gap-1.5">
                    💡 Complete Lifecycle Solution
                  </span>
                  <p class="text-indigo-200/90 leading-relaxed">
                    <strong>ngx-di-inspector</strong> combines a <strong>Runtime Telemetry Engine & Dev HUD</strong> (to explore live instances in your browser) with an <strong>ESLint Static Analysis Plugin</strong> (to catch accidental shadows before code is even committed).
                  </p>
                </div>
              </div>
            </article>
          }

          <!-- SECTION 2: Quick Start -->
          @if (activeSection() === 'quickstart') {
            <article class="space-y-6">
              <div class="space-y-2 border-b border-slate-800 pb-6">
                <span class="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-wider">Getting Started</span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-white">Quick Start</h1>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Get full DI telemetry and runtime HUD inspection in under 60 seconds with zero modifications to your component templates.
                </p>
              </div>

              <!-- Step 1 -->
              <div class="space-y-3">
                <h2 class="text-lg font-bold text-white flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">1</span>
                  Install Dependencies
                </h2>
                <div class="rounded-xl border border-slate-800 bg-[#0d1117] p-4 font-mono text-xs text-slate-300 overflow-x-auto">
                  <span class="text-slate-500"># Using pnpm</span><br/>
                  pnpm add -D &#64;ngx-di-inspector/core &#64;ngx-di-inspector/eslint-plugin<br/><br/>
                  <span class="text-slate-500"># Using npm</span><br/>
                  npm install -D &#64;ngx-di-inspector/core &#64;ngx-di-inspector/eslint-plugin
                </div>
              </div>

              <!-- Step 2 -->
              <div class="space-y-3">
                <h2 class="text-lg font-bold text-white flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">2</span>
                  Add to <code class="text-indigo-300 font-mono">app.config.ts</code>
                </h2>
                <p class="text-xs text-slate-400">
                  Add <code class="text-indigo-300 font-mono">provideDiInspector()</code> to your root application configuration providers:
                </p>
                <div class="rounded-xl border border-slate-800 bg-[#0d1117] p-4 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
                  <span class="text-purple-400">import</span> {{ '{' }} ApplicationConfig {{ '}' }} <span class="text-purple-400">from</span> <span class="text-emerald-300">'&#64;angular/core'</span>;<br/>
                  <span class="text-purple-400">import</span> {{ '{' }} provideRouter {{ '}' }} <span class="text-purple-400">from</span> <span class="text-emerald-300">'&#64;angular/router'</span>;<br/>
                  <span class="text-purple-400">import</span> {{ '{' }} <span class="text-indigo-300 font-bold">provideDiInspector</span> {{ '}' }} <span class="text-purple-400">from</span> <span class="text-emerald-300">'&#64;ngx-di-inspector/core'</span>;<br/>
                  <span class="text-purple-400">import</span> {{ '{' }} routes {{ '}' }} <span class="text-purple-400">from</span> <span class="text-emerald-300">'./app.routes'</span>;<br/><br/>
                  <span class="text-purple-400">export const</span> <span class="text-blue-300">appConfig</span>: ApplicationConfig = {{ '{' }}<br/>
                  &nbsp;&nbsp;providers: [<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;provideRouter(routes),<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;<span class="text-indigo-300 font-bold bg-indigo-950/60 px-2 py-0.5 rounded">provideDiInspector()</span>,<br/>
                  &nbsp;&nbsp;],<br/>
                  {{ '}' }};
                </div>
              </div>

              <!-- Step 3 -->
              <div class="space-y-3">
                <h2 class="text-lg font-bold text-white flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">3</span>
                  Open the HUD in Development
                </h2>
                <p class="text-xs text-slate-300">
                  Run your app with <code class="text-indigo-300 font-mono">ng serve</code> or <code class="text-indigo-300 font-mono">pnpm dev</code>. Click the floating badge in the bottom-right corner or press <kbd class="px-2 py-0.5 rounded bg-slate-800 font-mono text-slate-200 border border-slate-700">Ctrl+Shift+D</kbd>!
                </p>
              </div>
            </article>
          }

          <!-- SECTION 3: Configuration Options -->
          @if (activeSection() === 'configuration') {
            <article class="space-y-6">
              <div class="space-y-2 border-b border-slate-800 pb-6">
                <span class="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-wider">Getting Started</span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-white">Configuration Options</h1>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Customize the hotkey shortcut, floating badge visibility, and instance registry filtering.
                </p>
              </div>

              <div class="rounded-xl border border-slate-800 bg-[#0d1117] p-4 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
                provideDiInspector({{ '{' }}<br/>
                &nbsp;&nbsp;<span class="text-slate-500">// Shortcut key combination (default: 'ctrl+shift+d')</span><br/>
                &nbsp;&nbsp;hotkey: <span class="text-emerald-300">'ctrl+shift+d'</span>,<br/><br/>
                &nbsp;&nbsp;<span class="text-slate-500">// Show bottom-right floating pill trigger badge (default: true)</span><br/>
                &nbsp;&nbsp;floatingPill: <span class="text-purple-400">true</span>,<br/><br/>
                &nbsp;&nbsp;<span class="text-slate-500">// Auto-mount standalone HUD in DOM (default: true in development)</span><br/>
                &nbsp;&nbsp;mountHud: <span class="text-purple-400">true</span>,<br/>
                {{ '}' }})
              </div>

              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr class="border-b border-slate-800 text-slate-400 font-mono">
                      <th class="py-2.5 px-3">Option</th>
                      <th class="py-2.5 px-3">Type</th>
                      <th class="py-2.5 px-3">Default</th>
                      <th class="py-2.5 px-3">Description</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-800/60 text-slate-300">
                    <tr>
                      <td class="py-2.5 px-3 font-mono text-indigo-300">hotkey</td>
                      <td class="py-2.5 px-3 font-mono text-slate-400">string</td>
                      <td class="py-2.5 px-3 font-mono">'ctrl+shift+d'</td>
                      <td class="py-2.5 px-3">Keyboard shortcut to toggle the Dev HUD drawer anywhere in the app.</td>
                    </tr>
                    <tr>
                      <td class="py-2.5 px-3 font-mono text-indigo-300">floatingPill</td>
                      <td class="py-2.5 px-3 font-mono text-slate-400">boolean</td>
                      <td class="py-2.5 px-3 font-mono">true</td>
                      <td class="py-2.5 px-3">Displays a non-intrusive pill badge at bottom-right with real-time anomaly indicator.</td>
                    </tr>
                    <tr>
                      <td class="py-2.5 px-3 font-mono text-indigo-300">mountHud</td>
                      <td class="py-2.5 px-3 font-mono text-slate-400">boolean</td>
                      <td class="py-2.5 px-3 font-mono">true</td>
                      <td class="py-2.5 px-3">Whether to dynamically attach the HUD overlay to the document body.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </article>
          }

          <!-- SECTION 4: Injector Hierarchy -->
          @if (activeSection() === 'injector-hierarchy') {
            <article class="space-y-6">
              <div class="space-y-2 border-b border-slate-800 pb-6">
                <span class="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-wider">Runtime Telemetry</span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-white">Angular Injector Hierarchies</h1>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Understanding how Angular constructs and resolves providers across the multi-tier injector tree.
                </p>
              </div>

              <div class="space-y-4 text-sm text-slate-300 leading-relaxed">
                <div class="grid md:grid-cols-2 gap-4 text-xs">
                  <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <h3 class="font-bold text-indigo-300">1. Environment / Root Injectors</h3>
                    <p class="text-slate-400 leading-relaxed">
                      Application-wide singletons configured via <code class="text-indigo-300 font-mono">&#64;Injectable({{ '{' }} providedIn: 'root' {{ '}' }})</code> or <code class="text-indigo-300 font-mono">bootstrapApplication()</code>. There is only 1 active instance across the entire application lifecycle.
                    </p>
                  </div>

                  <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <h3 class="font-bold text-purple-300">2. Route Branch Injectors</h3>
                    <p class="text-slate-400 leading-relaxed">
                      Scoped to a specific route branch. Providers defined in <code class="text-purple-300 font-mono">{{ '{' }} path: 'feature', providers: [...] {{ '}' }}</code> create instances shared exclusively across that route branch and its child routes.
                    </p>
                  </div>

                  <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 md:col-span-2">
                    <h3 class="font-bold text-emerald-300">3. Component Node Injectors</h3>
                    <p class="text-slate-400 leading-relaxed">
                      DOM-bound injectors created whenever a component specifies <code class="text-emerald-300 font-mono">&#64;Component({{ '{' }} providers: [...] {{ '}' }})</code>. Every rendered instance of the component instantiates a private, isolated copy of the service.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          }

          <!-- SECTION 5: Dev HUD Drawer -->
          @if (activeSection() === 'dev-hud') {
            <article class="space-y-6">
              <div class="space-y-2 border-b border-slate-800 pb-6">
                <span class="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-wider">Runtime Telemetry</span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-white">Dev HUD Drawer</h1>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                  The dockable developer HUD provides an interactive, search-enabled dashboard to explore runtime provider state.
                </p>
              </div>

              <div class="space-y-4 text-xs text-slate-300">
                <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <h3 class="font-bold text-white text-sm">Key HUD Capabilities:</h3>
                  <ul class="list-disc list-inside space-y-1.5 text-slate-400">
                    <li><strong class="text-white">Dual-Tree Hierarchy Explorer:</strong> View Environment Injectors and Component Node Injectors side-by-side.</li>
                    <li><strong class="text-white">Instance Counter:</strong> Spot how many active copies of each service exist in memory.</li>
                    <li><strong class="text-white">Anomaly Badges:</strong> Red visual indicators flag accidental duplicates immediately.</li>
                    <li><strong class="text-white">Search & Filter:</strong> Instantly filter through tokens and services as your application navigates.</li>
                  </ul>
                </div>
              </div>
            </article>
          }

          <!-- SECTION 6: Accidental Shadowing -->
          @if (activeSection() === 'accidental-shadows') {
            <article class="space-y-6">
              <div class="space-y-2 border-b border-slate-800 pb-6">
                <span class="text-xs font-mono font-semibold text-rose-400 uppercase tracking-wider">Runtime Telemetry</span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-white">Accidental Shadow Detection</h1>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                  How ngx-di-inspector detects when root singletons are unintentionally re-instantiated in child injectors.
                </p>
              </div>

              <div class="space-y-4 text-xs text-slate-300 leading-relaxed">
                <p>
                  When a service has <code class="text-indigo-300 font-mono">&#64;Injectable({{ '{' }} providedIn: 'root' {{ '}' }})</code>, Angular intends for it to be a singleton. If a component declares:
                </p>
                <div class="rounded-xl border border-rose-900/50 bg-[#0d1117] p-4 font-mono text-xs text-slate-300">
                  &#64;Component({{ '{' }}<br/>
                  &nbsp;&nbsp;selector: 'app-user-profile',<br/>
                  &nbsp;&nbsp;<span class="text-rose-400 font-bold">providers: [AuthService], // ❌ Accidental duplicate created!</span><br/>
                  {{ '}' }})
                </div>
                <p class="text-slate-400">
                  Angular creates a second <code class="text-rose-300 font-mono">AuthService</code> inside this component's NodeInjector. Changes made inside this component won't reflect anywhere else in the application.
                </p>
              </div>
            </article>
          }

          <!-- SECTION 7: provideShadowed -->
          @if (activeSection() === 'provide-shadowed') {
            <article class="space-y-6">
              <div class="space-y-2 border-b border-slate-800 pb-6">
                <span class="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider">Scoping APIs</span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-white">provideShadowed()</h1>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                  The standard Angular helper to declare and document intentional child instances with zero production overhead.
                </p>
              </div>

              <div class="space-y-4 text-xs text-slate-300 leading-relaxed">
                <h2 class="text-base font-bold text-white">API Usage</h2>
                <div class="rounded-xl border border-slate-800 bg-[#0d1117] p-4 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
                  <span class="text-purple-400">import</span> {{ '{' }} provideShadowed {{ '}' }} <span class="text-purple-400">from</span> <span class="text-emerald-300">'&#64;ngx-di-inspector/core'</span>;<br/><br/>
                  &#64;Component({{ '{' }}<br/>
                  &nbsp;&nbsp;selector: 'app-widget-dashboard',<br/>
                  &nbsp;&nbsp;providers: [<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;<span class="text-emerald-300 font-bold">provideShadowed</span>(LoggerService, {{ '{' }}<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;reason: <span class="text-emerald-300">'Widget requires isolated logger with [WidgetDashboard] prefix'</span>,<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;{{ '}' }}),<br/>
                  &nbsp;&nbsp;],<br/>
                  {{ '}' }})
                </div>

                <div class="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 space-y-2 text-xs">
                  <span class="font-bold text-emerald-300">Why provideShadowed()?</span>
                  <ul class="list-disc list-inside space-y-1 text-emerald-200/90">
                    <li>Suppresses runtime anomaly warnings in the HUD drawer.</li>
                    <li>Documents architectural intent for your teammates.</li>
                    <li>Satisfies the <code class="font-mono text-emerald-100">&#64;ngx-di-inspector/eslint-plugin</code> linter rule automatically.</li>
                    <li>Tree-shakes to standard Angular providers with 0 overhead in production!</li>
                  </ul>
                </div>
              </div>
            </article>
          }

          <!-- SECTION 8: ESLint Plugin -->
          @if (activeSection() === 'eslint-plugin') {
            <article class="space-y-6">
              <div class="space-y-2 border-b border-slate-800 pb-6">
                <span class="text-xs font-mono font-semibold text-amber-400 uppercase tracking-wider">Compile-Time Safety</span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-white">ESLint Plugin & Rules</h1>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Catch accidental provider shadows during development and in CI before bad code ever reaches production.
                </p>
              </div>

              <!-- IDE Screenshot Preview -->
              <div class="rounded-2xl border border-slate-800 bg-[#1e1e1e] overflow-hidden shadow-2xl space-y-0">
                <div class="flex items-center justify-between px-4 py-2.5 bg-[#252526] border-b border-[#333333] text-xs text-slate-400">
                  <div class="flex items-center gap-2">
                    <span class="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
                    <span class="w-3 h-3 rounded-full bg-[#ffbd2e]"></span>
                    <span class="w-3 h-3 rounded-full bg-[#27c93f]"></span>
                    <span class="ml-2 font-mono text-[11px] text-slate-300">VS Code &bull; Live Squiggly & Quick Fix</span>
                  </div>
                  <span class="text-[10px] font-mono text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/80">&#64;ngx-di-inspector/no-unintentional-shadowing</span>
                </div>
                <div class="p-2 sm:p-4 bg-[#181818]">
                  <img
                    src="/assets/vscode-eslint-preview.png"
                    alt="VS Code in-editor ESLint warning for @ngx-di-inspector/no-unintentional-shadowing"
                    class="rounded-xl border border-slate-800 w-full object-cover shadow-2xl"
                  />
                </div>
              </div>

              <div class="space-y-4 text-xs text-slate-300 leading-relaxed">
                <h2 class="text-sm font-bold text-white">Modern Flat Config (<code class="text-amber-300 font-mono">eslint.config.js</code>)</h2>
                <div class="rounded-xl border border-slate-800 bg-[#0d1117] p-4 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
                  <span class="text-purple-400">import</span> ngxDiPlugin <span class="text-purple-400">from</span> <span class="text-emerald-300">'&#64;ngx-di-inspector/eslint-plugin'</span>;<br/><br/>
                  <span class="text-purple-400">export default</span> [<br/>
                  &nbsp;&nbsp;ngxDiPlugin.configs[<span class="text-emerald-300">'flat/recommended'</span>],<br/>
                  &nbsp;&nbsp;<span class="text-slate-500">// ... your other configs</span><br/>
                  ];
                </div>

                <h2 class="text-sm font-bold text-white pt-2">Legacy Config (<code class="text-amber-300 font-mono">.eslintrc.json</code>)</h2>
                <div class="rounded-xl border border-slate-800 bg-[#0d1117] p-4 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
                  {{ '{' }}<br/>
                  &nbsp;&nbsp;<span class="text-indigo-300">"plugins"</span>: [<span class="text-emerald-300">"&#64;ngx-di-inspector"</span>],<br/>
                  &nbsp;&nbsp;<span class="text-indigo-300">"extends"</span>: [<span class="text-emerald-300">"plugin:&#64;ngx-di-inspector/recommended"</span>]<br/>
                  {{ '}' }}
                </div>
              </div>
            </article>
          }

          <!-- SECTION 9: Route & Component Safety -->
          @if (activeSection() === 'route-guardrails') {
            <article class="space-y-6">
              <div class="space-y-2 border-b border-slate-800 pb-6">
                <span class="text-xs font-mono font-semibold text-amber-400 uppercase tracking-wider">Compile-Time Safety</span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-white">Route & Component Guardrails</h1>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                  The ESLint rule validates both Component and Route provider arrays across your entire repository.
                </p>
              </div>

              <div class="space-y-4 text-xs text-slate-300 leading-relaxed">
                <h2 class="text-sm font-bold text-white">1. Route Provider Inspection</h2>
                <p class="text-slate-400">
                  If an engineer defines a route with a root service in <code class="font-mono text-slate-200">providers: [...]</code>:
                </p>
                <div class="rounded-xl border border-rose-900/50 bg-[#0d1117] p-4 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
                  <span class="text-purple-400">export const</span> routes: Routes = [<br/>
                  &nbsp;&nbsp;{{ '{' }}<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;path: <span class="text-emerald-300">'admin'</span>,<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;<span class="text-rose-400 font-bold">providers: [AdminAuthService], // ⚠️ ESLint Warning: Accidental Route Shadow</span><br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;loadComponent: () => <span class="text-purple-400">import</span>(<span class="text-emerald-300">'./admin'</span>),<br/>
                  &nbsp;&nbsp;{{ '}' }},<br/>
                  ];
                </div>

                <h2 class="text-sm font-bold text-white pt-2">2. 1-Click IDE Quick Fixes</h2>
                <p class="text-slate-400">
                  In VS Code and WebStorm, clicking the lightbulb suggestion automatically wraps the provider in <code class="font-mono text-emerald-300">provideShadowed()</code>:
                </p>
                <div class="rounded-xl border border-emerald-900/50 bg-[#0d1117] p-4 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
                  providers: [<br/>
                  &nbsp;&nbsp;<span class="text-emerald-300 font-bold">provideShadowed</span>(AdminAuthService, {{ '{' }} reason: <span class="text-emerald-300">'Intentional route-scoped instance'</span> {{ '}' }}),<br/>
                  ]
                </div>
              </div>
            </article>
          }

          <!-- SECTION 10: Packages & Reference -->
          @if (activeSection() === 'packages') {
            <article class="space-y-6">
              <div class="space-y-2 border-b border-slate-800 pb-6">
                <span class="text-xs font-mono font-semibold text-purple-400 uppercase tracking-wider">Reference</span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-white">Packages & APIs</h1>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Overview of all packages published under the <code class="text-indigo-300 font-mono">&#64;ngx-di-inspector</code> organization.
                </p>
              </div>

              <div class="space-y-4 text-xs text-slate-300">
                <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <h3 class="font-bold text-indigo-400 font-mono text-sm">&#64;ngx-di-inspector/core</h3>
                  <p class="text-slate-400">Runtime DI interceptor, interactive Dev HUD overlay drawer, <code class="text-indigo-300 font-mono">provideShadowed()</code> helper, <code class="text-indigo-300 font-mono">InstanceRegistry</code>, and anomaly detection engine.</p>
                </div>

                <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <h3 class="font-bold text-emerald-400 font-mono text-sm">&#64;ngx-di-inspector/eslint-plugin</h3>
                  <p class="text-slate-400">ESLint static analysis rule <code class="text-emerald-300 font-mono">no-unintentional-shadowing</code> for modern Flat Config and legacy ESLint setups guarding Component and Route providers.</p>
                </div>
              </div>
            </article>
          }

          <!-- SECTION 11: FAQ -->
          @if (activeSection() === 'faq') {
            <article class="space-y-6">
              <div class="space-y-2 border-b border-slate-800 pb-6">
                <span class="text-xs font-mono font-semibold text-purple-400 uppercase tracking-wider">Reference</span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-white">FAQ & Tree-Shaking</h1>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Frequently asked questions about performance, production builds, and best practices.
                </p>
              </div>

              <div class="space-y-4 text-xs text-slate-300 leading-relaxed">
                <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <h3 class="font-bold text-white text-sm">Does this add overhead to production builds?</h3>
                  <p class="text-slate-400">
                    <strong class="text-emerald-400">No.</strong> When <code class="font-mono text-slate-200">isDevMode() === false</code>, <code class="font-mono text-indigo-300">provideDiInspector()</code> returns an empty array <code class="font-mono text-slate-200">[]</code> and the overlay component is completely omitted from production bundles.
                  </p>
                </div>

                <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <h3 class="font-bold text-white text-sm">Does provideShadowed() change how Angular provides services?</h3>
                  <p class="text-slate-400">
                    <strong class="text-emerald-400">No.</strong> <code class="font-mono text-emerald-300">provideShadowed()</code> resolves to standard Angular provider objects (<code class="font-mono text-slate-200">{{ '{' }} provide: Token, useClass: ... {{ '}' }}</code>) with an attached non-enumerable symbol recording your intent.
                  </p>
                </div>
              </div>
            </article>
          }

        </main>
      </div>
    </div>
  `,
})
export class DocsComponent {
  readonly activeSection = signal<string>('introduction');

  setSection(sectionId: string): void {
    this.activeSection.set(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
