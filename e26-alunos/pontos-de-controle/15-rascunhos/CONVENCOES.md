# Convenções do projeto

## Nomes

- Em português, sem conectivos: `PaginaInicio`, `SeloSituacao`, `nomesSituacao`.
- Componente em PascalCase, um por arquivo, com o nome do arquivo igual ao do componente.
- Hook começa com `use`.
- Pastas de slice em minúsculas com hífen: `layout-principal`, `autenticacao`.
- Os arquivos que o shadcn gera em `src/shared/ui` e `src/shared/lib/hooks` seguem o padrão dele, como `button.tsx` e `use-mobile.ts`, com vários componentes por arquivo, e não são reorganizados.

## Estrutura (Feature-Sliced Design, registro 0007)

- Camadas, de cima para baixo: `app`, `pages`, `widgets`, `features`, `entities`, `shared`. Uma camada só importa das que estão abaixo.
- Cada slice (`pages/inicio`, `entities/ordem`) tem segmentos: `ui` (componentes), `model` (estado e tipos), `api` (chamadas), `lib` (funções puras).
- Um slice se expõe só pelo seu `index.ts`. Dentro do slice, importação relativa (`./ui/...`); de fora, `@/camada/slice`.
- Um slice não importa outro slice da mesma camada.

## Código

- Componente: `export default function NomeDoComponente`, e quem importa usa o mesmo nome do componente.
- Hooks, funções, constantes e tipos: exportação nomeada (`export function`, `export const`, `export type`).
- Os arquivos gerados pelo shadcn mantêm as exportações nomeadas dele.
- O `index.ts` reexporta com nome: `export { default as PaginaInicio } from "./ui/PaginaInicio";`.
- Importação de fora do próprio slice usa `@/`.
- `if` sempre com chaves.
- Cor vem dos tokens do tema, como `bg-primary`, `bg-sinal` e `text-muted-foreground`, nunca de um valor solto (`bg-amber-500`, `#fff`). Falta uma cor? Crie o token (registro 0008).

## Estado (registro 0013)

- Dado da API: TanStack Query, com as consultas da entidade (`queryOptions` e fábrica de chaves no segmento `api`).
- Filtro, busca e página: na URL.
- Formulário: React Hook Form com esquema Zod.
- Estado global do cliente: uma store Zustand por feature, no segmento `model`; ações com nome; leitura por seletor; dado da API nunca entra na store.

## Git

- Mensagem de commit no formato `tipo: descrição`: `feat` para funcionalidade, `fix` para correção, `docs` para documentação, `test` para testes e `chore` para manutenção.
- Uma branch por tarefa: `feature/nome-curto`.

## Decisões

Toda decisão de arquitetura ou de biblioteca vira um registro em `docs/decisoes`, com Problema, Opções, Escolha, Por quê e Custo.

## Definição de pronto

Uma tarefa está pronta quando:

- `npm run lint` passa sem erros;
- o código está formatado;
- `npm run build` passa;
- os testes da funcionalidade passam;
- a tela funciona no celular e pelo teclado;
- outra pessoa revisou.
