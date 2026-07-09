export interface Methodology {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly formula: string;
  readonly numerator: string;
  readonly denominator: string;
  readonly interpretation: string;
  readonly source: string;
  readonly notes?: string;
}