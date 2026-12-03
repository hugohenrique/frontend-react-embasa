import { afterEach, describe, expect, test, vi } from "vitest";
import { hojeISO } from "../../shared/datas";
import { esquemaNovaOrdem } from "./esquemas";

const ordemValida = { solicitacao: "26-08815", equipe: "E01", previsao: hojeISO() };

describe("esquemaNovaOrdem", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  test("aceita uma ordem preenchida, com a data de hoje", () => {
    const resultado = esquemaNovaOrdem.safeParse(ordemValida);
    expect(resultado.success).toBe(true);
  });

  test("recusa uma data no passado", () => {
    const resultado = esquemaNovaOrdem.safeParse({ ...ordemValida, previsao: "2025-05-21" });
    expect(resultado.error?.issues[0].message).toBe("A data prevista não pode ser no passado.");
  });

  test("num dia fixo, recusa ontem e aceita hoje", () => {
    vi.setSystemTime(new Date(2026, 11, 3, 10, 0));

    expect(esquemaNovaOrdem.safeParse({ ...ordemValida, previsao: "2026-12-02" }).success).toBe(false);
    expect(esquemaNovaOrdem.safeParse({ ...ordemValida, previsao: "2026-12-03" }).success).toBe(true);
  });

  test("recusa sem equipe, com a mensagem da API", () => {
    const resultado = esquemaNovaOrdem.safeParse({ ...ordemValida, equipe: "" });
    expect(resultado.success).toBe(false);
    expect(resultado.error?.issues[0].message).toBe("Escolha a equipe.");
  });

  test("tira os espaços do número da solicitação", () => {
    const resultado = esquemaNovaOrdem.safeParse({ ...ordemValida, solicitacao: "  26-08815  " });
    expect(resultado.data?.solicitacao).toBe("26-08815");
  });
});
