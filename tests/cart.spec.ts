import { test, expect } from "@playwright/test";

test("empty cart shows a message and a link back to the shop", async ({
  page,
}) => {
  await page.goto("/cart");

  await expect(page.getByText("Your cart is empty.")).toBeVisible();

  await page.getByRole("link", { name: "Continue shopping" }).click();
  await expect(page).toHaveURL(/collections\/all/);
});
