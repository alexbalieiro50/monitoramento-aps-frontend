import { Component, input } from '@angular/core';
import { BaseChart } from '../base-chart/base-chart/base-chart';
import { ChartConfig } from '../../models/chart-config.model';

@Component({
  selector: 'app-donut-chart',
  imports: [],
  templateUrl: './donut-chart.html',
  styleUrl: './donut-chart.css',
  template: `
    <app-base-chart
      [config]="config()"
      [options]="{
        type: 'area'
      }">
    </app-base-chart>
  `
})
export class DonutChart {
  readonly config = input.required<ChartConfig>();
}
