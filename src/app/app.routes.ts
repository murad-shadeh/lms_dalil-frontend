import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { Features } from './Pages/features/features';
import { Pricing } from './Pages/pricing/pricing';
import { NotFound } from './Pages/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'contact',
    loadComponent: () => import('./Pages/contact/contact').then((m) => m.Contact),
  },
  {
    // lazy loading returns a promise and a module resolves to the component class.
    path: 'about',
    loadComponent: () => import('./Pages/about/about').then((m) => m.About),
  },
  { path: 'features', component: Features },
  { path: 'pricing', component: Pricing },
  {
    path: 'courses',
    loadComponent: () => import('./Pages/courses/courses').then((m) => m.Courses),
  },
  {
    path: 'courses/:id',
    loadComponent: () =>
      import('./Pages/course-details/course-details').then((m) => m.CourseDetails),
    loadChildren: () =>
      import('./Pages/course-details/course-details.routes').then((m) => m.courseDetailsRoutes),
  },
  // exercise
  {
    path: 'admin',
    loadChildren: () => import('./Pages/admin/admin.routes').then((m) => m.adminRoutes),
  },
  { path: '**', component: NotFound },
];
