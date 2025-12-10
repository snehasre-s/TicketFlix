import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import { Booking } from '../../models/booking.model';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking-confirmation',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent,ReactiveFormsModule],
  templateUrl: './booking-confirmation.component.html',
  styleUrls: ['./booking-confirmation.component.scss']
})
export class BookingConfirmationComponent implements OnInit {
  booking: Booking | null = null;
  isLoading = false;

  constructor(
    private route: ActivatedRoute,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    const bookingId = this.route.snapshot.paramMap.get('bookingId');
    if (bookingId) {
      this.loadBooking(+bookingId);
    }
  }

  loadBooking(bookingId: number): void {
    this.isLoading = true;
    this.bookingService.getBookingById(bookingId).subscribe({
      next: (booking) => {
        this.booking = booking;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading booking:', error);
        this.isLoading = false;
      }
    });
  }

  getSeatsString(): string {
    if (!this.booking) return '';
    return this.booking.seats.map(s => s.seatLabel).join(', ');
  }

  downloadTicket(): void {
    if (!this.booking) return;
    
    const ticketContent = `
TICKETFLIX - MOVIE TICKET
========================

Booking Number: ${this.booking.bookingNumber}
Movie: ${this.booking.movieTitle}
Theater: ${this.booking.theaterName}
Location: ${this.booking.theaterLocation}, ${this.booking.theaterCity}
Screen: ${this.booking.screenName}
Date: ${this.booking.showDate}
Time: ${this.booking.showTime}
Seats: ${this.getSeatsString()}
Total Amount: ₹${this.booking.totalAmount}

Please show this at the theater counter.
    `;

    const blob = new Blob([ticketContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `TicketFlix-${this.booking.bookingNumber}.txt`;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}
