import { Injectable } from '@angular/core';
import { DashboardIndicators } from '../models/dashboard-indicators.model';
import { ChartConfig } from '../../../shared/charts/models/chart-config.model';

@Injectable({
  providedIn: 'root',
})
export class DashboardChartMapper {
  toCoverageChart(indicators: DashboardIndicators): ChartConfig {
    return {
      title: 'Cobertura APS',
      categories: indicators.coverageEvolution.categories,
      series: [
        {
          name: 'Cobertura',
          data: indicators.coverageEvolution.values,
        },
      ],
    };
  }

  toAttendanceChart(indicators: DashboardIndicators): ChartConfig {
    return {
      title: 'Atendimentos por Equipe',
      categories: indicators.attendanceByTeam.categories,
      series: [
        {
          name: 'Atendimentos',
          data: indicators.attendanceByTeam.values,
        },
      ],
    };
  }

  toAgeDistributionChart(indicators: DashboardIndicators): ChartConfig {
    return {
      title: 'Faixa Etária',
      labels: ['0–17', '18–39', '40–59', '60+'],
      series: [
        {
          data: indicators.ageDistribution,
        },
      ],
    };
  }

  toTerritoryChart(indicators: DashboardIndicators): ChartConfig {
    return {
      title: 'Cobertura por Território',
      labels: ['Norte', 'Sul', 'Leste', 'Oeste'],
      series: [
        {
          data: indicators.territoryCoverage,
        },
      ],
    };
  }
}
