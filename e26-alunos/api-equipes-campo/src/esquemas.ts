import { z } from "@hono/zod-openapi";
import { acoes, perfis, prioridades, respostasChecklist, situacoes, tipos } from "./dominio/ordem.ts";

export const esquemaUsuario = z
  .object({
    id: z.string().openapi({ example: "u-ana" }),
    nome: z.string().openapi({ example: "Ana Ribeiro" }),
    perfil: z.enum(perfis),
    equipe: z.string().openapi({ example: "Equipe Norte" }),
    permissoes: z.array(z.string()).openapi({ example: ["ordens:ler:proprias", "ordens:executar"] }),
  })
  .openapi("Usuario");

export const esquemaEntrada = z
  .object({
    login: z.string().trim().min(1, "Informe o usuário").openapi({ example: "ana.ribeiro" }),
    senha: z.string().min(1, "Informe a senha").openapi({ example: "campo2026" }),
  })
  .openapi("Entrada");

export const esquemaSessao = z
  .object({
    acesso: z.object({
      token: z.string().openapi({ description: "JWT de acesso. Vai no cabeçalho Authorization: Bearer <token>." }),
      expiraEm: z.iso.datetime(),
    }),
    usuario: esquemaUsuario,
  })
  .openapi("Sessao");

export const esquemaOrdem = z
  .object({
    id: z.string().openapi({ example: "OS-24801" }),
    tipo: z.enum(tipos),
    descricao: z.string(),
    prioridade: z.enum(prioridades),
    situacao: z.enum(situacoes),
    endereco: z.object({ logradouro: z.string(), numero: z.string(), bairro: z.string(), cidade: z.string() }),
    janela: z.object({ inicio: z.iso.datetime(), fim: z.iso.datetime() }),
    prazo: z.iso.datetime().openapi({ description: "Prazo de atendimento (SLA)." }),
    tecnico: z.object({ id: z.string(), nome: z.string() }).nullable(),
    versao: z.number().int().openapi({ description: "Muda a cada alteração. Envie de volta para evitar sobrescrever a mudança de outra pessoa." }),
    atualizadaEm: z.iso.datetime(),
    acoesPermitidas: z.array(z.enum(acoes)).openapi({ description: "Ações que o usuário logado pode fazer agora nesta ordem." }),
    podeAtribuir: z.boolean(),
  })
  .openapi("Ordem");

export const esquemaEventoHistorico = z
  .object({
    em: z.iso.datetime(),
    por: z.object({ id: z.string(), nome: z.string() }),
    de: z.enum(situacoes).nullable(),
    para: z.enum(situacoes),
    motivo: z.string().nullable(),
  })
  .openapi("EventoHistorico");

export const esquemaItemChecklist = z
  .object({
    id: z.string().openapi({ example: "area_sinalizada" }),
    texto: z.string().openapi({ example: "Área sinalizada e isolada" }),
  })
  .openapi("ItemChecklist");

export const esquemaOrdemDetalhe = esquemaOrdem
  .extend({
    historico: z.array(esquemaEventoHistorico),
    checklist: z.array(esquemaItemChecklist).openapi({ description: "Itens de segurança que o técnico responde para concluir." }),
  })
  .openapi("OrdemDetalhe");

export const esquemaConformidade = z
  .object({
    checklist: z.array(
      z.object({
        item: z.string().openapi({ example: "area_sinalizada" }),
        resposta: z.enum(respostasChecklist),
        observacao: z.string().trim().max(500).optional().openapi({ description: "Obrigatória quando a resposta é nao_conforme (mínimo de 10 letras)." }),
      }),
    ),
    materiais: z
      .array(
        z.object({
          descricao: z.string().trim().min(2).max(100).openapi({ example: "Tubo PEAD 20 mm" }),
          quantidade: z.number().positive().openapi({ example: 2 }),
        }),
      )
      .max(20),
    evidencias: z.array(z.string()).openapi({ description: "Ids das fotos enviadas antes, em POST /api/ordens/{id}/evidencias." }),
  })
  .openapi("Conformidade");

export const esquemaEvidencia = z
  .object({
    id: z.string(),
    nome: z.string().openapi({ example: "cavalete.jpg" }),
    tipo: z.string().openapi({ example: "image/jpeg" }),
    tamanho: z.number().int().openapi({ description: "Em bytes." }),
    enviadaEm: z.iso.datetime(),
  })
  .openapi("Evidencia");

export const esquemaEnvioEvidencia = z.object({
  arquivo: z.instanceof(File, { error: "Envie a foto no campo arquivo" }).openapi({ type: "string", format: "binary", description: "JPEG, PNG ou WebP, até 5 MB." }),
});

export const esquemaPaginaOrdens = z
  .object({
    itens: z.array(esquemaOrdem),
    total: z.number().int(),
    pagina: z.number().int(),
    porPagina: z.number().int(),
  })
  .openapi("PaginaOrdens");

export const esquemaFiltroOrdens = z.object({
  situacao: z
    .string()
    .optional()
    .openapi({ description: "Uma ou mais situações separadas por vírgula.", example: "agendada,a_caminho" }),
  busca: z.string().optional().openapi({ description: "Procura no número, no bairro e no logradouro." }),
  pagina: z.coerce.number().int().min(1).default(1),
  porPagina: z.coerce.number().int().min(1).max(50).default(20),
});

export const esquemaTransicao = z
  .object({
    acao: z.enum(acoes),
    versao: z.number().int().openapi({ description: "A versão da ordem que a tela mostrava." }),
    motivo: z.string().trim().max(500).optional().openapi({ description: "Obrigatório para impedir (mínimo de 10 letras)." }),
    conformidade: esquemaConformidade.optional().openapi({ description: "Obrigatória para concluir." }),
  })
  .openapi("Transicao");

export const esquemaAtribuicao = z
  .object({
    tecnicoId: z.string().openapi({ example: "u-bruno" }),
    versao: z.number().int(),
  })
  .openapi("Atribuicao");

export const esquemaTecnico = z
  .object({
    id: z.string(),
    nome: z.string(),
    equipe: z.string(),
    ordensAbertas: z.number().int(),
  })
  .openapi("Tecnico");

export const esquemaIdOrdem = z.object({
  id: z.string().openapi({ param: { name: "id", in: "path" }, example: "OS-24801" }),
});
