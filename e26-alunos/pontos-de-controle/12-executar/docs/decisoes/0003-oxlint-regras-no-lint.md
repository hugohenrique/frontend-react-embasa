# 0003. Oxlint, com as regras do projeto no lint

Situação: aceita, 09/12/2026

## Problema

Regra combinada de boca, como a das camadas ou a do `if` com chaves, não sobrevive à chegada de gente nova.

## Opções

- ESLint, o mais adotado, com o maior número de plugins.
- Biome, que junta lint e formatação numa ferramenta só.
- Oxlint, que já vem no modelo do Vite.

## Escolha

Oxlint, com a regra `curly` e as regras de camada em `no-restricted-imports`, no `.oxlintrc.json`.

## Por quê

É muito rápido, então roda em todo commit sem atrasar ninguém, e usa os mesmos nomes de regra do ESLint.

## Custo

Tem menos plugins que o ESLint. Uma regra que ele não tenha exigiria o ESLint ao lado.
