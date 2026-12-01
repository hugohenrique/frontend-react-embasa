import { QueryClient } from "@tanstack/react-query";

// O cliente do TanStack Query: guarda o cache de tudo o que veio da API.
// Um só, para a Central inteira; as configurações padrão ficam aqui.
export const clienteConsultas = new QueryClient({
  defaultOptions: {
    queries: {
      // Se a busca falhar, tenta de novo uma vez antes de mostrar o erro (o padrão são 3)
      retry: 1,
    },
  },
});
