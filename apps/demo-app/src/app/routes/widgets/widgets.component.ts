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
      reason: 'Widget dashboard requires isolated logger with [WidgetDashboard] prefix and local event logs',
    }),
  ],
  template: `
    <div class="space-y-6 max-w-4xl mx-auto py-6">
      <!-- Back Link -->
      <a routerLink="/home" class="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
        <span>Back to Playground Overview</span>
      </a>

      <!-- Intentional Banner -->
      <div class="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-800/80 shadow-2xl space-y-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-500 text-white">
              Intentional Scope Override
            </span>
            <span class="text-xs text-emerald-300 font-mono">provideShadowed(LoggerService)</span>
          </div>
          <span class="text-xs text-emerald-300/80">Press <kbd class="px-1.5 py-0.5 rounded bg-emerald-900 font-mono border border-emerald-700">Ctrl+Shift+D</kbd> to inspect</span>
        </div>

        <h2 class="text-xl font-bold text-white">Documented & Approved Shadowing</h2>
        <p class="text-xs text-emerald-200/90 leading-relaxed">
          This component provides an isolated <code class="bg-emerald-900/60 px-1.5 py-0.5 rounded font-mono text-emerald-100">LoggerService</code> using <code class="font-mono text-emerald-100 font-bold">provideShadowed()</code>. Because the developer documented the intent with a reason, the DI Inspector recognizes this as a valid feature scope and suppresses false-alarm badges while tracking it in the HUD.
        </p>
      </div>

      <!-- Widget Controls & Logs Card -->
      <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 class="text-sm font-bold text-white">Local Widget Logger</h3>
            <p class="text-xs text-slate-400 mt-0.5">Prefix: <span class="font-mono text-emerald-400">{{ logger.prefix() }}</span></p>
          </div>
          <button
            type="button"
            (click)="logWidgetAction()"
            class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
          >
            Log Widget Event
          </button>
        </div>

        <div class="space-y-2">
          <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Recent Logs in this Scope:</p>
          <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-1 max-h-48 overflow-y-auto">
            <div *ngFor="let log of logger.logs()">{{ log }}</div>
            <div *ngIf="logger.logs().length === 0" class="text-slate-600 italic">No events logged yet. Click the button above.</div>
          </div>
        </div>
      </div>

      <!-- ESLint Static Analysis Demonstration -->
      <div class="p-6 rounded-2xl bg-emerald-950/20 border border-emerald-800/50 space-y-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 text-[11px] font-bold rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              ESLint Check: Clean
            </span>
            <span class="text-xs font-mono text-emerald-200">&#64;ngx-di-inspector/no-unintentional-shadowing</span>
          </div>
          <span class="text-[11px] font-mono text-emerald-400">0 Warnings / 0 Errors</span>
        </div>
        <p class="text-xs text-slate-300 leading-relaxed">
          Because this provider is wrapped in <code class="px-1.5 py-0.5 rounded bg-emerald-950 font-mono text-emerald-300 border border-emerald-800">provideShadowed()</code>, the ESLint rule recognizes it as a declared, documented intentional scope and produces no warnings.
        </p>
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

  logWidgetAction(): void {
    this.logger.log(`User interacted with widget metric at ${Date.now()}`);
  }
}
