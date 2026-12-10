import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export function gerarHashSenha(senha: string) {
  const sal = randomBytes(16).toString("hex");
  const hash = scryptSync(senha, sal, 64).toString("hex");
  return `${sal}:${hash}`;
}

export function conferirSenha(senha: string, guardado: string) {
  const [sal, hash] = guardado.split(":");
  const calculado = scryptSync(senha, sal, 64);
  return timingSafeEqual(calculado, Buffer.from(hash, "hex"));
}
