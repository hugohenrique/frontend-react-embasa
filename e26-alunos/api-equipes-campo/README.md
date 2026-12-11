# API do App das Equipes de Campo

API fictícia do curso: os dados não são de nenhuma empresa real.

## Como rodar

Num terminal próprio, dentro desta pasta:

```
npm install
npm run api
```

- Documentação (Swagger): http://localhost:3333/api/docs
- Contrato OpenAPI: http://localhost:3333/api/openapi.json

Precisa do Node 22.18 ou mais novo (ele roda TypeScript direto). O aviso "SQLite is an experimental feature" é normal.

## Usuários fictícios

Senha de todos: `campo2026`

| Usuário | Perfil |
|---|---|
| ana.ribeiro | técnico |
| bruno.matos | técnico |
| paula.teixeira | técnico |
| carla.nunes | supervisor |
| diego.prado | gestor |

## Opções

```
npm run api -- --atraso 1500        cada resposta demora 1500 ms (padrão: 300)
npm run api -- --falha 30           30% das respostas falham com 503
npm run api -- --acesso-minutos 1   o token de acesso vence em 1 minuto (padrão: 15)
npm run api -- --reiniciar          volta o banco aos dados iniciais
npm run api -- --porta 4000         outra porta (padrão: 3333)
```

O banco fica em `dados/equipes-campo.db`. As ordens são do dia: se você abrir a API em outro dia, ela recria os dados.

## Autenticação

- `POST /api/auth/entrar` devolve o token de acesso (JWT, 15 minutos) no corpo e grava o token de renovação num cookie `HttpOnly`.
- O token de acesso vai no cabeçalho `Authorization: Bearer <token>`.
- Quando ele vence, a API responde 401 com `codigo: "token_expirado"`. O app chama `POST /api/auth/renovar`, que troca o cookie por um novo par de tokens. Cada token de renovação vale uma vez só; se um já usado voltar, a sessão inteira é revogada.
- `POST /api/auth/sair` encerra a sessão.

## Erros

Todos os erros seguem o formato Problem Details (RFC 9457), com `Content-Type: application/problem+json` e um campo `codigo` estável para o app tratar.

## Concluir com conformidade (versão do encontro 26)

- `GET /api/ordens/{id}` traz o `checklist`: os itens de segurança que o técnico responde (`conforme`, `nao_conforme` ou `nao_se_aplica`).
- `POST /api/ordens/{id}/evidencias` recebe uma foto em `multipart/form-data`, no campo `arquivo` (JPEG, PNG ou WebP, até 5 MB), só com a ordem em execução, e devolve o `id` da foto. As fotos ficam em `dados/fotos`.
- `POST /api/ordens/{id}/transicoes` com `acao: "concluir"` exige a `conformidade`: todos os itens respondidos, uma observação de pelo menos 10 letras em cada não conformidade, os materiais usados e pelo menos uma foto da própria ordem. Faltando algo, responde 422 com `codigo: "conformidade_pendente"` e o que falta em `campos`.
