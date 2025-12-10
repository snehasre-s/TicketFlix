import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Booking, BookingRequest, SeatAvailability } from '../models/booking.model';
import { MessageResponse } from '../../auth/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private apiUrl = `${environment.apiUrl}/bookings`;

  constructor(private http: HttpClient) {}

  getSeatAvailability(showId: number): Observable<SeatAvailability> {
    return this.http.get<SeatAvailability>(`${this.apiUrl}/seats/show/${showId}`);
  }

  createBooking(request: BookingRequest): Observable<Booking> {
    return this.http.post<Booking>(this.apiUrl, request);
  }

  getUserBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/my-bookings`);
  }

  getBookingById(id: number): Observable<Booking> {
    return this.http.get<Booking>(`${this.apiUrl}/${id}`);
  }

  getBookingByNumber(bookingNumber: string): Observable<Booking> {
    return this.http.get<Booking>(`${this.apiUrl}/number/${bookingNumber}`);
  }

  cancelBooking(id: number): Observable<MessageResponse> {
    return this.http.put<MessageResponse>(`${this.apiUrl}/${id}/cancel`, {});
  }
}
