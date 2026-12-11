import { Camera } from "lucide-react";
import { useEffect, useState, type ChangeEvent } from "react";
import { useEnvioFoto } from "../model/useEnvioFoto";

type CampoFotoProps = {
  ordemId: string;
  quantidade: number;
  erro?: string;
  aoEnviar: (id: string) => void;
};

export default function CampoFoto({ ordemId, quantidade, erro, aoEnviar }: CampoFotoProps) {
  const envio = useEnvioFoto(ordemId);
  const [previa, setPrevia] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previa) {
        URL.revokeObjectURL(previa);
      }
    };
  }, [previa]);

  function escolher(evento: ChangeEvent<HTMLInputElement>) {
    const arquivo = evento.target.files?.[0];
    evento.target.value = "";
    if (!arquivo) {
      return;
    }
    setPrevia(URL.createObjectURL(arquivo));
    envio.mutate(arquivo, {
      onSuccess: (foto) => aoEnviar(foto.id),
      onError: () => setPrevia(null),
    });
  }

  return (
    <div className="space-y-2">
      <h3 className="font-semibold">Fotos</h3>
      <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium hover:bg-muted has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50">
        <Camera className="size-4" />
        {envio.isPending ? "Enviando…" : "Tirar ou escolher foto"}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          disabled={envio.isPending}
          onChange={escolher}
        />
      </label>
      {previa && (
        <img
          src={previa}
          alt="Prévia da última foto"
          className="h-32 rounded-md border object-cover"
        />
      )}
      <p className="text-sm text-muted-foreground">Fotos anexadas: {quantidade}</p>
      {(envio.isError || erro) && (
        <p role="alert" className="text-sm text-destructive">
          {envio.error?.message ?? erro}
        </p>
      )}
    </div>
  );
}
