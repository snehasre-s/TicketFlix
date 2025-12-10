import { Routes } from '@angular/router';
import { AuthGuard } from '../../core/guards/auth.guard';
import { SeatSelectionComponent } from './components/seat-selection/seat-selection.component';
import { BookingConfirmationComponent } from './components/booking-confirmation/booking-confirmation.component';
import { BookingHistoryComponent } from './components/booking-history/booking-history.component';
export const BOOKING_ROUTES: Routes = [
  { 
    path: '', 
    component: BookingHistoryComponent,
    canActivate: [AuthGuard]
  },
  { 
    path: 'seats/:showId', 
    component: SeatSelectionComponent,
    canActivate: [AuthGuard]
  },
  { 
    path: 'confirmation/:bookingId', 
    component: BookingConfirmationComponent,
    canActivate: [AuthGuard]
  }
];