export class IndicatorCode {
  public readonly value: string;

  constructor(value: string) {
    const normalizedValue = value?.trim();

    this.validate(normalizedValue);

    this.value = normalizedValue;
  }

  private validate(value: string | undefined): void {
    if (!value) {
      throw new Error('Indicator code cannot be empty.');
    }
  }

  public toString(): string {
    return this.value;
  }

  public equals(other: IndicatorCode): boolean {
    return this.value === other.value;
  }
}