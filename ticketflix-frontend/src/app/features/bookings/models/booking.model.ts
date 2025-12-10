export interface Booking {
  id: number;
  bookingNumber: string;
  userId: number;
  userName: string;
  userEmail: string;
  showId: number;
  showDate: string;
  showTime: string;
  movieId: number;
  movieTitle: string;
  moviePosterUrl: string;
  movieDuration: number;
  movieGenre: string;
  movieLanguage: string;
  theaterId: number;
  theaterName: string;
  theaterLocation: string;
  theaterCity: string;
  screenId: number;
  screenName: string;
  screenType: string;
  totalSeats: number;
  totalAmount: number;
  bookingStatus: string;
  paymentStatus: string;
  bookingDate: string;
  seats: SeatInfo[];
  createdAt: string;
  updatedAt: string;
}

export interface SeatInfo {
  seatId: number;
  seatLabel: string;
  seatType: string;
  price: number;
}

export interface BookingRequest {
  showId: number;
  seatIds: number[];
  paymentMethod: string;
}

export interface SeatAvailability {
  screenId: number;
  screenName: string;
  totalSeats: number;
  availableSeats: number;
  bookedSeats: number;
  seats: SeatDetail[];
}

export interface SeatDetail {
  id: number;
  seatRow: string;
  seatNumber: number;
  seatLabel: string;
  seatType: string;
  price: number;
  isAvailable: boolean;
  isActive: boolean;
}