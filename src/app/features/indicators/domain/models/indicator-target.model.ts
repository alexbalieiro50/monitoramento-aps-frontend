export interface IndicatorTarget {
  readonly id: string;
  readonly value: number;
  readonly minimum?: number;
  readonly maximum?: number;
  readonly description?: string;
}