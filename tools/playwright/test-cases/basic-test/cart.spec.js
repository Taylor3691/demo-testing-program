import { test, expect } from '@playwright/test';

test('add first product to cart and verify it', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main h1').first()).toBeVisible();

  const card = page.locator('main').locator('div.border.rounded.shadow-sm').first();
  await expect(card).toBeVisible();
  const name = (await card.locator('h2').innerText()).trim();
  const displayedPrice = (await card.locator('p').innerText()).trim();

  await card.locator('button').click();
  await page.locator('a[href="/cart"]').click();
  const cartRows = page.locator('main tbody');
  await expect(cartRows).toBeVisible();
  await expect(cartRows).toContainText(name);
  await expect(cartRows).toContainText(displayedPrice.replace(' VND', ''));
});
