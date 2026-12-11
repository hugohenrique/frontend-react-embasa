import { createContext, useContext } from "react";
import type { Esquemas, Problema } from "@/shared/api";

export type Usuario = Esquemas["Usuario"];

export type ValorSessao = {
  situacao: "verificando" | "anonima" | "autenticada";
  usuario: Usuario | null;
  entrar: (login: string, senha: string) => Promise<Problema | null>;
  sair: () => Promise<void>;
  temPermissao: (permissao: string) => boolean;
};

export const ContextoSessao = createContext<ValorSessao | null>(null);

export function useSessao() {
  const sessao = useContext(ContextoSessao);
  if (!sessao) {
    throw new Error("useSessao precisa estar dentro do ProvedorSessao");
  }
  return sessao;
}
