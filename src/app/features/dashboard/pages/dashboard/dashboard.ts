import { Component, inject } from '@angular/core';
import { PageLayout } from '../../../../shared/components/page-layout/page-layout';
import { DashboardService } from '../../services/dashboard.service';
import { CoverageChart } from '../../components/coverage-chart/coverage-chart/coverage-chart';
import { AttendanceChart } from '../../components/attendance-chart/attendance-chart/attendance-chart';

@Component({
  selector: 'app-dashboard',
  imports: [PageLayout, CoverageChart, AttendanceChart],

  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  readonly dashboardService = inject(DashboardService);
}
