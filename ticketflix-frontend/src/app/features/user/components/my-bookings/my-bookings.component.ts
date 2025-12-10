import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { BookingService } from '../../../bookings/services/booking.service';
import { Booking } from '../../../bookings/models/booking.model';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  templateUrl: './my-bookings.component.html',
  styleUrls: ['./my-bookings.component.scss']
})
export class MyBookingsComponent implements OnInit {
  bookings: Booking[] = [];
  isLoading = false;

  constructor(
    private bookingService: BookingService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.isLoading = true;
    this.bookingService.getUserBookings().subscribe({
      next: (bookings) => {
        this.bookings = bookings;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading bookings:', error);
        this.isLoading = false;
      }
    });
  }

  getSeatsString(booking: Booking): string {
    return booking.seats.map(s => s.seatLabel).join(', ');
  }

  canCancel(booking: Booking): boolean {

    const showDateTime = new Date(`${booking.showDate}T${booking.showTime}`);
    const now = new Date();
    const twoHoursInMs = 2 * 60 * 60 * 1000;
    return (showDateTime.getTime() - now.getTime()) > twoHoursInMs;
  }

  viewDetails(booking: Booking): void {
    this.router.navigate(['/bookings/confirmation', booking.id]);
  }

  confirmCancel(booking: Booking): void {
    if (confirm(`Are you sure you want to cancel booking ${booking.bookingNumber}? The amount will be refunded to your account.`)) {
      this.cancelBooking(booking);
    }
  }

  cancelBooking(booking: Booking): void {
    this.bookingService.cancelBooking(booking.id).subscribe({
      next: (response) => {
        alert(response.message);
        this.loadBookings(); // Reload bookings
      },
      error: (error) => {
        const errorMsg = error.error?.message || 'Failed to cancel booking';
        alert(errorMsg);
      }
    });
  }

  downloadTicket(booking: Booking): void {
    const ticketContent = `
TICKETFLIX - MOVIE TICKET
========================

Booking Number: ${booking.bookingNumber}
Movie: ${booking.movieTitle}
Theater: ${booking.theaterName}
Location: ${booking.theaterLocation}, ${booking.theaterCity}
Screen: ${booking.screenName}
Date: ${booking.showDate}
Time: ${booking.showTime}
Seats: ${this.getSeatsString(booking)}
Total Amount: ₹${booking.totalAmount}
Status: ${booking.bookingStatus}

Please show this at the theater counter.
    `;

    const blob = new Blob([ticketContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `TicketFlix-${booking.bookingNumber}.txt`;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}
