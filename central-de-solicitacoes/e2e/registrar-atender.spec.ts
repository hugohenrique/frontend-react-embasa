import { expect, test } from "@playwright/test";

// 1. Entrar como Ana Souza, atendente
// 2. Nova solicitação: Vazamento · Salvador · Itapuã · Alta · relato
// 3. Registrar solicitação
// 4. Iniciar atendimento

test(
  "a atendente registra um solicitacao e inicia o atendimento",
  async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Entrar como Ana Souza, atendente" }).click();

    await page.getByLabel("Tipo de serviço").selectOption("vazamento");
    await page.getByLabel("Município").selectOption("Salvador");
    await page.getByLabel("Bairro").fill("Itapuã");
    await page.getByLabel("Alta").check();
    await page.getByLabel("O que o cliente relatou").fill("Água vazando na calçada");
    await page.getByRole("button", { name: "Registrar solicitação" }).click();

    await expect(page.getByText(/^Solicitação 26-\d+ registrada\.$/)).toBeVisible();

    await page.getByRole("button", { name: "Iniciar atendimento" }).click();

    await expect(page.getByText(/^Solicitação 26-\d+: em atendimento\.$/)).toBeVisible();
  }
);
