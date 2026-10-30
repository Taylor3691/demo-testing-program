const assert = require('node:assert/strict');
const puppeteer = require('puppeteer');

const WEB_URL = process.env.ESHOP_WEB_URL || 'http://localhost:5173';
const API_URL = process.env.ESHOP_API_URL || 'http://localhost:3000';

// Nguồn dữ liệu: TC-REG-001.md. Không sinh email ngẫu nhiên vì testcase quy
// định chính xác email và đặt việc email chưa tồn tại làm precondition.
const testData = {
  name: 'Nguyễn Văn An',
  email: 'an.nguyen01@example.com',
  password: 'Abcdef1@',
};

async function getInputByLabel(page, labelText) {
  // Selector được suy ra từ cấu trúc Register.jsx vì testcase không cung cấp
  // id/name/data-testid cho các trường.
  const handle = await page.evaluateHandle((expectedLabel) => {
    const label = [...document.querySelectorAll('form label')].find(
      (candidate) => candidate.textContent.trim() === expectedLabel,
    );
    return label?.parentElement?.querySelector('input') || null;
  }, labelText);

  const input = handle.asElement();
  assert.ok(input, `Không tìm thấy ô nhập liệu có label "${labelText}"`);
  return input;
}

async function run() {
  const browser = await puppeteer.launch({
    headless: process.env.HEADLESS !== 'false',
  });

  try {
    const page = await browser.newPage();
    await page.goto(`${WEB_URL}/register`, {
      waitUntil: 'networkidle2',
    });

    const nameInput = await getInputByLabel(page, 'Họ Tên');
    const emailInput = await getInputByLabel(page, 'Email');
    const passwordInput = await getInputByLabel(page, 'Mật khẩu');

    await nameInput.type(testData.name);
    await emailInput.type(testData.email);
    await passwordInput.type(testData.password);

    const submitButton = await page.$('form button[type="submit"]');
    assert.ok(submitButton, 'Không tìm thấy nút submit của form Đăng ký');
    const submitText = await submitButton.evaluate((button) =>
      button.textContent.trim(),
    );
    assert.equal(submitText, 'Đăng Ký');

    const registrationResponsePromise = page.waitForResponse(
      (response) =>
        response.url() === `${API_URL}/api/register` &&
        response.request().method() === 'POST',
      { timeout: 10_000 },
    );

    await submitButton.click();

    let registrationResponse;
    try {
      registrationResponse = await registrationResponsePromise;
    } catch (error) {
      const uiError = await page.evaluate(() =>
        document.querySelector('.bg-red-100')?.textContent.trim(),
      );
      if (uiError) {
        throw new Error(
          `Form không gửi yêu cầu đăng ký. Lỗi UI: ${uiError}`,
        );
      }
      throw error;
    }

    const submittedBody = JSON.parse(
      registrationResponse.request().postData() || '{}',
    );
    assert.deepEqual(submittedBody, testData, 'Payload đăng ký không đúng');
    assert.ok(
      registrationResponse.ok(),
      `API đăng ký trả về HTTP ${registrationResponse.status()}`,
    );

    await page.waitForFunction(
      () => window.location.pathname === '/login',
      { timeout: 10_000 },
    );
    assert.equal(new URL(page.url()).pathname, '/login');

    // Suy diễn có kiểm soát: testcase yêu cầu "kiểm tra tài khoản" nhưng không
    // nêu cách kiểm tra. Gọi API đăng nhập với đúng dữ liệu vừa đăng ký chứng
    // minh tài khoản đã được tạo và dùng được.
    const accountCheck = await page.evaluate(
      async ({ apiUrl, credentials }) => {
        const response = await fetch(`${apiUrl}/api/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: credentials.email,
            password: credentials.password,
          }),
        });
        return {
          status: response.status,
          body: await response.json(),
        };
      },
      { apiUrl: API_URL, credentials: testData },
    );

    assert.equal(accountCheck.status, 200, 'Tài khoản mới không đăng nhập được');
    assert.ok(accountCheck.body.token, 'API đăng nhập không trả về token');
    assert.equal(accountCheck.body.user.name, testData.name);
    assert.equal(accountCheck.body.user.email, testData.email);

    console.log('PASS: TC-REG-001');
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error('FAIL: TC-REG-001');
  console.error(error);
  process.exitCode = 1;
});
