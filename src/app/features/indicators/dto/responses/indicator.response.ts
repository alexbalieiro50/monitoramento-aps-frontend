import {
  IndicatorGroupResponse,
  IndicatorPeriodResponse,
  MethodologyResponse
} from '.';
import { PeriodicityDto } from '../shared';

export interface IndicatorResponse {
  id: string;
  code: string;
  name: string;
  description: string;
  unit: string;
  periodicity: PeriodicityDto;
  group: IndicatorGroupResponse;
  methodology: MethodologyResponse;
  active: boolean;
  periods: IndicatorPeriodResponse[];
}
