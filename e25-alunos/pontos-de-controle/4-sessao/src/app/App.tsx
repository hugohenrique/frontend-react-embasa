import { BrowserRouter, Route, Routes } from "react-router";
import { ProvedorSessao } from "@/features/autenticacao";
import { PaginaInicio } from "@/pages/inicio";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { LayoutPrincipal } from "@/widgets/layout-principal";

export default function App() {
  return (
    <TooltipProvider>
      <ProvedorSessao>
        <BrowserRouter>
          <Routes>
            <Route element={<LayoutPrincipal />}>
              <Route index element={<PaginaInicio />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ProvedorSessao>
    </TooltipProvider>
  );
}
