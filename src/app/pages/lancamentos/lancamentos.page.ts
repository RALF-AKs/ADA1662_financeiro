import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TabelaRegistrosComponent } from '../../components/tabela-registros/tabela-registros.component';
import { TipoRegistroFinanceiro } from '../../models/registro-financeiro.model';
import { FinanceiroService } from '../../services/financeiro.service';

interface FormularioRegistro {
  descricao: string;
  tipo: TipoRegistroFinanceiro;
  categoria: string;
  data: string;
  valor: number | null;
}

@Component({
  selector: 'app-lancamentos-page',
  imports: [FormsModule, TabelaRegistrosComponent],
  templateUrl: './lancamentos.page.html',
  styleUrl: './lancamentos.page.css',
})
export class LancamentosPage {
  private readonly financeiroService = inject(FinanceiroService);

  readonly filtroMes = signal('');
  readonly filtroCategoria = signal('');
  readonly mensagemErro = signal('');
  readonly categorias = computed(() =>
    [...new Set(this.financeiroService.registros().map((registro) => registro.categoria))].sort(),
  );
  readonly registrosFiltrados = computed(() =>
    this.financeiroService.filtrarRegistros(this.filtroMes(), this.filtroCategoria()),
  );

  novoRegistro: FormularioRegistro = this.formularioInicial();

  salvarRegistro(): void {
    this.mensagemErro.set('');

    try {
      this.financeiroService.adicionarRegistro({
        descricao: this.novoRegistro.descricao,
        tipo: this.novoRegistro.tipo,
        categoria: this.novoRegistro.categoria,
        data: this.novoRegistro.data,
        valor: Number(this.novoRegistro.valor),
      });
      this.novoRegistro = this.formularioInicial();
    } catch (error) {
      this.mensagemErro.set(
        error instanceof Error ? error.message : 'Não foi possível salvar o registro.',
      );
    }
  }

  removerRegistro(id: string): void {
    this.financeiroService.removerRegistro(id);
  }

  maximoDataPermitida(): string | null {
    return this.novoRegistro.tipo === 'investimento' ? null : this.dataAtual();
  }

  private formularioInicial(): FormularioRegistro {
    return {
      descricao: '',
      tipo: 'saida',
      categoria: '',
      data: this.dataAtual(),
      valor: null,
    };
  }

  private dataAtual(): string {
    const hoje = new Date();
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const dia = String(hoje.getDate()).padStart(2, '0');
    return `${hoje.getFullYear()}-${mes}-${dia}`;
  }
}
