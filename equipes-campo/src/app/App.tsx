import { BrowserRouter, Route, Routes } from "react-router";
import { ProvedorSessao, RotaProtegida } from "@/features/autenticacao";
import { PaginaInicio } from "@/pages/inicio";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { LayoutPrincipal } from "@/widgets/layout-principal";
import { PaginaEntrar } from "@/pages/entrar";
import { PaginaDespacho } from "@/pages/despacho";

export default function App() {
  return (
    <TooltipProvider>
      <ProvedorSessao>
        <BrowserRouter>
          <Routes>
            <Route path="/entrar" element={<PaginaEntrar />} />
            <Route element={<RotaProtegida permissao="ordens:atribuir" />}>
              <Route path="despacho" element={<PaginaDespacho/>} />
            </Route>
            <Route element={<RotaProtegida/>}>
              <Route element={<LayoutPrincipal />}>
                <Route index element={<PaginaInicio />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </ProvedorSessao>
    </TooltipProvider>
  );
}
