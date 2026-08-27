import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      <!-- Top Announcement Banner -->
      <div class="bg-gradient-to-r from-indigo-900/60 via-purple-900/40 to-slate-900 border-b border-indigo-500/20 px-4 py-1.5 text-center text-xs text-indigo-200 flex items-center justify-center gap-2">
        <span class="px-2 py-0.5 rounded-full bg-indigo-500/30 text-[10px] font-bold uppercase tracking-wider text-indigo-300">Open Source</span>
        <span>Runtime Scope Inspector & Accidental Shadow Detection for Angular 18+</span>
        <a href="https://github.com/jakeweidokal/ngx-di-inspector" target="_blank" rel="noopener noreferrer" class="font-semibold underline hover:text-white ml-1">Star on GitHub &rarr;</a>
      </div>

      <!-- Main Navbar -->
      <header class="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/85 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <!-- Logo & Brand -->
          <div class="flex items-center gap-6">
            <a routerLink="/" class="flex items-center gap-2.5 group">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-indigo-950 group-hover:scale-105 transition-all">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
              <div>
                <span class="text-sm font-extrabold tracking-tight text-white block group-hover:text-indigo-300 transition-colors">ngx-di-inspector</span>
                <span class="text-[10px] font-mono text-indigo-400 block -mt-0.5">Angular DI DevTools</span>
              </div>
            </a>

            <!-- Navigation Links -->
            <nav class="hidden md:flex items-center gap-1">
              <a
                routerLink="/home"
                routerLinkActive="bg-slate-900 text-indigo-300 font-semibold border border-slate-800"
                class="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors"
              >
                Overview
              </a>
              <a
                routerLink="/docs"
                routerLinkActive="bg-slate-900 text-indigo-300 font-semibold border border-slate-800"
                class="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors"
              >
                Docs Wiki
              </a>
              <span class="text-slate-700 px-1">&bull;</span>
              <a
                routerLink="/profile"
                routerLinkActive="bg-rose-950/60 text-rose-300 font-semibold border border-rose-800/40"
                class="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-rose-300 hover:bg-slate-900/60 transition-colors flex items-center gap-1.5"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                <span>Demo: Accidental Shadow</span>
              </a>
              <a
                routerLink="/widgets"
                routerLinkActive="bg-emerald-950/60 text-emerald-300 font-semibold border border-emerald-800/40"
                class="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-emerald-300 hover:bg-slate-900/60 transition-colors flex items-center gap-1.5"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Demo: Intentional Scope</span>
              </a>
            </nav>
          </div>

          <!-- Actions & Links -->
          <div class="flex items-center gap-3">
            <!-- NPM Org Link -->
            <a
              href="https://www.npmjs.com/org/ngx-di-inspector"
              target="_blank"
              rel="noopener noreferrer"
              class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              <svg class="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M0 0v24h24v-24h-24zm19.5 19.5h-4.5v-10.5h-3v10.5h-7.5v-15h15v15z"/>
              </svg>
              <span>NPM</span>
            </a>

            <!-- GitHub Star Button -->
            <a
              href="https://github.com/jakeweidokal/ngx-di-inspector"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 hover:text-white transition-all shadow-sm group"
            >
              <svg class="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="currentColor">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <router-outlet></router-outlet>
      </main>

      <!-- Global Footer -->
      <footer class="border-t border-slate-800/80 bg-slate-950/90 py-10 mt-16 text-xs text-slate-400">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div class="flex items-center gap-3">
            <div class="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
              </svg>
            </div>
            <div>
              <span class="font-bold text-white">ngx-di-inspector</span>
              <span class="text-slate-500 ml-2">&bull; Open Source DevTools for Angular</span>
            </div>
          </div>

          <div class="flex items-center gap-6 flex-wrap justify-center text-slate-400">
            <a href="https://github.com/jakeweidokal/ngx-di-inspector" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">GitHub Repository</a>
            <a href="https://github.com/jakeweidokal/ngx-di-inspector/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">MIT License</a>
            <a href="https://github.com/jakeweidokal/ngx-di-inspector/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">Contributing</a>
            <a href="https://www.npmjs.com/org/ngx-di-inspector" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">NPM Packages</a>
            <a href="https://github.com/jakeweidokal/ngx-di-inspector/issues" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">Report Issue</a>
          </div>

          <div class="text-slate-500 text-center md:text-right">
            <span>&copy; 2026 Jake Weidokal & contributors</span>
          </div>
        </div>
      </footer>
    </div>
  `,
})
export class AppComponent {}
