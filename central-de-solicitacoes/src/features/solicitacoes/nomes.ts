import type { Tom } from "../../shared/ui/Selo";
import { Prioridade, Status, TipoServico } from "./constantes";

// Os nomes de exibição dos tipos e das prioridades
export const nomesTipos: Record<TipoServico, string> = {
  [TipoServico.VAZAMENTO]: "Vazamento",
  [TipoServico.FALTA_AGUA]: "Falta d'água",
  [TipoServico.RELIGACAO]: "Religação",
};

export const nomesPrioridades: Record<Prioridade, string> = {
  [Prioridade.BAIXA]: "Baixa",
  [Prioridade.MEDIA]: "Média",
  [Prioridade.ALTA]: "Alta",
};

export const nomesStatus: Record<Status, string> = {
  [Status.ABERTA]: "Aberta",
  [Status.EM_ATENDIMENTO]: "Em atendimento",
  [Status.CONCLUIDA]: "Concluída",
  [Status.CANCELADA]: "Cancelada",
};

// A cor de cada status, pelo que ela comunica
export const tonsStatus: Record<Status, Tom> = {
  [Status.ABERTA]: "informacao",
  [Status.EM_ATENDIMENTO]: "andamento",
  [Status.CONCLUIDA]: "sucesso",
  [Status.CANCELADA]: "neutro",
};

// O texto do botão que leva a cada status
export const acoesStatus: Record<Status, string> = {
  [Status.ABERTA]: "Reabrir",
  [Status.EM_ATENDIMENTO]: "Iniciar atendimento",
  [Status.CONCLUIDA]: "Concluir",
  [Status.CANCELADA]: "Cancelar",
};
