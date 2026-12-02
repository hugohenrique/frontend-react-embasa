import { useState } from "react";
import type { ReactNode } from "react";
import { SessaoContext } from "./SessaoContext";
import type { Usuario } from "./SessaoContext";

type ProvedorSessaoProps = {
  children: ReactNode;
};

// A sessão fica guardada no navegador enquanto a aba estiver aberta, e sobrevive ao F5.
// Só o nome e o perfil do login de demonstração: num sistema de verdade,
// onde e como guardar o login é decisão da empresa, e não da tela.
const CHAVE_SESSAO = "central-sessao";

function lerSessaoGuardada(): Usuario | null {
  const guardada = sessionStorage.getItem(CHAVE_SESSAO);
  if (!guardada) return null;
  try {
    return JSON.parse(guardada) as Usuario;
  } catch {
    // Texto estragado no navegador: melhor pedir para entrar de novo do que quebrar a tela
    return null;
  }
}

// Guarda quem está logado e entrega para a Central inteira.
// Quando o usuário muda, todo componente que lê a sessão é desenhado de novo.
export function ProvedorSessao({ children }: ProvedorSessaoProps) {
  // Passando a função (sem chamar), o React só lê o sessionStorage na primeira vez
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
