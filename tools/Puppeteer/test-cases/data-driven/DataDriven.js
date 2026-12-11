const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const puppeteer = require('puppeteer');

const BASE_URL = process.env.ESHOP_WEB_URL || 'http://localhost:5173';
const TIMEOUT = 20_000;
const HEADLESS = process.env.HEADLESS === 'true';
const DATA_PATH = path.join(__dirname, 'users.json');
const RESULT_DIR = path.resolve(__dirname, '..', '..', 'test-results', 'data-driven');
const SCREENSHOT_DIR = path.join(RESULT_DIR, 'screenshots');
const JSON_REPORT_PATH = path.join(RESULT_DIR, 'data-driven-report.json');
const HTML_REPORT_PATH = path.join(RESULT_DIR, 'data-driven-report.html');

const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const CYAN = '\x1b[36m';
const RESET = '\x1b[0m';

function maskPassword(password) {
  return password ? '*'.repeat(password.length) : '(rỗng)';
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

async function waitForVisibleText(page, selector, expectedText) {
  await page.waitForFunction(
    (cssSelector, text) => {
      return [...document.querySelectorAll(cssSelector)].some(element => {
        const style = window.getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return (
          style.visibility !== 'hidden' &&
          style.display !== 'none' &&
          rect.width > 0 &&
          rect.height > 0 &&
          element.textContent.includes(text)
        );
      });
    },
    {timeout: TIMEOUT},
    selector,
    expectedText,
  );

  return true;
}

async function runRow(browser, data, index) {
  const startedAt = Date.now();
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  const screenshotPath = path.join(
    SCREENSHOT_DIR,
    `${String(index + 1).padStart(2, '0')}-${data.testName.replace(/[^a-zA-Z0-9]+/g, '-')}.png`,
  );

  page.setDefaultTimeout(TIMEOUT);
  page.setDefaultNavigationTimeout(TIMEOUT);
  await page.setViewport({width: 1280, height: 720});

  const result = {
    row: index + 1,
    testName: data.testName,
    email: data.email || '(rỗng)',
    password: maskPassword(data.password),
    expectedResult: data.expectedResult,
    expectedUrl: data.expectedUrl,
    actualUrl: '',
    status: 'FAILED',
    durationMs: 0,
    error: '',
    screenshot: '',
  };

  try {
    console.log(`\n${CYAN}[Row ${index + 1}] ${data.testName}${RESET}`);
    console.log(`Binding email    -> ${data.email || '(rỗng)'}`);
    console.log(`Binding password -> ${maskPassword(data.password)}`);
    console.log(`Expected result  -> ${data.expectedResult}`);

    await page.goto(BASE_URL, {waitUntil: 'domcontentloaded'});
    await page.locator('header a[href="/login"]').click();
    await page.waitForFunction(() => window.location.pathname === '/login');

    if (data.email) {
      await page.locator('[data-cy="email"]').fill(data.email);
    }
    if (data.password) {
      await page.locator('[data-cy="password"]').fill(data.password);
    }

    await page.locator('form button[type="submit"]').click();

    if (data.expectedResult === 'PASS') {
      await page.waitForFunction(() => window.location.pathname === '/');
      result.actualUrl = new URL(page.url()).pathname;
      assert.equal(
        result.actualUrl,
        data.expectedUrl,
        `Expected URL "${data.expectedUrl}", Actual: "${page.url()}"`,
      );
      assert.equal(
        await waitForVisibleText(page, 'header a', 'Chào, Test User'),
        true,
      );

      await page.waitForSelector('div.grid > div:nth-of-type(1) button', {
        visible: true,
      });
      await page.locator('div.grid > div:nth-of-type(1) button').click();
      await page.locator('header a[href="/cart"]').click();
      await page.waitForFunction(() => window.location.pathname === '/cart');
      await page.locator('header button').click();
    } else if (data.expectedResult === 'FAIL') {
      await page.waitForSelector('.bg-red-100', {visible: true});
      const errorText = await page.$eval('.bg-red-100', element =>
        element.textContent.trim(),
      );
      assert.ok(
        errorText.includes(data.errorMessage),
        `Expected lỗi chứa "${data.errorMessage}", Actual: "${errorText}"`,
      );
      assert.equal(new URL(page.url()).pathname, data.expectedUrl);
    } else if (data.expectedResult === 'FAIL_EMPTY') {
      await new Promise(resolve => setTimeout(resolve, 300));
      assert.equal(new URL(page.url()).pathname, data.expectedUrl);
      const formValid = await page.$eval('form', form => form.checkValidity());
      assert.equal(
        formValid,
        false,
        'Expected form không hợp lệ khi trường bắt buộc bị để trống',
      );
    } else {
      throw new Error(`expectedResult không được hỗ trợ: ${data.expectedResult}`);
    }

    if (!result.actualUrl) {
      result.actualUrl = new URL(page.url()).pathname;
    }
    result.status = 'PASSED';
    console.log(`${GREEN}PASSED: ${data.testName}${RESET}`);
  } catch (error) {
    result.actualUrl = page.url();
    result.error = error.message;
    result.screenshot = screenshotPath;
    await page.screenshot({path: screenshotPath, fullPage: true}).catch(() => {});
    console.error(`${RED}FAILED: ${data.testName}${RESET}`);
    console.error(error.message);
  } finally {
    result.durationMs = Date.now() - startedAt;
    await context.close();
  }

  return result;
}

function writeReports(results) {
  const summary = {
    generatedAt: new Date().toISOString(),
    total: results.length,
    passed: results.filter(result => result.status === 'PASSED').length,
    failed: results.filter(result => result.status === 'FAILED').length,
    results,
  };

  fs.writeFileSync(JSON_REPORT_PATH, JSON.stringify(summary, null, 2), 'utf8');

  const rows = results
    .map(result => {
      const statusClass = result.status === 'PASSED' ? 'passed' : 'failed';
      return `
        <tr>
          <td>${result.row}</td>
          <td>${escapeHtml(result.testName)}</td>
          <td>${escapeHtml(result.email)}</td>
          <td>${escapeHtml(result.password)}</td>
          <td>${escapeHtml(result.expectedResult)}</td>
          <td>${escapeHtml(result.expectedUrl)}</td>
          <td>${escapeHtml(result.actualUrl)}</td>
          <td class="${statusClass}">${result.status}</td>
          <td>${result.durationMs} ms</td>
          <td>${escapeHtml(result.error || '-')}</td>
        </tr>`;
    })
    .join('');

  const html = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Puppeteer Data-Driven Report</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 32px; color: #1f2937; }
    h1 { margin-bottom: 8px; }
    .summary { display: flex; gap: 16px; margin: 20px 0; }
    .card { border: 1px solid #d1d5db; border-radius: 8px; padding: 12px 18px; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th, td { border: 1px solid #d1d5db; padding: 9px; text-align: left; }
    th { background: #f3f4f6; }
    .passed { color: #15803d; font-weight: bold; }
    .failed { color: #b91c1c; font-weight: bold; }
  </style>
</head>
<body>
  <h1>Puppeteer Data-Driven Testing Report</h1>
  <div>Generated: ${escapeHtml(summary.generatedAt)}</div>
  <div class="summary">
    <div class="card">Total: <strong>${summary.total}</strong></div>
    <div class="card passed">Passed: ${summary.passed}</div>
    <div class="card failed">Failed: ${summary.failed}</div>
  </div>
  <table>
    <thead>
      <tr>
        <th>Row</th><th>Test case</th><th>Email</th><th>Password</th>
        <th>Expected result</th><th>Expected URL</th><th>Actual URL</th>
        <th>Status</th><th>Duration</th><th>Error</th>
      </tr>
    </thead>
    <tbody>${rows}
    </tbody>
  </table>
</body>
</html>`;

  fs.writeFileSync(HTML_REPORT_PATH, html, 'utf8');
  return summary;
}

async function main() {
  fs.mkdirSync(SCREENSHOT_DIR, {recursive: true});
  const testData = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));

  const browser = await puppeteer.launch({
    headless: HEADLESS,
    slowMo: HEADLESS ? 0 : 100,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const results = [];
  try {
    for (const [index, data] of testData.entries()) {
      results.push(await runRow(browser, data, index));
    }
  } finally {
    await browser.close();
  }

  const summary = writeReports(results);
  console.log('\nKẾT QUẢ DATA-DRIVEN');
  console.table(
    results.map(result => ({
      Row: result.row,
      TestCase: result.testName,
      Expected: result.expectedResult,
      ActualURL: result.actualUrl,
      Status: result.status,
    })),
  );
  console.log(`JSON report: ${JSON_REPORT_PATH}`);
  console.log(`HTML report: ${HTML_REPORT_PATH}`);

  if (summary.failed > 0) {
    process.exitCode = 1;
  } else {
    console.log(`${GREEN}Tất cả ${summary.total} row đều PASSED.${RESET}`);
  }
}

main().catch(error => {
  console.error(`${RED}DATA-DRIVEN FAILED: ${error.stack}${RESET}`);
  process.exitCode = 1;
});
