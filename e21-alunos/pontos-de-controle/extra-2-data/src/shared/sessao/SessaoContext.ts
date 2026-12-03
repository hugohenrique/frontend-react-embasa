import { createContext, useContext } from "react";

export type Perfil = "atendente" | "supervisor";

export type Usuario = {
  nome: string;
  perfil: Perfil;
};

export const nomesPerfis: Record<Perfil, string> = {
  atendente: "Atendente",
  supervisor: "Supervisor",
};

type ValorSessao = {
  usuario: Usuario | null;
  entrar: (usuario: Usuario) => void;
  sair: () => void;
};

export const SessaoContext = createContext<ValorSessao | null>(null);

export function useSessao() {
  const sessao = useContext(SessaoContext);
  if (sessao === null) {
    throw new Error("useSessao precisa estar dentro do ProvedorSessao.");
  }
  return sessao;
}
