//import { Routes } from '@angular/router';

//export const routes: Routes = [];

import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },       // default route
  { path: 'login', component: LoginComponent },               // login route
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],                                  // protect dashboard
    children: [
      { path: 'employees', component: EmployeeListComponent } // employee list as child route
    ]
  },
  { path: '**', redirectTo: 'login' }                         // fallback
];

