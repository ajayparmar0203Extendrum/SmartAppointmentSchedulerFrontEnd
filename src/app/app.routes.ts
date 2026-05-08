import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AppointmentsComponent } from './pages/appointments/appointments.component';
import { MyAppointmentsComponent } from './pages/my-appointments/my-appointments.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { CreateSlotComponent } from './admin/create-slot/create-slot.component';
import { PendingAppointmentsComponent } from './admin/pending-appointments/pending-appointments.component';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'register',
    component: RegisterComponent
  },

  {
    path: 'dashboard',
    component: DashboardComponent
  },
    {
    path: 'appointments',
    component: AppointmentsComponent
  },

  {
    path: 'my-appointments',
    component: MyAppointmentsComponent
  },
 {
    path: 'admin',
    component: AdminDashboardComponent
  },

  {
    path: 'admin/create-slot',
    component: CreateSlotComponent
  },

  {
    path: 'admin/pending-appointments',
    component: PendingAppointmentsComponent
  }

];
