# 0013. Zustand para o estado global do cliente

Situação: aceita, 11/12/2026. Revisar quando chegar a documentação do framework interno da Embasa: se ele definir uma biblioteca de estado, ela prevalece.

## Problema

O técnico começa a conclusão de uma ordem, sai para ver outra e volta, ou a página recarrega no meio do caminho. O rascunho (respostas do checklist, materiais e fotos já enviadas) precisa sobreviver, por ordem, e o menu precisa mostrar quantos rascunhos existem. É estado do cliente (a API não conhece rascunhos) e é lido em lugares distantes da árvore.

## Onde cada estado mora no app

- Estado do servidor (ordens, sessão do usuário): TanStack Query (registro 0011) e o contexto da sessão.
- Estado da URL (filtro e busca do "Meu dia"): `useSearchParams`.
- Estado do formulário enquanto se digita: React Hook Form.
- Estado local de um componente (um painel aberto ou fechado): `useState`.
- Estado global do cliente (rascunhos): este registro.

## Opções

- Context API com `useReducer`.
- Redux Toolkit.
- Zustand.
- Jotai.

## Escolha

Zustand, com uma store por feature, no segmento `model` (`features/executar-ordem/model/rascunhos.ts`). O middleware `persist` guarda no `localStorage`, e o `devtools` liga a store à extensão Redux DevTools só em desenvolvimento.

Convenções:

- uma store por feature, nunca uma store única para o app;
- funções com nome de ação (`salvarRascunho`, `descartarRascunho`), e só elas mudam o estado;
- a leitura é sempre por seletor (`useRascunhos((estado) => ...)`), e a feature exporta hooks prontos (`useQuantidadeRascunhos`), não a store inteira;
- dado que vem da API não entra na store.

## Por quê

O estado global que sobra, depois do servidor, da URL e dos formulários, é pequeno. O Zustand resolve com uma peça só, sem provedor, e o que precisamos (persistência e DevTools) vem pronto. Context re-renderiza todos os consumidores a cada mudança e não persiste sozinho. O Redux Toolkit é a melhor escolha quando muitos times trabalham no mesmo app e precisam de um padrão imposto pela ferramenta, quando o estado do cliente é grande e entrelaçado, ou quando o sistema já usa Redux. O Jotai brilha com muitos estados pequenos e independentes, o que não é o caso.

## Custo

Mais uma dependência (`zustand`, em `dependencies`). A disciplina das convenções acima depende de revisão de código. Os rascunhos ficam no navegador do aparelho: num aparelho compartilhado, a store precisa separar os rascunhos por usuário.
