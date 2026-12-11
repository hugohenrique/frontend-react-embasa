import { mkdirSync, rmSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { SENHA_PADRAO, ordensIniciais, usuariosIniciais } from "./dados-iniciais.ts";
import type { Perfil, Prioridade, Situacao, TipoOrdem } from "./dominio/ordem.ts";
import { gerarHashSenha } from "./seguranca/senhas.ts";

export const ARQUIVO = "dados/equipes-campo.db";
export const PASTA_FOTOS = "dados/fotos";

export type Usuario = {
  id: string;
  login: string;
  nome: string;
  perfil: Perfil;
  equipe: string;
  hash_senha: string;
};

export type LinhaOrdem = {
  id: string;
  tipo: TipoOrdem;
  descricao: string;
  prioridade: Prioridade;
  situacao: Situacao;
  logradouro: string;
  numero: string;
  bairro: string;
  cidade: string;
  janela_inicio: string;
  janela_fim: string;
  prazo: string;
  tecnico_id: string | null;
  tecnico_nome: string | null;
  versao: number;
  atualizada_em: string;
};

export type LinhaHistorico = {
  em: string;
  por_id: string;
  por_nome: string;
  de: Situacao | null;
  para: Situacao;
  motivo: string | null;
};

function hojeLocal() {
  const agora = new Date();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  return `${agora.getFullYear()}-${mes}-${dia}`;
}

function horaDeHoje(hora: number) {
  const data = new Date();
  data.setHours(hora, 0, 0, 0);
  return data.toISOString();
}

function criarTabelas(banco: DatabaseSync) {
  banco.exec(`
    CREATE TABLE IF NOT EXISTS semente (dia TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS usuarios (
      id TEXT PRIMARY KEY, login TEXT UNIQUE NOT NULL, nome TEXT NOT NULL,
      perfil TEXT NOT NULL, equipe TEXT NOT NULL, hash_senha TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS ordens (
      id TEXT PRIMARY KEY, tipo TEXT NOT NULL, descricao TEXT NOT NULL, prioridade TEXT NOT NULL,
      situacao TEXT NOT NULL, logradouro TEXT NOT NULL, numero TEXT NOT NULL, bairro TEXT NOT NULL,
      cidade TEXT NOT NULL, janela_inicio TEXT NOT NULL, janela_fim TEXT NOT NULL, prazo TEXT NOT NULL,
      tecnico_id TEXT REFERENCES usuarios(id), versao INTEGER NOT NULL, atualizada_em TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS historico (
      id INTEGER PRIMARY KEY AUTOINCREMENT, ordem_id TEXT NOT NULL REFERENCES ordens(id),
      em TEXT NOT NULL, por_id TEXT NOT NULL, de TEXT, para TEXT NOT NULL, motivo TEXT
    );
    CREATE TABLE IF NOT EXISTS renovacoes (
      hash TEXT PRIMARY KEY, usuario_id TEXT NOT NULL, familia TEXT NOT NULL,
      expira_em TEXT NOT NULL, usada_em TEXT, revogada INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS tentativas_login (login TEXT NOT NULL, em TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS evidencias (
      id TEXT PRIMARY KEY, ordem_id TEXT NOT NULL REFERENCES ordens(id), nome TEXT NOT NULL,
      tipo TEXT NOT NULL, tamanho INTEGER NOT NULL, enviada_em TEXT NOT NULL, por_id TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS conclusoes (
      ordem_id TEXT PRIMARY KEY REFERENCES ordens(id), dados TEXT NOT NULL, em TEXT NOT NULL
    );
  `);
}

function semear(banco: DatabaseSync) {
  banco.exec(`
    DELETE FROM conclusoes; DELETE FROM evidencias; DELETE FROM historico; DELETE FROM ordens; DELETE FROM renovacoes;
    DELETE FROM tentativas_login; DELETE FROM usuarios; DELETE FROM semente;
  `);
  const inserirUsuario = banco.prepare(
    "INSERT INTO usuarios (id, login, nome, perfil, equipe, hash_senha) VALUES (?, ?, ?, ?, ?, ?)",
  );
  for (const usuario of usuariosIniciais) {
    inserirUsuario.run(usuario.id, usuario.login, usuario.nome, usuario.perfil, usuario.equipe, gerarHashSenha(SENHA_PADRAO));
  }
  const inserirOrdem = banco.prepare(`
    INSERT INTO ordens (id, tipo, descricao, prioridade, situacao, logradouro, numero, bairro, cidade,
      janela_inicio, janela_fim, prazo, tecnico_id, versao, atualizada_em)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Nova Aurora', ?, ?, ?, ?, 1, ?)
  `);
  const inserirHistorico = banco.prepare(
    "INSERT INTO historico (ordem_id, em, por_id, de, para, motivo) VALUES (?, ?, ?, ?, ?, ?)",
  );
  const agora = Date.now();
  ordensIniciais.forEach((ordem, indice) => {
    const id = `OS-${24801 + indice}`;
    const criadaEm = new Date(agora - (6 + indice) * 3_600_000).toISOString();
    const prazo = new Date(agora + (ordem.prazoHoras - 3) * 3_600_000).toISOString();
    inserirOrdem.run(
      id, ordem.tipo, ordem.descricao, ordem.prioridade, ordem.situacao, ordem.logradouro, ordem.numero,
      ordem.bairro, horaDeHoje(ordem.janela[0]), horaDeHoje(ordem.janela[1]), prazo, ordem.tecnico, criadaEm,
    );
    inserirHistorico.run(id, criadaEm, "u-carla", null, ordem.tecnico ? "agendada" : "nao_atribuida", null);
    if (ordem.situacao === "impedida") {
      inserirHistorico.run(id, new Date(agora - 3_600_000).toISOString(), ordem.tecnico ?? "u-carla", "no_local", "impedida", "Rua interditada pela prefeitura para obra.");
    }
  });
  rmSync(PASTA_FOTOS, { recursive: true, force: true });
  banco.prepare("INSERT INTO semente (dia) VALUES (?)").run(hojeLocal());
}

export function abrirBanco(reiniciar: boolean) {
  mkdirSync("dados", { recursive: true });
  const banco = new DatabaseSync(ARQUIVO);
  banco.exec("PRAGMA foreign_keys = ON");
  criarTabelas(banco);
  const semente = banco.prepare("SELECT dia FROM semente").get() as { dia: string } | undefined;
  const motivo = reiniciar ? "pedido --reiniciar" : !semente ? "banco novo" : semente.dia !== hojeLocal() ? "dados de outro dia" : null;
  if (motivo) {
    semear(banco);
  }
  return { banco, semeado: motivo };
}
