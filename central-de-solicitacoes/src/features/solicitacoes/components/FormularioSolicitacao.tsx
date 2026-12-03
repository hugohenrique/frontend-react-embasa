import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { ErrosCampos } from "../api";
import { Prioridade, TipoServico } from "../constantes";
import { esquemaNovaSolicitacao } from "../esquemas";
import { nomesTipos } from "../nomes";
import type { NovaSolicitacao } from "../tipos";

const municipios = [
  "Salvador",
  "Feira de Santana",
  "Vitória da Conquista",
  "Camaçari",
  "Juazeiro",
  "Ilhéus",
  "Lauro de Freitas",
];
const LIMITE_RELATO = 500;

type FormularioSolicitacaoProps = {
  aoRegistrar: (nova: NovaSolicitacao) => Promise<ErrosCampos>;
};

export function FormularioSolicitacao({ aoRegistrar }: FormularioSolicitacaoProps) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(esquemaNovaSolicitacao),
    defaultValues: { municipio: "", bairro: "", relato: "" },
  });
  const [ehRuaToda, setEhRuaToda] = useState(false);

  const tipo = useWatch({ control, name: "tipo" });
  const relato = useWatch({ control, name: "relato" }) ?? "";

  async function registrar(nova: NovaSolicitacao) {
    const errosApi = await aoRegistrar(nova);
    if (Object.keys(errosApi).length === 0) {
      reset();
      setEhRuaToda(false);
      return;
    }
    Object.entries(errosApi).forEach(([campo, mensagem], posicao) => {
      const nome = campo === "geral" ? "root" : (campo as keyof NovaSolicitacao);
      setError(nome, { message: mensagem }, { shouldFocus: posicao === 0 });
    });
  }

  function mudarRuaToda(marcado: boolean) {
    setEhRuaToda(marcado);
    if (marcado) {
      setValue("prioridade", Prioridade.ALTA, { shouldValidate: true });
    }
  }

  return (
    <form onSubmit={handleSubmit(registrar)}>
      {errors.root && <p className="erro-carregamento" role="alert">{errors.root.message}</p>}
      <div className="campos">
        <div className="campo">
          <label htmlFor="nova-tipo">Tipo de serviço</label>
          <select
            id="nova-tipo"
            {...register("tipo", {
              onChange: (evento) => {
                if (evento.target.value !== TipoServico.FALTA_AGUA) {
                  setEhRuaToda(false);
                }
              },
            })}
            aria-invalid={errors.tipo ? true : undefined}
            aria-describedby={errors.tipo ? "nova-tipo-erro" : undefined}
          >
            <option value="">Selecione o tipo</option>
            {Object.values(TipoServico).map((valor) => (
              <option key={valor} value={valor}>{nomesTipos[valor]}</option>
            ))}
          </select>
          {errors.tipo && <p className="erro-campo" id="nova-tipo-erro">{errors.tipo.message}</p>}
        </div>

        <div className="campo">
          <label htmlFor="nova-municipio">Município</label>
          <select
            id="nova-municipio"
            {...register("municipio")}
            aria-invalid={errors.municipio ? true : undefined}
            aria-describedby={errors.municipio ? "nova-municipio-erro" : undefined}
          >
            <option value="">Selecione o município</option>
            {municipios.map((nome) => (
              <option key={nome} value={nome}>{nome}</option>
            ))}
          </select>
          {errors.municipio && <p className="erro-campo" id="nova-municipio-erro">{errors.municipio.message}</p>}
        </div>

        {tipo === TipoServico.FALTA_AGUA && (
          <div className="opcao campo-inteiro">
            <input
              type="checkbox"
              id="nova-rua-toda"
              checked={ehRuaToda}
              onChange={(evento) => mudarRuaToda(evento.target.checked)}
            />
            <label htmlFor="nova-rua-toda">Falta d'água na rua toda, não só no imóvel</label>
          </div>
        )}

        <div className="campo">
          <label htmlFor="nova-bairro">Bairro</label>
          <input
            type="text"
            id="nova-bairro"
            {...register("bairro")}
            aria-invalid={errors.bairro ? true : undefined}
            aria-describedby={errors.bairro ? "nova-bairro-erro" : undefined}
          />
          {errors.bairro && <p className="erro-campo" id="nova-bairro-erro">{errors.bairro.message}</p>}
        </div>

        <fieldset className="campo" aria-describedby={errors.prioridade ? "nova-prioridade-erro" : undefined}>
          <legend>Prioridade</legend>
          <div className="opcoes">
            <div className="opcao">
              <input type="radio" id="nova-baixa" value={Prioridade.BAIXA} disabled={ehRuaToda} {...register("prioridade")} />
              <label htmlFor="nova-baixa">Baixa</label>
            </div>
            <div className="opcao">
              <input type="radio" id="nova-media" value={Prioridade.MEDIA} disabled={ehRuaToda} {...register("prioridade")} />
              <label htmlFor="nova-media">Média</label>
            </div>
            <div className="opcao">
              <input type="radio" id="nova-alta" value={Prioridade.ALTA} {...register("prioridade")} />
              <label htmlFor="nova-alta">Alta</label>
            </div>
          </div>
          {errors.prioridade && <p className="erro-campo" id="nova-prioridade-erro">{errors.prioridade.message}</p>}
        </fieldset>

        <div className="campo campo-inteiro">
          <label htmlFor="nova-relato">O que o cliente relatou</label>
          <textarea
            id="nova-relato"
            rows={4}
            maxLength={LIMITE_RELATO}
            {...register("relato")}
            aria-invalid={errors.relato ? true : undefined}
            aria-describedby={errors.relato ? "nova-relato-erro" : undefined}
          />
          {errors.relato && <p className="erro-campo" id="nova-relato-erro">{errors.relato.message}</p>}
          <p className={relato.length >= 450 ? "contador contador-alerta" : "contador"}>
            {relato.length} de {LIMITE_RELATO} caracteres
          </p>
        </div>
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Registrando…" : "Registrar solicitação"}
      </button>
    </form>
  );
}
