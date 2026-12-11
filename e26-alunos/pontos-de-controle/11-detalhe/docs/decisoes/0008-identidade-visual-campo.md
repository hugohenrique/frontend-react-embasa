# 0008. Identidade visual para uso em campo

Situação: aceita, 10/12/2026

## Problema

O app é usado na rua, no celular, com sol e pressa. O tema padrão do shadcn é neutro e igual ao de muitos outros apps.

## Opções

- Manter o tema padrão e mudar só a cor da marca.
- Definir uma identidade pelos tokens do tema, a partir do uso real.

## Escolha

Tokens próprios no `src/app/index.css`: azul-petróleo como marca, âmbar como sinal (`--sinal`), verde para concluído (`--sucesso`), menu escuro, cantos de `0.375rem`, e a fonte Atkinson Hyperlegible, com a versão mono para números de ordem.

## Por quê

A Atkinson Hyperlegible foi desenhada para leitura difícil e diferencia caracteres parecidos, como zero e O. Cada cor tem uma função, e todas viram classes do Tailwind (`bg-sinal`, `bg-sucesso`), então nenhum componente usa cor solta.

## Custo

Duas fontes a mais no carregamento. Atualizar o tema pelo shadcn exige rever os tokens à mão.
