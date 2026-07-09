import { ApexChart } from 'ng-apexcharts';

export interface ChartOptions {
  type?: ApexChart['type'];

  height?: number;
  width?: number;

  showToolbar?: boolean;
  showLegend?: boolean;

  animations?: boolean;
  responsive?: boolean;
}
