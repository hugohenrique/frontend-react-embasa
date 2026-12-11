import type { Esquemas, paths } from "@/shared/api";

export type Ordem = Esquemas["Ordem"];
export type OrdemDetalhe = Esquemas["OrdemDetalhe"];
export type Situacao = Ordem["situacao"];
export type TipoOrdem = Ordem["tipo"];
export type Prioridade = Ordem["prioridade"];
export type FiltroOrdens = NonNullable<paths["/api/ordens"]["get"]["parameters"]["query"]>;
