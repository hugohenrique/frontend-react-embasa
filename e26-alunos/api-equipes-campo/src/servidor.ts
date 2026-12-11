import { serve } from "@hono/node-server";
import { parseArgs } from "node:util";
import { criarApp } from "./app.ts";
import { ARQUIVO, abrirBanco } from "./banco.ts";
import { SENHA_PADRAO, usuariosIniciais } from "./dados-iniciais.ts";

const { values: opcoes } = parseArgs({
  options: {
    porta: { type: "string", default: "3333" },
    atraso: { type: "string", default: "300" },
    falha: { type: "string", default: "0" },
    "acesso-minutos": { type: "string", default: "15" },
    reiniciar: { type: "boolean", default: false },
  },
});

const porta = Number(opcoes.porta);
const acessoMinutos = Number(opcoes["acesso-minutos"]);
const { banco, semeado } = abrirBanco(opcoes.reiniciar);
const app = criarApp({ banco, acessoMinutos, atraso: Number(opcoes.atraso), falha: Number(opcoes.falha) });

serve({ fetch: app.fetch, port: porta }, () => {
  console.log(`API do App das Equipes de Campo em http://localhost:${porta}/api`);
  console.log(`Documentação (Swagger): http://localhost:${porta}/api/docs`);
  console.log(`Contrato OpenAPI:       http://localhost:${porta}/api/openapi.json`);
  console.log(`Banco: ${ARQUIVO}${semeado ? ` (dados iniciais: ${semeado})` : ""}`);
  console.log(`Token de acesso vale ${acessoMinutos} min. Atraso: ${opcoes.atraso} ms. Falha: ${opcoes.falha}%.`);
  console.log(`Usuários fictícios (senha: ${SENHA_PADRAO}):`);
  for (const usuario of usuariosIniciais) {
    console.log(`  ${usuario.login.padEnd(16)} ${usuario.perfil}`);
  }
});
