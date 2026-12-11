import { queryOptions } from "@tanstack/react-query";
import { api, exigirDados } from "@/shared/api";
import type { FiltroOrdens } from "../model/tipos";

export const chavesOrdem = {
  todas: ["ordens"] as const,
  listas: () => [...chavesOrdem.todas, "lista"] as const,
  lista: (filtro: FiltroOrdens) => [...chavesOrdem.listas(), filtro] as const,
  detalhe: (id: string) => [...chavesOrdem.todas, "detalhe", id] as const,
};

export function consultaOrdens(filtro: FiltroOrdens) {
  return queryOptions({
    queryKey: chavesOrdem.lista(filtro),
    queryFn: ({ signal }) =>
      exigirDados(api.GET("/api/ordens", { params: { query: filtro }, signal })),
  });
}

export function consultaOrdem(id: string) {
  return queryOptions({
    queryKey: chavesOrdem.detalhe(id),
    queryFn: ({ signal }) =>
      exigirDados(api.GET("/api/ordens/{id}", { params: { path: { id } }, signal })),
  });
}
