import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState, type ReactNode } from "react";
import { api, definirTokenAcesso, quandoSessaoEncerrar, renovarSessao } from "@/shared/api";
import { ContextoSessao, type Usuario, type ValorSessao } from "./contexto";

type ProvedorSessaoProps = {
  children: ReactNode;
};

export default function ProvedorSessao({ children }: ProvedorSessaoProps) {
  const [situacao, setSituacao] = useState<ValorSessao["situacao"]>("verificando");
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const clienteConsultas = useQueryClient();

  useEffect(() => {
    quandoSessaoEncerrar(() => {
      definirTokenAcesso(null);
      clienteConsultas.clear();
      setUsuario(null);
      setSituacao("anonima");
    });
    renovarSessao().then((sessao) => {
      setUsuario(sessao?.usuario ?? null);
      setSituacao(sessao ? "autenticada" : "anonima");
    });
  }, [clienteConsultas]);

  async function entrar(login: string, senha: string) {
    const { data, error } = await api.POST("/api/auth/entrar", { body: { login, senha } });
    if (error) {
      return error;
    }
    definirTokenAcesso(data.acesso.token);
    setUsuario(data.usuario);
    setSituacao("autenticada");
    return null;
  }

  async function sair() {
    await api.POST("/api/auth/sair");
    definirTokenAcesso(null);
    clienteConsultas.clear();
    setUsuario(null);
    setSituacao("anonima");
  }

  function temPermissao(permissao: string) {
    return usuario?.permissoes.includes(permissao) ?? false;
  }

  return (
    <ContextoSessao value={{ situacao, usuario, entrar, sair, temPermissao }}>
      {children}
    </ContextoSessao>
  );
}
