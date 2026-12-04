import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

export const clienteConsultas = new QueryClient({
  queryCache: new QueryCache({
    onError: (erro, consulta) => {
      console.error("Falha ao buscar", consulta.queryKey, erro);
    },
  }),
  mutationCache: new MutationCache({
    onError: (erro) => {
      console.error("Falha ao salvar", erro);
    },
  }),
  defaultOptions: {
    queries: {
      retry: 1,
    },
  },
});
