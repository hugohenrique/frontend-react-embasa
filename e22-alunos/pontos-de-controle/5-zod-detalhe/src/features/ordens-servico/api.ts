import type { Equipe, NovaOrdem, OrdemServico, StatusOrdem } from "./tipos";

const ENDERECO = `${import.meta.env.VITE_API_URL}/ordens`;
export const POR_PAGINA = 20;

export type FiltroStatusOrdem = StatusOrdem | "todos";

export type ConsultaOrdens = {
  status: FiltroStatusOrdem;
  equipe: string;
  pagina: number;
};

export type ErrosCampos = Record<string, string>;

export type ResultadoCriacao =
  | { tipo: "criada"; ordem: OrdemServico }
  | { tipo: "recusada"; campos: ErrosCampos }
  | { tipo: "conflito"; mensagem: string };

export type ResultadoMudanca =
  | { tipo: "alterada"; ordem: OrdemServico }
  | { tipo: "recusada"; campos: ErrosCampos }
  | { tipo: "conflito"; mensagem: string };

export type OrdensPaginadas = {
  itens: OrdemServico[];
  total: number;
  pagina: number;
  porPagina: number;
};

export async function listarOrdens(consulta: ConsultaOrdens): Promise<OrdensPaginadas> {
  const parametros = new URLSearchParams();
  parametros.set("pagina", String(consulta.pagina));
  parametros.set("porPagina", String(POR_PAGINA));
  if (consulta.status !== "todos") {
    parametros.set("status", consulta.status);
  }
  if (consulta.equipe !== "") {
    parametros.set("equipe", consulta.equipe);
  }

  const resposta = await fetch(`${ENDERECO}?${parametros}`);
  if (!resposta.ok) {
    throw new Error(`A API respondeu ${resposta.status} ao listar as ordens.`);
  }
  return (await resposta.json()) as OrdensPaginadas;
}

export async function listarEquipes(): Promise<Equipe[]> {
  const resposta = await fetch(`${import.meta.env.VITE_API_URL}/equipes`);
  if (!resposta.ok) {
    throw new Error(`A API respondeu ${resposta.status} ao listar as equipes.`);
  }
  return (await resposta.json()) as Equipe[];
}

export async function criarOrdem(nova: NovaOrdem): Promise<ResultadoCriacao> {
  const resposta = await fetch(ENDERECO, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nova),
  });
  if (resposta.status === 422) {
    const corpo = (await resposta.json()) as { campos: ErrosCampos };
    return { tipo: "recusada", campos: corpo.campos };
  }
  if (resposta.status === 409) {
    const corpo = (await resposta.json()) as { mensagem: string };
    return { tipo: "conflito", mensagem: corpo.mensagem };
  }
  if (!resposta.ok) {
    throw new Error(`A API respondeu ${resposta.status} ao criar a ordem.`);
  }
  return { tipo: "criada", ordem: (await resposta.json()) as OrdemServico };
}

export async function mudarStatusOrdem(
  numero: string,
  status: StatusOrdem,
  observacao: string
): Promise<ResultadoMudanca> {
  const resposta = await fetch(`${ENDERECO}/${encodeURIComponent(numero)}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status, observacao }),
  });
  if (resposta.status === 422) {
    const corpo = (await resposta.json()) as { campos: ErrosCampos };
    return { tipo: "recusada", campos: corpo.campos };
  }
  if (resposta.status === 409) {
    const corpo = (await resposta.json()) as { mensagem: string };
    return { tipo: "conflito", mensagem: corpo.mensagem };
  }
  if (!resposta.ok) {
    throw new Error(`A API respondeu ${resposta.status} ao mudar a ordem ${numero}.`);
  }
  return { tipo: "alterada", ordem: (await resposta.json()) as OrdemServico };
}
