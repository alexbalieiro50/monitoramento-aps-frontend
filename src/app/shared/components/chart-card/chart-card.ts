import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-chart-card',
  imports: [],
  templateUrl: './chart-card.html',
  styleUrl: './chart-card.css',
   changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChartCard {
  readonly title = input.required<string>();

  readonly subtitle = input('');
}
