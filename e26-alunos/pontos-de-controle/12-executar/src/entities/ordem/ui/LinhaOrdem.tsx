import { Clock } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { formatarHora, formatarPrazo, prazoVencido } from "../lib/formatos";
import { nomesTipo } from "../lib/nomes";
import type { Ordem } from "../model/tipos";
import SeloSituacao from "./SeloSituacao";

type LinhaOrdemProps = {
  ordem: Ordem;
  agora: Date;
};

export default function LinhaOrdem({ ordem, agora }: LinhaOrdemProps) {
  const { id, janela, tipo, endereco, prazo, prioridade, situacao } = ordem;
  const vencido = prazoVencido(ordem, agora);

  return (
    <div className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
      <p className="w-12 shrink-0 leading-tight tabular-nums sm:w-16">
        <time dateTime={janela.inicio} className="block text-lg font-bold">
          {formatarHora(janela.inicio)}
        </time>
        <span className="block text-xs text-muted-foreground">
          até <time dateTime={janela.fim}>{formatarHora(janela.fim)}</time>
        </span>
      </p>
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="flex items-center gap-2">
          {prioridade === "alta" && (
            <span className="size-2 shrink-0 rounded-full bg-destructive">
              <span className="sr-only">Prioridade alta:</span>
            </span>
          )}
          <span className="truncate font-bold">{nomesTipo[tipo]}</span>
        </p>
        <p className="truncate text-sm text-muted-foreground">
          {endereco.logradouro}, {endereco.numero} · {endereco.bairro}
        </p>
        <p
          className={cn(
            "flex items-center gap-1 text-xs",
            vencido ? "font-semibold text-destructive" : "text-muted-foreground",
          )}
        >
          <Clock className="size-3 shrink-0" aria-hidden="true" />
          Prazo <time dateTime={prazo}>{formatarPrazo(prazo, agora)}</time>
          {vencido && " · vencido"}
          <span className="hidden font-mono text-muted-foreground sm:inline"> · {id}</span>
        </p>
      </div>
      <SeloSituacao situacao={situacao} />
    </div>
  );
}
