import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResumoCardsComponent } from '../../components/resumo-cards/resumo-cards.component';
import { TabelaRegistrosComponent } from '../../components/tabela-registros/tabela-registros.component';
import { FinanceiroService } from '../../services/financeiro.service';

@Component({
  selector: 'app-dashboard-page',
  imports: [FormsModule, ResumoCardsComponent, TabelaRegistrosComponent],
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.css',
})
export class DashboardPage {
  private readonly financeiroService = inject(FinanceiroService);

  readonly filtroMes = signal(this.mesAtual());
  readonly filtroCategoria = signal('');
  readonly categorias = computed(() =>
    [...new Set(this.financeiroService.registros().map((registro) => registro.categoria))].sort(),
  );
  readonly registrosFiltrados = computed(() =>
    this.financeiroService.filtrarRegistros(this.filtroMes(), this.filtroCategoria()),
  );
  readonly resumo = computed(() => {
    const registros = this.registrosFiltrados();
    const totalEntradas = this.totalPorTipo(registros, 'entrada');
    const totalSaidas = this.totalPorTipo(registros, 'saida');
    const totalInvestimentos = this.totalPorTipo(registros, 'investimento');

    return {
      totalEntradas,
      totalSaidas,
      saldoAtual: totalEntradas - totalSaidas - totalInvestimentos,
    };
  });

  removerRegistro(id: string): void {
    this.financeiroService.removerRegistro(id);
  }

  private totalPorTipo(
    registros: ReturnType<FinanceiroService['registros']>,
    tipo: 'entrada' | 'saida' | 'investimento',
  ): number {
    return registros
      .filter((registro) => registro.tipo === tipo)
      .reduce((total, registro) => total + registro.valor, 0);
  }

  private mesAtual(): string {
    const hoje = new Date();
    return `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}`;
  }
}
