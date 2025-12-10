import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Show } from '../models/show.model';
import { ShowRequest } from '../../admin/models/admin.model';
import { MessageResponse } from '../../auth/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class ShowService {
  private apiUrl = `${environment.apiUrl}/shows`;

  constructor(private http: HttpClient) { }


  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(`${this.apiUrl}/${id}`);
  }

  getShowsByMovie(movieId: number): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.apiUrl}/movie/${movieId}`);
  }

  getShowsByMovieAndDate(movieId: number, date: string): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.apiUrl}/movie/${movieId}/date/${date}`);
  }

  getShowsByMovieCityAndDate(movieId: number, city: string, date: string): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.apiUrl}/movie/${movieId}/city/${city}/date/${date}`);
  }

  getUpcomingShowsByMovie(movieId: number): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.apiUrl}/movie/${movieId}/upcoming`);
  }


  createShow(show: ShowRequest): Observable<Show> {
    return this.http.post<Show>(`${this.apiUrl}/admin`, show);
  }

  updateShow(id: number, show: ShowRequest): Observable<Show> {
    return this.http.put<Show>(`${this.apiUrl}/admin/${id}`, show);
  }

  deleteShow(id: number): Observable<MessageResponse> {
    return this.http.delete<MessageResponse>(`${this.apiUrl}/admin/${id}`);
  }
}
