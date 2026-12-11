import { Droplet } from "lucide-react";
import { Navigate, useLocation } from "react-router";
import { FormularioEntrada, useSessao } from "@/features/autenticacao";

export default function PaginaEntrar() {
  const { situacao } = useSessao();
  const { state } = useLocation();

  if (situacao === "autenticada") {
    return <Navigate to={state?.de ?? "/"} replace />;
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-[1fr_1.1fr]">
      <div className="hidden flex-col justify-between bg-sidebar p-10 text-sidebar-foreground lg:flex">
        <div className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-sm bg-sidebar-primary text-sidebar-primary-foreground">
            <Droplet className="size-5" />
          </span>
          <span className="font-bold">Equipes de Campo</span>
        </div>
        <div className="space-y-3">
          <p className="text-3xl leading-snug font-bold text-balance">
            Do despacho à conclusão, a ordem certa na mão do técnico certo.
          </p>
          <p className="text-sidebar-foreground/70">Operação Norte · ambiente de treinamento</p>
        </div>
      </div>
      <main className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-6">
          <div className="flex items-center gap-2 lg:hidden">
            <span className="grid size-9 place-items-center rounded-sm bg-primary text-primary-foreground">
              <Droplet className="size-5" />
            </span>
            <span className="font-bold">Equipes de Campo</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold">Entrar</h1>
            <p className="text-sm text-muted-foreground">Use o seu usuário da operação.</p>
          </div>
          <FormularioEntrada />
        </div>
      </main>
    </div>
  );
}
