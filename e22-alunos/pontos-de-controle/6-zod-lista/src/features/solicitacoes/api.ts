import { esquemaSolicitacaoDetalhada, esquemaSolicitacoesPaginadas } from "./esquemas";
import type { Filtros } from "./regras";
import type { NovaSolicitacao, Solicitacao, SolicitacaoDetalhada, Status } from "./tipos";

const ENDERECO = `${import.meta.env.VITE_API_URL}/solicitacoes`;

export const POR_PAGINA = 20;

export type Consulta = Filtros & {
  pagina: number;
};

export type SolicitacoesPaginadas = {
  itens: Solicitacao[];
  total: number;
  pagina: number;
  porPagina: number;
};

export type ErrosCampos = Record<string, string>;

export type ResultadoRegistro =
  | { tipo: "registrada"; solicitacao: Solicitacao }
  | { tipo: "recusada"; campos: ErrosCampos };

export type ResultadoMudanca =
  | { tipo: "alterada"; solicitacao: SolicitacaoDetalhada }
  | { tipo: "recusada"; campos: ErrosCampos }
  | { tipo: "conflito"; mensagem: string };

export async function listarSolicitacoes(consulta: Consulta): Promise<SolicitacoesPaginadas> {
  const parametros = new URLSearchParams();
  parametros.set("pagina", String(consulta.pagina));
  parametros.set("porPagina", String(POR_PAGINA));
  if (consulta.prioridade !== "todas") {
    parametros.set("prioridade", consulta.prioridade);
  }
  if (consulta.busca.trim() !== "") {
    parametros.set("busca", consulta.busca.trim());
  }

  const resposta = await fetch(`${ENDERECO}?${parametros}`);
  if (!resposta.ok) {
    throw new Error(`A API respondeu ${resposta.status} ao listar as solicitações.`);
  }
  return esquemaSolicitacoesPaginadas.parse(await resposta.json());
}

export async function registrarSolicitacao(nova: NovaSolicitacao): Promise<ResultadoRegistro> {
  const resposta = await fetch(ENDERECO, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nova),
  });
  if (resposta.status === 422) {
    const corpo = (await resposta.json()) as { campos: ErrosCampos };
    return { tipo: "recusada", campos: corpo.campos };
  }
  if (!resposta.ok) {
    throw new Error(`A API respondeu ${resposta.status} ao registrar a solicitação.`);
  }
  const solicitacao = (await resposta.json()) as Solicitacao;
  return { tipo: "registrada", solicitacao };
}

export async function buscarSolicitacao(numero: string): Promise<SolicitacaoDetalhada> {
  const resposta = await fetch(`${ENDERECO}/${encodeURIComponent(numero)}`);
  if (!resposta.ok) {
    throw new Error(`A API respondeu ${resposta.status} ao buscar a solicitação ${numero}.`);
  }
  return esquemaSolicitacaoDetalhada.parse(await resposta.json());
}

export async function mudarStatus(
  numero: string,
  status: Status,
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
    throw new Error(`A API respondeu ${resposta.status} ao mudar o status de ${numero}.`);
  }
  const solicitacao = (await resposta.json()) as SolicitacaoDetalhada;
  return { tipo: "alterada", solicitacao };
}

export type ResumoStatus = Record<Status, number>;

export async function buscarResumo(): Promise<ResumoStatus> {
  const resposta = await fetch(`${import.meta.env.VITE_API_URL}/resumo`);
  if (!resposta.ok) {
    throw new Error(`A API respondeu ${resposta.status} ao buscar o resumo.`);
  }
  return (await resposta.json()) as ResumoStatus;
}
