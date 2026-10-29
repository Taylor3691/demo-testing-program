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
const VIDEO_PATH = path.join(RESULT_DIR, 'Test_Pass.mp4');
const FAILURE_SCREENSHOT_PATH = path.join(RESULT_DIR, 'Test_Pass-failure.png');

const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const RESET = '\x1b[0m';

async function waitForVisibleText(page, selector, expectedText) {
  await page.waitForFunction(
    (cssSelector, text) => {
      return [...document.querySelectorAll(cssSelector)].some(element => {
        const style = window.getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        const visible =
          style.visibility !== 'hidden' &&
          style.display !== 'none' &&
          rect.width > 0 &&
          rect.height > 0;

        return visible && element.textContent.includes(text);
      });
    },
    { timeout: TIMEOUT },
    selector,
    expectedText,
  );

  return true;
}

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

    console.log('Bước 1: Mở trang chủ EShop');
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

    console.log('Bước 2: Mở trang đăng nhập và kiểm tra URL');
    await page.locator('header a[href="/login"]').click();
    await page.waitForFunction(() => window.location.pathname === '/login');
    assert.ok(
      page.url().includes('/login'), // Assertion 1: Kiểm tra URL có chứa "/login"
      `Expected URL chứa "/login", Actual: "${page.url()}"`,
    );
    console.log(`${GREEN}PASS assertion 1: URL chứa /login${RESET}`);

    console.log('Bước 3: Đăng nhập bằng tài khoản hợp lệ');
    await page.locator('[data-cy="email"]').fill('test@eshop.com');
    await page.locator('[data-cy="password"]').fill('Test1234!');
    await page.locator('form button[type="submit"]').click();
    await page.waitForFunction(() => window.location.pathname === '/');

    const greetingVisible = await waitForVisibleText(
      page,
      'header a',
      'Chào, Test User',
    );// Assertion 2: Kiểm tra xuất hiện "Chào, Test User" hiển thị sau đăng nhập
    assert.equal(
      greetingVisible,
      true,
      'Expected "Chào, Test User" hiển thị sau đăng nhập',
    );
    console.log(`${GREEN}PASS assertion 2: "Chào, Test User" hiển thị${RESET}`);

    console.log('Bước 4: Thêm sản phẩm đầu tiên vào giỏ hàng');
    await page.waitForSelector('div.grid > div:nth-of-type(1) button', {
      visible: true,
    });
    await page.locator('div.grid > div:nth-of-type(1) button').click();

    console.log('Bước 5: Mở giỏ hàng và kiểm tra tiêu đề');
    await page.locator('header a[href="/cart"]').click();
    await page.waitForFunction(() => window.location.pathname === '/cart');
    const cartHeadingVisible = await waitForVisibleText(page, 'h2', 'Giỏ Hàng');
    // Assertion 3: Kiểm tra tiêu đề "Giỏ Hàng" hiển thị trong trang giỏ hàng
    assert.equal(
      cartHeadingVisible,
      true,
      'Expected tiêu đề "Giỏ Hàng" hiển thị trong trang giỏ hàng',
    );
    console.log(`${GREEN}PASS assertion 3: Tiêu đề "Giỏ Hàng" hiển thị${RESET}`);

    console.log('Bước 6: Đăng xuất');
    await page.locator('header button').click();

    console.log(`${GREEN}TEST PASSED: 3/3 assertions thành công.${RESET}`);
    console.log(`Video: ${VIDEO_PATH}`);
  } catch (error) {
    if (page && !page.isClosed()) {
      await page.screenshot({ path: FAILURE_SCREENSHOT_PATH, fullPage: true });
    }
    console.error(`${RED}TEST FAILED: ${error.message}${RESET}`);
    console.error(`Screenshot: ${FAILURE_SCREENSHOT_PATH}`);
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
