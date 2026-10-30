import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const { searchCases } = JSON.parse(
  await readFile(new URL('../../setup/data.json', import.meta.url), 'utf8'),
);

for (const { searchTerm, expectedProduct } of searchCases) {
  test(`search product: ${searchTerm}`, async ({ page }) => {
    await page.goto('/');
    const form = page.locator('main form');
    await form.locator('input').fill(searchTerm);
    await form.locator('button').click();

    const results = page.locator('main .grid');
    await expect(results).toContainText(expectedProduct);
    await expect(results.locator('h2')).toHaveCount(1);
  });
}
