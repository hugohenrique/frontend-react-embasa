# 0006. A porta do commit

Situação: aceita, 09/12/2026

## Problema

Formatação discutida na revisão de código, e regra quebrada que só aparece depois, longe de quem escreveu.

## Opções

- Confiar na revisão de código.
- Conferir só no pipeline do servidor.
- Conferir antes de cada commit, na máquina de quem escreveu, e repetir no pipeline.

## Escolha

Prettier, com o plugin do Tailwind, e o lint rodando antes de cada commit, com husky e lint-staged. O pipeline repete as conferências.

## Por quê

O erro aparece em segundos, para quem escreveu. Só os arquivos do commit são conferidos, então é rápido, e a revisão fica para o que importa.

## Custo

O commit leva alguns segundos a mais, e dá para pular a porta com `--no-verify`; por isso o pipeline repete.
