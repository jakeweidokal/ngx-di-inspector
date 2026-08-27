import type { Routes } from '@angular/router';
import { AuthService } from './services/auth.service.js';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./routes/home/home.component.js').then(m => m.HomeComponent),
  },
  {
    path: 'docs',
    loadComponent: () => import('./routes/docs/docs.component.js').then(m => m.DocsComponent),
  },
  {
    path: 'profile',
    loadComponent: () => import('./routes/profile/profile.component.js').then(m => m.ProfileComponent),
  },
  {
    path: 'widgets',
    loadComponent: () => import('./routes/widgets/widgets.component.js').then(m => m.WidgetsComponent),
  },
];
