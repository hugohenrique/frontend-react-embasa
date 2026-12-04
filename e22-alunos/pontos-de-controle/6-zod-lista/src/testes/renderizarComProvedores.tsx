import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { AvisosContext } from "../shared/avisos/useMostrarAviso";
import { SessaoContext } from "../shared/sessao/SessaoContext";
import type { Usuario } from "../shared/sessao/SessaoContext";

type Opcoes = {
  usuario?: Usuario;
  mostrarAviso?: (texto: string) => void;
};

export function renderizarComProvedores(ui: ReactNode, opcoes: Opcoes = {}) {
  const clienteConsultas = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  const sessao = {
    usuario: opcoes.usuario ?? null,
    entrar: () => {},
    sair: () => {},
  };
  const mostrarAviso = opcoes.mostrarAviso ?? (() => {});

  return render(
    <QueryClientProvider client={clienteConsultas}>
      <MemoryRouter>
        <SessaoContext value={sessao}>
          <AvisosContext value={mostrarAviso}>{ui}</AvisosContext>
        </SessaoContext>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}
