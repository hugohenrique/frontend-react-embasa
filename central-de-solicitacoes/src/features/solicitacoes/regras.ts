import { Prioridade, Status } from "./constantes";
import type { Solicitacao } from "./tipos";

export type FiltroPrioridade = Prioridade | "todas";

export type Filtros = {
  prioridade: FiltroPrioridade;
  busca: string;
};

export function ehUrgente(solicitacao: Solicitacao): boolean {
  return (
    solicitacao.prioridade === Prioridade.ALTA &&
    (solicitacao.status === Status.ABERTA || solicitacao.status === Status.EM_ATENDIMENTO)
  );
}

const TRANSICOES: Record<Status, Status[]> = {
  [Status.ABERTA]: [Status.EM_ATENDIMENTO, Status.CANCELADA],
  [Status.EM_ATENDIMENTO]: [Status.CONCLUIDA, Status.CANCELADA],
  [Status.CONCLUIDA]: [],
  [Status.CANCELADA]: [],
};

export function proximosStatus(status: Status): Status[] {
  return TRANSICOES[status];
}
