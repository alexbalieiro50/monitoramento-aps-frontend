import { DashboardData } from '../models/dashboard-data.model';

export const DASHBOARD_MOCK: DashboardData = {
  indicadores: [
    {
      id: '1',
      titulo: 'População',
      valor: '152.430',
      subtitulo: 'Pessoas cadastradas',
      icone: 'groups',
      cor: 'primary',
    },
  ],

  charts: {
    coverageEvolution: {
      categories: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
      values: [10, 20, 30, 40, 50, 60],
    },

    attendanceByTeam: {
      categories: ['Equipe A', 'Equipe B'],
      values: [70, 30],
    },

    ageDistribution: [10, 20, 30],

    territoryCoverage: [60, 40],
  },
};
