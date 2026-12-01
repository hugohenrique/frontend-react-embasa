import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import type { OrdemServico } from "../tipos";
import { AcoesOrdem } from "./AcoesOrdem";

// Uma ordem de exemplo: cada teste troca só o status
const ordemExemplo: OrdemServico = {
  numero: "OS-04151",
  solicitacao: "26-08815",
  equipe: "E02",
  nomeEquipe: "Equipe 02",
  previsao: "2026-12-01",
  status: "programada",
  observacao: "",
  tipo: "vazamento",
  municipio: "Salvador",
  bairro: "Pituba",
  prioridade: "alta",
};

describe("AcoesOrdem", () => {
  test("a programada mostra Iniciar execução e Registrar impedimento", () => {
    render(<AcoesOrdem ordem={ordemExemplo} estaSalvando={false} erro="" aoMudar={vi.fn()} aoFechar={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Iniciar execução" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Registrar impedimento" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Concluir" })).not.toBeInTheDocument();
  });

  test("clicar em Iniciar execução avisa a página com o status novo", async () => {
    const aoMudar = vi.fn();
    const usuario = userEvent.setup();
    render(<AcoesOrdem ordem={ordemExemplo} estaSalvando={false} erro="" aoMudar={aoMudar} aoFechar={vi.fn()} />);

    await usuario.click(screen.getByRole("button", { name: "Iniciar execução" }));

    expect(aoMudar).toHaveBeenCalledWith("em-execucao", "");
  });

  test("na em execução, a observação digitada vai junto ao concluir", async () => {
    const aoMudar = vi.fn();
    const usuario = userEvent.setup();
    const emExecucao: OrdemServico = { ...ordemExemplo, status: "em-execucao" };
    render(<AcoesOrdem ordem={emExecucao} estaSalvando={false} erro="" aoMudar={aoMudar} aoFechar={vi.fn()} />);

    await usuario.type(screen.getByLabelText("Observação"), "Troca do registro");
    await usuario.click(screen.getByRole("button", { name: "Concluir" }));

    expect(aoMudar).toHaveBeenCalledWith("concluida", "Troca do registro");
  });
});
