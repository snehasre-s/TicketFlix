import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Movie, MovieRequest, MovieFilters } from '../models/movie.model';
import { MessageResponse } from '../../auth/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private apiUrl = `${environment.apiUrl}/movies`;

  constructor(private http: HttpClient) { }


  getAllMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(this.apiUrl);
  }

  getMovieById(id: number): Observable<Movie> {
    return this.http.get<Movie>(`${this.apiUrl}/${id}`);
  }

  getNowShowingMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.apiUrl}/now-showing`);
  }

  getUpcomingMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.apiUrl}/upcoming`);
  }

  searchMovies(filters: MovieFilters): Observable<Movie[]> {
    let params = new HttpParams();

    if (filters.title) {
      params = params.set('title', filters.title);
    }
    if (filters.genre) {
      params = params.set('genre', filters.genre);
    }
    if (filters.language) {
      params = params.set('language', filters.language);
    }

    return this.http.get<Movie[]>(`${this.apiUrl}/search`, { params });
  }

  getAllGenres(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/genres`);
  }

  getAllLanguages(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/languages`);
  }


  getAllMoviesForAdmin(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.apiUrl}/admin/all`);
  }

  createMovie(movie: MovieRequest): Observable<Movie> {
    return this.http.post<Movie>(`${this.apiUrl}/admin`, movie);
  }

  updateMovie(id: number, movie: MovieRequest): Observable<Movie> {
    return this.http.put<Movie>(`${this.apiUrl}/admin/${id}`, movie);
  }

  deleteMovie(id: number): Observable<MessageResponse> {
    return this.http.delete<MessageResponse>(`${this.apiUrl}/admin/${id}`);
  }

  permanentDeleteMovie(id: number): Observable<MessageResponse> {
    return this.http.delete<MessageResponse>(`${this.apiUrl}/admin/${id}/permanent`);
  }
}
