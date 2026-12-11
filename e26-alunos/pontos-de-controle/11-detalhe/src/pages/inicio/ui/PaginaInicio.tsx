import { useState } from "react";
import { useFiltroAgenda } from "../model/useFiltroAgenda";
import FiltroAgenda from "./FiltroAgenda";
import ListaAgenda from "./ListaAgenda";

const formatoData = new Intl.DateTimeFormat("pt-BR", { dateStyle: "full" });

export default function PaginaInicio() {
  const [hoje] = useState(() => new Date());
  const { grupo, busca, filtro, mudar } = useFiltroAgenda();

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground first-letter:uppercase">
          {formatoData.format(hoje)}
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Meu dia</h1>
      </div>
      <FiltroAgenda grupo={grupo} busca={busca} aoMudar={mudar} />
      <ListaAgenda filtro={filtro} />
    </section>
  );
}
