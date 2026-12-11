import { useSearchParams } from "react-router";
import type { FiltroOrdens } from "@/entities/ordem";

export const grupos = {
  abertas: { nome: "Abertas", situacao: "agendada,a_caminho,no_local,em_execucao" },
  concluidas: { nome: "Concluídas", situacao: "concluida" },
  impedidas: { nome: "Impedidas", situacao: "impedida" },
  todas: { nome: "Todas", situacao: undefined },
};

export type Grupo = keyof typeof grupos;
export type MudancaFiltro = { grupo?: Grupo; busca?: string };

function ehGrupo(valor: string | null): valor is Grupo {
  return valor !== null && valor in grupos;
}

export function useFiltroAgenda() {
  const [parametros, setParametros] = useSearchParams();
  const valorGrupo = parametros.get("grupo");
  const grupo = ehGrupo(valorGrupo) ? valorGrupo : "abertas";
  const busca = parametros.get("busca") ?? "";
  const filtro: FiltroOrdens = { situacao: grupos[grupo].situacao, busca: busca || undefined };

  function mudar(mudanca: MudancaFiltro) {
    setParametros((atuais) => {
      const proximos = new URLSearchParams(atuais);
      for (const [chave, valor] of Object.entries(mudanca)) {
        if (valor) {
          proximos.set(chave, valor);
        } else {
          proximos.delete(chave);
        }
      }
      return proximos;
    });
  }

  return { grupo, busca, filtro, mudar };
}
