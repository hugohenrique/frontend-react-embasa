import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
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
import { ResumoStatus } from "./components/ResumoStatus";
import { TabelaSolicitacoes } from "./components/TabelaSolicitacoes";
import { listarSolicitacoes, POR_PAGINA, registrarSolicitacao } from "./api";
import { DetalheSolicitacao } from "./DetalheSolicitacao";
import type { ErrosCampos } from "./api";
import { ehUrgente } from "./regras";
import type { Filtros } from "./regras";
import type { NovaSolicitacao } from "./tipos";
import { useValorAtrasado } from "../../shared/hooks/useValorAtrasado";

const FILTROS_INICIAIS: Filtros = { prioridade: "todas", busca: "" };

export function PaginaSolicitacoes() {
  const [pagina, setPagina] = useState(1);
  const mostrarAviso = useMostrarAviso();
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIAIS);

  const { numero } = useParams();
  const selecionada = numero ?? null;
  const navigate = useNavigate();

  const buscaAtrasada = useValorAtrasado(filtros.busca, 400);
  const consulta = { ...filtros, busca: buscaAtrasada, pagina };

  const clienteConsultas = useQueryClient();
  const solicitacoes = useQuery({
    queryKey: ["solicitacoes", consulta],
    queryFn: () => listarSolicitacoes(consulta),
    placeholderData: keepPreviousData,
  });
  const lista = solicitacoes.data?.itens ?? [];
  const total = solicitacoes.data?.total ?? 0;

  const urgentes = lista.filter(ehUrgente);
  const totalPaginas = Math.ceil(total / POR_PAGINA);

  async function registrar(nova: NovaSolicitacao): Promise<ErrosCampos> {
    try {
      const resultado = await registrarSolicitacao(nova);
      if (resultado.tipo === "recusada") {
        return resultado.campos;
      }
      const registrada = resultado.solicitacao;
      setPagina(1);
      clienteConsultas.invalidateQueries({ queryKey: ["solicitacoes"] });
      mostrarAviso(`Solicitação ${registrada.numero} registrada.`);
      navigate(`/solicitacoes/${registrada.numero}`);
      return {};
    } catch (erro) {
      console.error(erro);
      return { geral: "Não foi possível registrar agora. Tente de novo em instantes." };
    }
  }

  function mudarFiltros(novos: Filtros) {
    setFiltros(novos);
    setPagina(1);
  }

  useEffect(() => {
    document.title = `(${urgentes.length}) Central de Solicitações`;
  }, [urgentes.length]);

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
      <p>Pedidos registrados pelo atendimento: vazamentos, falta d'água e religações. Clique em Abrir para ver o histórico.</p>

      <Cartao titulo="Resumo por status">
        <ResumoStatus />
      </Cartao>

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

        {selecionada && (
          <DetalheSolicitacao key={selecionada} numero={selecionada} />
        )}
      </div>

      {solicitacoes.isSuccess && (
        <Cartao titulo="Retorno ao cliente">
          <p>Antes de enviar a equipe, o atendimento liga para o cliente e confirma o endereço. Aparecem aqui as urgentes da tabela: prioridade alta e ainda não resolvidas.</p>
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
