export const TipoServico = {
  VAZAMENTO: "vazamento",
  FALTA_AGUA: "falta-agua",
  RELIGACAO: "religacao",
} as const;

export type TipoServico = (typeof TipoServico)[keyof typeof TipoServico];

export const Prioridade = {
  BAIXA: "baixa",
  MEDIA: "media",
  ALTA: "alta",
} as const;

export type Prioridade = (typeof Prioridade)[keyof typeof Prioridade];

export const Status = {
  ABERTA: "aberta",
  EM_ATENDIMENTO: "em-atendimento",
  CONCLUIDA: "concluida",
  CANCELADA: "cancelada",
} as const;

export type Status = (typeof Status)[keyof typeof Status];
