import type { DatabaseSync } from "node:sqlite";
import type { UsuarioDoToken } from "./seguranca/tokens.ts";

export type Ambiente = {
  Variables: {
    usuario: UsuarioDoToken;
    banco: DatabaseSync;
    acessoMinutos: number;
  };
};
