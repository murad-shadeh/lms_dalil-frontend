import { Routes } from '@angular/router';

export const courseDetailsRoutes: Routes = [
  {
    // default child route
    path: '',
    loadComponent: () => import('./overview/overview').then((m) => m.Overview),
    pathMatch: 'full', // match the full path to the parent route
  },
  {
    // courses/1/overview and the same pattern for the rest
    path: 'overview',
    loadComponent: () => import('./overview/overview').then((m) => m.Overview),
  },
  {
    path: 'lessons',
    loadComponent: () => import('./lessons/lessons').then((m) => m.Lessons),
  },
  {
    path: 'reviews',
    loadComponent: () => import('./reviews/reviews').then((m) => m.Reviews),
  },
];
