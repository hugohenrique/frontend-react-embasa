import { useState } from "react";
import type { OrdemDetalhe } from "@/entities/ordem";
import { ErroApi } from "@/shared/api";
import { Button } from "@/shared/ui/button";
import { useRascunhos } from "../model/rascunhos";
import { useTransicao } from "../model/useTransicao";
import FormularioConclusao from "./FormularioConclusao";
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
  const temRascunho = useRascunhos((estado) => ordem.id in estado.rascunhos);
  const [concluindo, setConcluindo] = useState(temRascunho);
  const acoes = ordem.acoesPermitidas.filter((acao) => acao !== "impedir" && acao !== "concluir");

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
        {ordem.acoesPermitidas.includes("concluir") && (
          <Button onClick={() => setConcluindo(!concluindo)}>
            {temRascunho ? "Continuar conclusão" : "Concluir"}
          </Button>
        )}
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
      {concluindo && <FormularioConclusao ordem={ordem} />}
      {impedindo && <FormularioImpedimento ordem={ordem} />}
    </div>
  );
}
