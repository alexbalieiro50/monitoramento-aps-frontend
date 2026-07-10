import { IndicatorPeriodDto } from '../shared';

export interface CreateIndicatorRequest {
  code: string;
  name: string;
  description: string;
  unit: string;
  periodicity: IndicatorPeriodDto;
  goal: number;
}