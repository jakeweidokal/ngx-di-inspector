import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service.js';

/**
 * ❌ BUGGY COMPONENT:
 * Notice `providers: [AuthService]` here in component metadata!
 * Because AuthService is already `providedIn: 'root'`, this creates an accidental child shadow instance.
 */
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  providers: [AuthService], // <-- Accidental Shadow!
  template: `
    <div class="space-y-6 max-w-4xl mx-auto py-6">
      <!-- Back Link -->
      <a routerLink="/home" class="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
        <span>Back to Playground Overview</span>
      </a>

      <!-- Anomaly Banner -->
      <div class="p-6 rounded-2xl bg-rose-950/40 border border-rose-800/80 shadow-2xl space-y-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-1 text-xs font-bold rounded-full bg-rose-500 text-white">
              Accidental Shadow Detected
            </span>
            <span class="text-xs text-rose-300 font-mono">ProfileComponent.providers</span>
          </div>
          <span class="text-xs text-rose-300/80">Press <kbd class="px-1.5 py-0.5 rounded bg-rose-900 font-mono border border-rose-700">Ctrl+Shift+D</kbd> to inspect</span>
        </div>

        <h2 class="text-xl font-bold text-white">Accidental Re-Provisioning of AuthService</h2>
        <p class="text-xs text-rose-200/90 leading-relaxed">
          This component has <code class="bg-rose-900/60 px-1.5 py-0.5 rounded font-mono text-rose-100">providers: [AuthService]</code>. Angular created a brand new <code class="font-mono text-rose-100">AuthService</code> instance inside this component's <code class="font-mono text-rose-100">NodeInjector</code>. Any changes made here are isolated to this view and will <strong>NOT</strong> reflect in the Navbar or anywhere else in the application.
        </p>
      </div>

      <!-- State Divergence Demonstration -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Local Instance Card -->
        <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div class="flex items-center justify-between border-b border-slate-800 pb-3">
            <span class="text-xs font-bold text-rose-400">Local Instance (#2 in NodeInjector)</span>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800">
              Shadowed
            </span>
          </div>

          <div class="space-y-2 text-xs">
            <p class="text-slate-400">User Name:</p>
            <p class="text-sm font-mono font-bold text-white">{{ auth.user()?.name }}</p>
            <p class="text-slate-400 mt-2">Email:</p>
            <p class="text-xs font-mono text-slate-300">{{ auth.user()?.email }}</p>
          </div>

          <div class="pt-3 border-t border-slate-800 flex gap-2">
            <button
              type="button"
              (click)="updateLocalName('Bob In Shadow')"
              class="flex-1 px-3 py-2 text-xs font-semibold rounded-lg bg-rose-600 hover:bg-rose-500 text-white transition-colors"
            >
              Mutate Local Signal (Bob)
            </button>
            <button
              type="button"
              (click)="auth.logout()"
              class="px-3 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
            >
              Local Logout
            </button>
          </div>
        </div>

        <!-- How to Fix Card -->
        <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 flex flex-col justify-between">
          <div class="space-y-2">
            <h3 class="text-sm font-bold text-emerald-400">How to Fix This Anomaly:</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              1. Open the <strong>DI Inspector HUD</strong> at the bottom right.
            </p>
            <p class="text-xs text-slate-400 leading-relaxed">
              2. Inspect the live <strong>Signal State Diff</strong> comparing instance #1 vs #2.
            </p>
            <p class="text-xs text-slate-400 leading-relaxed">
              3. Remove <code class="font-mono text-slate-200">providers: [AuthService]</code> from <code class="font-mono text-slate-200">ProfileComponent</code> so it injects the root singleton.
            </p>
          </div>

          <div class="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-400">
            // Solution:<br />
            &#64;Component(&#123;<br />
            &nbsp;&nbsp;selector: 'app-profile',<br />
            &nbsp;&nbsp;<span class="text-rose-400 line-through">providers: [AuthService]</span> // Remove this line<br />
            &#125;)
          </div>
        </div>
      </div>

      <!-- ESLint Static Analysis Demonstration -->
      <div class="p-6 rounded-2xl bg-amber-950/20 border border-amber-800/50 space-y-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 text-[11px] font-bold rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
              ESLint Warning Demo
            </span>
            <span class="text-xs font-mono text-amber-200">&#64;ngx-di-inspector/no-unintentional-shadowing</span>
          </div>
          <span class="text-[11px] font-mono text-slate-400">Severity: 'warn' (builds pass)</span>
        </div>
        <p class="text-xs text-slate-300 leading-relaxed">
          Static analysis flags this accidental provider at development time before the code ever reaches production. Running <code class="px-1.5 py-0.5 rounded bg-slate-900 font-mono text-amber-300 border border-slate-800">pnpm --filter demo-app lint</code> reports:
        </p>
        <pre class="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-amber-300 overflow-x-auto whitespace-pre-wrap">15:15  warning  "AuthService" is an application singleton. Providing it directly in ProfileComponent.providers creates an accidental child shadow. If intentional, wrap with provideShadowed(AuthService, &#123; reason: "..." &#125;) or remove it  &#64;ngx-di-inspector/no-unintentional-shadowing</pre>
      </div>
    </div>
  `,
})
export class ProfileComponent implements OnInit {
  readonly auth = inject(AuthService);

  ngOnInit(): void {
    // Mutate the local instance on mount to show live state divergence
    this.auth.user.set({
      name: 'Bob In Shadow (Local Instance)',
      email: 'bob.shadow@isolated.local',
      role: 'member',
    });
  }

  updateLocalName(name: string): void {
    this.auth.updateName(name);
  }
}
