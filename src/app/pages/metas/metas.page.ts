import { CurrencyPipe, PercentPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  NomePerfilFinanceiro,
  PERFIS_FINANCEIROS,
  PerfilFinanceiro,
} from '../../models/perfil-financeiro.model';
import { FinanceiroService } from '../../services/financeiro.service';

type StatusMeta = 'saudavel' | 'atencao' | 'critico';

@Component({
  selector: 'app-metas-page',
  imports: [CurrencyPipe, FormsModule, PercentPipe],
  templateUrl: './metas.page.html',
  styleUrl: './metas.page.css',
})
export class MetasPage {
  private readonly financeiroService = inject(FinanceiroService);

  readonly perfis = PERFIS_FINANCEIROS;
  readonly perfilSelecionado = signal<NomePerfilFinanceiro>('Moderado');
  readonly mesSelecionado = signal(this.mesAtual());
  readonly perfil = computed(
    () =>
      this.perfis.find((perfil) => perfil.nome === this.perfilSelecionado()) as PerfilFinanceiro,
  );
  readonly meta = computed(() => {
    const registros = this.financeiroService.filtrarRegistros(this.mesSelecionado(), '');
    const entradas = registros
      .filter((registro) => registro.tipo === 'entrada')
      .reduce((total, registro) => total + registro.valor, 0);
    const gastos = registros
      .filter((registro) => registro.tipo === 'saida')
      .reduce((total, registro) => total + registro.valor, 0);
    const tetoGastos = entradas * this.perfil().percentualTetoGastos;
    const saldoRestante = tetoGastos - gastos;
    const diasRestantes = this.diasRestantesNoMes(this.mesSelecionado());

    return {
      entradas,
      gastos,
      tetoGastos,
      saldoRestante,
      diasRestantes,
      margemDiaria: diasRestantes ? saldoRestante / diasRestantes : saldoRestante,
      status: this.calcularStatus(entradas, tetoGastos, saldoRestante),
    };
  });

  statusTexto(status: StatusMeta): string {
    const textos: Record<StatusMeta, string> = {
      saudavel: 'Saudável',
      atencao: 'Atenção',
      critico: 'Crítico',
    };
    return textos[status];
  }

  private calcularStatus(entradas: number, tetoGastos: number, saldoRestante: number): StatusMeta {
    if (!entradas || saldoRestante < 0) {
      return 'critico';
    }

    if (saldoRestante <= tetoGastos * 0.2) {
      return 'atencao';
    }

    return 'saudavel';
  }

  private diasRestantesNoMes(mes: string): number {
    const [ano, numeroMes] = mes.split('-').map(Number);
    const ultimoDia = new Date(ano, numeroMes, 0).getDate();
    const mesAtual = this.mesAtual();

    if (mes < mesAtual) {
      return 0;
    }

    if (mes > mesAtual) {
      return ultimoDia;
    }

    return ultimoDia - new Date().getDate() + 1;
  }

  private mesAtual(): string {
    const hoje = new Date();
    return `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}`;
  }
}
