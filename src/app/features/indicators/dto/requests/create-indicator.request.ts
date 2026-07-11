import { PeriodicityDto } from '../shared';

export interface CreateIndicatorRequest {
  code: string;
  name: string;
  description: string;
  unit: string;
  periodicity: PeriodicityDto;
  goal: number;
}
