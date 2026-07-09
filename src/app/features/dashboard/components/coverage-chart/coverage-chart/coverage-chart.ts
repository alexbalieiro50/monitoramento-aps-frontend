import { Component, computed, inject, input } from '@angular/core';
import { ChartOptions } from '../../../../../shared/charts/models/chart-options.models';
import { ChartConfig } from '../../../../../shared/charts/models/chart-config.model';
import { DashboardChartMapper } from '../../../mappers/dashboard-chart.mapper';
import { DashboardService } from '../../../services/dashboard.service';
import { LineChart } from '../../../../../shared/charts/components/line-chart/line-chart/line-chart';
import { ChartCard } from '../../../../../shared/components/chart-card/chart-card';
import { BaseChart } from '../../../../../shared/charts/components/base-chart/base-chart/base-chart';
import { DashboardData } from '../../../models/dashboard-data.model';

@Component({
  selector: 'app-coverage-chart',
  imports: [LineChart],
  templateUrl: './coverage-chart.html',
  styleUrl: './coverage-chart.css',
})
export class CoverageChart {
  readonly dashboard = input.required<DashboardData>();

  private readonly mapper = inject(DashboardChartMapper);

  readonly options: ChartOptions = {
    type: 'line',
    height: 350,
    showLegend: false,
    showToolbar: false,
    animations: true,
  };
  readonly chartConfig = computed(() =>
    this.mapper.toCoverageChart(this.dashboard().charts),
  );
}
