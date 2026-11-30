// MËSIMI 2 — Hyrja: butonat demo NUK ekzistojnë më (siguria, 30.11.2026)
import { test, expect } from "@playwright/test";
import { hapHyrjen } from "./helpers.js";

test.beforeEach(async ({ page }) => {
  await hapHyrjen(page);
});

test("nuk ka butona hyrjeje demo", async ({ page }) => {
  await expect(page.getByText("Hyni me email-in dhe fjalëkalimin tuaj")).toBeVisible();
  await expect(page.getByText(/Demo/i)).toHaveCount(0);
  await expect(page.getByText("Blerim Gashi")).toHaveCount(0);
  await expect(page.getByText("Qasje e plotë — Egzont Demiri")).toHaveCount(0);
});

test("pa fjalëkalim nuk hyn njeri", async ({ page }) => {
  await page.locator("#vv-login-email").fill("dikush@shembull.ch");
  await page.getByRole("button", { name: "Hyr", exact: true }).click();
  // forma mbetet aty, paneli nuk hapet
  await expect(page.locator("#vv-login-pw")).toBeVisible();
  await expect(page.getByRole("button", { name: "Anëtarët" })).toHaveCount(0);
});
