import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { FormularioSolicitacao } from "./FormularioSolicitacao";

// Exercício 3: estes testes ficam verdes quando o formulário usar o React Hook Form com o esquema
describe("FormularioSolicitacao", () => {
  test("vazio: mostra os erros e não envia", async () => {
    const aoRegistrar = vi.fn();
    const usuario = userEvent.setup();
    render(<FormularioSolicitacao aoRegistrar={aoRegistrar} />);

    await usuario.click(screen.getByRole("button", { name: "Registrar solicitação" }));

    expect(await screen.findByText("Escolha o tipo de serviço.")).toBeInTheDocument();
    expect(screen.getByText("Informe o bairro, com pelo menos 3 letras.")).toBeInTheDocument();
    expect(aoRegistrar).not.toHaveBeenCalled();
  });

  test("prioridade alta sem relato: o erro aparece no relato", async () => {
    const aoRegistrar = vi.fn();
    const usuario = userEvent.setup();
    render(<FormularioSolicitacao aoRegistrar={aoRegistrar} />);

    await usuario.selectOptions(screen.getByLabelText("Tipo de serviço"), "vazamento");
    await usuario.selectOptions(screen.getByLabelText("Município"), "Salvador");
    await usuario.type(screen.getByLabelText("Bairro"), "Pituba");
    await usuario.click(screen.getByLabelText("Alta"));
    await usuario.click(screen.getByRole("button", { name: "Registrar solicitação" }));

    expect(
      await screen.findByText("Prioridade alta exige um relato com pelo menos 10 caracteres."),
    ).toBeInTheDocument();
    expect(aoRegistrar).not.toHaveBeenCalled();
  });

  test("envia a solicitação preenchida", async () => {
    const aoRegistrar = vi.fn().mockResolvedValue({});
    const usuario = userEvent.setup();
    render(<FormularioSolicitacao aoRegistrar={aoRegistrar} />);

    await usuario.selectOptions(screen.getByLabelText("Tipo de serviço"), "vazamento");
    await usuario.selectOptions(screen.getByLabelText("Município"), "Salvador");
    await usuario.type(screen.getByLabelText("Bairro"), " Pituba ");
    await usuario.click(screen.getByLabelText("Média"));
    await usuario.click(screen.getByRole("button", { name: "Registrar solicitação" }));

    expect(aoRegistrar).toHaveBeenCalledWith({
      tipo: "vazamento",
      municipio: "Salvador",
      bairro: "Pituba",
      prioridade: "media",
      relato: "",
    });
  });

  test("mostra no campo o erro que a API devolveu", async () => {
    const mensagem = "Informe o bairro, com pelo menos 3 letras.";
    const aoRegistrar = vi.fn().mockResolvedValue({ bairro: mensagem });
    const usuario = userEvent.setup();
    render(<FormularioSolicitacao aoRegistrar={aoRegistrar} />);

    await usuario.selectOptions(screen.getByLabelText("Tipo de serviço"), "religacao");
    await usuario.selectOptions(screen.getByLabelText("Município"), "Ilhéus");
    await usuario.type(screen.getByLabelText("Bairro"), "Centro");
    await usuario.click(screen.getByLabelText("Baixa"));
    await usuario.click(screen.getByRole("button", { name: "Registrar solicitação" }));

    expect(await screen.findByText(mensagem)).toBeInTheDocument();
    expect(screen.getByLabelText("Bairro")).toHaveFocus();
  });
});
