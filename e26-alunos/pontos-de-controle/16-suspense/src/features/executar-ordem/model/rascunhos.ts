import type { DeepPartial } from "react-hook-form";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import type { DadosConclusao } from "./esquemaConclusao";

export type Rascunho = DeepPartial<DadosConclusao>;

type EstadoRascunhos = {
  rascunhos: Record<string, Rascunho>;
  salvarRascunho: (ordemId: string, rascunho: Rascunho) => void;
  descartarRascunho: (ordemId: string) => void;
};

export const useRascunhos = create<EstadoRascunhos>()(
  devtools(
    persist(
      (set) => ({
        rascunhos: {},
        salvarRascunho: (ordemId, rascunho) =>
          set(
            (estado) => ({ rascunhos: { ...estado.rascunhos, [ordemId]: rascunho } }),
            false,
            "salvarRascunho",
          ),
        descartarRascunho: (ordemId) =>
          set(
            (estado) => {
              const rascunhos = { ...estado.rascunhos };
              delete rascunhos[ordemId];
              return { rascunhos };
            },
            false,
            "descartarRascunho",
          ),
      }),
      { name: "equipes-campo:rascunhos" },
    ),
    { name: "Rascunhos", enabled: import.meta.env.DEV },
  ),
);

export function useQuantidadeRascunhos() {
  return useRascunhos((estado) => Object.keys(estado.rascunhos).length);
}
