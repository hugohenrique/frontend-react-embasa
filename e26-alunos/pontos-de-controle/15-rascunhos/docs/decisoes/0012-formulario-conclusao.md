# 0012. Formulário de conclusão: um esquema, seções e foto em duas fases

Situação: aceita, 11/12/2026

## Problema

Concluir uma ordem exige o checklist de segurança (com observação obrigatória em cada não conformidade), a lista de materiais usados, que cresce e diminui, e pelo menos uma foto. A API recusa a conclusão sem isso (422 `conformidade_pendente`).

## Opções

- Um componente único com `useState` para cada campo.
- TanStack Form.
- React Hook Form com Zod, dividido em seções, e a foto enviada junto com o formulário num `multipart/form-data` só.
- React Hook Form com Zod, dividido em seções, e a foto enviada antes, assim que é escolhida.

## Escolha

React Hook Form com o resolver do Zod. O esquema `esquemaConclusao` é a fonte única das regras do formulário, inclusive a regra condicional (`superRefine`). O formulário fica no `FormProvider`, e cada seção (checklist, materiais, foto) lê o formulário com `useFormContext`. Os materiais usam `useFieldArray`. A foto é enviada assim que é escolhida (`POST /api/ordens/{id}/evidencias`), e o formulário guarda só o `id` devolvido.

## Por quê

A turma já usa React Hook Form e Zod. Dividir em seções mantém cada arquivo pequeno sem passar `register` de mão em mão. Enviar a foto antes permite mostrar o progresso, repetir só a foto que falhou e manter o corpo da conclusão em JSON, conferido pelo contrato. O TanStack Form faria o mesmo, mas seria mais uma biblioteca para a equipe aprender.

## Custo

Fotos enviadas e não usadas ficam guardadas na API; uma limpeza periódica é tarefa do servidor. O gerador de tipos descreve o arquivo (`format: binary`) como `string`; por isso o `useEnvioFoto` converte o `FormData` com `as unknown as`, num ponto só.
