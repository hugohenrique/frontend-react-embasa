import type { FallbackProps } from "react-error-boundary";
import { ErroApi } from "@/shared/api";
import { Button } from "@/shared/ui/button";

export default function FalhaPagina({ error, resetErrorBoundary }: FallbackProps) {
  const naoEncontrada = error instanceof ErroApi && error.status === 404;
  const mensagem = error instanceof Error ? error.message : "Tente de novo em instantes.";

  return (
    <section role="alert" className="space-y-3">
      <p className="font-mono text-sm text-muted-foreground">{naoEncontrada ? "404" : "Falha"}</p>
      <h1 className="text-3xl font-bold tracking-tight">
        {naoEncontrada ? "Não encontrada" : "Não deu para abrir esta página"}
      </h1>
      <p className="text-muted-foreground">{mensagem}</p>
      {!naoEncontrada && (
        <Button variant="outline" onClick={resetErrorBoundary}>
          Tentar de novo
        </Button>
      )}
    </section>
  );
}
