import { test, expect } from "@playwright/test";

test("empty cart shows a message and a link back to the shop", async ({
  page,
}) => {
  await page.goto("/cart");

  await expect(page.getByText("Your cart is empty.")).toBeVisible();

  await page.getByRole("link", { name: "Continue shopping" }).click();
  await expect(page).toHaveURL(/collections\/all/);
});

test('user can change the quantity in the cart', async ({page}) => {
  await page.goto('/products/heavyweight-hoodie')
  await page.getByRole('button', {name: 'Add to cart'}).click()

  await page.getByLabel('Quantity').fill('2')
  await page.getByRole('button', {name: 'Update cart'}).click()

  await expect(page.getByRole('link', { name: 'Cart, 2 items' })).toBeVisible()
})
