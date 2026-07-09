export class PeriodValue {
  public readonly value: number;

  private constructor(value: number) {
    this.value = value;
  }

  public static create(value: number): PeriodValue {
    PeriodValue.validate(value);

    return new PeriodValue(value);
  }

  private static validate(value: number): void {
    if (!Number.isFinite(value) || value <= 0) {
      throw new Error('Period must be greater than zero.');
    }
  }

  public equals(other: PeriodValue): boolean {
    return this.value === other.value;
  }
}