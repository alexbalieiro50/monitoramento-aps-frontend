import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  IndicatorListResponse,
  IndicatorResponse
} from '../../dto/responses';

@Injectable({
  providedIn: 'root'
})
export class IndicatorApiService {

  private readonly endpoint = '/api/indicators';

  constructor(
    private readonly http: HttpClient
  ) {}

  findAll(): Observable<IndicatorListResponse> {
    return this.http.get<IndicatorListResponse>(
      this.endpoint
    );
  }

  findById(id: string): Observable<IndicatorResponse> {
    return this.http.get<IndicatorResponse>(
      `${this.endpoint}/${id}`
    );
  }
}