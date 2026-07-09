import { ChartCategory } from './chart-category.model';
import { ChartSeries } from './chart-series.models';

export interface ChartData {

    categories: ChartCategory[];

    series: ChartSeries[];

}