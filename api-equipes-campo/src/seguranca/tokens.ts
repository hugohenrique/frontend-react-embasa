import { createHash, randomBytes, randomUUID } from "node:crypto";
import type { DatabaseSync } from "node:sqlite";
import { sign, verify } from "hono/jwt";
import { permissoesPorPerfil, type Perfil } from "../dominio/ordem.ts";

const SEGREDO = process.env.SEGREDO_JWT ?? randomBytes(32).toString("hex");
const DIAS_RENOVACAO = 7;

export type UsuarioDoToken = {
  id: string;
  nome: string;
  perfil: Perfil;
  equipe: string;
  permissoes: string[];
};

export async function emitirAcesso(usuario: Omit<UsuarioDoToken, "permissoes">, minutos: number) {
  const agora = Math.floor(Date.now() / 1000);
  const expiraEm = agora + minutos * 60;
  const token = await sign(
    {
      sub: usuario.id,
      nome: usuario.nome,
      perfil: usuario.perfil,
      equipe: usuario.equipe,
      permissoes: permissoesPorPerfil[usuario.perfil],
      iat: agora,
      exp: expiraEm,
    },
    SEGREDO,
    "HS256",
  );
  return { token, expiraEm: new Date(expiraEm * 1000).toISOString() };
}

export async function lerAcesso(token: string): Promise<UsuarioDoToken> {
  const dados = await verify(token, SEGREDO, "HS256");
  return {
    id: String(dados.sub),
    nome: String(dados.nome),
    perfil: dados.perfil as Perfil,
    equipe: String(dados.equipe),
    permissoes: dados.permissoes as string[],
  };
}

function hashDe(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function emitirRenovacao(banco: DatabaseSync, usuarioId: string, familia: string = randomUUID()) {
  const token = randomBytes(32).toString("base64url");
  const expiraEm = new Date(Date.now() + DIAS_RENOVACAO * 86_400_000);
  banco
    .prepare("INSERT INTO renovacoes (hash, usuario_id, familia, expira_em) VALUES (?, ?, ?, ?)")
    .run(hashDe(token), usuarioId, familia, expiraEm.toISOString());
  return { token, expiraEm };
}

type LinhaRenovacao = {
  usuario_id: string;
  familia: string;
  expira_em: string;
  usada_em: string | null;
  revogada: number;
};

export function consumirRenovacao(banco: DatabaseSync, token: string) {
  const linha = banco
    .prepare("SELECT usuario_id, familia, expira_em, usada_em, revogada FROM renovacoes WHERE hash = ?")
    .get(hashDe(token)) as LinhaRenovacao | undefined;
  if (!linha) {
    return { ok: false as const, codigo: "renovacao_invalida" };
  }
  if (linha.usada_em || linha.revogada) {
    banco.prepare("UPDATE renovacoes SET revogada = 1 WHERE familia = ?").run(linha.familia);
    return { ok: false as const, codigo: "renovacao_reutilizada" };
  }
  if (new Date(linha.expira_em).getTime() < Date.now()) {
    return { ok: false as const, codigo: "renovacao_expirada" };
  }
  banco.prepare("UPDATE renovacoes SET usada_em = ? WHERE hash = ?").run(new Date().toISOString(), hashDe(token));
  return { ok: true as const, usuarioId: linha.usuario_id, familia: linha.familia };
}

export function revogarRenovacao(banco: DatabaseSync, token: string) {
  const linha = banco.prepare("SELECT familia FROM renovacoes WHERE hash = ?").get(hashDe(token)) as
    | { familia: string }
    | undefined;
  if (linha) {
    banco.prepare("UPDATE renovacoes SET revogada = 1 WHERE familia = ?").run(linha.familia);
  }
}
