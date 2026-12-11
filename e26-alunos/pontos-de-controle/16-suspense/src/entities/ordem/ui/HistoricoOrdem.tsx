import { nomesSituacao } from "../lib/nomes";
import type { OrdemDetalhe } from "../model/tipos";

const formatoMomento = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" });

type HistoricoOrdemProps = {
  historico: OrdemDetalhe["historico"];
};

export default function HistoricoOrdem({ historico }: HistoricoOrdemProps) {
  return (
    <section aria-labelledby="titulo-historico" className="space-y-3">
      <h2 id="titulo-historico" className="text-sm font-bold text-muted-foreground uppercase">
        Histórico
      </h2>
      <ol className="space-y-3 border-l-2 pl-4">
        {historico.map((evento) => (
          <li key={`${evento.em}-${evento.para}`} className="text-sm">
            <p>
              <b>{nomesSituacao[evento.para]}</b> · {evento.por.nome} ·{" "}
              <time dateTime={evento.em}>{formatoMomento.format(new Date(evento.em))}</time>
            </p>
            {evento.motivo && <p className="text-muted-foreground">{evento.motivo}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
