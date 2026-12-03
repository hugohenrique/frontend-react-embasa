import { screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, test } from "vitest";
import { renderizarComProvedores } from "../../testes/renderizarComProvedores";
import { servidor } from "../../testes/servidor";
import { DetalheSolicitacao } from "./DetalheSolicitacao";

describe("DetalheSolicitacao", () => {
  test("mostra a solicitação que a API devolveu", async () => {
    renderizarComProvedores(<DetalheSolicitacao numero="26-00042" />);

    expect(screen.getByText("Carregando…")).toBeInTheDocument();
    expect(await screen.findByText("Itapuã, Salvador")).toBeInTheDocument();
  });

  test("mostra o erro quando a API falha", async () => {
    servidor.use(
      http.get("/api/solicitacoes/:numero", () => {
        return new HttpResponse(null, { status: 500 });
      }),
    );

    renderizarComProvedores(<DetalheSolicitacao numero="26-00042" />);

    expect(await screen.findByText("Não foi possível abrir a solicitação.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tentar de novo" })).toBeInTheDocument();
  });
});
