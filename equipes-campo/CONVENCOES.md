# Convenções do projeto

## Nomes

- Em português, sem conectivos: `PaginaInicio`, `CartaoIndicador`, `bordasTom`.
- Componente em PascalCase, um por arquivo, com o nome do arquivo igual ao do componente.
- Hook começa com `use`.
- Os arquivos que o shadcn gera em `src/components/ui` e `src/hooks` seguem o padrão dele, como `button.tsx` e `use-mobile.ts`, com vários componentes por arquivo, e não são reorganizados.

## Código

- Quando um arquivo exporta algo, a exportação é nomeada (`export default function`, `export const`, `export {}`)
- Cada feature se expõe só pelo seu `index.ts`.
- Importação de fora da própria pasta usa `@/`.
- `if` sempre com chaves.
- Cor vem dos tokens do tema, como `bg-primary` e `text-muted-foreground`. Uma cor fora do tema é exceção e é discutida na revisão.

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
