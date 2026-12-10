# 0007. Feature-Sliced Design

Situação: aceita, 10/12/2026. Substitui a 0001.

## Problema

O app passou a ter páginas, blocos de tela, ações do usuário e entidades do negócio. Na estrutura da 0001, tudo isso cabia em `features`, e cada pessoa decidia onde pôr cada coisa.

## Opções

- Manter a 0001: `app`, `features` e a base.
- Feature-Sliced Design (FSD): uma metodologia documentada, com camadas fixas e regra de importação entre elas.

## Escolha

FSD, com as camadas `app`, `pages`, `widgets`, `features`, `entities` e `shared`. Uma camada só importa das camadas abaixo dela, e um slice só é importado pelo seu `index.ts`. As duas regras estão no `.oxlintrc.json`.

## Por quê

Cada tipo de código tem um lugar com nome e definição públicos (feature-sliced.design), e quem chega ao projeto aprende a regra uma vez, não pergunta caso a caso.

## Custo

Mais pastas, e a dúvida "isto é feature ou entidade?" exige critério: entidade é uma coisa do negócio (a ordem); feature é algo que o usuário faz (entrar, atribuir). O Oxlint não confere importação entre slices da mesma camada; o Steiger, verificador oficial do FSD, confere, e fica para depois.
