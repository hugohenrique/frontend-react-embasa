import { cn } from "@/shared/lib/utils";
import { nomesSituacao } from "../lib/nomes";
import type { Situacao } from "../model/tipos";

const estilosSituacao: Record<Situacao, string> = {
  nao_atribuida: "border-dashed border-border bg-muted text-muted-foreground",
  agendada: "bg-secondary text-secondary-foreground",
  a_caminho: "bg-primary text-primary-foreground",
  no_local: "bg-accent text-accent-foreground ring-1 ring-primary/30",
  em_execucao: "bg-sinal text-sinal-foreground",
  concluida: "bg-sucesso text-sucesso-foreground",
  impedida: "bg-destructive text-white",
};

type SeloSituacaoProps = {
  situacao: Situacao;
};

export default function SeloSituacao({ situacao }: SeloSituacaoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-transparent px-2 py-1 text-xs font-bold whitespace-nowrap",
        estilosSituacao[situacao],
      )}
    >
      {nomesSituacao[situacao]}
    </span>
  );
}
