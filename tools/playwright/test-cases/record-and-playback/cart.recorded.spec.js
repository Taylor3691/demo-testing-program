import { test, expect } from '@playwright/test';

// Tệp replay mẫu. Có thể ghi đè trực tiếp bằng lệnh codegen trong README.
test('record and replay: add first product to cart', async ({ page }) => {
  await page.goto('/');
  const firstProduct = page.locator('main .grid > div').first();
  await expect(firstProduct).toBeVisible();
  const productName = (await firstProduct.locator('h2').innerText()).trim();
  await firstProduct.locator('button').click();
  await page.locator('a[href="/cart"]').click();

  await expect(page.locator('main tbody')).toContainText(productName);
});
