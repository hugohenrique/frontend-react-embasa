# 0004. Tailwind para o estilo

Situação: aceita, 09/12/2026

## Problema

Estilo consistente em muitas telas, escrito por muitas pessoas, sem CSS morto e sem disputa de nome de classe.

## Opções

- CSS próprio, global ou em módulos.
- CSS dentro do JavaScript, como styled-components.
- Tailwind, com classes utilitárias.

## Escolha

Tailwind 4, com o plugin do Vite.

## Por quê

É a base do shadcn. Os tokens do tema viram classes, como `bg-primary`, e o build gera só o CSS das classes usadas.

## Custo

O JSX fica com muitas classes, e é preciso aprender os nomes delas. Classe demais num lugar é sinal de que o componente deve ser dividido.
