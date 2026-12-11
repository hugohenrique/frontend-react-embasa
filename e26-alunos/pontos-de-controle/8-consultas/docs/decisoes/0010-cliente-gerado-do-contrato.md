# 0010. Cliente da API gerado do contrato OpenAPI

Situação: aceita, 10/12/2026

## Problema

Tipos de resposta escritos à mão envelhecem: a API muda um campo e o app só descobre em produção.

## Opções

- Tipos escritos à mão e `fetch` direto.
- Tipos gerados do contrato OpenAPI, com um cliente que usa esses tipos.

## Escolha

`openapi-typescript` gera `src/shared/api/esquema.d.ts` (`npm run api:tipos`), e o `openapi-fetch` faz as chamadas com esses tipos. As regras transversais, como o token e a renovação, ficam num middleware do cliente.

## Por quê

Caminho, parâmetros, corpo e resposta são conferidos pelo TypeScript contra o contrato. Quando a API muda, regenerar os tipos mostra no build tudo o que precisa mudar.

## Custo

O app depende de a API manter o contrato publicado. O `openapi-typescript` pede TypeScript 5 como dependência par, por isso roda com `npx` no script, sem entrar no `package.json`.
