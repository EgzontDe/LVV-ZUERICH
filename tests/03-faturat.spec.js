// MËSIMI 3 — Formulari publik i anëtarësimit hapet nga faqja e hyrjes (pa e dërguar)
import { test, expect } from "@playwright/test";
import { hapHyrjen } from "./helpers.js";

test("'Apliko për anëtarësim' hap formularin në hapa", async ({ page }) => {
  await hapHyrjen(page);
  await expect(page.getByText("Nuk je ende anëtar?")).toBeVisible();
  await page.getByText("Apliko për anëtarësim").first().click();
  await expect(page.getByText("Formular anëtarësimi")).toBeVisible();
  await expect(page.getByText(/Hapi 1 nga \d/)).toBeVisible();
});
