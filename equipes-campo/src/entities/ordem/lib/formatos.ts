import type { Ordem } from "../model/tipos";

const formatoHora = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
});

const formatoPrazo = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

export function formatarJanela(janela: Ordem["janela"]): string {
  return `${formatoHora.format(new Date(janela.inicio))} – ${formatoHora.format(new Date(janela.fim))}`;
}

export function formatarEndereco(endereco: Ordem["endereco"]): string {
  return `${endereco.logradouro}, ${endereco.numero} – ${endereco.bairro}, ${endereco.cidade}`;
}

export function formatarPrazo(prazo: string): string {
  return formatoPrazo.format(new Date(prazo));
}

export function prazoVencido(ordem: Ordem, agora: Date): boolean {
  return new Date(ordem.prazo) < agora && ordem.situacao !== "concluida";
}
