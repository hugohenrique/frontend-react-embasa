# App das Equipes de Campo

App React de uma concessionária de saneamento fictícia: o técnico executa as ordens de serviço do dia no celular; o supervisor despacha; o gestor acompanha.

## Comandos

- `npm run dev`: o app (a API roda à parte: `npm run api` na pasta `api-equipes-campo`).
- `npm run lint` e `npm run build`: precisam passar antes de qualquer commit.
- `npm run api:tipos`: regenera `src/shared/api/esquema.d.ts` a partir do contrato OpenAPI. Nunca edite esse arquivo à mão.

## Arquitetura

Feature-Sliced Design: `app` → `pages` → `widgets` → `features` → `entities` → `shared`. Uma camada só importa das camadas abaixo; um slice só é importado pelo seu `index.ts`. Segmentos: `ui`, `model`, `api`, `lib`.

## Regras

- Siga @CONVENCOES.md: nomes em português sem conectivos, `export default function` em componentes, exportação nomeada no resto, `if` sempre com chaves.
- Cores só pelos tokens do tema (`bg-primary`, `bg-sinal`, `bg-sucesso`, `text-muted-foreground`). Nada de `bg-amber-500` nem de cor em hexadecimal.
- Os tipos das respostas da API vêm de `@/shared/api` (gerados do contrato). Não redeclare um tipo que a API já define.
- Não edite os arquivos de `src/shared/ui`: são do shadcn.
- Não instale dependência nova sem um registro de decisão em `docs/decisoes`.
- Datas, horas e números com `Intl`, em `pt-BR`.
- Sem comentários no código.

## Antes de dizer que terminou

Rode `npm run lint` e `npm run build` e confira a definição de pronto no fim do `CONVENCOES.md`.
