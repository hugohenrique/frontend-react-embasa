import type { Esquemas } from "@/shared/api";

export type Ordem = Esquemas["Ordem"];
export type Situacao = Ordem["situacao"];
export type TipoOrdem = Ordem["tipo"];
export type Prioridade = Ordem["prioridade"];
