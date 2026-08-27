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
    </div>
  `,
})
export class HomeComponent {
  readonly auth = inject(AuthService);
  readonly logger = inject(LoggerService);
}
