import { Component, input } from '@angular/core';
import { BaseChart } from '../../base-chart/base-chart/base-chart';
import { ChartConfig } from '../../../models/chart-config.model';
import { ChartOptions } from '../../../models/chart-options.models';

@Component({
  selector: 'app-bar-chart',
  imports: [BaseChart],
  styleUrl: './bar-chart.css',
  template: `
    <app-base-chart
      [config]="config()"
      [options]="options()">
    >
    </app-base-chart>
  `,
})
export class BarChart {
  readonly config = input.required<ChartConfig>();
  readonly options = input.required<ChartOptions>();
}
