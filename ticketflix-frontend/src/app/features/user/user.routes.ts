import { Routes } from '@angular/router';
import { AuthGuard } from '../../core/guards/auth.guard';
import { MyBookingsComponent } from './components/my-bookings/my-bookings.component';

export const USER_ROUTES: Routes = [
  { path: '', redirectTo: 'bookings', pathMatch: 'full' },
  { 
    path: 'bookings', 
    component: MyBookingsComponent,
    canActivate: [AuthGuard]
  }
];