import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router";
import { AcoesOrdem } from "@/features/executar-ordem";
import { HistoricoOrdem, SeloSituacao, consultaOrdem, nomesTipo } from "@/entities/ordem";
import { Button } from "@/shared/ui/button";
import { Skeleton } from "@/shared/ui/skeleton";

export default function PaginaOrdem() {
  const { id = "" } = useParams();
  const navegar = useNavigate();
  const { key } = useLocation();
  const { data: ordem, isPending, isError, error } = useQuery(consultaOrdem(id));

  function voltar() {
    if (key === "default") {
      navegar("/");
    } else {
      navegar(-1);
    }
  }

  return (
    <section className="space-y-6">
      <Button variant="ghost" size="sm" onClick={voltar}>
        <ArrowLeft />
        Voltar
      </Button>
      {isPending && <Skeleton className="h-48 w-full" />}
      {isError && (
        <p role="alert" className="text-destructive">
          {error.message}
        </p>
      )}
      {ordem && (
        <>
          <header className="space-y-1">
            <p className="font-mono text-sm text-muted-foreground">{ordem.id}</p>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight">{nomesTipo[ordem.tipo]}</h1>
              <SeloSituacao situacao={ordem.situacao} />
            </div>
            <p className="text-muted-foreground">
              {ordem.endereco.logradouro}, {ordem.endereco.numero} · {ordem.endereco.bairro}
            </p>
          </header>
          <AcoesOrdem ordem={ordem} />
          <p>{ordem.descricao}</p>
          <HistoricoOrdem historico={ordem.historico} />
        </>
      )}
    </section>
  );
}
