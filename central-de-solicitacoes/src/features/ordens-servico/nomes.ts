import type { Tom } from "../../shared/ui/Selo";
import type { StatusOrdem } from "./tipos";

export const nomesStatusOrdem = {
  programada: "Programada",
  "em-execucao": "Em execução",
  concluida: "Concluída",
  impedida: "Impedida",
};

export const tonsOrdem: Record<StatusOrdem, Tom> = {
  programada: "informacao",
  "em-execucao": "andamento",
  concluida: "sucesso",
  impedida: "perigo",
};

export const acoesOrdem = {
  programada: "Reprogramar",
  "em-execucao": "Iniciar execução",
  concluida: "Concluir",
  impedida: "Registrar impedimento",
};
