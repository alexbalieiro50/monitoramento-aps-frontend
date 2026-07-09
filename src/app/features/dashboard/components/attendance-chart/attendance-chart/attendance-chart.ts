import { Component, computed, inject, input } from '@angular/core';
import { ChartOptions } from '../../../../../shared/charts/models/chart-options.models';
import { DashboardChartMapper } from '../../../mappers/dashboard-chart.mapper';
import { DashboardData } from '../../../models/dashboard.model';
import { LineChart } from '../../../../../shared/charts/components/line-chart/line-chart/line-chart';
import { BarChart } from '../../../../../shared/charts/components/bar-chart/bar-chart/bar-chart';

@Component({
  selector: 'app-attendance-chart',
  imports: [BarChart],
  templateUrl: './attendance-chart.html',
  styleUrl: './attendance-chart.css',
})
export class AttendanceChart {
  readonly dashboard = input.required<DashboardData>();

  private readonly mapper = inject(DashboardChartMapper);

  readonly options: ChartOptions = {
    type: 'bar',
    height: 600,

    showLegend: false,
    showToolbar: false,
    animations: true,
  };
  readonly chartConfig = computed(() =>
    this.mapper.toAttendanceChart(this.dashboard().charts),
  );
}
