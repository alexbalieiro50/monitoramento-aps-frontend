import { Periodicity } from '../types/periodicity.type';
import { IndicatorCode, PeriodValue } from '../value-objects';
import { IndicatorGroup } from './indicator-group.model';
import { Methodology } from './methodology.model';

export interface IndicatorDefinition {
  id: string;
  code: IndicatorCode;
  name: string;
  description: string;
  unit: string;
  periodicity: Periodicity;
  group: IndicatorGroup;
  methodology: Methodology;
  active: boolean;
  periods: PeriodValue[];
}