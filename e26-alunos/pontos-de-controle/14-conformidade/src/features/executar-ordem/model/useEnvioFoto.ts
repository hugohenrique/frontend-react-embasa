import { useMutation } from "@tanstack/react-query";
import { api, exigirDados } from "@/shared/api";

export function useEnvioFoto(ordemId: string) {
  return useMutation({
    mutationFn: (arquivo: File) => {
      const corpo = new FormData();
      corpo.append("arquivo", arquivo);
      return exigirDados(
        api.POST("/api/ordens/{id}/evidencias", {
          params: { path: { id: ordemId } },
          body: corpo as unknown as { arquivo: string },
        }),
      );
    },
  });
}
