# 0009. Autenticação com JWT e token de renovação

Situação: aceita, 10/12/2026

## Problema

O app precisa de login com usuário e senha, de uma sessão que dure o dia de trabalho, e de proteção contra roubo da sessão por um script injetado na página.

## Opções

- Cookie de sessão HttpOnly, com o estado da sessão guardado no servidor.
- Token JWT de acesso e token de renovação, os dois no `localStorage`.
- Token JWT de acesso curto, guardado só na memória do app, e token de renovação com rotação, num cookie HttpOnly.

## Escolha

A terceira. O token de acesso vale 15 minutos e vai no cabeçalho `Authorization: Bearer`. O token de renovação fica num cookie `HttpOnly`, `Secure`, `SameSite=Strict`, restrito a `/api/auth`, e vale uma vez só.

## Por quê

É o formato mais usado quando várias aplicações usam a mesma API. Um script injetado não lê o cookie HttpOnly nem acha o token no `localStorage`; o token de acesso, se vazar, vence em minutos; e reaproveitar um token de renovação já usado derruba a sessão inteira.

## Custo

O app precisa renovar o token sozinho quando ele vence (no `src/shared/api/cliente.ts`), e um F5 apaga a memória: ao abrir, o app pede uma renovação para recuperar a sessão. Em desenvolvimento, o Vite repassa `/api` para a API, para o cookie valer no mesmo endereço do app.
