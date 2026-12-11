import { TriangleAlert } from "lucide-react";

import { cn } from "@/shared/lib/utils";

import {
  formatarEndereco,
  formatarJanela,
  formatarPrazo,
  prazoVencido,
} from "../lib/formatos";
import { nomesPrioridade, nomesTipo } from "../lib/nomes";
import type { Ordem } from "../model/tipos";
import SeloSituacao from "./SeloSituacao";

export default function LinhaOrdem({
  ordem,
  agora,
}: {
  ordem: Ordem;
  agora: Date;
}) {
  const vencido = prazoVencido(ordem, agora);

  return (
    <li className="space-y-1 border-b border-border bg-card px-4 py-3">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-lg font-bold">
          {formatarJanela(ordem.janela)}
        </span>
        <SeloSituacao situacao={ordem.situacao} />
      </div>
      <p className="font-semibold">{nomesTipo[ordem.tipo]}</p>
      <p className="text-sm text-muted-foreground">
        {formatarEndereco(ordem.endereco)}
      </p>
      <div className="flex items-center justify-between gap-3 text-sm">
        <p
          className={cn(
            "flex items-center gap-1",
            vencido ? "font-semibold text-destructive" : "text-muted-foreground",
          )}
        >
          {vencido ? <TriangleAlert className="size-4" /> : null}
          <span>
            Prazo {formatarPrazo(ordem.prazo)}
            {vencido ? " – Venceu" : ""}
          </span>
        </p>
        <p className="text-xs text-muted-foreground">
          Prioridade {nomesPrioridade[ordem.prioridade]}
        </p>
      </div>
    </li>
  );
}
