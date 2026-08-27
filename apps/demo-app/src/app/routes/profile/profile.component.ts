import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service.js';

/**
 * ❌ BUGGY COMPONENT (For Demonstration):
 * Notice `providers: [AuthService]` here in component metadata!
 * Because AuthService is already `providedIn: 'root'`, this creates an accidental child shadow instance.
 */
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  providers: [AuthService], // <-- Accidental Shadow!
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
        <a routerLink="/widgets" class="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
          <span>Next Demo: Intentional Scoping</span>
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </a>
      </div>

      <!-- Prominent HUD Callout Banner -->
      <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-rose-950/70 via-slate-900 to-indigo-950/70 border-2 border-rose-500/50 p-6 sm:p-8 shadow-2xl space-y-4">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-2.5">
            <span class="w-3 h-3 rounded-full bg-rose-500 animate-ping"></span>
            <span class="px-3 py-1 text-xs font-bold rounded-full bg-rose-500 text-white">
              Accidental Shadow Active
            </span>
          </div>
          <span class="text-xs text-rose-300 font-mono">Press <kbd class="px-2 py-0.5 rounded bg-rose-900/80 border border-rose-700 text-white font-bold">Ctrl+Shift+D</kbd> or click bottom-right pill</span>
        </div>

        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-white">
            👉 Open the DI Inspector in the bottom-right corner!
          </h1>
          <p class="text-slate-300 text-sm leading-relaxed">
            The floating pill turned <strong class="text-rose-400">red</strong> because an accidental duplicate singleton was detected. Click it (or press <code class="text-rose-300 font-mono">Ctrl+Shift+D</code>) to inspect both active <code class="text-rose-300 font-mono">AuthService</code> instances in the injector hierarchy.
          </p>
        </div>
      </div>

      <!-- Sandbox Cards -->
      <div class="grid md:grid-cols-2 gap-6 items-start">
        <!-- 1. The Redundant Provider Definition -->
        <div class="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-bold uppercase tracking-wider text-slate-400">1. Component Provider</h2>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800">Accidental</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">
            Declaring <code class="text-rose-300 font-mono">providers: [AuthService]</code> in component metadata instructs Angular to create a new instance inside this component's <code class="font-mono text-slate-200">NodeInjector</code>.
          </p>
          <div class="rounded-xl border border-slate-800 bg-[#0d1117] p-3.5 font-mono text-xs text-slate-300">
            <span class="text-slate-500">&#64;Component({{ '{' }}</span><br/>
            &nbsp;&nbsp;selector: 'app-profile',<br/>
            &nbsp;&nbsp;<span class="text-rose-400 font-bold bg-rose-950/60 px-1 py-0.5 rounded">providers: [AuthService] // ❌ Redundant provider</span><br/>
            <span class="text-slate-500">{{ '}' }})</span>
          </div>
        </div>

        <!-- 2. Active Hierarchy Instances Telemetry -->
        <div class="rounded-2xl border border-rose-900/30 bg-slate-900/60 p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-bold text-white">2. Active Instances In Memory</h2>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 font-bold">2 Instances</span>
          </div>

          <div class="space-y-2.5 font-mono text-xs">
            <!-- Instance 1: Root Injector -->
            <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div class="flex items-center justify-between text-slate-400 text-[11px]">
                <span class="text-white font-bold">Instance #1</span>
                <span class="text-emerald-400 font-semibold text-[10px]">RootInjector</span>
              </div>
              <p class="text-[11px] text-slate-500 font-sans">
                Instantiated at bootstrap by <code class="text-slate-300 font-mono">provideIn: 'root'</code>.
              </p>
            </div>

            <!-- Instance 2: Node Injector -->
            <div class="p-3 rounded-xl bg-rose-950/30 border border-rose-800/80 space-y-1 text-rose-200">
              <div class="flex items-center justify-between text-[11px]">
                <span class="text-white font-bold">Instance #2</span>
                <span class="text-rose-400 font-bold text-[10px]">ProfileComponent NodeInjector</span>
              </div>
              <p class="text-[11px] text-rose-300/80 font-sans">
                Accidentally instantiated by <code class="text-rose-200 font-mono">ProfileComponent.providers</code>.
              </p>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 space-y-1">
            <div class="flex items-center gap-1.5 text-rose-400 font-bold">
              <span>🔴 Anomaly Detected:</span>
            </div>
            <p class="text-slate-300">
              Angular created 2 distinct objects for the singleton token <code class="text-rose-300 font-mono">AuthService</code>.
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ProfileComponent {
  readonly auth = inject(AuthService);
}
