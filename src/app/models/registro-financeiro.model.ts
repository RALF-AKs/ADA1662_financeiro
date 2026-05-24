export type TipoRegistroFinanceiro = 'entrada' | 'saida' | 'investimento';

export interface RegistroFinanceiro {
  id: string;
  descricao: string;
  tipo: TipoRegistroFinanceiro;
  categoria: string;
  data: string;
  valor: number;
}
