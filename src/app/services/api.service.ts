import { Injectable, inject } from '@angular/core';

import {
  HttpClient,
  HttpHeaders,
  HttpParams
} from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private readonly http = inject(HttpClient);

  private readonly api = environment.apiUrl;

  get<T>(
    endpoint: string,
    params?: HttpParams
  ): Observable<T> {

    return this.http.get<T>(
      `${this.api}/${endpoint}`,
      { params }
    );

  }

  post<T>(
    endpoint: string,
    body: unknown
  ): Observable<T> {

    return this.http.post<T>(
      `${this.api}/${endpoint}`,
      body
    );

  }

  put<T>(
    endpoint: string,
    body: unknown
  ): Observable<T> {

    return this.http.put<T>(
      `${this.api}/${endpoint}`,
      body
    );

  }

  delete<T>(
    endpoint: string
  ): Observable<T> {

    return this.http.delete<T>(
      `${this.api}/${endpoint}`
    );

  }

}