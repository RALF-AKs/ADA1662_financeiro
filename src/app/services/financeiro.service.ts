import { Injectable, signal } from '@angular/core';
import { RegistroFinanceiro, TipoRegistroFinanceiro } from '../models/registro-financeiro.model';

export type NovoRegistroFinanceiro = Omit<RegistroFinanceiro, 'id'>;

@Injectable({ providedIn: 'root' })
export class FinanceiroService {
  private readonly storageKey = 'dashboard-controle-financeiro.registros';
  private readonly registrosSignal = signal<RegistroFinanceiro[]>(this.lerRegistros());

  readonly registros = this.registrosSignal.asReadonly();

  adicionarRegistro(registro: NovoRegistroFinanceiro): void {
    this.validarRegistro(registro);

    const novoRegistro: RegistroFinanceiro = {
      ...registro,
      descricao: registro.descricao.trim(),
      categoria: registro.categoria.trim(),
      id: this.gerarId(),
    };

    this.gravarRegistros([novoRegistro, ...this.registrosSignal()]);
  }

  removerRegistro(id: string): void {
    this.gravarRegistros(this.registrosSignal().filter((registro) => registro.id !== id));
  }

  filtrarRegistros(mes: string, categoria: string): RegistroFinanceiro[] {
    return this.registrosSignal().filter((registro) => {
      const pertenceAoMes = !mes || registro.data.startsWith(mes);
      const pertenceACategoria = !categoria || registro.categoria === categoria;
      return pertenceAoMes && pertenceACategoria;
    });
  }

  private validarRegistro(registro: NovoRegistroFinanceiro): void {
    const tiposPermitidos: TipoRegistroFinanceiro[] = ['entrada', 'saida', 'investimento'];

    if (!registro.descricao.trim() || !registro.categoria.trim() || !registro.data) {
      throw new Error('Preencha descrição, categoria e data.');
    }

    if (!tiposPermitidos.includes(registro.tipo)) {
      throw new Error('Tipo de registro inválido.');
    }

    if (!Number.isFinite(registro.valor) || registro.valor <= 0) {
      throw new Error('Informe um valor maior que zero.');
    }

    if (registro.tipo !== 'investimento' && registro.data > this.dataAtual()) {
      throw new Error('Entradas e saídas não podem ter data futura.');
    }
  }

  private lerRegistros(): RegistroFinanceiro[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    try {
      const conteudo = localStorage.getItem(this.storageKey);
      return conteudo ? (JSON.parse(conteudo) as RegistroFinanceiro[]) : [];
    } catch {
      return [];
    }
  }

  private gravarRegistros(registros: RegistroFinanceiro[]): void {
    this.registrosSignal.set(registros);

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.storageKey, JSON.stringify(registros));
    }
  }

  private gerarId(): string {
    return typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  private dataAtual(): string {
    const hoje = new Date();
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const dia = String(hoje.getDate()).padStart(2, '0');
    return `${hoje.getFullYear()}-${mes}-${dia}`;
  }
}
