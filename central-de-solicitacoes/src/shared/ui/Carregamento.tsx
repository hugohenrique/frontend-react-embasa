import type { ReactNode } from "react";
import { MensagemErro } from "./MensagemErro";

export type Situacao = "carregando" | "erro" | "pronto";

type CarregamentoProps = {
  situacao: Situacao;
  carregando: string;
  erro: string;
  aoTentarNovamente: () => void;
  children: ReactNode;
};

export function Carregamento({ situacao, carregando, erro, aoTentarNovamente, children }: CarregamentoProps) {
  if (situacao === "carregando") {
    return <p className="vazio" role="status">{carregando}</p>;
  }
  if (situacao === "erro") {
    return <MensagemErro texto={erro} aoTentarNovamente={aoTentarNovamente} />;
  }
  return <>{children}</>;
}
