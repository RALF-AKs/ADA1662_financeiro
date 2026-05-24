export type NomePerfilFinanceiro = 'Conservador' | 'Moderado' | 'Arrojado';

export interface PerfilFinanceiro {
  nome: NomePerfilFinanceiro;
  percentualTetoGastos: number;
  descricao: string;
}

export const PERFIS_FINANCEIROS: readonly PerfilFinanceiro[] = [
  {
    nome: 'Conservador',
    percentualTetoGastos: 0.5,
    descricao: 'Limita despesas a 50% das entradas para reforçar a reserva.',
  },
  {
    nome: 'Moderado',
    percentualTetoGastos: 0.65,
    descricao: 'Equilibra despesas e poupança com teto de 65% das entradas.',
  },
  {
    nome: 'Arrojado',
    percentualTetoGastos: 0.8,
    descricao: 'Permite despesas de até 80% das entradas mensais.',
  },
];
