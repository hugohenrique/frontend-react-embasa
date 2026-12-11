import type { components } from "./esquema";

type Problema = components["schemas"]["Problema"];

type Resposta<T> = { data?: T; error?: Problema; response: Response };

export class ErroApi extends Error {
  readonly status: number;
  readonly problema: Problema;

  constructor(problema: Problema) {
    super(problema.detail ?? problema.title);
    this.name = "ErroApi";
    this.status = problema.status;
    this.problema = problema;
  }
}

function problemaSemCorpo(response: Response): Problema {
  return {
    type: "about:blank",
    title: "A API não respondeu como esperado",
    status: response.status,
    codigo: "resposta_inesperada",
  };
}

const semConexao: Problema = {
  type: "about:blank",
  title: "Sem conexão com a API",
  detail: "Confira a internet e tente de novo.",
  status: 0,
  codigo: "sem_conexao",
};

export async function exigirDados<T>(pedido: Promise<Resposta<T>>) {
  const resposta = await pedido.catch((erro: unknown) => {
    if (erro instanceof DOMException && erro.name === "AbortError") {
      throw erro;
    }
    throw new ErroApi(semConexao);
  });
  const { data, error, response } = resposta;
  if (error || data === undefined) {
    throw new ErroApi(error?.codigo ? error : problemaSemCorpo(response));
  }
  return data;
}
