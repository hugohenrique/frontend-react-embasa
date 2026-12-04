import type { Prioridade, TipoServico } from "../solicitacoes";

export type StatusOrdem = "programada" | "em-execucao" | "concluida" | "impedida";

export type Equipe = {
  id: string;
  nome: string;
  base: string;
};

export type { NovaOrdem } from "./esquemas";

export type OrdemServico = {
  numero: string;
  solicitacao: string;
  equipe: string;
  nomeEquipe: string;
  previsao: string;
  status: StatusOrdem;
  observacao: string;
  tipo: TipoServico;
  municipio: string;
  bairro: string;
  prioridade: Prioridade;
};
