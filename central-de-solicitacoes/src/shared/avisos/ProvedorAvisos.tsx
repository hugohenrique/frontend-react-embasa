import type { ReactNode } from "react";
import { useAviso } from "../hooks/useAviso";
import { Aviso } from "../ui/Aviso";
import { AvisosContext } from "./useMostrarAviso";

type ProvedorAvisosProps = {
  children: ReactNode;
};

export function ProvedorAvisos({ children }: ProvedorAvisosProps) {
  const [aviso, setAviso] = useAviso();

  return (
    <AvisosContext value={setAviso}>
      {children}
      <div className="avisos" role="status">
        {aviso && <Aviso texto={aviso} aoFechar={() => setAviso("")} />}
      </div>
    </AvisosContext>
  );
}
