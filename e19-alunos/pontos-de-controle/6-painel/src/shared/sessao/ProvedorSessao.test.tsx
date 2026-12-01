import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, test } from "vitest";
import { ProvedorSessao } from "./ProvedorSessao";
import { useSessao } from "./SessaoContext";

// Exercício 2: estes testes ficam verdes quando a sessão sobreviver ao F5
const CHAVE = "central-sessao";

// Um componente só para o teste: mostra quem está logado e tem os dois botões
function TelaDeTeste() {
  const { usuario, entrar, sair } = useSessao();
  return (
    <div>
      <p>{usuario ? usuario.nome : "Ninguém logado"}</p>
      <button type="button" onClick={() => entrar({ nome: "Ana Souza", perfil: "atendente" })}>Entrar</button>
      <button type="button" onClick={sair}>Sair</button>
    </div>
  );
}

function desenhar() {
  render(
    <ProvedorSessao>
      <TelaDeTeste />
    </ProvedorSessao>,
  );
}

afterEach(() => {
  sessionStorage.clear();
});

describe("ProvedorSessao", () => {
  test("sem nada guardado, começa sem ninguém logado", () => {
    desenhar();
    expect(screen.getByText("Ninguém logado")).toBeInTheDocument();
  });

  test("ao entrar, guarda o usuário no sessionStorage", async () => {
    const usuario = userEvent.setup();
    desenhar();
    await usuario.click(screen.getByRole("button", { name: "Entrar" }));
    expect(screen.getByText("Ana Souza")).toBeInTheDocument();
    expect(JSON.parse(sessionStorage.getItem(CHAVE) ?? "null")).toEqual({ nome: "Ana Souza", perfil: "atendente" });
  });

  test("depois do F5, começa com quem estava guardado", () => {
    // O F5 recarrega a página: aqui, é o provedor sendo desenhado de novo, com algo já guardado
    sessionStorage.setItem(CHAVE, JSON.stringify({ nome: "Carlos Lima", perfil: "supervisor" }));
    desenhar();
    expect(screen.getByText("Carlos Lima")).toBeInTheDocument();
  });

  test("ao sair, apaga do sessionStorage", async () => {
    sessionStorage.setItem(CHAVE, JSON.stringify({ nome: "Carlos Lima", perfil: "supervisor" }));
    const usuario = userEvent.setup();
    desenhar();
    await usuario.click(screen.getByRole("button", { name: "Sair" }));
    expect(screen.getByText("Ninguém logado")).toBeInTheDocument();
    expect(sessionStorage.getItem(CHAVE)).toBeNull();
  });

  test("com um texto estragado guardado, começa sem ninguém, sem quebrar a tela", () => {
    sessionStorage.setItem(CHAVE, "isto não é JSON");
    desenhar();
    expect(screen.getByText("Ninguém logado")).toBeInTheDocument();
  });
});
