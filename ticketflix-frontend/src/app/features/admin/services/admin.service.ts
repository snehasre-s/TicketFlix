import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Theater, Screen } from '../models/admin.model';

@Injectable({
    providedIn: 'root'
})
export class AdminService {
    private theaterApiUrl = `${environment.apiUrl}/theaters`;

    constructor(private http: HttpClient) { }


    getAllTheaters(): Observable<Theater[]> {
        return this.http.get<Theater[]>(`${this.theaterApiUrl}/admin/all`);
    }

    getTheaterById(id: number): Observable<Theater> {
        return this.http.get<Theater>(`${this.theaterApiUrl}/${id}`);
    }


    getScreensByTheater(theaterId: number): Observable<Screen[]> {


        return this.http.get<Screen[]>(`${this.theaterApiUrl}/${theaterId}/screens`);
    }
}
