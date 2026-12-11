import { createMiddleware } from "hono/factory";
import { JwtTokenExpired } from "hono/utils/jwt/types";
import type { Ambiente } from "../ambiente.ts";
import { problema } from "../problemas.ts";
import { lerAcesso } from "./tokens.ts";

export const autenticar = createMiddleware<Ambiente>(async (c, proximo) => {
  const cabecalho = c.req.header("Authorization") ?? "";
  const [esquema, token] = cabecalho.split(" ");
  if (esquema !== "Bearer" || !token) {
    c.header("WWW-Authenticate", 'Bearer realm="equipes-campo"');
    return problema(c, 401, "nao_autenticado", "Faça login para continuar");
  }
  try {
    c.set("usuario", await lerAcesso(token));
  } catch (erro) {
    const expirado = erro instanceof JwtTokenExpired;
    c.header("WWW-Authenticate", `Bearer error="invalid_token"`);
    return problema(
      c,
      401,
      expirado ? "token_expirado" : "token_invalido",
      expirado ? "O token de acesso expirou" : "Token de acesso inválido",
    );
  }
  await proximo();
});

export function exigirPermissao(...permissoes: string[]) {
  return createMiddleware<Ambiente>(async (c, proximo) => {
    const usuario = c.get("usuario");
    const temAlguma = permissoes.some((permissao) => usuario.permissoes.includes(permissao));
    if (!temAlguma) {
      return problema(c, 403, "sem_permissao", "Seu perfil não pode fazer isso", {
        detail: `Precisa de uma destas permissões: ${permissoes.join(", ")}.`,
      });
    }
    await proximo();
  });
}
