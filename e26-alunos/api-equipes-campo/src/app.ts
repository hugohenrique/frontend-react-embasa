import { OpenAPIHono, z } from "@hono/zod-openapi";
import { swaggerUI } from "@hono/swagger-ui";
import type { DatabaseSync } from "node:sqlite";
import type { Ambiente } from "./ambiente.ts";
import { problema } from "./problemas.ts";
import { rotasAutenticacao, rotasEu } from "./rotas/autenticacao.ts";
import { rotasOrdens, rotasTecnicos } from "./rotas/ordens.ts";

type Opcoes = { banco: DatabaseSync; acessoMinutos: number; atraso: number; falha: number };

export function criarApp({ banco, acessoMinutos, atraso, falha }: Opcoes) {
  const app = new OpenAPIHono<Ambiente>({
    defaultHook: (resultado, c) => {
      if (!resultado.success) {
        return problema(c, 400, "dados_invalidos", "Dados inválidos", {
          campos: z.flattenError(resultado.error).fieldErrors as Record<string, string[]>,
        });
      }
    },
  });

  app.use("/api/*", async (c, proximo) => {
    c.set("banco", banco);
    c.set("acessoMinutos", acessoMinutos);
    const inicio = Date.now();
    const ehDocumentacao = c.req.path.startsWith("/api/docs") || c.req.path === "/api/openapi.json";
    if (!ehDocumentacao && atraso > 0) {
      await new Promise((resolver) => setTimeout(resolver, atraso));
    }
    if (!ehDocumentacao && falha > 0 && Math.random() * 100 < falha) {
      console.log(`${c.req.method} ${c.req.path} → 503 (falha simulada)`);
      return problema(c, 503, "indisponivel", "Serviço indisponível (falha simulada)");
    }
    await proximo();
    if (!ehDocumentacao) {
      console.log(`${c.req.method} ${c.req.path} → ${c.res.status} (${Date.now() - inicio} ms)`);
    }
  });

  app.route("/api/auth", rotasAutenticacao);
  app.route("/api/eu", rotasEu);
  app.route("/api/ordens", rotasOrdens);
  app.route("/api/tecnicos", rotasTecnicos);

  app.openAPIRegistry.registerComponent("securitySchemes", "bearer", {
    type: "http",
    scheme: "bearer",
    bearerFormat: "JWT",
  });
  app.doc31("/api/openapi.json", {
    openapi: "3.1.0",
    info: {
      title: "API do App das Equipes de Campo",
      version: "1.0.0",
      description:
        "API fictícia do curso. Login com JWT de acesso (curto) e token de renovação com rotação em cookie HttpOnly. Erros no formato Problem Details (RFC 9457).",
    },
  });
  app.get("/api/docs", swaggerUI({ url: "/api/openapi.json" }));

  app.notFound((c) => problema(c, 404, "rota_nao_encontrada", "Rota não encontrada"));
  app.onError((erro, c) => {
    console.error(erro);
    return c.json({ type: "about:blank", title: "Erro interno", status: 500, codigo: "erro_interno" }, 500);
  });
  return app;
}
