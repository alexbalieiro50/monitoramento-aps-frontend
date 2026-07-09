export interface TimeSeries {
  categories: string[];
  values: number[];
}

export interface DashboardIndicators {
  coverageEvolution: TimeSeries;
  attendanceByTeam: TimeSeries;

  ageDistribution: number[];
  territoryCoverage: number[];
}