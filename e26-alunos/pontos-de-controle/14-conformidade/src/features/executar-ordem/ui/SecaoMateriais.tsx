import { Plus, Trash2 } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import type { DadosConclusao } from "../model/esquemaConclusao";

export default function SecaoMateriais() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<DadosConclusao>();
  const { fields, append, remove } = useFieldArray({ control, name: "materiais" });

  return (
    <div className="space-y-2">
      <h3 className="font-semibold">Materiais usados</h3>
      {fields.map((campo, indice) => {
        const erro = errors.materiais?.[indice];
        return (
          <div key={campo.id} className="space-y-1">
            <div className="flex gap-2">
              <Input
                aria-label={`Material ${indice + 1}`}
                placeholder="Ex.: tubo PEAD 20 mm"
                {...register(`materiais.${indice}.descricao`)}
              />
              <Input
                type="number"
                step="0.5"
                aria-label={`Quantidade do material ${indice + 1}`}
                className="w-24"
                {...register(`materiais.${indice}.quantidade`, { valueAsNumber: true })}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Remover material ${indice + 1}`}
                onClick={() => remove(indice)}
              >
                <Trash2 />
              </Button>
            </div>
            {erro && (
              <p className="text-sm text-destructive">
                {erro.descricao?.message ?? erro.quantidade?.message}
              </p>
            )}
          </div>
        );
      })}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => append({ descricao: "", quantidade: 1 })}
      >
        <Plus />
        Adicionar material
      </Button>
    </div>
  );
}
