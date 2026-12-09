# 0005. Componentes com shadcn e Base UI

Situação: aceita, 09/12/2026

## Problema

Componentes acessíveis, com teclado, foco e leitor de tela, e com a nossa marca, sem escrever tudo do zero.

## Opções

- Uma biblioteca como dependência, como MUI ou Ant Design.
- Escrever os componentes do zero.
- shadcn: o código dos componentes é copiado para o projeto, sobre primitivos acessíveis.

## Escolha

shadcn com a Base UI e o estilo Nova. Os componentes ficam em `src/components/ui`.

## Por quê

O código é nosso: dá para ler, mudar e revisar. O comportamento difícil vem da Base UI, e o visual é Tailwind com tokens.

## Custo

Uma versão nova não chega com `npm update`. A equipe roda o `shadcn add` de novo e revisa a diferença, como qualquer mudança.
