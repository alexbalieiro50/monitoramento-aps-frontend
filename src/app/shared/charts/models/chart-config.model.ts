import { ChartSeries } from './chart-series.models';

export interface ChartConfig {
  title: string;
  categories?: string[];
  labels?: string[];
  series: ChartSeries[];
}
