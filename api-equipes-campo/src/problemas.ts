import type { Context } from "hono";
import { z } from "@hono/zod-openapi";

export const esquemaProblema = z
  .object({
    type: z.string().openapi({ example: "https://equipes-campo.exemplo/problemas/transicao-invalida" }),
    title: z.string().openapi({ example: "Transição inválida" }),
    status: z.number().int().openapi({ example: 422 }),
    detail: z.string().optional(),
    codigo: z.string().openapi({ example: "transicao_invalida" }),
    campos: z.record(z.string(), z.array(z.string())).optional(),
    versaoAtual: z.number().int().optional(),
    acoesPermitidas: z.array(z.string()).optional(),
  })
  .openapi("Problema");

export type Problema = z.infer<typeof esquemaProblema>;

type StatusProblema = 400 | 401 | 403 | 404 | 409 | 422 | 429 | 503;

export function problema<S extends StatusProblema>(
  c: Context,
  status: S,
  codigo: string,
  title: string,
  extra: Partial<Problema> = {},
) {
  const corpo: Problema = {
    type: `https://equipes-campo.exemplo/problemas/${codigo.replaceAll("_", "-")}`,
    title,
    status,
    codigo,
    ...extra,
  };
  return c.json(corpo, status, { "Content-Type": "application/problem+json" });
}

export function respostaProblema(descricao: string) {
  return { content: { "application/problem+json": { schema: esquemaProblema } }, description: descricao };
}
