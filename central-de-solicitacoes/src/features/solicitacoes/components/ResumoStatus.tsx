import { useQuery } from "@tanstack/react-query";
import { Selo } from "../../../shared/ui/Selo";
import { buscarResumo } from "../api";
import { Status } from "../constantes";
import { nomesStatus, tonsStatus } from "../nomes";

export function ResumoStatus() {
  const resumo = useQuery({ queryKey: ["solicitacoes", "resumo"], queryFn: buscarResumo });

  if (resumo.isPending) {
    return <p>Carregando o resumo…</p>;
  }

  if (resumo.isError) {
    return <p>Não foi possível carregar o resumo.</p>;
  }

  return (
    <ul className="resumo">
      {Object.values(Status).map((status) => (
        <li key={status}>
          <Selo tom={tonsStatus[status]}>{nomesStatus[status]}</Selo>
          <b>{resumo.data[status]}</b>
        </li>
      ))}
    </ul>
  );
}
