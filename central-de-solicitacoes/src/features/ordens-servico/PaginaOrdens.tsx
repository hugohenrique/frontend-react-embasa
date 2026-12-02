import { useState } from "react";
import { useSearchParams } from "react-router";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMostrarAviso } from "../../shared/avisos/useMostrarAviso";
import { Carregamento } from "../../shared/ui/Carregamento";
import { Cartao } from "../../shared/ui/Cartao";
import { MensagemErro } from "../../shared/ui/MensagemErro";
import { Paginacao } from "../../shared/ui/Paginacao";
import { criarOrdem, listarEquipes, listarOrdens, mudarStatusOrdem, POR_PAGINA } from "./api";
import type { ErrosCampos, FiltroStatusOrdem } from "./api";
import { AcoesOrdem } from "./components/AcoesOrdem";
import { FormularioOrdem } from "./components/FormularioOrdem";
import { TabelaOrdens } from "./components/TabelaOrdens";
import { nomesStatusOrdem } from "./nomes";
import { lerFiltroStatus } from "./regras";
import type { NovaOrdem, StatusOrdem } from "./tipos";
import { sitaucaoConsulta } from "../../shared/consultas/situacaoConsulta";

export function PaginaOrdens() {
  const [parametros, setParametros] = useSearchParams();
  const status = lerFiltroStatus(parametros.get("status"));
  const numeroPagina = Number(parametros.get("pagina"));
  const pagina = Number.isInteger(numeroPagina) && numeroPagina >= 1 ? numeroPagina : 1;
  const mostrarAviso = useMostrarAviso();
  const [selecionada, setSelecionada] = useState<string | null>(null);
  const [erroAcao, setErroAcao] = useState("");

  const consulta = { status, pagina };

  const clienteConsultas = useQueryClient();

  const ordens = useQuery({
    queryKey: ["ordens", consulta],
    queryFn: () => listarOrdens(consulta),
    placeholderData: keepPreviousData
  });

  const equipes = useQuery({
    queryKey: ["equipes"],
    queryFn: listarEquipes
  });

  const lista = ordens.data?.itens ?? [];
  const total = ordens.data?.total ?? 0;

  const ordemSelecionada = lista.find((ordem) => ordem.numero === selecionada) ?? null;

  const mudanca = useMutation({
    mutationFn: (pedido: { numero: string; status: StatusOrdem, observacao: string }) =>
      mudarStatusOrdem(pedido.numero, pedido.status, pedido.observacao),
    onSuccess: (resultado) => {
      if (resultado.tipo === "recusada") {
        setErroAcao(Object.values(resultado.campos).join(" "));
      } else if (resultado.tipo === "conflito") {
        setErroAcao(resultado.mensagem);
      } else {
        const alterada = resultado.ordem;
        mostrarAviso(`${alterada.numero}: ${nomesStatusOrdem[alterada.status].toLowerCase()}.`);
      }

      clienteConsultas.invalidateQueries({ queryKey: ["ordens"] });
      clienteConsultas.invalidateQueries({ queryKey: ["solicitacoes"] });
    },
    onError: (erro) => {
      console.error(erro);
      setErroAcao("Não foi possível salvar agora. Tente de novo em instantes.");
    },
  });

  async function criar(nova: NovaOrdem): Promise<ErrosCampos> {
    try {
      const resultado = await criarOrdem(nova);
      if (resultado.tipo === "recusada") return resultado.campos;
      if (resultado.tipo === "conflito") return { solicitacao: resultado.mensagem };
      mostrarAviso(`${resultado.ordem.numero} criada para a ${resultado.ordem.nomeEquipe}.`);
      // A nova é a mais recente: endereço limpo mostra todas, a partir da página 1
      setParametros(new URLSearchParams());
      clienteConsultas.invalidateQueries({
        queryKey: ["ordens"]
      });
      return {};
    } catch (erro) {
      console.error(erro);
      return { geral: "Não foi possível criar a ordem agora. Tente de novo em instantes." };
    }
  }

  function selecionar(numero: string) {
    setSelecionada(numero);
    setErroAcao("");
  }

  async function mudar(status: StatusOrdem, observacao: string) {
    if (!ordemSelecionada) {
      return;
    }
    setErroAcao("");
    mudanca.mutate({ numero: ordemSelecionada.numero, status, observacao });
  }

  // Filtro novo: um endereço novo, só com o status. Sem pagina no endereço, é a página 1.
  function mudarStatus(novo: FiltroStatusOrdem) {
    const novos = new URLSearchParams();
    if (novo !== "todos") novos.set("status", novo);
    setParametros(novos);
  }

  // Outra página: mantém o que está no endereço e troca só a página
  function mudarPagina(novaPagina: number) {
    const novos = new URLSearchParams(parametros);
    novos.set("pagina", String(novaPagina));
    setParametros(novos);
  }

  return (
    <>
      <h1>Ordens de serviço</h1>
      <Cartao titulo="Nova ordem de serviço">
        <p>Para uma solicitação em atendimento. A API confere a solicitação, a equipe e a data.</p>
        {equipes.isError && (
          <MensagemErro
            texto="Não foi possível carregar as equipes."
            aoTentarNovamente={() => equipes.refetch()}
          />
        )}
        <FormularioOrdem equipes={equipes.data ?? []} aoCriar={criar} />
      </Cartao>

      <Cartao titulo="Ordens de serviço de campo">
        <Carregamento
          situacao={sitaucaoConsulta(ordens)}
          carregando="Carregando as ordens…"
          erro="Não foi possível carregar as ordens."
          aoTentarNovamente={() => ordens.refetch()}
        >
          <div className="filtros">
            <div>
              <label htmlFor="filtro-status-ordem">Status</label>
              <select
                id="filtro-status-ordem"
                value={status}
                onChange={(evento) => mudarStatus(evento.target.value as FiltroStatusOrdem)}
              >
                <option value="todos">Todos</option>
                <option value="programada">Programada</option>
                <option value="em-execucao">Em execução</option>
                <option value="impedida">Impedida</option>
                <option value="concluida">Concluída</option>
              </select>
            </div>
          </div>
          {ordemSelecionada && (
            <AcoesOrdem
              key={ordemSelecionada.numero + ordemSelecionada.status}
              ordem={ordemSelecionada}
              estaSalvando={mudanca.isPending}
              erro={erroAcao}
              aoMudar={mudar}
              aoFechar={() => setSelecionada(null)}
            />
          )}
          <TabelaOrdens
            ordens={lista}
            total={total}
            selecionada={selecionada}
            aoSelecionar={selecionar}
          />
          <Paginacao pagina={pagina} totalPaginas={Math.ceil(total / POR_PAGINA)} aoMudar={mudarPagina} />
        </Carregamento>
      </Cartao>
    </>
  );
}
