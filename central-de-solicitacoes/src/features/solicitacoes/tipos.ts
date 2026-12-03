import type { Prioridade, Status, TipoServico } from "./constantes";

export type { Prioridade, Status, TipoServico };

export type Solicitacao = {
  numero: string;
  tipo: TipoServico;
  municipio: string;
  bairro: string;
  prioridade: Prioridade;
  abertura: string;
  status: Status;
  relato?: string;
};

export type EventoHistorico = {
  de: Status | null;
  para: Status;
  observacao: string;
  em: string;
};

export type SolicitacaoDetalhada = Solicitacao & {
  historico: EventoHistorico[];
};

export type NovaSolicitacao = Omit<Solicitacao, "numero" | "abertura" | "status">;
