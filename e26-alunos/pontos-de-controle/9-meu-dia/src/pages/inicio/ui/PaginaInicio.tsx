import { useState } from "react";
import ListaAgenda from "./ListaAgenda";

const formatoData = new Intl.DateTimeFormat("pt-BR", { dateStyle: "full" });

export default function PaginaInicio() {
  const [hoje] = useState(() => new Date());

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground first-letter:uppercase">
          {formatoData.format(hoje)}
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Meu dia</h1>
      </div>
      <ListaAgenda filtro={{}} />
    </section>
  );
}
