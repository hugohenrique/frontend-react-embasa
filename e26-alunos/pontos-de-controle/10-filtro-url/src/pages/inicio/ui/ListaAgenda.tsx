import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { CalendarCheck, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { LinhaOrdem, consultaOrdens, type FiltroOrdens } from "@/entities/ordem";
import { Button } from "@/shared/ui/button";
import { Skeleton } from "@/shared/ui/skeleton";

type ListaAgendaProps = {
  filtro: FiltroOrdens;
};

export default function ListaAgenda({ filtro }: ListaAgendaProps) {
  const [agora] = useState(() => new Date());
  const { data, isPending, isError, error, refetch, isFetching, isPlaceholderData } = useQuery({
    ...consultaOrdens(filtro),
    placeholderData: keepPreviousData,
  });

  if (isPending) {
    return (
      <div
        role="status"
        aria-label="Carregando a agenda"
        className="divide-y rounded-md border bg-card"
      >
        {[1, 2, 3].map((linha) => (
          <div key={linha} className="flex items-center gap-4 p-4">
            <Skeleton className="h-10 w-14" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (isError) {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 rounded-md border border-destructive/30 bg-destructive/5 p-4"
      >
        <TriangleAlert className="mt-0.5 size-5 shrink-0 text-destructive" />
        <div className="space-y-2">
          <p className="font-semibold">Não deu para carregar a agenda</p>
          <p className="text-sm text-muted-foreground">{error.message}</p>
          <Button variant="outline" size="sm" disabled={isFetching} onClick={() => refetch()}>
            {isFetching ? "Tentando…" : "Tentar de novo"}
          </Button>
        </div>
      </div>
    );
  }
  if (data.itens.length === 0) {
    return (
      <div className="flex items-start gap-3 rounded-md border border-dashed bg-card p-4">
        <CalendarCheck className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
        <div>
          <p className="font-semibold">Nenhuma ordem por aqui</p>
          <p className="text-sm text-muted-foreground">
            As ordens atribuídas a você aparecem nesta lista.
          </p>
        </div>
      </div>
    );
  }
  return (
    <ul
      aria-busy={isPlaceholderData}
      className="divide-y rounded-md border bg-card transition-opacity aria-busy:opacity-60"
    >
      {data.itens.map((ordem) => (
        <li key={ordem.id}>
          <LinhaOrdem ordem={ordem} agora={agora} />
        </li>
      ))}
    </ul>
  );
}
