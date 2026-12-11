import createClient, { type Middleware } from "openapi-fetch";
import type { components, paths } from "./esquema";

type Sessao = components["schemas"]["Sessao"];

let tokenAcesso: string | null = null;
let renovacaoEmAndamento: Promise<Sessao | null> | null = null;
let aoEncerrarSessao = () => {};
const pedidosOriginais = new Map<string, Request>();
const tokenVencido = ["token_expirado", "token_invalido"];

export const api = createClient<paths>({ baseUrl: "" });

export function definirTokenAcesso(token: string | null) {
  tokenAcesso = token;
}

export function quandoSessaoEncerrar(acao: () => void) {
  aoEncerrarSessao = acao;
}

async function pedirRenovacao() {
  const { data } = await api.POST("/api/auth/renovar");
  definirTokenAcesso(data?.acesso.token ?? null);
  return data ?? null;
}

export function renovarSessao() {
  renovacaoEmAndamento ??= pedirRenovacao().finally(() => {
    renovacaoEmAndamento = null;
  });
  return renovacaoEmAndamento;
}

const autenticacao: Middleware = {
  onRequest({ request, id }) {
    if (tokenAcesso) {
      request.headers.set("Authorization", `Bearer ${tokenAcesso}`);
    }
    pedidosOriginais.set(id, request.clone());
    return request;
  },
  async onResponse({ response, id, schemaPath }) {
    const original = pedidosOriginais.get(id);
    pedidosOriginais.delete(id);
    if (response.status !== 401 || !original || schemaPath.startsWith("/api/auth/")) {
      return response;
    }
    const problema = await response.clone().json();
    if (!tokenVencido.includes(problema.codigo)) {
      return response;
    }
    const sessao = await renovarSessao();
    if (!sessao) {
      aoEncerrarSessao();
      return response;
    }
    original.headers.set("Authorization", `Bearer ${sessao.acesso.token}`);
    return fetch(original);
  },
};

api.use(autenticacao);
