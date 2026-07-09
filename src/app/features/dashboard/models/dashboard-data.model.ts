import { DashboardIndicators } from './dashboard-indicators.model';
import { Indicador } from './indicator.model';

export interface DashboardData {
  indicadores: Indicador[];
  charts: DashboardIndicators;
}
