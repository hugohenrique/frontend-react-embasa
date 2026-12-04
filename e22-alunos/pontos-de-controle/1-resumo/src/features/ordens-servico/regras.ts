import type { FiltroStatusOrdem } from "./api";
import type { StatusOrdem } from "./tipos";

const TRANSICOES: Record<StatusOrdem, StatusOrdem[]> = {
  programada: ["em-execucao", "impedida"],
  "em-execucao": ["concluida", "impedida"],
  impedida: ["programada"],
  concluida: [],
};

export function proximosStatusOrdem(status: StatusOrdem): StatusOrdem[] {
  return TRANSICOES[status];
}

export function exigeObservacao(status: StatusOrdem): boolean {
  return status === "concluida" || status === "impedida";
}

const FILTROS: FiltroStatusOrdem[] = ["todos", "programada", "em-execucao", "impedida", "concluida"];

export function lerFiltroStatus(texto: string | null): FiltroStatusOrdem {
  return FILTROS.find((filtro) => filtro === texto) ?? "todos";
}
