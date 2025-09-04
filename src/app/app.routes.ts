import { Routes } from '@angular/router';
import { Enrollment } from './features/enrollment/enrollment';
import { Subjects } from './features/subjects/subjects';
import { HomePage } from './features/home/home/home.js';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'enroll', component: Enrollment },
  { path: 'students', component: Subjects }
 
];
