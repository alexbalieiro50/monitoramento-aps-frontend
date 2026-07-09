import { IndicatorPeriodicity } from './indicator-period.type';
import { IndicatorStatus } from './indicator-status.type';

export type IndicatorFilter = {
  methodologyId?: string;
  groupId?: string;
  indicatorId?: string;
  period?: IndicatorPeriodicity;
  startCompetency?: Date;
  endCompetency?: Date;
  status?: IndicatorStatus;
  search?: string;
};
