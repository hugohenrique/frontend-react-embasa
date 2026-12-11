import { OpenAPIHono, createRoute } from "@hono/zod-openapi";
import type { DatabaseSync } from "node:sqlite";
import type { Ambiente } from "../ambiente.ts";
import type { LinhaHistorico, LinhaOrdem } from "../banco.ts";
import { acoesDisponiveis, transicoes, type Situacao } from "../dominio/ordem.ts";
import {
  esquemaAtribuicao,
  esquemaFiltroOrdens,
  esquemaIdOrdem,
  esquemaOrdemDetalhe,
  esquemaPaginaOrdens,
  esquemaTecnico,
  esquemaTransicao,
} from "../esquemas.ts";
import { problema, respostaProblema } from "../problemas.ts";
import { autenticar, exigirPermissao } from "../seguranca/autenticacao.ts";
import type { UsuarioDoToken } from "../seguranca/tokens.ts";

const SELECT_ORDEM = `
  SELECT o.*, u.nome AS tecnico_nome
  FROM ordens o LEFT JOIN usuarios u ON u.id = o.tecnico_id
`;

function paraOrdem(linha: LinhaOrdem, usuario: UsuarioDoToken) {
  const ehDele = linha.tecnico_id === usuario.id && usuario.permissoes.includes("ordens:executar");
  const aberta = linha.situacao === "nao_atribuida" || linha.situacao === "agendada";
  return {
    id: linha.id,
    tipo: linha.tipo,
    descricao: linha.descricao,
    prioridade: linha.prioridade,
    situacao: linha.situacao,
    endereco: { logradouro: linha.logradouro, numero: linha.numero, bairro: linha.bairro, cidade: linha.cidade },
    janela: { inicio: linha.janela_inicio, fim: linha.janela_fim },
    prazo: linha.prazo,
    tecnico: linha.tecnico_id ? { id: linha.tecnico_id, nome: linha.tecnico_nome ?? "" } : null,
    versao: linha.versao,
    atualizadaEm: linha.atualizada_em,
    acoesPermitidas: ehDele ? acoesDisponiveis(linha.situacao) : [],
    podeAtribuir: aberta && usuario.permissoes.includes("ordens:atribuir"),
  };
}

function buscarOrdem(banco: DatabaseSync, id: string) {
  return banco.prepare(`${SELECT_ORDEM} WHERE o.id = ?`).get(id) as LinhaOrdem | undefined;
}

function podeVer(linha: LinhaOrdem, usuario: UsuarioDoToken) {
  return usuario.permissoes.includes("ordens:ler:todas") || linha.tecnico_id === usuario.id;
}

function historicoDe(banco: DatabaseSync, id: string) {
  const linhas = banco
    .prepare(
      `SELECT h.em, h.por_id, u.nome AS por_nome, h.de, h.para, h.motivo
       FROM historico h JOIN usuarios u ON u.id = h.por_id
       WHERE h.ordem_id = ? ORDER BY h.id`,
    )
    .all(id) as LinhaHistorico[];
  return linhas.map((linha) => ({
    em: linha.em,
    por: { id: linha.por_id, nome: linha.por_nome },
    de: linha.de,
    para: linha.para,
    motivo: linha.motivo,
  }));
}

function registrarMudanca(
  banco: DatabaseSync,
  linha: LinhaOrdem,
  usuario: UsuarioDoToken,
  para: Situacao,
  motivo: string | null,
  tecnicoId = linha.tecnico_id,
) {
  const agora = new Date().toISOString();
  banco
    .prepare("UPDATE ordens SET situacao = ?, tecnico_id = ?, versao = versao + 1, atualizada_em = ? WHERE id = ?")
    .run(para, tecnicoId, agora, linha.id);
  banco
    .prepare("INSERT INTO historico (ordem_id, em, por_id, de, para, motivo) VALUES (?, ?, ?, ?, ?, ?)")
    .run(linha.id, agora, usuario.id, linha.situacao, para, motivo);
}

export const rotasOrdens = new OpenAPIHono<Ambiente>();
rotasOrdens.use("*", autenticar);

const rotaListar = createRoute({
  method: "get",
  path: "/",
  tags: ["Ordens"],
  summary: "Listar ordens",
  description: "O técnico vê só as ordens atribuídas a ele; supervisor e gestor veem todas. Ordenadas pela janela de atendimento.",
  security: [{ bearer: [] }],
  middleware: [exigirPermissao("ordens:ler:proprias", "ordens:ler:todas")] as const,
  request: { query: esquemaFiltroOrdens },
  responses: {
    200: { content: { "application/json": { schema: esquemaPaginaOrdens } }, description: "Uma página de ordens" },
    401: respostaProblema("Sem token ou token expirado"),
    403: respostaProblema("Sem permissão"),
  },
});

rotasOrdens.openapi(rotaListar, (c) => {
  const banco = c.get("banco");
  const usuario = c.get("usuario");
  const { situacao, busca, pagina, porPagina } = c.req.valid("query");
  const condicoes: string[] = [];
  const valores: string[] = [];
  if (!usuario.permissoes.includes("ordens:ler:todas")) {
    condicoes.push("o.tecnico_id = ?");
    valores.push(usuario.id);
  }
  if (situacao) {
    const lista = situacao.split(",").map((parte) => parte.trim()).filter(Boolean);
    condicoes.push(`o.situacao IN (${lista.map(() => "?").join(", ")})`);
    valores.push(...lista);
  }
  if (busca) {
    condicoes.push("(o.id LIKE ? OR o.bairro LIKE ? OR o.logradouro LIKE ?)");
    valores.push(`%${busca}%`, `%${busca}%`, `%${busca}%`);
  }
  const onde = condicoes.length > 0 ? `WHERE ${condicoes.join(" AND ")}` : "";
  const { total } = banco.prepare(`SELECT COUNT(*) AS total FROM ordens o ${onde}`).get(...valores) as { total: number };
  const linhas = banco
    .prepare(`${SELECT_ORDEM} ${onde} ORDER BY o.janela_inicio, o.id LIMIT ? OFFSET ?`)
    .all(...valores, porPagina, (pagina - 1) * porPagina) as LinhaOrdem[];
  return c.json({ itens: linhas.map((linha) => paraOrdem(linha, usuario)), total, pagina, porPagina }, 200);
});

const rotaDetalhe = createRoute({
  method: "get",
  path: "/{id}",
  tags: ["Ordens"],
  summary: "Uma ordem, com o histórico",
  security: [{ bearer: [] }],
  request: { params: esquemaIdOrdem },
  responses: {
    200: { content: { "application/json": { schema: esquemaOrdemDetalhe } }, description: "A ordem" },
    401: respostaProblema("Sem token ou token expirado"),
    404: respostaProblema("Ordem não encontrada"),
  },
});

rotasOrdens.openapi(rotaDetalhe, (c) => {
  const banco = c.get("banco");
  const usuario = c.get("usuario");
  const linha = buscarOrdem(banco, c.req.valid("param").id);
  if (!linha || !podeVer(linha, usuario)) {
    return problema(c, 404, "ordem_nao_encontrada", "Ordem não encontrada");
  }
  return c.json({ ...paraOrdem(linha, usuario), historico: historicoDe(banco, linha.id) }, 200);
});

const rotaTransicao = createRoute({
  method: "post",
  path: "/{id}/transicoes",
  tags: ["Ordens"],
  summary: "Mudar a situação da ordem (fluxo de execução)",
  description:
    "Só o técnico da ordem executa. A API confere se a ação vale para a situação atual (422) e se a versão enviada ainda é a atual (409).",
  security: [{ bearer: [] }],
  middleware: [exigirPermissao("ordens:executar")] as const,
  request: {
    params: esquemaIdOrdem,
    body: { content: { "application/json": { schema: esquemaTransicao } }, required: true },
  },
  responses: {
    200: { content: { "application/json": { schema: esquemaOrdemDetalhe } }, description: "A ordem atualizada" },
    400: respostaProblema("Dados inválidos"),
    401: respostaProblema("Sem token ou token expirado"),
    403: respostaProblema("A ordem não é sua"),
    404: respostaProblema("Ordem não encontrada"),
    409: respostaProblema("Outra pessoa mudou a ordem antes"),
    422: respostaProblema("Ação não vale para a situação atual"),
  },
});

rotasOrdens.openapi(rotaTransicao, (c) => {
  const banco = c.get("banco");
  const usuario = c.get("usuario");
  const linha = buscarOrdem(banco, c.req.valid("param").id);
  const { acao, versao, motivo } = c.req.valid("json");
  if (!linha || !podeVer(linha, usuario)) {
    return problema(c, 404, "ordem_nao_encontrada", "Ordem não encontrada");
  }
  if (linha.tecnico_id !== usuario.id) {
    return problema(c, 403, "ordem_de_outro_tecnico", "Esta ordem não está atribuída a você");
  }
  if (linha.versao !== versao) {
    return problema(c, 409, "versao_desatualizada", "A ordem mudou desde que você abriu", {
      detail: "Recarregue a ordem para ver a situação atual.",
      versaoAtual: linha.versao,
    });
  }
  const regra = transicoes[acao];
  if (!regra.de.includes(linha.situacao)) {
    return problema(c, 422, "transicao_invalida", "Esta ação não vale para a situação atual", {
      detail: `A ordem está em "${linha.situacao}".`,
      acoesPermitidas: acoesDisponiveis(linha.situacao),
    });
  }
  if (acao === "impedir" && (!motivo || motivo.length < 10)) {
    return problema(c, 400, "dados_invalidos", "Dados inválidos", {
      campos: { motivo: ["Explique o impedimento com pelo menos 10 letras"] },
    });
  }
  registrarMudanca(banco, linha, usuario, regra.para, motivo ?? null);
  const atualizada = buscarOrdem(banco, linha.id) as LinhaOrdem;
  return c.json({ ...paraOrdem(atualizada, usuario), historico: historicoDe(banco, linha.id) }, 200);
});

const rotaAtribuicao = createRoute({
  method: "put",
  path: "/{id}/atribuicao",
  tags: ["Despacho"],
  summary: "Atribuir a ordem a um técnico",
  security: [{ bearer: [] }],
  middleware: [exigirPermissao("ordens:atribuir")] as const,
  request: {
    params: esquemaIdOrdem,
    body: { content: { "application/json": { schema: esquemaAtribuicao } }, required: true },
  },
  responses: {
    200: { content: { "application/json": { schema: esquemaOrdemDetalhe } }, description: "A ordem atribuída" },
    400: respostaProblema("Dados inválidos"),
    401: respostaProblema("Sem token ou token expirado"),
    403: respostaProblema("Sem permissão"),
    404: respostaProblema("Ordem ou técnico não encontrado"),
    409: respostaProblema("Outra pessoa mudou a ordem antes"),
    422: respostaProblema("A ordem já está em andamento"),
  },
});

rotasOrdens.openapi(rotaAtribuicao, (c) => {
  const banco = c.get("banco");
  const usuario = c.get("usuario");
  const linha = buscarOrdem(banco, c.req.valid("param").id);
  const { tecnicoId, versao } = c.req.valid("json");
  if (!linha) {
    return problema(c, 404, "ordem_nao_encontrada", "Ordem não encontrada");
  }
  const tecnico = banco.prepare("SELECT id FROM usuarios WHERE id = ? AND perfil = 'tecnico'").get(tecnicoId);
  if (!tecnico) {
    return problema(c, 404, "tecnico_nao_encontrado", "Técnico não encontrado");
  }
  if (linha.versao !== versao) {
    return problema(c, 409, "versao_desatualizada", "A ordem mudou desde que você abriu", { versaoAtual: linha.versao });
  }
  if (linha.situacao !== "nao_atribuida" && linha.situacao !== "agendada") {
    return problema(c, 422, "ordem_em_andamento", "Só dá para atribuir ordens que ainda não começaram");
  }
  registrarMudanca(banco, linha, usuario, "agendada", null, tecnicoId);
  const atualizada = buscarOrdem(banco, linha.id) as LinhaOrdem;
  return c.json({ ...paraOrdem(atualizada, usuario), historico: historicoDe(banco, linha.id) }, 200);
});

export const rotasTecnicos = new OpenAPIHono<Ambiente>();
rotasTecnicos.use("*", autenticar);

const rotaTecnicos = createRoute({
  method: "get",
  path: "/",
  tags: ["Despacho"],
  summary: "Técnicos e quantas ordens abertas cada um tem",
  security: [{ bearer: [] }],
  middleware: [exigirPermissao("tecnicos:ler")] as const,
  responses: {
    200: { content: { "application/json": { schema: esquemaTecnico.array() } }, description: "Os técnicos" },
    401: respostaProblema("Sem token ou token expirado"),
    403: respostaProblema("Sem permissão"),
  },
});

rotasTecnicos.openapi(rotaTecnicos, (c) => {
  const linhas = c
    .get("banco")
    .prepare(
      `SELECT u.id, u.nome, u.equipe,
         (SELECT COUNT(*) FROM ordens o WHERE o.tecnico_id = u.id AND o.situacao NOT IN ('concluida', 'impedida')) AS ordensAbertas
       FROM usuarios u WHERE u.perfil = 'tecnico' ORDER BY u.nome`,
    )
    .all() as { id: string; nome: string; equipe: string; ordensAbertas: number }[];
  return c.json(linhas, 200);
});
