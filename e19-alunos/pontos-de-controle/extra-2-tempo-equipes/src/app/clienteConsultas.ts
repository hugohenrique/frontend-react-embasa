import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

// O cliente do TanStack Query: guarda o cache de tudo o que veio da API.
// Um só, para a Central inteira; as configurações padrão ficam aqui.
export const clienteConsultas = new QueryClient({
  // Todo erro de busca, de qualquer tela, passa por aqui: um lugar só para registrar.
  // Num sistema em produção, é aqui que o erro iria para uma ferramenta de monitoramento.
  queryCache: new QueryCache({
    onError: (erro, consulta) => {
      console.error("Falha ao buscar", consulta.queryKey, erro);
    },
  }),
  // O mesmo para todo erro ao salvar
  mutationCache: new MutationCache({
    onError: (erro) => {
      console.error("Falha ao salvar", erro);
    },
  }),
  defaultOptions: {
    queries: {
      // Se a busca falhar, tenta de novo uma vez antes de mostrar o erro (o padrão são 3)
      retry: 1,
    },
  },
});
