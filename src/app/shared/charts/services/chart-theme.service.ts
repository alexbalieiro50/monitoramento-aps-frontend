import { Injectable, signal } from '@angular/core';
import { ChartTheme } from '../models/chart-theme.model';

@Injectable({
  providedIn: 'root',
})
export class ChartThemeService {
  private readonly defaultTheme: ChartTheme = {
    colors: ['#1976D2', '#26A69A', '#66BB6A', '#FFA726', '#EF5350', '#7E57C2', '#29B6F6'],
    fontFamily: 'Roboto, sans-serif',
    borderRadius: 6,
    gridColor: '#E5E7EB',
    tooltipTheme: 'light',
  };

  readonly theme = signal<ChartTheme>({
    ...this.defaultTheme,
    colors: [...this.defaultTheme.colors],
  });

  updateTheme(theme: Partial<ChartTheme>): void {
    this.theme.update((current) => ({
      ...current,
      ...theme,
    }));
  }

  reset(): void {
    this.theme.set({
      ...this.defaultTheme,
      colors: [...this.defaultTheme.colors],
    });
  }
}
