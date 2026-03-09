import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movie } from '../models/movie';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private httpClient: HttpClient) {}

  cookieService = inject(CookieService);

  private getAuthHeaders(): HttpHeaders {
    const token = this.cookieService.get('token'); // Retrieve the token from local storage
    return new HttpHeaders({
      Authorization: `Bearer ${token}`, // Set the Authorization header with the token
    });
  }

  get<T>(url: string, p0: { headers: HttpHeaders }): Observable<T> {
    return this.httpClient.get<T>(url, { headers: this.getAuthHeaders() }); // Include headers in the request
  }

  post<T>(url: string, body: T): Observable<any> {
    return this.httpClient.post<any>(url, body, {
      headers: this.getAuthHeaders(),
    }); // Include headers in the request
  }
}
