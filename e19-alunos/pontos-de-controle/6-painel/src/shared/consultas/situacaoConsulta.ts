import type { Situacao } from "../ui/Carregamento";

// Traduz o estado de uma consulta do TanStack Query para a Situacao da Central,
// para o componente Carregamento continuar igual
export function situacaoConsulta(consulta: { isPending: boolean; isError: boolean }): Situacao {
  if (consulta.isPending) return "carregando";
  if (consulta.isError) return "erro";
  return "pronto";
}
