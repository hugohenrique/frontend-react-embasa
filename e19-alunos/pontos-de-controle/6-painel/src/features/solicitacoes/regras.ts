// Regras de negócio da Central de Solicitações.
// Funções puras: recebem dados e devolvem dados. Não usam React e não mexem na tela.
import { Prioridade, Status } from "./constantes";
import type { Solicitacao } from "./tipos";

export type FiltroPrioridade = Prioridade | "todas";

// Os filtros da lista. Quem aplica é a API; a tela só guarda o que foi escolhido.
export type Filtros = {
  prioridade: FiltroPrioridade;
  busca: string;
};

// Urgente, na Central, é prioridade alta e ainda não resolvida
export function ehUrgente(solicitacao: Solicitacao): boolean {
  return (
    solicitacao.prioridade === Prioridade.ALTA &&
    (solicitacao.status === Status.ABERTA || solicitacao.status === Status.EM_ATENDIMENTO)
  );
}

// Para onde cada status pode ir. É a mesma regra da API: a tela usa para mostrar
// só os botões possíveis, e a API confere de novo, porque é ela quem decide.
const TRANSICOES: Record<Status, Status[]> = {
  [Status.ABERTA]: [Status.EM_ATENDIMENTO, Status.CANCELADA],
  [Status.EM_ATENDIMENTO]: [Status.CONCLUIDA, Status.CANCELADA],
  [Status.CONCLUIDA]: [],
  [Status.CANCELADA]: [],
};

export function proximosStatus(status: Status): Status[] {
  return TRANSICOES[status];
}
