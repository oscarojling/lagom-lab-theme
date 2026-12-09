import { test, expect } from "@playwright/test";

test("sold out variant cannot be selected", async ({ page }) => {
  await page.goto("/products/essential-tee");

  await expect(page.getByRole("option", { name: /L \/ Black/ })).toBeDisabled();
});

test("product without variants has no variant dropdown", async ({ page }) => {
  await page.goto("/products/knit-beanie");

  await expect(page.getByLabel("Variant")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Add to cart" })).toBeEnabled();
});
