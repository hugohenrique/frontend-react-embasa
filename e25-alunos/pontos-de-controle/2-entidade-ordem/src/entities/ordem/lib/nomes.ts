import type { Prioridade, Situacao, TipoOrdem } from "../model/tipos";

export const nomesSituacao: Record<Situacao, string> = {
  nao_atribuida: "Não atribuída",
  agendada: "Agendada",
  a_caminho: "A caminho",
  no_local: "No local",
  em_execucao: "Em execução",
  concluida: "Concluída",
  impedida: "Impedida",
};

export const nomesTipo: Record<TipoOrdem, string> = {
  vazamento_rede: "Vazamento na rede",
  troca_hidrometro: "Troca de hidrômetro",
  ligacao_nova: "Ligação nova",
  desobstrucao_esgoto: "Desobstrução de esgoto",
  religacao: "Religação",
};

export const nomesPrioridade: Record<Prioridade, string> = {
  alta: "Alta",
  media: "Média",
  baixa: "Baixa",
};
