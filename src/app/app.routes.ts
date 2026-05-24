import { Routes } from '@angular/router';
import { DashboardPage } from './pages/dashboard/dashboard.page';
import { LancamentosPage } from './pages/lancamentos/lancamentos.page';
import { MetasPage } from './pages/metas/metas.page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', component: DashboardPage, title: 'Dashboard | Controle Financeiro' },
  { path: 'lancamentos', component: LancamentosPage, title: 'Lançamentos | Controle Financeiro' },
  { path: 'metas', component: MetasPage, title: 'Metas | Controle Financeiro' },
  { path: '**', redirectTo: 'dashboard' },
];
