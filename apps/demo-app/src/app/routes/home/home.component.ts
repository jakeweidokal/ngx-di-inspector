import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service.js';
import { LoggerService } from '../../services/logger.service.js';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="space-y-8 max-w-5xl mx-auto py-6">
      <div class="p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 shadow-xl space-y-4">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
          <span>Interactive Playground</span>
        </div>
        <h1 class="text-3xl font-extrabold tracking-tight text-white">
          Angular Dependency Injection Inspector
        </h1>
        <p class="text-slate-300 text-sm leading-relaxed max-w-2xl">
          This playground demonstrates how Angular DI operates across Root Singletons, Accidental Shadowing in child injectors, and Intentional Scope Overrides with <code class="text-indigo-300 font-mono">provideShadowed()</code>.
        </p>
      </div>

      <!-- Scenarios Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Scenario 1 Card: Accidental Shadowing -->
        <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-rose-500/50 transition-all flex flex-col justify-between space-y-4">
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                🔴 Anomaly Scenario
              </span>
              <span class="text-xs text-slate-500 font-mono">Route: /profile</span>
            </div>
            <h2 class="text-lg font-bold text-white">Accidental Root Shadowing</h2>
            <p class="text-xs text-slate-400 leading-relaxed">
              <code class="text-slate-200 font-mono">UserProfileComponent</code> accidentally declares <code class="text-rose-300 font-mono">providers: [AuthService]</code> in its metadata, creating a disconnected 2nd instance and causing state drift.
            </p>
          </div>
          <a
            routerLink="/profile"
            class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors shadow-lg shadow-rose-950/50"
          >
            <span>Inspect Accidental Shadow</span>
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>

        <!-- Scenario 2 Card: Intentional Shadowing -->
        <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/50 transition-all flex flex-col justify-between space-y-4">
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                🟢 Intentional Override
              </span>
              <span class="text-xs text-slate-500 font-mono">Route: /widgets</span>
            </div>
            <h2 class="text-lg font-bold text-white">Intentional Scope Override</h2>
            <p class="text-xs text-slate-400 leading-relaxed">
              <code class="text-slate-200 font-mono">WidgetsComponent</code> explicitly provides an isolated <code class="text-emerald-300 font-mono">LoggerService</code> using <code class="text-emerald-300 font-mono">provideShadowed()</code>. The DI Inspector records it without raising alarms.
            </p>
          </div>
          <a
            routerLink="/widgets"
            class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors shadow-lg shadow-emerald-950/50"
          >
            <span>Inspect Intentional Scope</span>
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>
      </div>

      <!-- Live Root State Card -->
      <div class="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
        <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400">Root Injector Live State</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <p class="text-xs text-slate-500">Root AuthService.user()</p>
            <p class="text-sm font-mono font-bold text-indigo-300 mt-1">
              {{ auth.user()?.name }} ({{ auth.user()?.email }})
            </p>
          </div>
          <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <p class="text-xs text-slate-500">Root LoggerService.prefix()</p>
            <p class="text-sm font-mono font-bold text-emerald-300 mt-1">
              {{ logger.prefix() }}
            </p>
          </div>
        </div>
      </div>

      <!-- ESLint Static Analysis Info Card -->
      <div class="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/30 to-slate-900 border border-indigo-900/40 space-y-4">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <div>
              <h3 class="text-sm font-bold text-white">Static Analysis & ESLint Rules</h3>
              <p class="text-xs text-slate-400">&#64;ngx-di-inspector/eslint-plugin</p>
            </div>
          </div>
          <span class="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Rules Configured: 'warn'
          </span>
        </div>

        <p class="text-xs text-slate-300 leading-relaxed">
          The inspector includes a dedicated ESLint plugin providing static lint rules to detect accidental provider shadows before runtime. In this demo app, rules are set to <code class="text-amber-300 font-mono">'warn'</code> so you can run builds seamlessly while seeing actionable warnings.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
            <span class="text-rose-400 font-semibold font-mono">1. Accidental Provider Detection</span>
            <p class="text-slate-400 text-[11px]">
              Flags components declaring <code class="text-rose-300 font-mono">providers: [RootService]</code> directly without intentional wrapping.
            </p>
          </div>
          <div class="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
            <span class="text-emerald-400 font-semibold font-mono">2. provideShadowed() Recognition</span>
            <p class="text-slate-400 text-[11px]">
              Recognizes documented feature overrides and suppresses false-alarm linter warnings automatically.
            </p>
          </div>
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
          <span class="text-slate-400">Run in terminal: <code class="text-indigo-300 font-mono bg-slate-950 px-2 py-1 rounded border border-slate-800">pnpm --filter demo-app lint</code></span>
        </div>
      </div>
    </div>
  `,
})
export class HomeComponent {
  readonly auth = inject(AuthService);
  readonly logger = inject(LoggerService);
}
