import { Injectable } from '@angular/core';

import {
  ApexChart,
  ApexDataLabels,
  ApexGrid,
  ApexLegend,
  ApexStroke,
  ApexTitleSubtitle,
  ApexTooltip,
  ApexXAxis,
} from 'ng-apexcharts';

import { ChartConfig } from '../models/chart-config.model';
import { ChartOptions } from '../models/chart-options.models';
import { ChartDefinition } from '../models/chart-definition.model';
import { ChartThemeService } from './chart-theme.service';

@Injectable({
  providedIn: 'root',
})
export class ChartBuilderService {
  constructor(private readonly theme: ChartThemeService) {}

  build(config: ChartConfig, options: ChartOptions): ChartDefinition {
    const type: ApexChart['type'] = options.type ?? 'line';

    if (type === 'pie' || type === 'donut') {
      return this.buildCircularChart(config, options, type);
    }

    return this.buildAxisChart(config, options, type);
  }

  private buildAxisChart(
    config: ChartConfig,
    options: ChartOptions,
    type: ApexChart['type'],
  ): ChartDefinition {
    return {
      chart: this.buildChart(type, options),
      series: config.series,
      xaxis: this.buildXAxis(config),
      labels: config.labels ?? [],
      legend: this.buildLegend(options),
      stroke: this.buildStroke(),
      title: this.buildTitle(config.title),
      dataLabels: this.buildDataLabels(),
      grid: this.buildGrid(),
      tooltip: this.buildTooltip(),
      colors: this.buildColors(),
    };
  }

  private buildCircularChart(
    config: ChartConfig,
    options: ChartOptions,
    type: ApexChart['type'],
  ): ChartDefinition {
    return {
      chart: this.buildChart(type, options),
      series: config.series[0]?.data ?? [],
      xaxis: {
        categories: [],
      },

      labels: config.labels ?? [],
      legend: this.buildLegend(options),
      stroke: this.buildStroke(),
      title: this.buildTitle(config.title),
      dataLabels: this.buildDataLabels(),
      grid: this.buildGrid(),
      tooltip: this.buildTooltip(),
      colors: this.buildColors(),
    };
  }

  private buildChart(type: ApexChart['type'], options: ChartOptions): ApexChart {
    return {
      type,
      height: options.height ?? 350,
      width: options.width,
      toolbar: {
        show: options.showToolbar ?? false,
      },
      animations: {
        enabled: options.animations ?? true,
      },
      fontFamily: this.theme.theme().fontFamily,
    };
  }

  private buildTitle(title: string): ApexTitleSubtitle {
    return {
      text: title,
      style: {
        fontFamily: this.theme.theme().fontFamily,
      },
    };
  }

  private buildLegend(options: ChartOptions): ApexLegend {
    return {
      show: options.showLegend ?? true,
      fontFamily: this.theme.theme().fontFamily,
    };
  }

  private buildXAxis(config: ChartConfig): ApexXAxis {
    return {
      categories: config.categories ?? [],
    };
  }

  private buildStroke(): ApexStroke {
    return {
      curve: 'smooth',
      width: 2,
    };
  }

  private buildGrid(): ApexGrid {
    return {
      borderColor: this.theme.theme().gridColor,
    };
  }

  private buildTooltip(): ApexTooltip {
    return {
      theme: this.theme.theme().tooltipTheme,
    };
  }

  private buildColors(): string[] {
    return this.theme.theme().colors;
  }

  private buildDataLabels(): ApexDataLabels {
    return {
      enabled: false,
    };
  }
}
