import type { Tom } from "../../shared/ui/Selo";
import { Prioridade, Status, TipoServico } from "./constantes";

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

export const tonsStatus: Record<Status, Tom> = {
  [Status.ABERTA]: "informacao",
  [Status.EM_ATENDIMENTO]: "andamento",
  [Status.CONCLUIDA]: "sucesso",
  [Status.CANCELADA]: "neutro",
};

export const acoesStatus: Record<Status, string> = {
  [Status.ABERTA]: "Reabrir",
  [Status.EM_ATENDIMENTO]: "Iniciar atendimento",
  [Status.CONCLUIDA]: "Concluir",
  [Status.CANCELADA]: "Cancelar",
};
