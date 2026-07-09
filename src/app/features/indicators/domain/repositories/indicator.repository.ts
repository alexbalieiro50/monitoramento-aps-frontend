import { Indicator } from '../models';

export interface IndicatorRepository {
  findAll(): Promise<Indicator[]>;
  findById(id: string): Promise<Indicator | null>;
}
