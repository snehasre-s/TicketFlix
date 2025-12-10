export interface Movie {
  id: number;
  title: string;
  description: string;
  duration: number;
  formattedDuration: string;
  genre: string;
  language: string;
  releaseDate: string;
  rating: number;
  posterUrl: string;
  trailerUrl: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MovieRequest {
  title: string;
  description: string;
  duration: number;
  genre: string;
  language: string;
  releaseDate: string;
  rating?: number;
  posterUrl: string;
  trailerUrl?: string;
  isActive?: boolean;
}

export interface MovieFilters {
  title?: string;
  genre?: string;
  language?: string;
}