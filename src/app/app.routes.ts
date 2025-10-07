import { Routes } from '@angular/router';
import { EmployeeComponent } from './components/employee/employee';

export const routes: Routes = [
  { path: 'employee', component: EmployeeComponent },
  { path: '', redirectTo: 'employee', pathMatch: 'full' },
];