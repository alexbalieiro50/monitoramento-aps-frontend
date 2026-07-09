import { computed, Component, input, inject } from '@angular/core';
import { ChartConfig } from '../../../models/chart-config.model';
import { ChartOptions } from '../../../models/chart-options.models';
import { NgApexchartsModule } from 'ng-apexcharts';

import { ChartBuilderService } from '../../../services/chart-builder.service';

@Component({
  selector: 'app-base-chart',
  imports: [NgApexchartsModule],
  templateUrl: './base-chart.html',
  styleUrl: './base-chart.css',
})
export class BaseChart {
  private readonly builder = inject(ChartBuilderService);
  readonly config = input.required<ChartConfig>();
  readonly options = input<ChartOptions>({});
  readonly definition = computed(() => this.builder.build(this.config(), this.options()));
}
