export interface Show {
  id: number;
  movieId: number;
  movieTitle: string;
  moviePosterUrl: string;
  movieDuration: number;
  movieGenre: string;
  movieLanguage: string;
  screenId: number;
  screenName: string;
  screenType: string;
  totalSeats: number;
  theaterId: number;
  theaterName: string;
  theaterLocation: string;
  theaterCity: string;
  showDate: string;
  showTime: string;
  endTime: string;
  formattedShowTime: string;
  availableSeats: number;
  basePrice: number;
  isActive: boolean;
  isBookable: boolean;
  createdAt: string;
  updatedAt: string;
}