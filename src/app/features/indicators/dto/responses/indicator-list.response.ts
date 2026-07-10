import { IndicatorResponse } from './indicator.response';

export interface IndicatorListResponse {
  items: IndicatorResponse[];
  total: number;
}