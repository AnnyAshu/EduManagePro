import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { AuthGuard } from './auth/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'employees', pathMatch: 'full' }, 
      { path: 'employees', component: EmployeeListComponent }   
    ]
  },

  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }


//import { NgModule } from '@angular/core';
//import { RouterModule, Routes } from '@angular/router';
//import { LoginComponent } from './auth/login/login.component';
//import { DashboardComponent } from './components/dashboard/dashboard.component';
//import { EmployeeListComponent } from './components/employee-list/employee-list.component';
//import { AuthGuard } from './auth/auth.guard';

//const routes: Routes = [
//  { path: '', redirectTo: 'login', pathMatch: 'full' },
//  { path: 'login', component: LoginComponent },
//  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard], data: { title: 'Dashboard' } },
//  { path: 'employees', component: EmployeeListComponent, data: { title: 'Employee List' } },
//  { path: '**', redirectTo: 'login' }
//];

//@NgModule({
//  imports: [RouterModule.forRoot(routes)],
//  exports: [RouterModule]
//})

//export class AppRoutingModule { }
