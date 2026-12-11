import { Search } from "lucide-react";
import type { FormEvent } from "react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { grupos, type Grupo, type MudancaFiltro } from "../model/useFiltroAgenda";

type FiltroAgendaProps = {
  grupo: Grupo;
  busca: string;
  aoMudar: (mudanca: MudancaFiltro) => void;
};

export default function FiltroAgenda({ grupo, busca, aoMudar }: FiltroAgendaProps) {
  function buscar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    aoMudar({ busca: String(dados.get("busca")).trim() });
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div role="group" aria-label="Situação" className="flex flex-wrap gap-1">
        {(Object.keys(grupos) as Grupo[]).map((chave) => (
          <Button
            key={chave}
            size="sm"
            variant={chave === grupo ? "default" : "outline"}
            aria-pressed={chave === grupo}
            onClick={() => aoMudar({ grupo: chave })}
          >
            {grupos[chave].nome}
          </Button>
        ))}
      </div>
      <form role="search" onSubmit={buscar} className="flex gap-1">
        <Input
          key={busca}
          name="busca"
          defaultValue={busca}
          placeholder="Número, rua ou bairro"
          aria-label="Buscar ordens"
          className="h-7 sm:w-56"
        />
        <Button type="submit" size="sm" variant="outline">
          <Search />
          Buscar
        </Button>
      </form>
    </div>
  );
}
