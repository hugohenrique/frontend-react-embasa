import { Navigate, Outlet, useLocation } from "react-router";
import { useSessao } from "../model/contexto";

export default function RotaProtegida() {
  const { situacao } = useSessao();
  const { pathname } = useLocation();

  if (situacao === "verificando") {
    return (
      <p role="status" className="p-6 text-muted-foreground">
        Verificando a sessão…
      </p>
    );
  }
  if (situacao === "anonima") {
    return <Navigate to="/entrar" replace state={{ de: pathname }} />;
  }
  return <Outlet />;
}
