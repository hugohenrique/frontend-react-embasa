import type { Ordem } from "../model/tipos";

const formatoHora = new Intl.DateTimeFormat("pt-BR", { timeStyle: "short" });

const formatoPrazo = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

export function formatarHora(data: string) {
  return formatoHora.format(new Date(data));
}

export function formatarPrazo(prazo: string, agora: Date) {
  const data = new Date(prazo);
  if (data.toDateString() === agora.toDateString()) {
    return formatoHora.format(data);
  }
  return formatoPrazo.format(data);
}

export function prazoVencido(ordem: Pick<Ordem, "prazo" | "situacao">, agora: Date) {
  if (ordem.situacao === "concluida") {
    return false;
  }
  return new Date(ordem.prazo).getTime() < agora.getTime();
}
