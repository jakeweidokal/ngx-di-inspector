import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DiInspectorHudComponent } from '@ngx-di-inspector/overlay';
import { AuthService } from './services/auth.service.js';
import { LoggerService } from './services/logger.service.js';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, DiInspectorHudComponent],
  template: `
    <div class="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <!-- Navbar -->
      <header class="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <!-- Logo & Brand -->
          <div class="flex items-center gap-6">
            <a routerLink="/" class="flex items-center gap-2.5 group">
              <div class="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-900 group-hover:scale-105 transition-transform">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
              <div>
                <span class="text-sm font-extrabold tracking-tight text-white block">ngx-di-inspector</span>
                <span class="text-[10px] font-mono text-indigo-400 block -mt-1">Angular DI DevTool</span>
              </div>
            </a>

            <!-- Navigation Links -->
            <nav class="hidden md:flex items-center gap-1">
              <a
                routerLink="/home"
                routerLinkActive="bg-slate-900 text-indigo-300 font-semibold"
                class="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors"
              >
                Overview
              </a>
              <a
                routerLink="/profile"
                routerLinkActive="bg-rose-950/60 text-rose-300 font-semibold border border-rose-800/40"
                class="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-rose-300 hover:bg-slate-900/60 transition-colors flex items-center gap-1.5"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                <span>Accidental Shadowing</span>
              </a>
              <a
                routerLink="/widgets"
                routerLinkActive="bg-emerald-950/60 text-emerald-300 font-semibold border border-emerald-800/40"
                class="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-emerald-300 hover:bg-slate-900/60 transition-colors flex items-center gap-1.5"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Intentional Scope</span>
              </a>
            </nav>
          </div>

          <!-- Root AuthService Session Indicator in Navbar -->
          <div class="flex items-center gap-3">
            <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
              <div class="w-2 h-2 rounded-full bg-emerald-400"></div>
              <div class="text-slate-400">
                Navbar Session:
                <span class="font-mono font-bold text-white ml-1">
                  {{ auth.user() ? auth.user()?.name : 'Logged Out' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <router-outlet></router-outlet>
      </main>

      <!-- DI Inspector Dev HUD Embedded Overlay -->
      <ngx-di-inspector-hud></ngx-di-inspector-hud>
    </div>
  `,
})
export class AppComponent {
  readonly auth = inject(AuthService);
  readonly logger = inject(LoggerService);
}
