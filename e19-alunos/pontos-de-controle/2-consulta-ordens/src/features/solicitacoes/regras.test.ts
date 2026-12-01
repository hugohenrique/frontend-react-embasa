import { describe, expect, test } from "vitest";
import { Prioridade, Status, TipoServico } from "./constantes";
import { ehUrgente } from "./regras";
import type { Solicitacao } from "./tipos";

// Uma solicitação urgente. Cada teste troca um campo só.
const urgente: Solicitacao = {
  numero: "26-08810",
  tipo: TipoServico.VAZAMENTO,
  municipio: "Salvador",
  bairro: "Pituba",
  prioridade: Prioridade.ALTA,
  abertura: "2026-11-30T08:00:00",
  status: Status.ABERTA,
};

describe("ehUrgente", () => {
  test("alta e aberta é urgente", () => {
    expect(ehUrgente(urgente)).toBe(true);
  });

  test("alta e em atendimento continua urgente", () => {
    expect(ehUrgente({ ...urgente, status: Status.EM_ATENDIMENTO })).toBe(true);
  });

  test("alta, mas já concluída, não é mais urgente", () => {
    expect(ehUrgente({ ...urgente, status: Status.CONCLUIDA })).toBe(false);
  });

  test("média e aberta não é urgente", () => {
    expect(ehUrgente({ ...urgente, prioridade: Prioridade.MEDIA })).toBe(false);
  });
});
