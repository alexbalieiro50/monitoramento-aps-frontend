export type CardColor =
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

export interface Indicador {
  id: string;
  titulo: string;
  valor: string | number;
  subtitulo: string;
  icone: string;
  cor: CardColor;
}