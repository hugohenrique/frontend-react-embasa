import { BrowserRouter, Route, Routes } from "react-router";
import { ProvedorSessao, RotaProtegida } from "@/features/autenticacao";
import { PaginaDespacho } from "@/pages/despacho";
import { PaginaEntrar } from "@/pages/entrar";
import { PaginaInicio } from "@/pages/inicio";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { LayoutPrincipal } from "@/widgets/layout-principal";

export default function App() {
  return (
    <TooltipProvider>
      <ProvedorSessao>
        <BrowserRouter>
          <Routes>
            <Route path="/entrar" element={<PaginaEntrar />} />
            <Route element={<RotaProtegida />}>
              <Route element={<LayoutPrincipal />}>
                <Route index element={<PaginaInicio />} />
                <Route element={<RotaProtegida permissao="ordens:atribuir" />}>
                  <Route path="despacho" element={<PaginaDespacho />} />
                </Route>
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </ProvedorSessao>
    </TooltipProvider>
  );
}
