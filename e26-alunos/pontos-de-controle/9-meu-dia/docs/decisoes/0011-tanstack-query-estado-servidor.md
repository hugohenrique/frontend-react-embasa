# 0011. TanStack Query para o estado do servidor

Situação: aceita, 11/12/2026

## Problema

As telas vão ler e alterar ordens da API. Sem uma regra única, cada tela decide sozinha quando buscar de novo, quanto tempo um dado vale, o que fazer quando a API falha e o que apagar quando a pessoa sai.

## Opções

- `useEffect` e `useState` em cada tela, escritos à mão.
- RTK Query, do Redux Toolkit.
- SWR.
- TanStack Query.

## Escolha

TanStack Query, com um `QueryClient` único em `src/app/clienteConsultas.ts` que define a política do app: o dado vale 30 segundos, erros 4xx não são repetidos (a resposta não muda se pedirmos de novo), falhas de rede e 5xx são repetidas até duas vezes, e alterações nunca são repetidas sozinhas. Cada entidade declara as suas consultas com `queryOptions` e uma fábrica de chaves, no segmento `api` do slice. Sair da sessão limpa o cache.

## Por quê

A turma já usou a biblioteca na Central. Ela trata cache, deduplicação, cancelamento e nova tentativa, e o `queryOptions` deixa chave, função e tipo num lugar só. O RTK Query faria o mesmo, mas traria o Redux inteiro; o SWR não tem um modelo tão completo para alterações.

## Custo

Mais uma dependência no navegador (`@tanstack/react-query`, em `dependencies`). O painel de inspeção (`@tanstack/react-query-devtools`) fica em `devDependencies` e só entra no build de desenvolvimento.
