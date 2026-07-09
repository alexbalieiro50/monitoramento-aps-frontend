export interface IndicatorResult {
  readonly id: string;
  readonly numerator: number;
  readonly denominator: number;
  readonly value: number;
  readonly targetValue?: number;
  readonly previousValue?: number;
  readonly lastUpdated: Date;
}