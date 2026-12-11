import { useMutation, useQueryClient } from "@tanstack/react-query";
import { chavesOrdem, type OrdemDetalhe } from "@/entities/ordem";
import { ErroApi, api, exigirDados, type Esquemas } from "@/shared/api";

export type Transicao = Omit<Esquemas["Transicao"], "versao">;

export function useTransicao(ordem: OrdemDetalhe) {
  const clienteConsultas = useQueryClient();

  return useMutation({
    mutationFn: (transicao: Transicao) =>
      exigirDados(
        api.POST("/api/ordens/{id}/transicoes", {
          params: { path: { id: ordem.id } },
          body: { ...transicao, versao: ordem.versao },
        }),
      ),
    onSuccess: (atualizada) => {
      clienteConsultas.setQueryData(chavesOrdem.detalhe(ordem.id), atualizada);
      clienteConsultas.invalidateQueries({ queryKey: chavesOrdem.listas() });
    },
    onError: (erro) => {
      if (erro instanceof ErroApi && erro.status === 409) {
        clienteConsultas.invalidateQueries({ queryKey: chavesOrdem.detalhe(ordem.id) });
      }
    },
  });
}
