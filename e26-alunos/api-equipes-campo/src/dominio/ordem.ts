export const situacoes = [
  "nao_atribuida",
  "agendada",
  "a_caminho",
  "no_local",
  "em_execucao",
  "concluida",
  "impedida",
] as const;
export type Situacao = (typeof situacoes)[number];

export const acoes = [
  "iniciar_deslocamento",
  "registrar_chegada",
  "iniciar_execucao",
  "concluir",
  "impedir",
] as const;
export type Acao = (typeof acoes)[number];

export const tipos = [
  "vazamento_rede",
  "troca_hidrometro",
  "ligacao_nova",
  "desobstrucao_esgoto",
  "religacao",
] as const;
export type TipoOrdem = (typeof tipos)[number];

export const prioridades = ["alta", "media", "baixa"] as const;
export type Prioridade = (typeof prioridades)[number];

export const perfis = ["tecnico", "supervisor", "gestor"] as const;
export type Perfil = (typeof perfis)[number];

export const permissoesPorPerfil: Record<Perfil, string[]> = {
  tecnico: ["ordens:ler:proprias", "ordens:executar"],
  supervisor: ["ordens:ler:todas", "ordens:atribuir", "tecnicos:ler"],
  gestor: ["ordens:ler:todas", "tecnicos:ler"],
};

export const transicoes: Record<Acao, { de: Situacao[]; para: Situacao }> = {
  iniciar_deslocamento: { de: ["agendada"], para: "a_caminho" },
  registrar_chegada: { de: ["a_caminho"], para: "no_local" },
  iniciar_execucao: { de: ["no_local"], para: "em_execucao" },
  concluir: { de: ["em_execucao"], para: "concluida" },
  impedir: { de: ["a_caminho", "no_local", "em_execucao"], para: "impedida" },
};

export function acoesDisponiveis(situacao: Situacao): Acao[] {
  return acoes.filter((acao) => transicoes[acao].de.includes(situacao));
}

export const itensChecklist = [
  { id: "area_sinalizada", texto: "Área sinalizada e isolada" },
  { id: "epi_conferido", texto: "EPI conferido: luvas, botas e capacete" },
  { id: "registro_fechado", texto: "Registro fechado antes de abrir a rede" },
  { id: "local_recomposto", texto: "Local limpo e calçada recomposta" },
];

export const respostasChecklist = ["conforme", "nao_conforme", "nao_se_aplica"] as const;

export const tiposFoto = ["image/jpeg", "image/png", "image/webp"];
export const TAMANHO_MAXIMO_FOTO = 5 * 1024 * 1024;
