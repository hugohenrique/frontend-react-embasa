import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router";
import { useMostrarAviso } from "../../shared/avisos/useMostrarAviso";
import { situacaoConsulta } from "../../shared/consultas/situacaoConsulta";
import { useSessao } from "../../shared/sessao/SessaoContext";
import { formatarData } from "../../shared/datas";
import { Carregamento } from "../../shared/ui/Carregamento";
import { buscarSolicitacao, mudarStatus } from "./api";
import { HistoricoSolicitacao } from "./components/HistoricoSolicitacao";
import { SeloStatus } from "./components/SeloStatus";
import { acoesStatus, nomesPrioridades, nomesStatus, nomesTipos } from "./nomes";
import { proximosStatus } from "./regras";
import { Status } from "./constantes";

type DetalheSolicitacaoProps = {
  numero: string;
};

// O painel de uma solicitação. Como a página, ele guarda estado e busca na API;
// por isso fica na raiz da feature, e não em components.
export function DetalheSolicitacao({ numero }: DetalheSolicitacaoProps) {
  const [erroAcao, setErroAcao] = useState("");
  const [observacao, setObservacao] = useState("");
  // A mesma sessão do cabeçalho, lida aqui também: nenhuma Prop passou por isso
  const { usuario } = useSessao();
  const mostrarAviso = useMostrarAviso();
  const clienteConsultas = useQueryClient();

  // A chave tem o número: outra solicitação, outra busca
  const painel = useQuery({ queryKey: ["solicitacao", numero], queryFn: () => buscarSolicitacao(numero) });
  const detalhe = painel.data;

  // Só o supervisor cancela. Esconder o botão ajuda quem usa; quem garante a regra é a API.
  const acoesPermitidas = detalhe
    ? proximosStatus(detalhe.status).filter(
        (proximo) => proximo !== Status.CANCELADA || usuario?.perfil === "supervisor",
      )
    : [];

  const mudanca = useMutation({
    mutationFn: (status: Status) => mudarStatus(numero, status, observacao),
    onSuccess: (resultado) => {
      if (resultado.tipo === "recusada") {
        setErroAcao(Object.values(resultado.campos).join(" "));
        return;
      }
      if (resultado.tipo === "alterada") {
        setObservacao("");
        mostrarAviso(`Solicitação ${numero}: ${nomesStatus[resultado.solicitacao.status].toLowerCase()}.`);
      } else {
        // Conflito: outra pessoa mudou antes. Mostra o aviso; a versão atual vem a seguir.
        setErroAcao(resultado.mensagem);
      }
      // O painel e a lista ficaram velhos: os dois buscam de novo, sem ninguém avisar ninguém
      clienteConsultas.invalidateQueries({ queryKey: ["solicitacao", numero] });
      clienteConsultas.invalidateQueries({ queryKey: ["solicitacoes"] });
    },
    onError: () => {
      setErroAcao("Não foi possível salvar agora. Tente de novo em instantes.");
    },
  });

  // Pede a mudança à API; quem mostra o resultado é a mutação, acima
  function mudarPara(status: Status) {
    setErroAcao("");
    mudanca.mutate(status);
  }

  return (
    <section className="cartao detalhe" aria-labelledby="detalhe-titulo">
      <div className="detalhe-topo">
        <h2 id="detalhe-titulo">Solicitação {numero}</h2>
        {/* Fechar volta para o endereço da lista, sem número */}
        <Link to="/solicitacoes" className="botao-linha">Fechar</Link>
      </div>

      <Carregamento
        situacao={situacaoConsulta(painel)}
        carregando="Carregando…"
        erro="Não foi possível abrir a solicitação."
        aoTentarNovamente={() => painel.refetch()}
      >
        {/* O conteúdo é calculado antes de o Carregamento decidir: o detalhe ainda pode estar vazio */}
        {detalhe && (
          <>
            <SeloStatus status={detalhe.status} />
            <dl className="ficha">
              <dt>Serviço</dt><dd>{nomesTipos[detalhe.tipo]}</dd>
              <dt>Local</dt><dd>{detalhe.bairro}, {detalhe.municipio}</dd>
              <dt>Prioridade</dt><dd>{nomesPrioridades[detalhe.prioridade]}</dd>
              <dt>Abertura</dt><dd>{formatarData(detalhe.abertura)}</dd>
              <dt>Relato</dt><dd>{detalhe.relato || "Sem relato."}</dd>
            </dl>
            {acoesPermitidas.length > 0 && (
              <div className="detalhe-acoes">
                <h3>O que fazer agora</h3>
                {usuario && <p className="contador">Você está atendendo como {usuario.nome}.</p>}
                <label htmlFor="detalhe-observacao">Observação</label>
                <textarea
                  id="detalhe-observacao"
                  rows={3}
                  maxLength={300}
                  value={observacao}
                  onChange={(evento) => setObservacao(evento.target.value)}
                  aria-invalid={erroAcao ? true : undefined}
                  aria-describedby={erroAcao ? "detalhe-observacao-erro" : "detalhe-observacao-dica"}
                />
                {erroAcao ? (
                  <p className="erro-campo" id="detalhe-observacao-erro" role="alert">{erroAcao}</p>
                ) : (
                  <p className="contador" id="detalhe-observacao-dica">Obrigatória para concluir ou cancelar.</p>
                )}
                <div className="acoes">
                  {acoesPermitidas.map((proximo) => (
                    <button
                      key={proximo}
                      type="button"
                      className={proximo === Status.CANCELADA ? "botao-secundario" : undefined}
                      disabled={mudanca.isPending}
                      onClick={() => mudarPara(proximo)}
                    >
                      {acoesStatus[proximo]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <h3>Histórico</h3>
            <HistoricoSolicitacao eventos={detalhe.historico} />
          </>
        )}
      </Carregamento>
    </section>
  );
}
