import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const csvPath = fileURLToPath(new URL('../test-cases/data-driven/eshop-login.csv', import.meta.url));
const [header, ...lines] = readFileSync(csvPath, 'utf8').trim().split(/\r?\n/);
const cases = lines.map((line) => {
  const [caseName, email, password, ...expectedParts] = line.split(',');
  return { caseName, email, password, expectedText: expectedParts.join(',') };
});

for (const row of cases) {
  test(`login data row: ${row.caseName}`, async ({ page }) => {
    const baseURL = process.env.ESHOP_URL ?? 'http://localhost:5173';
    await page.goto(`${baseURL}/login`);
    await page.locator('input').nth(0).fill(row.email);
    await page.locator('input').nth(1).fill(row.password);
    await page.getByRole('button', { name: 'Sign In' }).click();

    if (row.caseName === 'blank_username') {
      await expect(page.locator('input').nth(0)).toHaveValue('');
      await expect(page).toHaveURL(`${baseURL}/login`);
    } else if (row.caseName === 'valid') {
      await expect(page).toHaveURL(`${baseURL}/`);
      await expect(page.getByText(row.expectedText.trim())).toBeVisible();
    } else {
      await expect(page.locator('.bg-red-100')).toHaveText(row.expectedText);
    }
  });
}
