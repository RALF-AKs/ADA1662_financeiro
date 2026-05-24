import { CurrencyPipe } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-resumo-cards',
  imports: [CurrencyPipe],
  templateUrl: './resumo-cards.component.html',
  styleUrl: './resumo-cards.component.css',
})
export class ResumoCardsComponent {
  @Input() totalEntradas = 0;
  @Input() totalSaidas = 0;
  @Input() saldoAtual = 0;
}
