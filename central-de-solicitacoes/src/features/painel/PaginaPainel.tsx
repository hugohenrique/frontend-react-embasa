import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Cartao } from "../../shared/ui/Cartao";
import { useQuery } from "@tanstack/react-query";
import { buscarResumo } from "../solicitacoes/api";
import { Status } from "../solicitacoes/constantes";
import { nomesStatus } from "../solicitacoes/nomes";

export function PaginaPainel() {
  const resumo = useQuery({
    queryKey: ["solicitacoes", "resumo"],
    queryFn: buscarResumo
  });

  if (resumo.isPending) {
    return (<p>Carregando o painel</p>);
  }

  if (resumo.isError) {
    return (<p>Não foi possível carregar o painel</p>);
  }

  const dados = Object.values(Status).map((status) => ({
    nome: nomesStatus[status],
    quantidade: resumo.data[status]
  }));

  return (
    <>
      <h1>Painel</h1>
      <Cartao titulo="Solicitações por status">
        <figure className="grafico">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={dados}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="nome" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="quantidade" name="Solicitações" fill="#1B6CA8" />
            </BarChart>
          </ResponsiveContainer>
        </figure>
      </Cartao>
    </>
  );
}
