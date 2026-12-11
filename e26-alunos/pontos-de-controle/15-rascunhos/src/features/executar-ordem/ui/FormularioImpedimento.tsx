import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { OrdemDetalhe } from "@/entities/ordem";
import { Button } from "@/shared/ui/button";
import { useTransicao } from "../model/useTransicao";

const esquemaImpedimento = z.object({
  motivo: z.string().trim().min(10, "Explique o impedimento com pelo menos 10 letras"),
});

type DadosImpedimento = z.infer<typeof esquemaImpedimento>;

type FormularioImpedimentoProps = {
  ordem: OrdemDetalhe;
};

export default function FormularioImpedimento({ ordem }: FormularioImpedimentoProps) {
  const transicao = useTransicao(ordem);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DadosImpedimento>({ resolver: zodResolver(esquemaImpedimento) });

  function impedir({ motivo }: DadosImpedimento) {
    transicao.mutate({ acao: "impedir", motivo });
  }

  return (
    <form onSubmit={handleSubmit(impedir)} noValidate className="space-y-2 border-t pt-3">
      <label htmlFor="motivo" className="text-sm font-semibold">
        Motivo do impedimento
      </label>
      <textarea
        id="motivo"
        rows={3}
        className="w-full rounded-lg border border-input px-2.5 py-1.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive"
        aria-invalid={errors.motivo ? true : undefined}
        aria-describedby={errors.motivo ? "erro-motivo" : undefined}
        {...register("motivo")}
      />
      {errors.motivo && (
        <p id="erro-motivo" className="text-sm text-destructive">
          {errors.motivo.message}
        </p>
      )}
      {transicao.isError && (
        <p role="alert" className="text-sm text-destructive">
          {transicao.error.message}
        </p>
      )}
      <Button type="submit" variant="destructive" disabled={transicao.isPending}>
        {transicao.isPending ? "Registrando…" : "Confirmar impedimento"}
      </Button>
    </form>
  );
}
