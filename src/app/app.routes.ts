import { Routes } from '@angular/router';

/**
 * Coming-soon build: the whole site is a single holding page. The full catalog
 * lives on `main`; this branch exists only to serve canyonsupply.co until launch.
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/coming-soon/coming-soon').then((m) => m.ComingSoon),
  },
  {
    // A concrete path so the build emits a real page, which the postbuild step
    // copies to 404.html for static hosts to serve on unknown URLs.
    path: '404',
    loadComponent: () => import('./pages/coming-soon/coming-soon').then((m) => m.ComingSoon),
  },
  { path: '**', redirectTo: '' },
];
