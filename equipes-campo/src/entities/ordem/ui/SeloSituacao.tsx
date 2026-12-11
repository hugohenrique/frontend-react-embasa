import { cn } from "@/shared/lib/utils";

import { nomesSituacao } from "../lib/nomes";
import type { Situacao } from "../model/tipos";

const estilos: Record<Situacao, string> = {
  nao_atribuida: "bg-secondary text-secondary-foreground",
  agendada: "bg-secondary text-secondary-foreground",
  a_caminho: "bg-sinal text-sinal-foreground",
  no_local: "bg-sinal text-sinal-foreground",
  em_execucao: "bg-sinal text-sinal-foreground",
  concluida: "bg-sucesso text-sucesso-foreground",
  impedida: "border border-destructive bg-background text-destructive",
};

export default function SeloSituacao({ situacao }: { situacao: Situacao }) {
  return (
    <span
      className={cn(
        "rounded-md px-2 py-0.5 text-xs font-semibold",
        estilos[situacao],
      )}
    >
      {nomesSituacao[situacao]}
    </span>
  );
}
