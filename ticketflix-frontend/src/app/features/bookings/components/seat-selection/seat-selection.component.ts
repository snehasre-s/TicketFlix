import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import { ShowService } from '../../../shows/services/show.service';
import { Show } from '../../../shows/models/show.model';
import { SeatAvailability, SeatDetail } from '../../models/booking.model';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';
import { ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-seat-selection',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent, ReactiveFormsModule],
  templateUrl: './seat-selection.component.html',
  styleUrls: ['./seat-selection.component.scss']
})
export class SeatSelectionComponent implements OnInit {
  show: Show | null = null;
  seatAvailability: SeatAvailability | null = null;
  selectedSeats: SeatDetail[] = [];
  seatRows: string[] = [];
  isLoading = false;
  isProcessing = false;
  paymentMethod: string = 'CREDIT_CARD';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookingService: BookingService,
    private showService: ShowService
  ) { }

  ngOnInit(): void {
    const showId = this.route.snapshot.paramMap.get('showId');
    if (showId) {
      this.loadShow(+showId);
      this.loadSeatAvailability(+showId);
    }
  }

  loadShow(showId: number): void {
    this.showService.getShowById(showId).subscribe({
      next: (show) => {
        this.show = show;
      },
      error: (error) => {
        console.error('Error loading show:', error);
      }
    });
  }

  loadSeatAvailability(showId: number): void {
    this.isLoading = true;
    this.bookingService.getSeatAvailability(showId).subscribe({
      next: (availability) => {
        this.seatAvailability = availability;
        this.extractSeatRows();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading seat availability:', error);
        this.isLoading = false;
      }
    });
  }

  extractSeatRows(): void {
    if (this.seatAvailability) {
      const rows = new Set(this.seatAvailability.seats.map(seat => seat.seatRow));
      this.seatRows = Array.from(rows).sort();
    }
  }

  getSeatsByRow(row: string): SeatDetail[] {
    if (!this.seatAvailability) return [];
    return this.seatAvailability.seats
      .filter(seat => seat.seatRow === row)
      .sort((a, b) => a.seatNumber - b.seatNumber);
  }

  toggleSeat(seat: SeatDetail): void {
    if (!seat.isAvailable) return;

    const index = this.selectedSeats.findIndex(s => s.id === seat.id);
    if (index > -1) {
      this.selectedSeats.splice(index, 1);
    } else {
      if (this.selectedSeats.length < 10) {
        this.selectedSeats.push(seat);
      } else {
        alert('You can select maximum 10 seats per booking');
      }
    }
  }

  removeSeat(seat: SeatDetail): void {
    const index = this.selectedSeats.findIndex(s => s.id === seat.id);
    if (index > -1) {
      this.selectedSeats.splice(index, 1);
    }
  }

  isSeatSelected(seatId: number): boolean {
    return this.selectedSeats.some(s => s.id === seatId);
  }

  calculateTotal(): number {
    return this.selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
  }

  calculateConvenienceFee(): number {
    return this.selectedSeats.length * 20; // ₹20 per seat
  }

  calculateGrandTotal(): number {
    return this.calculateTotal() + this.calculateConvenienceFee();
  }

  getLowestPrice(seatType: string): number {
    if (!this.seatAvailability) return 0;
    const seats = this.seatAvailability.seats.filter(s => s.seatType === seatType);
    if (seats.length === 0) return 0;
    return Math.min(...seats.map(s => s.price));
  }

  hasSeatType(seatType: string): boolean {
    if (!this.seatAvailability) return false;
    return this.seatAvailability.seats.some(s => s.seatType === seatType);
  }

  proceedToPayment(): void {
    if (this.selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    if (!this.show) return;

    this.isProcessing = true;

    const bookingRequest = {
      showId: this.show.id,
      seatIds: this.selectedSeats.map(s => s.id),
      paymentMethod: this.paymentMethod
    };

    this.bookingService.createBooking(bookingRequest).subscribe({
      next: (booking) => {
        this.isProcessing = false;
        this.router.navigate(['/bookings/confirmation', booking.id]);
      },
      error: (error) => {
        this.isProcessing = false;
        const errorMsg = error.error?.message || 'Booking failed. Please try again.';
        alert(errorMsg);


        if (this.show) {
          this.loadSeatAvailability(this.show.id);
        }
        this.selectedSeats = [];
      }
    });
  }
}
