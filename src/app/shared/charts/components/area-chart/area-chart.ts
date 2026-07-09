import { Component, input } from '@angular/core';
import { BaseChart } from '../base-chart/base-chart/base-chart';
import { ChartConfig } from '../../models/chart-config.model';

@Component({
  selector: 'app-area-chart',
  imports: [],
  templateUrl: './area-chart.html',
  styleUrl: './area-chart.css',
  template: `
    <app-base-chart
      [config]="config()"
      [options]="{
        type: 'area',
      }"
    >
    </app-base-chart>
  `,
})
export class AreaChart {
  readonly config = input.required<ChartConfig>();
}
