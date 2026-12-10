import { Routes } from '@angular/router';

export const adminRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./admin').then((m) => m.Admin),
    children: [
      {
        // default child
        path: '',
        loadComponent: () => import('./manage-courses/manage-courses').then((m) => m.ManageCourses),
        pathMatch: 'full',
      },
      {
        path: 'manage-courses',
        loadComponent: () => import('./manage-courses/manage-courses').then((m) => m.ManageCourses),
      },
      {
        path: 'manage-students',
        loadComponent: () =>
          import('./manage-students/manage-students').then((m) => m.ManageStudents),
      },
      {
        path: 'manage-reports',
        loadComponent: () => import('./manage-reports/manage-reports').then((m) => m.ManageReports),
      },
    ],
  },
];
