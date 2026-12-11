# 0002. Vite, React e TypeScript

Situação: aceita, 09/12/2026

## Problema

Um app interno, atrás de login, que conversa com uma API separada. Precisamos de um ponto de partida com build rápido e tipos.

## Opções

- Um framework, como Next.js ou React Router em modo framework: convenção de rotas, carregamento de dados e, se preciso, página montada no servidor.
- Vite com React, com as bibliotecas que a equipe escolhe para rotas e dados.

## Escolha

Vite com React e TypeScript, a partir do modelo `react-ts`.

## Por quê

O app não precisa de busca do Google nem de páginas montadas no servidor, e a equipe já conhece React Router e TanStack Query para rotas e dados. O Vite liga o servidor de desenvolvimento na hora, e o TypeScript acusa o erro antes de rodar; os tipos da API vão sair do contrato OpenAPI.

## Custo

Sem renderização no servidor, o primeiro acesso baixa o JavaScript antes de mostrar a tela. E as convenções que um framework daria, a equipe monta e documenta. Se um dia o app precisar disso, a decisão é revista.
