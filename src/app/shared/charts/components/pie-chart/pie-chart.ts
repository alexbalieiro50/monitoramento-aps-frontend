import { Component, input } from '@angular/core';
import { ChartConfig } from '../../models/chart-config.model';
import { BaseChart } from '../base-chart/base-chart/base-chart';

@Component({
  selector: 'app-pie-chart',
  imports: [],
  templateUrl: './pie-chart.html',
  styleUrl: './pie-chart.css',
  template: `
    <app-base-chart
      [config]="config()"
      [options]="{
        type: 'area'
      }">
    </app-base-chart>
  `
})
export class PieChart {
  readonly config = input.required<ChartConfig>();
}
