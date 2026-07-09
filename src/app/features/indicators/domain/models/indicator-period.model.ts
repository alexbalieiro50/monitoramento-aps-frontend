import { PeriodValue } from '../value-objects';

export interface IndicatorPeriod {
  year: number;
  period: PeriodValue;
  target: number;
  result: number;
}