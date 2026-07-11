import { IndicatorResponse } from '../../dto/responses';
import { Indicator, IndicatorDefinition, IndicatorPeriod, IndicatorCode, PeriodValue } from '../../domain';

export class IndicatorMapper {
  public static toDomain(response: IndicatorResponse): Indicator {
    return {
      id: response.id,
      definition: this.toDefinition(response),
      periods: response.periods.map((period) => this.toPeriod(period)),
    };
  }

  private static toDefinition(response: IndicatorResponse): IndicatorDefinition {
    return {
      id: response.id,
      code: new IndicatorCode(response.code),
      name: response.name,
      description: response.description,
      unit: response.unit,
      periodicity: response.periodicity,
      group: this.toGroup(response.group),
      methodology: this.toMethodology(response.methodology),
      active: response.active,
    };
  }

  private static toPeriod(period: IndicatorResponse['periods'][number]): IndicatorPeriod {
    return {
      year: period.year,
      period: PeriodValue.create(period.period),
      target: period.target,
      result: period.result,
    };
  }
  private static toGroup(group: IndicatorResponse['group']): IndicatorDefinition['group'] {
    return {
      id: group.id,
      code: group.code,
      name: group.name,
      description: group.description,
      order: group.order,
      active: group.active,
    };
  }

  private static toMethodology(methodology: IndicatorResponse['methodology']): IndicatorDefinition['methodology'] {
    return {
      id: methodology.id,
      title: methodology.title,
      description: methodology.description,
      formula: methodology.formula,
      numerator: methodology.numerator,
      denominator: methodology.denominator,
      interpretation: methodology.interpretation,
      source: methodology.source,
      notes: methodology.notes,
    };
  }
}
