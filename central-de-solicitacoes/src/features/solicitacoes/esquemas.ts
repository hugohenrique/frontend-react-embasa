import { z } from "zod";
import { Prioridade, TipoServico } from "./constantes";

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
