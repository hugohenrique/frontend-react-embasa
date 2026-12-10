import { Navigate, Outlet, useLocation } from "react-router";
import { useSessao } from "../model/contexto";

type RotaProtegidaProps = {
  permissao?: string;
};

export default function RotaProtegida({ permissao }: RotaProtegidaProps) {
  const { situacao, temPermissao } = useSessao();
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
  if (permissao && !temPermissao(permissao)) {
    return (
      <section className="space-y-2">
        <p className="font-mono text-sm text-muted-foreground">403</p>
        <h1 className="text-3xl font-bold tracking-tight">Sem permissão</h1>
        <p className="text-muted-foreground">O seu perfil não pode abrir esta página.</p>
      </section>
    );
  }
  return <Outlet />;
}
