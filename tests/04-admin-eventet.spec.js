// MËSIMI 4 — Pa hyrje nuk shihet asnjë faqe e brendshme
import { test, expect } from "@playwright/test";

test("faqja publike nuk shfaq menutë e adminit pa hyrje", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  for (const tab of ["Anëtarët", "Pagesat", "Financat", "Cilësimet"]) {
    await expect(page.getByRole("button", { name: tab, exact: true })).toHaveCount(0);
  }
});
