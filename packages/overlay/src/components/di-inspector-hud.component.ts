import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { DiInspectorService, type DiInstanceRecord } from '@ngx-di-inspector/core';

@Component({
  selector: 'ngx-di-inspector-hud',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Floating Trigger Pill -->
    <div
      class="fixed bottom-4 right-4 z-[99999] font-sans antialiased select-none"
      *ngIf="!inspector.isHudOpen()"
    >
      <button
        type="button"
        (click)="inspector.openHud()"
        class="flex items-center gap-2.5 px-4 py-2.5 rounded-full shadow-2xl transition-all duration-200 transform hover:scale-105 active:scale-95 border cursor-pointer backdrop-blur-md"
        [ngClass]="
          inspector.errorAnomaliesCount() > 0
            ? 'bg-rose-950/90 text-rose-200 border-rose-600/60 hover:bg-rose-900 shadow-rose-950/50'
            : 'bg-slate-900/90 text-slate-200 border-slate-700/80 hover:bg-slate-800 shadow-slate-950/50'
        "
      >
        <div class="relative flex items-center justify-center">
          <svg
            class="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="12" cy="12" r="3"></circle>
            <path
              d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
            ></path>
          </svg>
          <span
            *ngIf="inspector.errorAnomaliesCount() > 0"
            class="absolute -top-1.5 -right-1.5 flex h-2.5 w-2.5"
          >
            <span
              class="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"
            ></span>
            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
          </span>
        </div>

        <span class="text-xs font-semibold tracking-wide">DI Inspector</span>

        <span
          *ngIf="inspector.errorAnomaliesCount() > 0"
          class="px-2 py-0.5 text-[11px] font-bold rounded-full bg-rose-500 text-white shadow-sm"
        >
          {{ inspector.errorAnomaliesCount() }} Shadow Alert{{
            inspector.errorAnomaliesCount() > 1 ? 's' : ''
          }}
        </span>
        <span
          *ngIf="inspector.errorAnomaliesCount() === 0"
          class="px-2 py-0.5 text-[11px] font-medium rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
        >
          {{ inspector.allTokens().length }} Tokens
        </span>
      </button>
    </div>

    <!-- Expanded HUD Drawer -->
    <div
      *ngIf="inspector.isHudOpen()"
      class="fixed inset-x-4 bottom-4 top-16 md:top-24 z-[99999] bg-slate-950/95 text-slate-100 rounded-2xl shadow-2xl border border-slate-800 backdrop-blur-xl flex flex-col font-sans antialiased overflow-hidden"
    >
      <!-- Top Navigation & Header Bar -->
      <div
        class="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-slate-800 bg-slate-900/60"
      >
        <div class="flex items-center gap-3">
          <div
            class="p-2 rounded-lg"
            [ngClass]="
              inspector.errorAnomaliesCount() > 0
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
            "
          >
            <svg
              class="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              <polyline points="2 17 12 22 22 17"></polyline>
              <polyline points="2 12 12 17 22 12"></polyline>
            </svg>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h2 class="text-base font-bold tracking-tight text-white">Angular DI Inspector</h2>
              <span class="px-2 py-0.5 text-[10px] uppercase font-mono tracking-wider rounded bg-slate-800 text-slate-400">
                Dev Tool
              </span>
            </div>
            <p class="text-xs text-slate-400">
              Runtime Provider Instances, Scopes & Accidental Shadow Detection
            </p>
          </div>
        </div>

        <!-- Filter & Search Controls -->
        <div class="flex items-center gap-3 flex-1 max-w-xl justify-end">
          <div class="relative w-full max-w-xs">
            <input
              type="text"
              [value]="inspector.filterQuery()"
              (input)="updateFilter($event)"
              placeholder="Filter by token name..."
              class="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
            <svg
              class="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>

          <!-- Severity Filter Tabs -->
          <div class="flex p-0.5 bg-slate-900 rounded-lg border border-slate-800 text-xs">
            <button
              type="button"
              (click)="inspector.filterSeverity.set('all')"
              class="px-2.5 py-1 rounded-md transition-all font-medium"
              [ngClass]="
                inspector.filterSeverity() === 'all'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              "
            >
              All ({{ inspector.allTokens().length }})
            </button>
            <button
              type="button"
              (click)="inspector.filterSeverity.set('anomalies-only')"
              class="px-2.5 py-1 rounded-md transition-all font-medium flex items-center gap-1.5"
              [ngClass]="
                inspector.filterSeverity() === 'anomalies-only'
                  ? 'bg-rose-950 text-rose-200 border border-rose-800/60 shadow-sm'
                  : 'text-rose-400/80 hover:text-rose-300'
              "
            >
              <span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
              Anomalies ({{ inspector.anomalies().length }})
            </button>
            <button
              type="button"
              (click)="inspector.filterSeverity.set('shadowed-only')"
              class="px-2.5 py-1 rounded-md transition-all font-medium"
              [ngClass]="
                inspector.filterSeverity() === 'shadowed-only'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              "
            >
              Multi-Instance
            </button>
          </div>

          <!-- Close Button -->
          <button
            type="button"
            (click)="inspector.closeHud()"
            class="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            title="Close (or press Ctrl+Shift+D)"
          >
            <svg
              class="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      <!-- Main Body: Split View -->
      <div class="flex-1 flex overflow-hidden">
        <!-- Left Sidebar: Token List -->
        <div class="w-80 border-r border-slate-800 bg-slate-950 flex flex-col overflow-hidden">
          <div class="p-3 border-b border-slate-900 bg-slate-900/30 text-xs font-semibold text-slate-400 uppercase tracking-wider flex justify-between">
            <span>Tokens / Services</span>
            <span>Instances</span>
          </div>

          <div class="flex-1 overflow-y-auto divide-y divide-slate-900/60">
            <div
              *ngFor="let token of inspector.filteredTokens()"
              (click)="inspector.selectToken(token)"
              class="p-3 hover:bg-slate-900/60 cursor-pointer transition-colors flex items-center justify-between gap-2"
              [ngClass]="
                inspector.selectedToken() === token
                  ? 'bg-indigo-950/40 border-l-2 border-indigo-500'
                  : ''
              "
            >
              <div class="flex items-center gap-2.5 min-w-0">
                <span
                  class="w-2 h-2 rounded-full flex-shrink-0"
                  [ngClass]="
                    hasAnomaly(token)
                      ? 'bg-rose-500 ring-2 ring-rose-500/20'
                      : hasMultipleInstances(token)
                      ? 'bg-amber-400'
                      : 'bg-emerald-400'
                  "
                ></span>
                <span
                  class="text-xs font-mono font-medium truncate"
                  [ngClass]="inspector.selectedToken() === token ? 'text-indigo-300 font-bold' : 'text-slate-200'"
                >
                  {{ token }}
                </span>
              </div>

              <div class="flex items-center gap-1.5 flex-shrink-0">
                <span
                  *ngIf="hasAnomaly(token)"
                  class="px-1.5 py-0.5 text-[10px] font-bold rounded bg-rose-500/20 text-rose-300 border border-rose-500/30"
                >
                  SHADOW
                </span>
                <span
                  class="px-2 py-0.5 text-[11px] font-mono rounded bg-slate-800 text-slate-300"
                >
                  {{ getInstanceCount(token) }}
                </span>
              </div>
            </div>

            <div
              *ngIf="inspector.filteredTokens().length === 0"
              class="p-8 text-center text-xs text-slate-500"
            >
              No tokens matched the filter criteria.
            </div>
          </div>
        </div>

        <!-- Right Content: Details & Side-by-Side Instance Comparator -->
        <div class="flex-1 bg-slate-900/40 overflow-y-auto p-6 space-y-6">
          <div *ngIf="!inspector.selectedToken()" class="h-full flex flex-col items-center justify-center text-center p-12">
            <div class="w-16 h-16 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-500 mb-4">
              <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                <line x1="12" y1="22.08" x2="12" y2="12"></line>
              </svg>
            </div>
            <h3 class="text-sm font-semibold text-slate-300">Select a token on the left</h3>
            <p class="text-xs text-slate-500 max-w-sm mt-1">
              Inspect runtime instances, compare live signal state drift, and resolve shadowing anomalies.
            </p>
          </div>

          <div *ngIf="inspector.selectedToken()" class="space-y-6">
            <!-- Token Header Summary -->
            <div class="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
              <div>
                <div class="flex items-center gap-2.5">
                  <h3 class="text-base font-mono font-bold text-white">{{ inspector.selectedToken() }}</h3>
                  <span class="px-2 py-0.5 text-xs font-medium rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {{ inspector.selectedTokenInstances().length }} Active Instance{{ inspector.selectedTokenInstances().length > 1 ? 's' : '' }}
                  </span>
                </div>
                <p class="text-xs text-slate-400 mt-1">
                  Scope Policy: <span class="font-mono text-slate-300">{{ getScopePolicy(inspector.selectedToken()!) }}</span>
                </p>
              </div>

              <!-- Quick Fix / Action Button -->
              <div *ngIf="inspector.selectedTokenAnomalies().length > 0">
                <button
                  type="button"
                  (click)="copyQuickFix()"
                  class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors flex items-center gap-1.5 shadow-md shadow-indigo-950"
                >
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                  <span>{{ copiedSnippet() ? 'Copied to Clipboard!' : 'Copy provideShadowed() Snippet' }}</span>
                </button>
              </div>
            </div>

            <!-- Anomaly Alerts Card (if present) -->
            <div
              *ngFor="let anomaly of inspector.selectedTokenAnomalies()"
              class="p-4 rounded-xl border space-y-3"
              [ngClass]="
                anomaly.severity === 'error'
                  ? 'bg-rose-950/30 border-rose-800/60 text-rose-200'
                  : 'bg-amber-950/30 border-amber-800/60 text-amber-200'
              "
            >
              <div class="flex items-start gap-3">
                <div class="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 mt-0.5">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                  </svg>
                </div>
                <div class="flex-1">
                  <h4 class="text-sm font-bold">{{ anomaly.title }}</h4>
                  <p class="text-xs mt-1 text-slate-300 leading-relaxed">{{ anomaly.message }}</p>

                  <div *ngIf="anomaly.fixSuggestion" class="mt-3 p-3 rounded-lg bg-slate-950/80 border border-slate-800">
                    <p class="text-xs font-semibold text-emerald-400 mb-1">Recommended Fix:</p>
                    <p class="text-xs text-slate-300">{{ anomaly.fixSuggestion.summary }}</p>
                    <pre *ngIf="anomaly.fixSuggestion.codeSnippet" class="mt-2 p-2 rounded bg-slate-900 text-[11px] font-mono text-indigo-300 overflow-x-auto border border-slate-800">{{ anomaly.fixSuggestion.codeSnippet }}</pre>
                  </div>
                </div>
              </div>
            </div>

            <!-- Live Signal State Diff Table (Side-by-Side) -->
            <div *ngIf="inspector.selectedTokenSignalDiffs().length > 0" class="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                  </svg>
                  <h4 class="text-xs font-bold uppercase tracking-wider text-slate-300">Live Reactive Signal State Diff</h4>
                </div>
                <span class="text-[11px] text-slate-400">Comparing live values across active instances</span>
              </div>

              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr class="border-b border-slate-800 text-slate-400 font-mono text-[11px]">
                      <th class="py-2 px-3">Property</th>
                      <th class="py-2 px-3" *ngFor="let inst of inspector.selectedTokenInstances(); let i = index">
                        Instance #{{ i + 1 }} ({{ inst.injectorName }})
                      </th>
                      <th class="py-2 px-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-800/60 font-mono text-xs">
                    <tr *ngFor="let diff of inspector.selectedTokenSignalDiffs()" [ngClass]="diff.hasDiverged ? 'bg-rose-950/20' : ''">
                      <td class="py-2 px-3 font-semibold text-slate-200">{{ diff.propertyName }}</td>
                      <td class="py-2 px-3 text-slate-300" *ngFor="let inst of inspector.selectedTokenInstances()">
                        <span class="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-indigo-200">
                          {{ formatValue(diff.valuesByInstanceId[inst.id]) }}
                        </span>
                      </td>
                      <td class="py-2 px-3 text-right">
                        <span
                          *ngIf="diff.hasDiverged"
                          class="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-500/20 text-rose-300 border border-rose-500/30"
                        >
                          DIVERGED
                        </span>
                        <span
                          *ngIf="!diff.hasDiverged"
                          class="px-2 py-0.5 text-[10px] font-medium rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        >
                          SYNCED
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Side-by-Side Instances Cards -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                *ngFor="let inst of inspector.selectedTokenInstances(); let idx = index"
                class="p-4 rounded-xl border space-y-3"
                [ngClass]="
                  inst.injectorType === 'root-environment'
                    ? 'bg-slate-900/80 border-slate-700/80'
                    : inst.isIntentionalShadow
                    ? 'bg-slate-900/80 border-indigo-700/60'
                    : 'bg-rose-950/20 border-rose-800/60'
                "
              >
                <div class="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
                  <div class="flex items-center gap-2">
                    <span class="text-xs font-bold text-white">Instance #{{ idx + 1 }}</span>
                    <span
                      class="px-2 py-0.5 text-[10px] font-mono rounded"
                      [ngClass]="
                        inst.injectorType === 'root-environment'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : inst.isIntentionalShadow
                          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      "
                    >
                      {{ inst.injectorType === 'root-environment' ? 'Root Singleton' : inst.isIntentionalShadow ? 'Intentional Shadow' : 'Accidental Shadow' }}
                    </span>
                  </div>
                  <span class="text-[10px] font-mono text-slate-500">{{ inst.id }}</span>
                </div>

                <div class="space-y-1.5 text-xs">
                  <div class="flex justify-between">
                    <span class="text-slate-400">Injector:</span>
                    <span class="font-mono text-slate-200">{{ inst.injectorName }}</span>
                  </div>
                  <div *ngIf="inst.shadowReason" class="flex justify-between">
                    <span class="text-slate-400">Shadow Reason:</span>
                    <span class="text-indigo-300 italic font-medium">"{{ inst.shadowReason }}"</span>
                  </div>
                  <div *ngIf="inst.hostComponent" class="flex justify-between">
                    <span class="text-slate-400">Host Component:</span>
                    <span class="font-mono text-slate-200">{{ inst.hostComponent }}</span>
                  </div>
                </div>

                <!-- Call Stack Trace -->
                <div *ngIf="inst.instantiationStackTrace" class="pt-2 border-t border-slate-800/60">
                  <p class="text-[11px] font-semibold text-slate-400 mb-1">Instantiation Call Site:</p>
                  <pre class="p-2 rounded bg-slate-950 text-[10px] font-mono text-slate-400 overflow-x-auto whitespace-pre-wrap leading-tight">{{ inst.instantiationStackTrace }}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Info -->
      <div class="px-6 py-2.5 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between text-xs text-slate-400">
        <div class="flex items-center gap-4">
          <span>Toggle shortcut: <kbd class="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-slate-300 border border-slate-700">Ctrl+Shift+D</kbd></span>
          <span>•</span>
          <span>Zero production bundle overhead</span>
        </div>
        <span class="font-mono text-[11px] text-slate-500">&commat;ngx-di-inspector</span>
      </div>
    </div>
  `,
})
export class DiInspectorHudComponent implements OnInit {
  readonly inspector = inject(DiInspectorService);
  private readonly router = inject(Router, { optional: true });
  readonly copiedSnippet = signal(false);

  ngOnInit(): void {
    this.inspector.scanAll();

    if (this.router) {
      this.router.events
        .pipe(filter(e => e instanceof NavigationEnd))
        .subscribe(() => {
          setTimeout(() => this.inspector.scanAll(), 50);
        });
    }
  }

  hasAnomaly(tokenName: string): boolean {
    return this.inspector.anomalies().some(a => a.tokenName === tokenName);
  }

  hasMultipleInstances(tokenName: string): boolean {
    return this.inspector.registry.getRecordsForToken(tokenName).length > 1;
  }

  getInstanceCount(tokenName: string): number {
    return this.inspector.registry.getRecordsForToken(tokenName).length;
  }

  getScopePolicy(tokenName: string): string {
    const records = this.inspector.registry.getRecordsForToken(tokenName);
    return records[0]?.scopePolicy || 'root-singleton';
  }

  updateFilter(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.inspector.filterQuery.set(val);
  }

  formatValue(val: any): string {
    if (val === undefined) return 'undefined';
    if (val === null) return 'null';
    if (typeof val === 'object') {
      try {
        return JSON.stringify(val);
      } catch {
        return String(val);
      }
    }
    return String(val);
  }

  copyQuickFix(): void {
    const token = this.inspector.selectedToken();
    if (!token) return;

    const snippet = `provideShadowed(${token}, {\n  reason: 'Document why this component requires an isolated instance'\n})`;

    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(snippet);
      this.copiedSnippet.set(true);
      setTimeout(() => this.copiedSnippet.set(false), 2000);
    }
  }
}
