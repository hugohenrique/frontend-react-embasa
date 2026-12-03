import { useState } from "react";
import type { ReactNode } from "react";
import { SessaoContext } from "./SessaoContext";
import type { Usuario } from "./SessaoContext";

type ProvedorSessaoProps = {
  children: ReactNode;
};

const CHAVE_SESSAO = "central-sessao";

function lerSessaoGuardada(): Usuario | null {
  const guardada = sessionStorage.getItem(CHAVE_SESSAO);
  if (!guardada) {
    return null;
  }
  try {
    return JSON.parse(guardada) as Usuario;
  } catch {
    return null;
  }
}

export function ProvedorSessao({ children }: ProvedorSessaoProps) {
  const [usuario, setUsuario] = useState<Usuario | null>(lerSessaoGuardada);

  function entrar(novoUsuario: Usuario) {
    sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify(novoUsuario));
    setUsuario(novoUsuario);
  }

  function sair() {
    sessionStorage.removeItem(CHAVE_SESSAO);
    setUsuario(null);
  }

  return <SessaoContext value={{ usuario, entrar, sair }}>{children}</SessaoContext>;
}
