import type { Routes } from '@angular/router';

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
    path: 'profile',
    loadComponent: () => import('./routes/profile/profile.component.js').then(m => m.ProfileComponent),
  },
  {
    path: 'widgets',
    loadComponent: () => import('./routes/widgets/widgets.component.js').then(m => m.WidgetsComponent),
  },
];
