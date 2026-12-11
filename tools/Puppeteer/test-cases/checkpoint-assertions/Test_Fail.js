const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const puppeteer = require('puppeteer');

const BASE_URL = process.env.ESHOP_WEB_URL || 'http://localhost:5173';
const TIMEOUT = 20_000;
const HEADLESS = process.env.HEADLESS === 'true';
const RECORD_VIDEO = process.env.RECORD_VIDEO !== 'false';
const RESULT_DIR = path.resolve(
  __dirname,
  '..',
  '..',
  'test-results',
  'checkpoint-assertions',
);
const VIDEO_PATH = path.join(RESULT_DIR, 'Test_Fail.mp4');
const SCREENSHOT_PATH = path.join(RESULT_DIR, 'Test_Fail.png');
const ERROR_LOG_PATH = path.join(RESULT_DIR, 'Test_Fail-error.txt');

const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const YELLOW = '\x1b[33m';
const RESET = '\x1b[0m';

async function startVideo(page) {
  if (!RECORD_VIDEO || typeof page.record !== 'function') {
    return null;
  }

  try {
    return await page.record({
      path: VIDEO_PATH,
      maxWidth: 1280,
      maxHeight: 720,
      frameRate: 15,
    });
  } catch (error) {
    console.warn(`Không thể bắt đầu ghi video: ${error.message}`);
    return null;
  }
}

async function main() {
  fs.mkdirSync(RESULT_DIR, { recursive: true });

  const browser = await puppeteer.launch({
    headless: HEADLESS,
    slowMo: HEADLESS ? 0 : 150,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  let page;
  let recorder;

  try {
    page = await browser.newPage();
    page.setDefaultTimeout(TIMEOUT);
    page.setDefaultNavigationTimeout(TIMEOUT);
    await page.setViewport({ width: 1280, height: 720 });
    recorder = await startVideo(page);

    console.log('Bước 1: Mở trang chủ và đăng nhập');
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await page.locator('header a[href="/login"]').click();
    await page.locator('[data-cy="email"]').fill('test@eshop.com');
    await page.locator('[data-cy="password"]').fill('Test1234!');
    await page.locator('form button[type="submit"]').click();
    await page.waitForFunction(() => window.location.pathname === '/');

    console.log('Bước 2: Thêm sản phẩm và mở giỏ hàng');
    await page.waitForSelector('div.grid > div:nth-of-type(1) button', {
      visible: true,
    });
    await page.locator('div.grid > div:nth-of-type(1) button').click();
    await page.locator('header a[href="/cart"]').click();
    await page.waitForFunction(() => window.location.pathname === '/cart');

    const actualUrl = page.url();
    const expectedPath = '/inventory.html';
    console.log(
      `${YELLOW}Kiểm tra cố ý sai: Expected URL chứa "${expectedPath}"${RESET}`,
    );
    console.log(`Actual URL: ${actualUrl}`);
    // Assertion 1: Kiểm tra URL có chứa "/inventory.html" (cố ý sai để demo fail)
    assert.ok(
      actualUrl.includes(expectedPath),
      `Expected URL chứa "${expectedPath}", Actual URL: "${actualUrl}"`,
    );

    console.log(`${GREEN}TEST PASSED (không mong đợi trong demo fail).${RESET}`);
  } catch (error) {
    if (page && !page.isClosed()) {
      await page.screenshot({ path: SCREENSHOT_PATH, fullPage: true });
    }

    fs.writeFileSync(
      ERROR_LOG_PATH,
      [
        'TEST FAILED CÓ CHỦ ĐÍCH',
        `Thời gian: ${new Date().toISOString()}`,
        error.stack,
        `Screenshot: ${SCREENSHOT_PATH}`,
        `Video: ${VIDEO_PATH}`,
      ].join('\n'),
      'utf8',
    );

    console.error(`${RED}TEST FAILED CÓ CHỦ ĐÍCH${RESET}`);
    console.error(error.message);
    console.error(`Screenshot: ${SCREENSHOT_PATH}`);
    console.error(`Video: ${VIDEO_PATH}`);
    console.error(`Error log: ${ERROR_LOG_PATH}`);
    throw error;
  } finally {
    if (recorder) {
      await recorder.stop().catch(() => { });
    }
    await browser.close();
  }
}

main().catch(error => {
  console.error(error.stack);
  process.exitCode = 1;
});
