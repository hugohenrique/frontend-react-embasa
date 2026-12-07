import { Prioridade, Status, TipoServico } from "../features/solicitacoes/constantes";
import type { SolicitacaoDetalhada } from "../features/solicitacoes/tipos";

export function criarSolicitacao(mudancas: Partial<SolicitacaoDetalhada> = {}): SolicitacaoDetalhada {
  return {
    numero: "26-00042",
    tipo: TipoServico.VAZAMENTO,
    municipio: "Salvador",
    bairro: "Itapuã",
    prioridade: Prioridade.ALTA,
    abertura: "2026-12-01",
    status: Status.ABERTA,
    relato: "Água vazando na calçada.",
    historico: [{ de: null, para: Status.ABERTA, observacao: "", em: "2026-12-01T09:30" }],
    ...mudancas,
  };
}
