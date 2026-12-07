import { z } from "zod";
import { Prioridade, Status, TipoServico } from "./constantes";

export const esquemaNovaSolicitacao = z
  .object({
    tipo: z.enum(TipoServico, "Escolha o tipo de serviço."),
    municipio: z.string().min(1, "Escolha o município."),
    bairro: z.string().trim().min(3, "Informe o bairro, com pelo menos 3 letras."),
    prioridade: z.enum(Prioridade, "Escolha a prioridade."),
    relato: z.string().max(500, "O relato tem no máximo 500 caracteres.").optional(),
  })
  .refine((nova) => nova.prioridade !== Prioridade.ALTA || (nova.relato ?? "").trim().length >= 10, {
    error: "Prioridade alta exige um relato com pelo menos 10 caracteres.",
    path: ["relato"],
  });

// eventSchema (event-schema.ts)
const esquemaEvento = z.object({
  de: z.enum(Status).nullable(),
  para: z.enum(Status),
  observacao: z.string(),
  em: z.string()
});

export const esquemaSolicitacao = z.object({
  numero: z.string(),
  tipo: z.enum(TipoServico),
  municipio: z.string(),
  bairro: z.string(),
  prioridade: z.enum(Prioridade),
  abertura: z.string(),
  status: z.enum(Status),
  relato: z.string().optional(),
});

export const esquemaSolicitacaoDetalhada = esquemaSolicitacao.extend({
  historico: z.array(esquemaEvento)
});

export const esquemaSolicitacoesPaginadas = z.object({
  itens: z.array(esquemaSolicitacao),
  total: z.number(),
  pagina: z.number(),
  porPagina: z.number(),
});
