import assert from 'node:assert/strict';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { config } from 'dotenv';
import { chromium } from 'playwright';
import { PlaywrightAgent } from '@midscene/web/playwright/agent';

const root = new URL('../', import.meta.url);
config({ path: fileURLToPath(new URL('.env', root)) });
const rows = JSON.parse(await readFile(new URL('data/login-data.json', root), 'utf8'));
assert(Array.isArray(rows) && rows.length > 0, 'Data must be a nonempty array');
const ids = new Set();
for (const row of rows) {
  assert(typeof row.id === 'string' && /^[\w-]+$/.test(row.id) && !ids.has(row.id), 'Each id must be unique and contain letters, digits, underscores or hyphens');
  ids.add(row.id);
  assert(typeof row.email === 'string' && typeof row.password === 'string');
  assert(['success', 'error', 'required-email'].includes(row.expected));
}

const runId = new Date().toISOString().replace(/[:.]/g, '-');
const output = new URL(`midscene_run/data-driven/${runId}/`, root);
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: process.env.HEADLESS === 'true' });
const results = [];
try {
  for (const row of rows) {
    // A new context isolates cookies and localStorage for each data row.
    const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    const page = await context.newPage();
    page.setDefaultTimeout(30_000);
    const agent = new PlaywrightAgent(page, { reportFileName: `login-${runId}-${row.id}` });
    const result = { id: row.id, expected: row.expected, status: 'PASS' };
    try {
      await page.goto('http://localhost:5173/login');
      const button = page.getByRole('button', { name: 'Sign In', exact: true });
      await button.waitFor({ state: 'visible' });
      assert(await button.isEnabled(), 'Sign In must be enabled');
      if (row.email) await agent.aiInput('Username input field', { value: row.email });
      if (row.password) await agent.aiInput('Mật khẩu input field', { value: row.password });
      await agent.aiTap('Sign In button');

      if (row.expected === 'success') {
        await page.waitForURL('http://localhost:5173/');
        await agent.aiAssert('The navigation shows Chào, Test User and the Thoát button');
        assert.equal(await page.getByRole('link', { name: 'Đăng nhập', exact: true }).count(), 0);
      } else if (row.expected === 'error') {
        await page.getByText('Đăng nhập thất bại. Vui lòng kiểm tra lại.', { exact: true }).waitFor();
        await agent.aiAssert('The login error Đăng nhập thất bại. Vui lòng kiểm tra lại. is visible and the login form remains displayed');
        assert.equal(new URL(page.url()).pathname, '/login');
      } else {
        assert(await page.locator('form input').nth(0).evaluate((input) => input.validity.valueMissing), 'Username must fail required validation');
        assert.equal(new URL(page.url()).pathname, '/login');
        await agent.aiAssert('The Username field is empty and the Sign In login form remains displayed');
      }
      result.actualUrl = page.url();
    } catch (error) {
      result.status = 'FAIL';
      result.error = error.message;
      result.actualUrl = page.url();
    } finally {
      await page.screenshot({ path: fileURLToPath(new URL(`${row.id}.png`, output)), fullPage: true }).catch(() => {});
      await agent.destroy();
      await context.close();
    }
    results.push(result);
    console.log(`${result.id}: ${result.status} (expected: ${result.expected})`);
    await writeFile(new URL('summary.json', output), JSON.stringify(results, null, 2));
  }
} finally {
  await browser.close();
}
console.table(results);
console.log(`Summary and screenshots: ${fileURLToPath(output)}`);
if (results.some((result) => result.status === 'FAIL')) process.exitCode = 1;
