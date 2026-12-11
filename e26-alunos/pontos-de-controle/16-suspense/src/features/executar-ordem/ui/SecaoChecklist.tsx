import { useFormContext, useWatch } from "react-hook-form";
import type { OrdemDetalhe } from "@/entities/ordem";
import type { DadosConclusao } from "../model/esquemaConclusao";

const opcoes = [
  { valor: "conforme", nome: "Conforme" },
  { valor: "nao_conforme", nome: "Não conforme" },
  { valor: "nao_se_aplica", nome: "Não se aplica" },
];

type SecaoChecklistProps = {
  itens: OrdemDetalhe["checklist"];
};

export default function SecaoChecklist({ itens }: SecaoChecklistProps) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<DadosConclusao>();
  const respostas = useWatch({ control, name: "checklist" });

  return (
    <div className="space-y-2">
      <h3 className="font-semibold">Checklist de segurança</h3>
      {itens.map((item, indice) => {
        const erro = errors.checklist?.[indice];
        return (
          <fieldset key={item.id} className="space-y-2 rounded-md border p-3">
            <legend className="px-1 text-sm font-medium">{item.texto}</legend>
            <div className="flex flex-wrap gap-4 text-sm">
              {opcoes.map((opcao) => (
                <label key={opcao.valor} className="flex items-center gap-1.5">
                  <input
                    type="radio"
                    value={opcao.valor}
                    className="accent-primary"
                    {...register(`checklist.${indice}.resposta`)}
                  />
                  {opcao.nome}
                </label>
              ))}
            </div>
            {respostas[indice]?.resposta === "nao_conforme" && (
              <textarea
                rows={2}
                aria-label={`Observação: ${item.texto}`}
                placeholder="O que estava fora do padrão e o que foi feito"
                className="w-full rounded-lg border border-input px-2.5 py-1.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                {...register(`checklist.${indice}.observacao`)}
              />
            )}
            {erro && (
              <p className="text-sm text-destructive">
                {erro.resposta?.message ?? erro.observacao?.message}
              </p>
            )}
          </fieldset>
        );
      })}
    </div>
  );
}
