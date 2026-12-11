# 0001. Pastas por funcionalidade

Situação: substituída pela 0007, em 10/12/2026

## Problema

Com dezenas de telas, cada arquivo precisa de um lugar óbvio, e quem chega precisa achá-lo sem perguntar.

## Opções

- Por tipo: components, hooks e pages, com todos os assuntos misturados.
- Por funcionalidade: uma pasta por assunto do negócio, e uma base compartilhada.

## Escolha

Por funcionalidade: `src/app`, `src/features` e a base `src/components`, `src/hooks` e `src/lib`. A importação vai num sentido só: base, depois features, depois app.

## Por quê

O que muda junto fica junto, e cada feature só se expõe pelo seu `index.ts`.

## Custo

Decidir quando algo sai de uma feature e vai para a base: quando duas features precisarem dele.
