import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useSearchParams } from "react-router";
import { useMostrarAviso } from "../../shared/avisos/useMostrarAviso";
import { situacaoConsulta } from "../../shared/consultas/situacaoConsulta";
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

export function PaginaOrdens() {
  const [parametros, setParametros] = useSearchParams();
  const status = lerFiltroStatus(parametros.get("status"));
  const equipe = parametros.get("equipe") ?? "";
  const numeroPagina = Number(parametros.get("pagina"));
  const pagina = Number.isInteger(numeroPagina) && numeroPagina >= 1 ? numeroPagina : 1;
  const mostrarAviso = useMostrarAviso();
  const [selecionada, setSelecionada] = useState<string | null>(null);
  const [erroAcao, setErroAcao] = useState("");
  const clienteConsultas = useQueryClient();

  const consulta = { status, equipe, pagina };
  const ordens = useQuery({
    queryKey: ["ordens", consulta],
    queryFn: () => listarOrdens(consulta),
    placeholderData: keepPreviousData,
  });
  const equipes = useQuery({ queryKey: ["equipes"], queryFn: listarEquipes });

  const lista = ordens.data?.itens ?? [];
  const total = ordens.data?.total ?? 0;

  const ordemSelecionada = lista.find((ordem) => ordem.numero === selecionada) ?? null;

  async function criar(nova: NovaOrdem): Promise<ErrosCampos> {
    try {
      const resultado = await criarOrdem(nova);
      if (resultado.tipo === "recusada") {
        return resultado.campos;
      }
      if (resultado.tipo === "conflito") {
        return { solicitacao: resultado.mensagem };
      }
      mostrarAviso(`${resultado.ordem.numero} criada para a ${resultado.ordem.nomeEquipe}.`);
      setParametros(new URLSearchParams());
      clienteConsultas.invalidateQueries({ queryKey: ["ordens"] });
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

  const mudanca = useMutation({
    mutationFn: (pedido: { numero: string; status: StatusOrdem; observacao: string }) =>
      mudarStatusOrdem(pedido.numero, pedido.status, pedido.observacao),
    onSuccess: (resultado) => {
      if (resultado.tipo === "recusada") {
        setErroAcao(Object.values(resultado.campos).join(" "));
        return;
      }
      if (resultado.tipo === "conflito") {
        setErroAcao(resultado.mensagem);
      } else {
        mostrarAviso(`${resultado.ordem.numero}: ${nomesStatusOrdem[resultado.ordem.status].toLowerCase()}.`);
      }
      clienteConsultas.invalidateQueries({ queryKey: ["ordens"] });
      clienteConsultas.invalidateQueries({ queryKey: ["solicitacoes"] });
    },
    onError: () => {
      setErroAcao("Não foi possível salvar agora. Tente de novo em instantes.");
    },
  });

  function mudar(status: StatusOrdem, observacao: string) {
    if (!ordemSelecionada) {
      return;
    }
    setErroAcao("");
    mudanca.mutate({ numero: ordemSelecionada.numero, status, observacao });
  }

  function mudarStatus(novo: FiltroStatusOrdem) {
    const novos = new URLSearchParams(parametros);
    novos.delete("pagina");
    if (novo === "todos") {
      novos.delete("status");
    } else {
      novos.set("status", novo);
    }
    setParametros(novos);
  }

  function mudarEquipe(nova: string) {
    const novos = new URLSearchParams(parametros);
    novos.delete("pagina");
    if (nova === "") {
      novos.delete("equipe");
    } else {
      novos.set("equipe", nova);
    }
    setParametros(novos);
  }

  function mudarPagina(novaPagina: number) {
    const novos = new URLSearchParams(parametros);
    novos.set("pagina", String(novaPagina));
    setParametros(novos);
  }

  return (
    <>
      <h1>Ordens de serviço das equipes</h1>
      <Cartao titulo="Nova ordem de serviço">
        <p>Escolha uma solicitação em atendimento, a equipe e a data. A API confere tudo antes de criar a ordem.</p>
        {equipes.isError && (
          <MensagemErro texto="Não foi possível carregar as equipes." aoTentarNovamente={() => equipes.refetch()} />
        )}
        <FormularioOrdem equipes={equipes.data ?? []} aoCriar={criar} />
      </Cartao>

      <Cartao titulo="Ordens de serviço de campo">
        <Carregamento
          situacao={situacaoConsulta(ordens)}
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
            <div>
              <label htmlFor="filtro-equipe-ordem">Filtrar por equipe</label>
              <select
                id="filtro-equipe-ordem"
                value={equipe}
                onChange={(evento) => mudarEquipe(evento.target.value)}
              >
                <option value="">Todas</option>
                {equipes.data?.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.nome} · {item.base}
                  </option>
                ))}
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
