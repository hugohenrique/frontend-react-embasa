import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { describe, expect, test, vi } from "vitest";
import { criarSolicitacao } from "../../testes/fabricas";
import { renderizarComProvedores } from "../../testes/renderizarComProvedores";
import { servidor } from "../../testes/servidor";
import { Status } from "./constantes";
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

  test("mostra o erro quando a resposta vem em outro formato", async () => {
    servidor.use(
      http.get("/api/solicitacoes/:numero", () => {
        return HttpResponse.json({ numero: "26-00042", situacao: "aberta" });
      }),
    );

    renderizarComProvedores(<DetalheSolicitacao numero="26-00042" />);

    expect(await screen.findByText("Não foi possível abrir a solicitação.")).toBeInTheDocument();
  });

  test("muda o status, avisa, e a tela mostra o status novo", async () => {
    let status: Status = Status.ABERTA;
    servidor.use(
      http.get("/api/solicitacoes/:numero", () => {
        return HttpResponse.json(criarSolicitacao({ status }));
      }),
      http.patch("/api/solicitacoes/:numero/status", () => {
        status = Status.EM_ATENDIMENTO;
        return HttpResponse.json(criarSolicitacao({ status }));
      }),
    );
    const mostrarAviso = vi.fn();
    const usuario = userEvent.setup();

    renderizarComProvedores(<DetalheSolicitacao numero="26-00042" />, { mostrarAviso });
    await usuario.click(await screen.findByRole("button", { name: "Iniciar atendimento" }));

    expect(await screen.findByText("Em atendimento")).toBeInTheDocument();
    expect(mostrarAviso).toHaveBeenCalledWith("Solicitação 26-00042: em atendimento.");
  });
});
