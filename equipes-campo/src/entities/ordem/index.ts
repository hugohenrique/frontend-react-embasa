export { default as SeloSituacao } from "./ui/SeloSituacao";
export { default as LinhaOrdem } from "./ui/LinhaOrdem";
export type { Ordem, Situacao, Prioridade, TipoOrdem } from "./model/tipos";
export {
  formatarEndereco,
  formatarJanela,
  formatarPrazo,
  prazoVencido,
} from "./lib/formatos";
export { nomesPrioridade, nomesSituacao, nomesTipo } from "./lib/nomes";
