import type { Situacao } from "../ui/Carregamento";

export function situacaoConsulta(consulta: { isPending: boolean; isError: boolean }): Situacao {
  if (consulta.isPending) {
    return "carregando";
  }
  if (consulta.isError) {
    return "erro";
  }
  return "pronto";
}
