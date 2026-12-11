import { useState } from "react";
import type { OrdemDetalhe } from "@/entities/ordem";
import { ErroApi } from "@/shared/api";
import { Button } from "@/shared/ui/button";
import { useTransicao } from "../model/useTransicao";
import FormularioImpedimento from "./FormularioImpedimento";

type Acao = OrdemDetalhe["acoesPermitidas"][number];

const nomesAcao: Record<Acao, string> = {
  iniciar_deslocamento: "Iniciar deslocamento",
  registrar_chegada: "Registrar chegada",
  iniciar_execucao: "Iniciar execução",
  concluir: "Concluir",
  impedir: "Impedir",
};

function mensagemErro(erro: Error) {
  if (erro instanceof ErroApi && erro.status === 409) {
    return "Esta ordem mudou em outro lugar. A tela foi atualizada: confira e tente de novo.";
  }
  return erro.message;
}

type AcoesOrdemProps = {
  ordem: OrdemDetalhe;
};

export default function AcoesOrdem({ ordem }: AcoesOrdemProps) {
  const transicao = useTransicao(ordem);
  const [impedindo, setImpedindo] = useState(false);
  const acoes = ordem.acoesPermitidas.filter((acao) => acao !== "impedir");

  if (ordem.acoesPermitidas.length === 0) {
    return null;
  }
  return (
    <div className="space-y-3 rounded-md border bg-card p-4">
      <div className="flex flex-wrap gap-2">
        {acoes.map((acao) => (
          <Button
            key={acao}
            disabled={transicao.isPending}
            onClick={() => transicao.mutate({ acao })}
          >
            {transicao.variables?.acao === acao && transicao.isPending
              ? "Registrando…"
              : nomesAcao[acao]}
          </Button>
        ))}
        {ordem.acoesPermitidas.includes("impedir") && (
          <Button variant="outline" onClick={() => setImpedindo(!impedindo)}>
            Impedir
          </Button>
        )}
      </div>
      {transicao.isError && (
        <p role="alert" className="text-sm text-destructive">
          {mensagemErro(transicao.error)}
        </p>
      )}
      {impedindo && <FormularioImpedimento ordem={ordem} />}
    </div>
  );
}
