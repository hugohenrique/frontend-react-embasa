import { Navigate, Outlet } from "react-router";
import { useSessao } from "../shared/sessao/SessaoContext";

export function RotaProtegida() {
  const { usuario } = useSessao();
  if (usuario === null) {
    return <Navigate to="/entrar" replace />;
  }
  return <Outlet />;
}
