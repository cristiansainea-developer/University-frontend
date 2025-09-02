import { Routes } from '@angular/router';
import { Enrollment } from './features/enrollment/enrollment';
import { Subjects } from './features/subjects/subjects';

export const routes: Routes = [
  { path: '', component: Enrollment },
  { path: 'enroll', component: Enrollment },
  { path: 'subjects', component: Subjects }
];
