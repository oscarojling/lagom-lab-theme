import { test, expect } from "@playwright/test";

test("customer finds product and add it to the cart", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Shop now" }).click();

  await page.getByRole("link", { name: /Heavyweight Hoodie/ }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Heavyweight Hoodie" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Add to cart" }).click();

  await expect(page).toHaveURL(/cart/);
  await expect(page.getByText("Heavyweight Hoodie")).toBeVisible();
  await expect(page.getByRole("link", { name: "Cart, 1 items" })).toBeVisible();
});
