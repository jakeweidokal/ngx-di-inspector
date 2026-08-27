import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { provideShadowed } from '@ngx-di-inspector/core';
import { LoggerService } from '../../services/logger.service.js';

/**
 * 🟢 INTENTIONAL OVERRIDE COMPONENT:
 * Uses provideShadowed(LoggerService, { reason: '...' }) to explicitly configure a widget-scoped logger.
 */
@Component({
  selector: 'app-widgets',
  standalone: true,
  imports: [CommonModule, RouterLink],
  providers: [
    provideShadowed(LoggerService, {
      reason: 'Widget dashboard requires isolated logger with [WidgetDashboard] prefix',
    }),
  ],
  template: `
    <div class="space-y-8 max-w-4xl mx-auto py-4">
      <!-- Navigation Header -->
      <div class="flex items-center justify-between">
        <a routerLink="/home" class="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors">
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          <span>&larr; Back to Overview</span>
        </a>
        <a routerLink="/profile" class="inline-flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 font-semibold transition-colors">
          <span>Previous: Accidental Shadowing</span>
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </a>
      </div>

      <!-- Prominent HUD Callout Banner -->
      <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-950/70 via-slate-900 to-indigo-950/70 border-2 border-emerald-500/50 p-6 sm:p-8 shadow-2xl space-y-4">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-2.5">
            <span class="w-3 h-3 rounded-full bg-emerald-400"></span>
            <span class="px-3 py-1 text-xs font-bold rounded-full bg-emerald-500 text-white">
              Intentional Override Active
            </span>
          </div>
          <span class="text-xs text-emerald-300 font-mono">Press <kbd class="px-2 py-0.5 rounded bg-emerald-900/80 border border-emerald-700 text-white font-bold">Ctrl+Shift+D</kbd> or click bottom-right pill</span>
        </div>

        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-white">
            👉 Open the DI Inspector in the bottom-right corner!
          </h1>
          <p class="text-slate-300 text-sm leading-relaxed">
            The floating pill shows <strong class="text-emerald-400">Intentional Override</strong> with 0 anomaly alerts. Click it (or press <code class="text-emerald-300 font-mono">Ctrl+Shift+D</code>) to view the documented <code class="text-emerald-300 font-mono">provideShadowed()</code> reason and active instances in the HUD drawer.
          </p>
        </div>
      </div>

      <!-- Sandbox Cards -->
      <div class="grid md:grid-cols-2 gap-6 items-start">
        <!-- 1. The Intentional Provider Definition -->
        <div class="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-bold uppercase tracking-wider text-slate-400">1. Documented Intent</h2>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">provideShadowed</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">
            Wrapping the service in <code class="text-emerald-300 font-mono">provideShadowed()</code> attaches an explicit reason to the provider, registering it safely with the DI inspector.
          </p>
          <div class="rounded-xl border border-slate-800 bg-[#0d1117] p-3.5 font-mono text-xs text-slate-300">
            <span class="text-slate-500">&#64;Component({{ '{' }}</span><br/>
            &nbsp;&nbsp;selector: 'app-widgets',<br/>
            &nbsp;&nbsp;<span class="text-emerald-400 font-bold bg-emerald-950/60 px-1 py-0.5 rounded">providers: [provideShadowed(LoggerService, {{ '{' }} reason: '...' {{ '}' }})]</span><br/>
            <span class="text-slate-500">{{ '}' }})</span>
          </div>
        </div>

        <!-- 2. Active Hierarchy Instances Telemetry -->
        <div class="rounded-2xl border border-emerald-900/30 bg-slate-900/60 p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-bold text-white">2. Active Instances In Memory</h2>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold">2 Instances</span>
          </div>

          <div class="space-y-2.5 font-mono text-xs">
            <!-- Instance 1: Root Injector -->
            <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div class="flex items-center justify-between text-slate-400 text-[11px]">
                <span class="text-white font-bold">Instance #1</span>
                <span class="text-emerald-400 font-semibold text-[10px]">RootInjector</span>
              </div>
              <p class="text-[11px] text-slate-500 font-sans">
                Global root logger provided application-wide.
              </p>
            </div>

            <!-- Instance 2: Node Injector with Reason -->
            <div class="p-3 rounded-xl bg-emerald-950/30 border border-emerald-800/80 space-y-1 text-emerald-200">
              <div class="flex items-center justify-between text-[11px]">
                <span class="text-white font-bold">Instance #2</span>
                <span class="text-emerald-400 font-bold text-[10px]">WidgetsComponent NodeInjector</span>
              </div>
              <div class="text-[11px] text-slate-300 font-sans pt-1">
                <span class="text-emerald-400 font-semibold font-mono text-[10px]">Reason:</span> "Widget dashboard requires isolated logger with [WidgetDashboard] prefix"
              </div>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 space-y-1">
            <div class="flex items-center gap-1.5 text-emerald-400 font-bold">
              <span>🟢 Verified Safe:</span>
            </div>
            <p class="text-slate-300">
              The child instance is validated as intentional. Zero warnings raised in CI or HUD.
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class WidgetsComponent implements OnInit {
  readonly logger = inject(LoggerService);

  ngOnInit(): void {
    this.logger.setPrefix('[WidgetDashboard]');
    this.logger.log('Widget Dashboard initialized with isolated contextual logger.');
  }
}
