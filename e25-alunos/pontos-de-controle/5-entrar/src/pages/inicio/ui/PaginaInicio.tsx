import { CalendarClock } from "lucide-react";
import { useState } from "react";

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
      <div className="flex items-start gap-3 rounded-md border border-dashed bg-card p-4">
        <CalendarClock className="mt-0.5 size-5 text-muted-foreground" />
        <div>
          <p className="font-semibold">Sua agenda aparece aqui</p>
          <p className="text-sm text-muted-foreground">
            Depois do login, as ordens do dia chegam da API, na ordem da rota.
          </p>
        </div>
      </div>
    </section>
  );
}
