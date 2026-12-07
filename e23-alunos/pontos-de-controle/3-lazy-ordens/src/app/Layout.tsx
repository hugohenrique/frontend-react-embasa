import { Suspense } from "react";
import { NavLink, Outlet } from "react-router";
import { ProvedorAvisos } from "../shared/avisos/ProvedorAvisos";
import { Cabecalho } from "../shared/ui/Cabecalho";
import { Rodape } from "../shared/ui/Rodape";

export function Layout() {
  return (
    <ProvedorAvisos>
      <a href="#conteudo" className="pular-conteudo">Pular para o conteúdo</a>
      <Cabecalho />
      <nav className="areas" aria-label="Áreas da Central">
        <NavLink to="/solicitacoes">Solicitações</NavLink>
        <NavLink to="/ordens">Ordens de serviço</NavLink>
        <NavLink to="/painel">Painel</NavLink>
      </nav>
      <main id="conteudo" className="pagina">
        <Suspense fallback={<p>Carregando a página…</p>}>
          <Outlet />
        </Suspense>
      </main>
      <Rodape />
    </ProvedorAvisos>
  );
}
