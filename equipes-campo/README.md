# Equipes de Campo

App das equipes de campo de uma concessionária de saneamento fictícia: o técnico vê e atualiza as ordens de serviço da equipe, e o supervisor vê todas as equipes.

## Como rodar

A API fica num projeto separado, `api-equipes-campo`. Num terminal, dentro dela: `npm install` e `npm run api`. Noutro terminal, aqui:

```
npm install
npm run dev
```

## Estrutura

Feature-Sliced Design (registro 0007), de cima para baixo:

- `src/app`: monta o aplicativo (provedores, rotas, tema).
- `src/pages`: uma pasta por página.
- `src/widgets`: blocos grandes de tela, como o layout.
- `src/features`: o que o usuário faz, como entrar.
- `src/entities`: as coisas do negócio, como a ordem.
- `src/shared`: o que não conhece o negócio (componentes de interface, cliente da API, utilitários).

## Documentos

- `CONVENCOES.md`: nomes, código, Git e a definição de pronto.
- `docs/decisoes`: por que escolhemos cada ferramenta.
