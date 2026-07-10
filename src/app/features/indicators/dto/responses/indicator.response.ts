import { PeriodicityDto } from '../shared';

export interface IndicatorResponse {
  id: string;
  code: string;
  name: string;
  description: string;
  unit: string;
  periodicity: PeriodicityDto;
  goal: number;
}
