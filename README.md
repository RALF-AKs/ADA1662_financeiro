# ADA1662 Financeiro — Dashboard de Controle Financeiro

Aplicação web desenvolvida em Angular para controle financeiro pessoal. O sistema permite registrar receitas, despesas e investimentos, acompanhar o saldo mensal, filtrar lançamentos e calcular metas de gastos conforme o perfil financeiro escolhido.

## Objetivo

O projeto foi desenvolvido como aplicação final de front-end com Angular, aplicando conceitos de componentização, rotas, comunicação entre componentes, persistência local, formulários, validações e regras de negócio.

## Funcionalidades

- Dashboard com resumo financeiro do mês
- Cards com total de entradas, saídas e saldo atual
- Cadastro de lançamentos financeiros
- Remoção de registros
- Listagem em tabela
- Filtros por mês e categoria
- Cadastro de receitas, despesas e investimentos
- Validação para impedir datas futuras em receitas e despesas
- Permissão de datas futuras para planejamento de investimentos
- Persistência de dados no `localStorage`
- Tela de metas financeiras
- Perfis de consumo: Conservador, Moderado e Arrojado
- Cálculo de teto de gastos
- Cálculo de saldo restante da meta
- Cálculo de margem diária até o fim do mês
- Exibição de status financeiro
- Layout responsivo

## Regras de negócio

Cada lançamento financeiro possui:

- ID gerado automaticamente
- Descrição
- Tipo: Entrada, Saída ou Investimento
- Categoria
- Data
- Valor

As receitas e despesas não podem ser cadastradas com data futura. Investimentos podem ser lançados em datas futuras para permitir planejamento financeiro.

Os perfis financeiros definem o percentual máximo de gastos em relação às entradas mensais:

| Perfil | Percentual máximo de gastos |
|---|---:|
| Conservador | 50% |
| Moderado | 70% |
| Arrojado | 80% |

A partir desses dados, o sistema calcula o teto de gastos, os gastos já realizados, o saldo restante da meta e a margem diária disponível até o fim do mês.

## Arquitetura Angular

O projeto utiliza uma arquitetura baseada em componentes standalone do Angular.

Principais recursos aplicados:

- Componentização
- Rotas com Angular Router
- Services com `@Injectable`
- Injeção de dependência
- Comunicação entre componentes com `@Input()` e `@Output()`
- Persistência com `localStorage`
- Manipulação de datas com recursos nativos do JavaScript
- Formatação monetária em padrão brasileiro
- Organização por páginas, componentes compartilhados, models e services

## Estrutura principal

```text
src/app/
  core/
    models/
      perfil-financeiro.model.ts
      registro-financeiro.model.ts
    services/
      financeiro.service.ts

  pages/
    dashboard/
    lancamentos/
    metas/

  shared/
    components/
      header/
      resumo-cards/
      tabela-registros/

  app.routes.ts
  app.ts
