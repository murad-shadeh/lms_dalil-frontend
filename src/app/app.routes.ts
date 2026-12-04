import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { Contact } from './Pages/contact/contact';
import { About } from './Pages/about/about';
import { Features } from './Pages/features/features';
import { Pricing } from './Pages/pricing/pricing';
import { NotFound } from './Pages/not-found/not-found';
import { Courses } from './Pages/courses/courses';
import { CourseDetails } from './Pages/course-details/course-details';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  { path: 'contact', component: Contact },
  { path: 'about', component: About },
  { path: 'features', component: Features },
  { path: 'pricing', component: Pricing },
  { path: 'courses', component: Courses },
  { path: 'courses/:id', component: CourseDetails },
  { path: '**', component: NotFound },
];
