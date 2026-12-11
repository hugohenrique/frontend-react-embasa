import type { components } from "./esquema";

export type { paths } from "./esquema";
export type Esquemas = components["schemas"];
export type Problema = Esquemas["Problema"];
export { api, definirTokenAcesso, quandoSessaoEncerrar, renovarSessao } from "./cliente";
export { ErroApi, exigirDados } from "./erros";
