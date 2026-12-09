import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router";
import { PaginaSolicitacoes } from "../features/solicitacoes";
import { ProvedorSessao } from "../shared/sessao/ProvedorSessao";
import { Layout } from "./Layout";
import { PaginaEntrar } from "./PaginaEntrar";
import { PaginaNaoEncontrada } from "./PaginaNaoEncontrada";
import { RotaProtegida } from "./RotaProtegida";

const PaginaOrdens = lazy(
  () => import("../features/ordens-servico").then(
    (modulo) => ({ default: modulo.PaginaOrdens })
  )
);

const PaginaPainel = lazy(
  () => import("../features/painel").then(
    (modulo) => ({ default: modulo.PaginaPainel })
  )
);

function App() {
  return (
    <ProvedorSessao>
      <Routes>
        <Route path="entrar" element={<PaginaEntrar />} />
        <Route element={<RotaProtegida />}>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/solicitacoes" replace />} />
            <Route path="solicitacoes/:numero?" element={<PaginaSolicitacoes />} />
            <Route path="ordens" element={<PaginaOrdens />} />
            <Route path="painel" element={<PaginaPainel/>} />
            <Route path="*" element={<PaginaNaoEncontrada />} />
          </Route>
        </Route>
      </Routes>
    </ProvedorSessao>
  );
}

export default App;
