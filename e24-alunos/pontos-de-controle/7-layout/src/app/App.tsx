import { TooltipProvider } from "@/components/ui/tooltip";
import { PaginaInicio } from "@/features/inicio";
import { Layout } from "./Layout";

export function App() {
  return (
    <TooltipProvider>
      <Layout>
        <PaginaInicio />
      </Layout>
    </TooltipProvider>
  );
}
