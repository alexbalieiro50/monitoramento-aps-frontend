import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { IndicatorRepository } from '../../domain/repositories';
import { Indicator } from '../../domain/models';

import { IndicatorApiService } from '../api/indicator-api.service';
import { IndicatorMapper } from '../mappers/indicator.mapper';

@Injectable({
  providedIn: 'root',
})
export class IndicatorRepositoryImpl implements IndicatorRepository {
  constructor(private readonly api: IndicatorApiService) {}

  async findAll(): Promise<Indicator[]> {
    const response = await firstValueFrom(this.api.findAll());

    return response.items.map((indicator) => IndicatorMapper.toDomain(indicator));
  }

  async findById(id: string): Promise<Indicator | null> {
    const response = await firstValueFrom(this.api.findById(id));

    if (!response) {
      return null;
    }

    return IndicatorMapper.toDomain(response);
  }
}
