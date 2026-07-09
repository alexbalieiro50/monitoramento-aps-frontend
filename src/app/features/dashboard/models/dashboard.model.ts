import { DashboardIndicators } from "./dashboard-indicators.model";

export interface DashboardData {
  indicadores: Indicador[];
  charts: DashboardIndicators;
}

export interface Indicador {
  titulo: string;
  valor: number | string;
  subtitulo?: string;
  icone: string;
  cor: 'primary' | 'success' | 'warning' | 'danger' | 'info';
}
