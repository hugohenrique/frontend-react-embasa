import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { BrowserRouter, Route, Routes } from "react-router";
import { ProvedorSessao, RotaProtegida } from "@/features/autenticacao";
import { PaginaDespacho } from "@/pages/despacho";
import { PaginaEntrar } from "@/pages/entrar";
import { PaginaInicio } from "@/pages/inicio";
import { PaginaNaoEncontrada } from "@/pages/nao-encontrada";
import { PaginaOrdem } from "@/pages/ordem";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { LayoutPrincipal } from "@/widgets/layout-principal";
import { LimitePagina } from "@/widgets/limite-pagina";
import { clienteConsultas } from "./clienteConsultas";

export default function App() {
  return (
    <QueryClientProvider client={clienteConsultas}>
      <TooltipProvider>
        <ProvedorSessao>
          <BrowserRouter>
            <Routes>
              <Route path="/entrar" element={<PaginaEntrar />} />
              <Route element={<RotaProtegida />}>
                <Route element={<LayoutPrincipal />}>
                  <Route index element={<PaginaInicio />} />
                  <Route
                    path="ordens/:id"
                    element={
                      <LimitePagina>
                        <PaginaOrdem />
                      </LimitePagina>
                    }
                  />
                  <Route element={<RotaProtegida permissao="ordens:atribuir" />}>
                    <Route path="despacho" element={<PaginaDespacho />} />
                  </Route>
                  <Route path="*" element={<PaginaNaoEncontrada />} />
                </Route>
              </Route>
            </Routes>
          </BrowserRouter>
        </ProvedorSessao>
      </TooltipProvider>
      <ReactQueryDevtools buttonPosition="bottom-right" />
    </QueryClientProvider>
  );
}
