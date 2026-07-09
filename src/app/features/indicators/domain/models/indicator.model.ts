import { IndicatorDefinition } from './indicator-definition.model';
import { IndicatorPeriod } from './indicator-period.model';

export interface Indicator {
  readonly id: string;
  readonly definition: IndicatorDefinition;
  readonly periods: readonly IndicatorPeriod[];
}