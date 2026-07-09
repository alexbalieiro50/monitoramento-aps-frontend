import { Component, input } from '@angular/core';
import { ChartConfig } from '../../../models/chart-config.model';
import { BaseChart } from '../../base-chart/base-chart/base-chart';
import { ChartOptions } from '../../../models/chart-options.models';

@Component({
  selector: 'app-line-chart',
  imports: [BaseChart],
  styleUrl: './line-chart.css',
  template: `
    <app-base-chart [config]="config()" [options]="options()"> </app-base-chart>
  `,
})
export class LineChart {
  readonly config = input.required<ChartConfig>();
  readonly options = input.required<ChartOptions>();
}
