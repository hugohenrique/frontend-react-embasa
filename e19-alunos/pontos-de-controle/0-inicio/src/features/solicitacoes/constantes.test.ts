import { describe, expect, test } from "vitest";
import { Status } from "./constantes";
import { acoesStatus, nomesStatus } from "./nomes";
import { proximosStatus } from "./regras";

// Exercício 1: estes testes ficam verdes quando o Status estiver numa constante
describe("Status das solicitações", () => {
  test("tem os quatro valores que a API usa, nesta ordem", () => {
    expect(Object.values(Status)).toEqual(["aberta", "em-atendimento", "concluida", "cancelada"]);
  });

  test("cada status tem um nome e uma ação para a tela", () => {
    for (const valor of Object.values(Status)) {
      expect(nomesStatus[valor]).toBeTruthy();
      expect(acoesStatus[valor]).toBeTruthy();
    }
  });

  test("a aberta pode iniciar atendimento ou ser cancelada", () => {
    expect(proximosStatus(Status.ABERTA)).toEqual([Status.EM_ATENDIMENTO, Status.CANCELADA]);
  });

  test("a concluída não vai para lugar nenhum", () => {
    expect(proximosStatus(Status.CONCLUIDA)).toEqual([]);
  });
});
