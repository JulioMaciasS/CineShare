import { inject, Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';
import { CookieService } from 'ngx-cookie-service';
import { appConfig } from '../config/app-config';
// import { Movies,PaginationParams } from '../types';

@Injectable({
providedIn: 'root'
})
export class MoviesService {
  
  private apiUrl = appConfig.apiBaseUrl;

  constructor(private apiService: ApiService) { }

  cookieService = inject(CookieService);

  getMovies = (url: string): Observable<any> => {
    const token = this.cookieService.get('token'); // Retrieve the token from local storage
    const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}` // Set the Authorization header with the token
    });

    return this.apiService.get(`${this.apiUrl}${url}`, { headers }); // Include headers in the request
}

addMovie = (url: string, body: any): Observable<any> => {
  return this.apiService.post(`${this.apiUrl}${url}`, body);
};

getMyMovies = (url: string): Observable<any> => {
  const token = this.cookieService.get('token'); // Retrieve the token from local storage
  const email = this.cookieService.get('userEmail'); // Retrieve the email from local storage
  const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}` // Set the Authorization header with the token
  });

  // Append email as a query parameter
  const fullUrl = `${this.apiUrl}${url}?email=${encodeURIComponent(email || '')}`;

  return this.apiService.get(fullUrl, { headers }); // Include headers in the request
}

addMyMovie = (url: string, body: any): Observable<any> => {
  const email = this.cookieService.get('userEmail'); // Retrieve the email from local storage
  
  const fullUrl = `${this.apiUrl}${url}?email=${encodeURIComponent(email || '')}`;

  return this.apiService.post(fullUrl, body);
};

addLike = (url: string, body: { movieId: number, userEmail: string }): Observable<any> => {
  return this.apiService.post(`${this.apiUrl}${url}`,body);  // specify responseType as text
};

}
