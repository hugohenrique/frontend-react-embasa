import type { Situacao } from "../ui/Carregamento";

export function sitaucaoConsulta(consulta: { isPending: boolean; isError: boolean }): Situacao {
  if (consulta.isPending) {
    return "carregando";
  }
  if (consulta.isError) {
    return "erro";
  }
  return "pronto";
}
