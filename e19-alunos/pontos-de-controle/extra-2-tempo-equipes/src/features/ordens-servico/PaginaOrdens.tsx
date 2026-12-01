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

// A página das ordens de serviço: guarda o estado e conversa com a API pelo api.ts
export function PaginaOrdens() {
  // O filtro e a página moram no endereço: /ordens?status=programada&pagina=2
  const [parametros, setParametros] = useSearchParams();
  const status = lerFiltroStatus(parametros.get("status"));
  // O que não for um inteiro positivo vira a página 1
  const numeroPagina = Number(parametros.get("pagina"));
  const pagina = Number.isInteger(numeroPagina) && numeroPagina >= 1 ? numeroPagina : 1;
  const mostrarAviso = useMostrarAviso();
  const [selecionada, setSelecionada] = useState<string | null>(null);
  const [erroAcao, setErroAcao] = useState("");
  // O cache das consultas: para avisar que um dado ficou velho depois de uma mudança
  const clienteConsultas = useQueryClient();

  // A chave diz QUANDO buscar; a função diz COMO. Mudou o status ou a página, busca de novo.
  const consulta = { status, pagina };
  const ordens = useQuery({
    queryKey: ["ordens", consulta],
    queryFn: () => listarOrdens(consulta),
    // Enquanto a próxima página chega, a anterior continua na tela
    placeholderData: keepPreviousData,
  });
  // As equipes quase nunca mudam: por 10 minutos, o que está no cache vale, sem buscar de novo
  const equipes = useQuery({ queryKey: ["equipes"], queryFn: listarEquipes, staleTime: 10 * 60 * 1000 });

  const lista = ordens.data?.itens ?? [];
  const total = ordens.data?.total ?? 0;

  // A ordem selecionada é procurada na página atual; se sumir da página, as ações fecham
  const ordemSelecionada = lista.find((ordem) => ordem.numero === selecionada) ?? null;

  // Envia para a API e devolve os erros que ela apontou. Vazio quer dizer "criou".
  // Quem mostra os erros agora é o formulário.
  async function criar(nova: NovaOrdem): Promise<ErrosCampos> {
    try {
      const resultado = await criarOrdem(nova);
      if (resultado.tipo === "recusada") return resultado.campos;
      if (resultado.tipo === "conflito") return { solicitacao: resultado.mensagem };
      mostrarAviso(`${resultado.ordem.numero} criada para a ${resultado.ordem.nomeEquipe}.`);
      // A nova é a mais recente: endereço limpo mostra todas, a partir da página 1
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

  // Uma mudança na API: o TanStack Query guarda se está salvando, se deu certo ou errado
  const mudanca = useMutation({
    mutationFn: (pedido: { numero: string; status: StatusOrdem; observacao: string }) =>
      mudarStatusOrdem(pedido.numero, pedido.status, pedido.observacao),
    onSuccess: (resultado) => {
      if (resultado.tipo === "recusada") {
        setErroAcao(Object.values(resultado.campos).join(" "));
        return;
      }
      if (resultado.tipo === "conflito") {
        // A tela estava velha: mostra o aviso
        setErroAcao(resultado.mensagem);
      } else {
        mostrarAviso(`${resultado.ordem.numero}: ${nomesStatusOrdem[resultado.ordem.status].toLowerCase()}.`);
      }
      // As ordens mudaram, e concluir uma ordem conclui a solicitação:
      // as duas listas ficaram velhas
      clienteConsultas.invalidateQueries({ queryKey: ["ordens"] });
      clienteConsultas.invalidateQueries({ queryKey: ["solicitacoes"] });
    },
    // O registro do erro já é feito num lugar só, no clienteConsultas; aqui, só a mensagem
    onError: () => {
      setErroAcao("Não foi possível salvar agora. Tente de novo em instantes.");
    },
  });

  // Pede a mudança à API; quem mostra o resultado é a mutação, acima
  function mudar(status: StatusOrdem, observacao: string) {
    if (!ordemSelecionada) return;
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
