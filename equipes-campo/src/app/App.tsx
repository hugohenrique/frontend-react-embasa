import PaginaInicio from "@/features/inicio";
import { Layout } from "./Layout";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function App() {
  return (
    <TooltipProvider>
      <Layout>
        <PaginaInicio />
      </Layout>
    </TooltipProvider>
  );
}
