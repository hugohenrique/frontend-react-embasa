import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { DicasAtendimento, TentativasContato } from "../atendimento";
import { useMostrarAviso } from "../../shared/avisos/useMostrarAviso";
import { situacaoConsulta } from "../../shared/consultas/situacaoConsulta";
import { Carregamento } from "../../shared/ui/Carregamento";
import { Cartao } from "../../shared/ui/Cartao";
import { Paginacao } from "../../shared/ui/Paginacao";
import { FiltrosSolicitacoes } from "./components/FiltrosSolicitacoes";
import { FormularioSolicitacao } from "./components/FormularioSolicitacao";
import { TabelaSolicitacoes } from "./components/TabelaSolicitacoes";
import { listarSolicitacoes, POR_PAGINA, registrarSolicitacao } from "./api";
import { DetalheSolicitacao } from "./DetalheSolicitacao";
import type { ErrosCampos } from "./api";
import { nomesStatus } from "./nomes";
import { ehUrgente } from "./regras";
import type { Filtros } from "./regras";
import type { NovaSolicitacao, Solicitacao } from "./tipos";

const FILTROS_INICIAIS: Filtros = { prioridade: "todas", busca: "" };

// A página: guarda o estado da tela e compõe os componentes.
// As regras vêm de regras.ts; a apresentação, dos componentes.
export function PaginaSolicitacoes() {
  const [pagina, setPagina] = useState(1);
  const mostrarAviso = useMostrarAviso();
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIAIS);

  // A solicitação aberta vem do endereço: /solicitacoes/26-08815
  const { numero } = useParams();
  const selecionada = numero ?? null;
  const navigate = useNavigate();

  // A chave diz QUANDO buscar; a função diz COMO. Mudou um filtro ou a página, busca de novo.
  const consulta = { ...filtros, pagina };
  const solicitacoes = useQuery({
    queryKey: ["solicitacoes", consulta],
    queryFn: () => listarSolicitacoes(consulta),
    placeholderData: keepPreviousData,
  });
  const lista = solicitacoes.data?.itens ?? [];
  const total = solicitacoes.data?.total ?? 0;

  // A lista já vem filtrada da API: as urgentes são as desta página
  const urgentes = lista.filter(ehUrgente);
  const totalPaginas = Math.ceil(total / POR_PAGINA);

  // Envia para a API e devolve os erros que ela apontou. Vazio quer dizer "registrou".
  // Quem mostra os erros agora é o formulário.
  async function registrar(nova: NovaSolicitacao): Promise<ErrosCampos> {
    try {
      const resultado = await registrarSolicitacao(nova);
      if (resultado.tipo === "recusada") return resultado.campos;
      const registrada = resultado.solicitacao;
      // A nova é a mais recente: volta para a página 1, busca de novo e abre o painel dela
      setPagina(1);
      solicitacoes.refetch();
      mostrarAviso(`Solicitação ${registrada.numero} registrada.`);
      navigate(`/solicitacoes/${registrada.numero}`);
      return {};
    } catch (erro) {
      console.error(erro);
      return { geral: "Não foi possível registrar agora. Tente de novo em instantes." };
    }
  }

  // O painel avisa que a solicitação mudou: a lista busca de novo
  function aoAlterar(alterada: Solicitacao) {
    solicitacoes.refetch();
    mostrarAviso(`Solicitação ${alterada.numero}: ${nomesStatus[alterada.status].toLowerCase()}.`);
  }

  // Filtro novo, resultado novo: volta para a página 1
  function mudarFiltros(novos: Filtros) {
    setFiltros(novos);
    setPagina(1);
  }

  // Título da aba com o número de urgentes desta página
  useEffect(() => {
    document.title = `(${urgentes.length}) Central de Solicitações`;
  }, [urgentes.length]);

  // Esc limpa os filtros, de qualquer lugar da página
  useEffect(() => {
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === "Escape") {
        setFiltros(FILTROS_INICIAIS);
        setPagina(1);
      }
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, []);

  return (
    <>
      <h1>Solicitações de serviço</h1>
      <p>Pedidos registrados pelo atendimento: vazamentos, falta d'água e religações.</p>

      <Cartao titulo="Dicas para registrar uma solicitação">
        <DicasAtendimento />
      </Cartao>

      <Cartao titulo="Nova solicitação">
        <FormularioSolicitacao aoRegistrar={registrar} />
      </Cartao>

      <div className={selecionada ? "mestre-detalhe com-detalhe" : "mestre-detalhe"}>
        <Cartao titulo="Solicitações recentes">
          <Carregamento
            situacao={situacaoConsulta(solicitacoes)}
            carregando="Carregando as solicitações…"
            erro="Não foi possível carregar as solicitações."
            aoTentarNovamente={() => solicitacoes.refetch()}
          >
            <FiltrosSolicitacoes filtros={filtros} aoMudar={mudarFiltros} />
            <TabelaSolicitacoes
              solicitacoes={lista}
              total={total}
              selecionada={selecionada}
            />
            <Paginacao pagina={pagina} totalPaginas={totalPaginas} aoMudar={setPagina} />
          </Carregamento>
        </Cartao>

        {/* key: outro número, outro painel, com o estado zerado */}
        {selecionada && (
          <DetalheSolicitacao
            key={selecionada}
            numero={selecionada}
            aoAlterar={aoAlterar}
          />
        )}
      </div>

      {solicitacoes.isSuccess && (
        <Cartao titulo="Retorno ao cliente">
          <p>Antes de enviar a equipe, o atendimento liga para confirmar o endereço. Aparecem aqui as urgentes da tabela: prioridade alta e ainda não resolvidas.</p>
          {urgentes.length === 0 ? (
            <p className="vazio" role="status">Nenhuma solicitação urgente com os filtros atuais.</p>
          ) : (
            urgentes.map((solicitacao) => (
              <TentativasContato key={solicitacao.numero} numero={solicitacao.numero} />
            ))
          )}
        </Cartao>
      )}
    </>
  );
}
