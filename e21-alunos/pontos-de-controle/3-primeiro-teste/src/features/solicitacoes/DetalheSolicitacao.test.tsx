import { screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { renderizarComProvedores } from "../../testes/renderizarComProvedores";
import { DetalheSolicitacao } from "./DetalheSolicitacao";

describe("DetalheSolicitacao", () => {
  test("mostra a solicitação que a API devolveu", async () => {
    renderizarComProvedores(<DetalheSolicitacao numero="26-00042" />);

    expect(screen.getByText("Carregando…")).toBeInTheDocument();
    expect(await screen.findByText("Itapuã, Salvador")).toBeInTheDocument();
  });
});
