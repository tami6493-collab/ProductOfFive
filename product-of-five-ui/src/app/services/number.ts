import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';
import { environment } from '../../environments/environment'; 

export interface CheckResponse {
  input: string;
  result: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NumberService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  checkNumber(input: string): Observable<CheckResponse> {
    const start = performance.now(); 

    return this.http.get<CheckResponse>(`${this.apiUrl}?input=${input}`, { observe: 'response' })
      .pipe(
        tap(response => {
          const duration = performance.now() - start;
          console.log(`API call duration: ${duration.toFixed(2)} ms`);
        }),
        map(response => response.body!),
        catchError((error: HttpErrorResponse) => {
          if (error.status === 429) {
            const retryAfter = error.headers.get('Retry-After');
            console.warn(`Rate limit exceeded. Retry after ${retryAfter ?? 'unknown'} seconds.`);
          }
          return throwError(() => error);
        })
      );
  }
}
