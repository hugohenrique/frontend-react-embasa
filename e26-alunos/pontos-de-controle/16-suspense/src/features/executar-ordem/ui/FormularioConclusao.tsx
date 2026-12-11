import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import type { OrdemDetalhe } from "@/entities/ordem";
import { Button } from "@/shared/ui/button";
import { esquemaConclusao, type DadosConclusao } from "../model/esquemaConclusao";
import { useRascunhos } from "../model/rascunhos";
import { useTransicao } from "../model/useTransicao";
import CampoFoto from "./CampoFoto";
import SecaoChecklist from "./SecaoChecklist";
import SecaoMateriais from "./SecaoMateriais";

type FormularioConclusaoProps = {
  ordem: OrdemDetalhe;
};

export default function FormularioConclusao({ ordem }: FormularioConclusaoProps) {
  const transicao = useTransicao(ordem);
  const rascunho = useRascunhos((estado) => estado.rascunhos[ordem.id]);
  const salvarRascunho = useRascunhos((estado) => estado.salvarRascunho);
  const descartarRascunho = useRascunhos((estado) => estado.descartarRascunho);
  const formulario = useForm<DadosConclusao>({
    resolver: zodResolver(esquemaConclusao),
    defaultValues: rascunho ?? {
      checklist: ordem.checklist.map((item) => ({ item: item.id, observacao: "" })),
      materiais: [],
      evidencias: [],
    },
  });
  const evidencias = useWatch({ control: formulario.control, name: "evidencias" });

  useEffect(() => {
    return formulario.subscribe({
      formState: { values: true },
      callback: ({ values }) => salvarRascunho(ordem.id, values),
    });
  }, [formulario, ordem.id, salvarRascunho]);

  function anexar(id: string) {
    const atuais = formulario.getValues("evidencias");
    formulario.setValue("evidencias", [...atuais, id], { shouldValidate: true });
  }

  function concluir(conformidade: DadosConclusao) {
    transicao.mutate(
      { acao: "concluir", conformidade },
      { onSuccess: () => descartarRascunho(ordem.id) },
    );
  }

  return (
    <FormProvider {...formulario}>
      <form
        onSubmit={formulario.handleSubmit(concluir)}
        noValidate
        className="space-y-5 border-t pt-4"
      >
        <SecaoChecklist itens={ordem.checklist} />
        <SecaoMateriais />
        <CampoFoto
          ordemId={ordem.id}
          quantidade={evidencias.length}
          erro={formulario.formState.errors.evidencias?.message}
          aoEnviar={anexar}
        />
        {transicao.isError && (
          <p role="alert" className="text-sm text-destructive">
            {transicao.error.message}
          </p>
        )}
        <Button type="submit" disabled={transicao.isPending}>
          {transicao.isPending ? "Registrando…" : "Concluir ordem"}
        </Button>
      </form>
    </FormProvider>
  );
}
