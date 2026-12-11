import { OpenAPIHono, createRoute } from "@hono/zod-openapi";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import type { Context } from "hono";
import type { Ambiente } from "../ambiente.ts";
import type { Usuario } from "../banco.ts";
import { permissoesPorPerfil } from "../dominio/ordem.ts";
import { esquemaEntrada, esquemaSessao, esquemaUsuario } from "../esquemas.ts";
import { problema, respostaProblema } from "../problemas.ts";
import { autenticar } from "../seguranca/autenticacao.ts";
import { conferirSenha } from "../seguranca/senhas.ts";
import { consumirRenovacao, emitirAcesso, emitirRenovacao, revogarRenovacao } from "../seguranca/tokens.ts";

const COOKIE = "renovacao";
const CAMINHO_COOKIE = "/api/auth";
const LIMITE_TENTATIVAS = 5;
const JANELA_TENTATIVAS_MS = 5 * 60_000;

export const rotasAutenticacao = new OpenAPIHono<Ambiente>();

function usuarioPublico(usuario: Usuario) {
  return {
    id: usuario.id,
    nome: usuario.nome,
    perfil: usuario.perfil,
    equipe: usuario.equipe,
    permissoes: permissoesPorPerfil[usuario.perfil],
  };
}

async function abrirSessao(c: Context<Ambiente>, usuario: Usuario, familia?: string) {
  const banco = c.get("banco");
  const acesso = await emitirAcesso(usuario, c.get("acessoMinutos"));
  const renovacao = emitirRenovacao(banco, usuario.id, familia);
  setCookie(c, COOKIE, renovacao.token, {
    httpOnly: true,
    secure: true,
    sameSite: "Strict",
    path: CAMINHO_COOKIE,
    expires: renovacao.expiraEm,
  });
  return { acesso, usuario: usuarioPublico(usuario) };
}

const rotaEntrar = createRoute({
  method: "post",
  path: "/entrar",
  tags: ["Autenticação"],
  summary: "Entrar com usuário e senha",
  description:
    "Devolve o token de acesso (curto) no corpo e grava o token de renovação num cookie HttpOnly, que o JavaScript não lê.",
  request: { body: { content: { "application/json": { schema: esquemaEntrada } }, required: true } },
  responses: {
    200: { content: { "application/json": { schema: esquemaSessao } }, description: "Sessão aberta" },
    400: respostaProblema("Dados inválidos"),
    401: respostaProblema("Usuário ou senha incorretos"),
    429: respostaProblema("Muitas tentativas; tente de novo mais tarde"),
  },
});

rotasAutenticacao.openapi(rotaEntrar, async (c) => {
  const banco = c.get("banco");
  const { login, senha } = c.req.valid("json");
  const desde = new Date(Date.now() - JANELA_TENTATIVAS_MS).toISOString();
  const { tentativas } = banco
    .prepare("SELECT COUNT(*) AS tentativas FROM tentativas_login WHERE login = ? AND em > ?")
    .get(login, desde) as { tentativas: number };
  if (tentativas >= LIMITE_TENTATIVAS) {
    c.header("Retry-After", "300");
    return problema(c, 429, "muitas_tentativas", "Muitas tentativas de login", {
      detail: "Espere 5 minutos e tente de novo.",
    });
  }
  const usuario = banco.prepare("SELECT * FROM usuarios WHERE login = ?").get(login) as Usuario | undefined;
  if (!usuario || !conferirSenha(senha, usuario.hash_senha)) {
    banco.prepare("INSERT INTO tentativas_login (login, em) VALUES (?, ?)").run(login, new Date().toISOString());
    return problema(c, 401, "credenciais_invalidas", "Usuário ou senha incorretos");
  }
  banco.prepare("DELETE FROM tentativas_login WHERE login = ?").run(login);
  return c.json(await abrirSessao(c, usuario), 200);
});

const rotaRenovar = createRoute({
  method: "post",
  path: "/renovar",
  tags: ["Autenticação"],
  summary: "Trocar o cookie de renovação por um novo token de acesso",
  description:
    "Cada token de renovação vale uma vez só: a resposta grava um novo no cookie. Se um token já usado voltar, a API revoga a sessão inteira (sinal de roubo).",
  responses: {
    200: { content: { "application/json": { schema: esquemaSessao } }, description: "Sessão renovada" },
    401: respostaProblema("Sem sessão para renovar"),
  },
});

rotasAutenticacao.openapi(rotaRenovar, async (c) => {
  const banco = c.get("banco");
  const token = getCookie(c, COOKIE);
  if (!token) {
    return problema(c, 401, "sem_sessao", "Não há sessão para renovar");
  }
  const resultado = consumirRenovacao(banco, token);
  if (!resultado.ok) {
    deleteCookie(c, COOKIE, { path: CAMINHO_COOKIE, secure: true });
    return problema(c, 401, resultado.codigo, "A sessão terminou; faça login de novo");
  }
  const usuario = banco.prepare("SELECT * FROM usuarios WHERE id = ?").get(resultado.usuarioId) as Usuario;
  return c.json(await abrirSessao(c, usuario, resultado.familia), 200);
});

const rotaSair = createRoute({
  method: "post",
  path: "/sair",
  tags: ["Autenticação"],
  summary: "Sair: revoga a sessão e apaga o cookie",
  responses: { 204: { description: "Sessão encerrada" } },
});

rotasAutenticacao.openapi(rotaSair, (c) => {
  const token = getCookie(c, COOKIE);
  if (token) {
    revogarRenovacao(c.get("banco"), token);
  }
  deleteCookie(c, COOKIE, { path: CAMINHO_COOKIE, secure: true });
  return c.body(null, 204);
});

export const rotasEu = new OpenAPIHono<Ambiente>();

const rotaEu = createRoute({
  method: "get",
  path: "/",
  tags: ["Autenticação"],
  summary: "Quem está logado",
  security: [{ bearer: [] }],
  middleware: [autenticar] as const,
  responses: {
    200: { content: { "application/json": { schema: esquemaUsuario } }, description: "O usuário do token" },
    401: respostaProblema("Sem token ou token expirado"),
  },
});

rotasEu.openapi(rotaEu, (c) => c.json(c.get("usuario"), 200));
