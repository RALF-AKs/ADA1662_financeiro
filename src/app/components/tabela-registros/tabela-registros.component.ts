import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RegistroFinanceiro, TipoRegistroFinanceiro } from '../../models/registro-financeiro.model';

@Component({
  selector: 'app-tabela-registros',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './tabela-registros.component.html',
  styleUrl: './tabela-registros.component.css',
})
export class TabelaRegistrosComponent {
  @Input() registros: RegistroFinanceiro[] = [];
  @Input() permitirRemocao = true;
  @Output() remover = new EventEmitter<string>();

  tipoLabel(tipo: TipoRegistroFinanceiro): string {
    const labels: Record<TipoRegistroFinanceiro, string> = {
      entrada: 'Entrada',
      saida: 'Saída',
      investimento: 'Investimento',
    };
    return labels[tipo];
  }
}
