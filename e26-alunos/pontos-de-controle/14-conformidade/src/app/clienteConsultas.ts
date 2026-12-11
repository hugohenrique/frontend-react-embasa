import { QueryClient } from "@tanstack/react-query";
import { ErroApi } from "@/shared/api";

function deveRepetir(falhas: number, erro: Error) {
  if (erro instanceof ErroApi && erro.status >= 400 && erro.status < 500) {
    return false;
  }
  return falhas < 2;
}

export const clienteConsultas = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: deveRepetir },
    mutations: { retry: false },
  },
});
