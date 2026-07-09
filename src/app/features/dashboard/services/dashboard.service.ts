import { inject, Injectable, signal, computed } from '@angular/core';
import { DashboardData } from '../models/dashboard-data.model';
import { DASHBOARD_MOCK } from '../mocks/dashboard.mock';
import { ApiService } from '../../../services/api.service';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly api = inject(ApiService);
  private readonly dashboardSignal = signal<DashboardData | null>(null);
  private readonly loadingSignal = signal(false);
  private readonly errorSignal = signal<string | null>(null);
  readonly dashboard = this.dashboardSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();
  readonly indicadores = computed(() => this.dashboardSignal()?.indicadores ?? []);

  constructor() {
    this.load();
  }

  load(): void {
    this.loadingSignal.set(true);

    // Temporário (mock)
    this.dashboardSignal.set(DASHBOARD_MOCK);

    this.loadingSignal.set(false);

    /**
     * Futuramente:
     *
     * this.api.get<DashboardData>('dashboard')
     *   .subscribe({
     *      next: data => this.dashboardSignal.set(data),
     *      error: () => this.errorSignal.set('Erro ao carregar dashboard'),
     *      complete: () => this.loadingSignal.set(false)
     *   });
     */
  }
}
