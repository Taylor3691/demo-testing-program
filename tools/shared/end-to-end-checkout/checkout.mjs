import { isDeepStrictEqual } from 'node:util';
import { appendFileSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { apiUrl, webUrl, withDemo } from './demo.mjs';
import { saveReport } from './report.mjs';

const data = JSON.parse(await readFile(new URL('data/checkout.json', import.meta.url)));
const { account, products, coupon, order, editedTotal } = data;
const rows = products.map((item) => ({ ...item, lineTotal: item.unitPrice * item.quantity }));
const units = rows.reduce((sum, item) => sum + item.quantity, 0);
const subtotal = rows.reduce((sum, item) => sum + item.lineTotal, 0);
const timeout = { timeout: 10_000 };
const pathOf = (url) => new URL(url).pathname;
const money = (text) => {
  const digits = text.match(/[−-]?[0-9][0-9.,\u00a0\u202f ]*/)?.[0];
  return digits ? Number(digits.replace(/[^0-9−-]/g, '').replace('−', '-')) : null;
};

async function afterResponse(page, method, path, act) {
  const [response] = await Promise.all([
    page.waitForResponse((res) =>
      new URL(res.url()).origin === apiUrl && pathOf(res.url()) === path && res.request().method() === method,
    timeout),
    act(),
  ]);
  return response;
}

async function readCart(page) {
  const productRows = await page.locator('tbody tr').evaluateAll((elements) =>
    elements.map((row) => Array.from(row.cells, (cell) => cell.innerText.trim())));
  return productRows.map(([name, price, quantity, total]) => ({
    name, unitPrice: money(price), quantity: Number(quantity), lineTotal: money(total),
  }));
}

class CheckpointFailed extends Error {}

async function recordBrowser(page, folder) {
  const directory = join(folder, 'frames');
  await mkdir(directory);
  const session = await page.context().newCDPSession(page);
  const frames = [];
  const writes = [];
  session.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    const file = `${String(frames.length).padStart(5, '0')}.jpg`;
    frames.push({ file, time: metadata.timestamp });
    writes.push(writeFile(join(directory, file), Buffer.from(data, 'base64')));
    void session.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  await session.send('Page.startScreencast', { format: 'jpeg', quality: 85, maxWidth: 1920, maxHeight: 1080 });
  return async () => {
    await session.send('Page.stopScreencast');
    await Promise.all(writes);
    await writeFile(join(directory, 'frames.json'), JSON.stringify(frames));
    await session.detach();
  };
}

async function runCase({ id, page, addProduct, record, check, log }) {
  page.setDefaultTimeout(timeout.timeout);
  const title = (name) => page.getByRole('heading', { name, exact: true });
  const button = (name) => page.getByRole('button', { name, exact: true });
  const nav = (name) => page.locator('header').getByRole('link', { name, exact: true });
  const totalField = page.getByRole('spinbutton');
  const cartHeading = title('Giỏ Hàng').or(title('Giỏ hàng của bạn đang trống'));
  const dialogMessages = [];
  page.on('dialog', async (dialog) => {
    dialogMessages.push(dialog.message());
    await dialog.accept();
  });

  await page.goto(webUrl + '/cart');
  await title('Giỏ hàng của bạn đang trống').waitFor();
  await check('CP01', 'Phiên mới, giỏ trống', 'FR-07',
    { path: '/cart', rows: 0, token: false },
    { path: pathOf(page.url()), rows: (await readCart(page)).length,
      token: await page.evaluate(() => Boolean(localStorage.getItem('token'))) });

  await page.goto(webUrl + '/login');
  await title('Đăng Ký').waitFor();
  await check('CP02', 'Mở form đăng nhập', 'FR-02',
    { labels: ['Username', 'Mật khẩu'], submit: true },
    { labels: await page.locator('form label').allTextContents(), submit: await button('Sign In').isEnabled() });
  const fields = page.locator('form input');
  await fields.nth(0).fill(account.email);
  await fields.nth(1).fill(account.password);
  await record('Đăng nhập bằng tài khoản seed');
  const login = await afterResponse(page, 'POST', '/api/login', () => button('Sign In').click());
  await check('CP03', 'API đăng nhập chấp nhận tài khoản seed', 'FR-02', 200, login.status());
  await page.waitForURL(webUrl + '/');
  await nav('Chào, ' + account.name).waitFor();
  await check('CP04', 'Về trang chủ và hiện lời chào', 'FR-02',
    { path: '/', greeting: 'Chào, ' + account.name, logout: true },
    { path: pathOf(page.url()), greeting: await nav('Chào, ' + account.name).innerText(),
      logout: await button('Thoát').isVisible() });

  for (const item of products) {
    const card = page.locator('main div').filter({ has: title(item.name) })
      .filter({ has: button('Thêm vào giỏ') }).filter({ has: page.locator('img') }).last();
    const add = card.getByRole('button', { name: 'Thêm vào giỏ', exact: true });
    await add.scrollIntoViewIfNeeded();
    for (let count = 0; count < item.quantity; count += 1) {
      log('action', `Thêm một ${item.name}`);
      const before = await add.evaluate((element) => {
        if (element.checkoutDemoClicks === undefined) {
          element.checkoutDemoClicks = 0;
          element.addEventListener('click', () => { element.checkoutDemoClicks += 1; });
        }
        return element.checkoutDemoClicks;
      });
      await addProduct(item.name, add);
      const after = await add.evaluate((element) => element.checkoutDemoClicks);
      if (after !== before + 1) throw new Error(`Tool did not click the requested product exactly once: ${item.name}`);
    }
  }
  await nav('Giỏ hàng').click();
  await page.waitForURL(webUrl + '/cart');
  await cartHeading.waitFor();
  const cart = await readCart(page);
  const cartTotalText = await page.getByText(/^Tổng (tạm tính|cộng):/).allTextContents();
  await check('CP05', 'Dòng giỏ, đơn giá, số lượng, thành tiền và tổng tạm tính', 'FR-07',
    { lines: rows.length, units, rows, subtotal },
    { lines: cart.length, units: cart.reduce((sum, row) => sum + row.quantity, 0), rows: cart,
      subtotal: money(cartTotalText.join(' ')) });

  await button('Tiến hành thanh toán').click();
  await title('Xác Nhận Đơn Hàng').waitFor();
  const checkoutRows = await page.locator('main ul li').allTextContents();
  const payable = page.getByText(/^Tổng thanh toán:/);
  await check('CP06', 'Checkout khớp giỏ hàng và tổng tiền', 'FR-08',
    { path: '/checkout', rows: rows.map(({ name, quantity, lineTotal }) => ({ name, quantity, lineTotal })),
      inputTotal: subtotal, payable: subtotal },
    { path: pathOf(page.url()), rows: checkoutRows.map((text) => {
      const [name, quantity, lineTotal] = text.split(/ x | — /);
      return { name, quantity: Number(quantity), lineTotal: money(lineTotal ?? '') };
    }), inputTotal: Number(await totalField.inputValue()), payable: money(await payable.innerText()) });

  const amountCase = id === 'edited-total';
  const editable = await totalField.isEditable();
  if (!amountCase) {
    await check('CP07', 'Ô tổng tiền phải khóa chỉnh sửa', 'FR-08', { editable: false, total: subtotal },
      { editable, total: Number(await totalField.inputValue()) }, { soft: true });
    await page.getByPlaceholder('Nhập mã giảm giá...').fill(coupon.code);
    const applied = await afterResponse(page, 'POST', '/api/apply-coupon', () => button('Áp dụng').click());
    await check('CP08', 'Backend áp dụng BIGBUY', 'FR-09', 200, applied.status());
    const discount = page.getByText(/^Tiết kiệm:/);
    await discount.waitFor();
    await check('CP09', 'Giảm 50.000 và cập nhật số tiền thanh toán', 'FR-09',
      { discount: coupon.discount, payable: coupon.payable },
      { discount: money(await discount.innerText()), payable: money(await payable.innerText()) });
  } else if (editable) {
    await totalField.fill(String(editedTotal));
    await check('CP07', 'Tiền đề của case thử sửa giá trên UI', 'FR-08', editedTotal,
      Number(await totalField.inputValue()), { category: 'SCRIPT' });
  }

  const checkout = await afterResponse(page, 'POST', '/api/checkout', () => button('Xác Nhận Thanh Toán').click());
  const checkoutStatus = checkout.status();
  const checkoutData = await checkout.json();
  const orderId = checkoutData.orderId ?? null;
  log('api', { method: 'POST', path: '/api/checkout', status: checkoutStatus, orderId });
  const rejected = amountCase && editable && checkoutStatus >= 400 && checkoutStatus < 500;
  if (!rejected) {
    await check('CP10', 'Checkout trả mã đơn đang kiểm thử', 'FR-08',
      { ok: true, validOrderId: true },
      { ok: checkout.ok(), validOrderId: Number.isSafeInteger(orderId) && orderId > 0 });
    await title('Thanh toán thành công!').waitFor();
    await check('CP11', 'Thông báo thanh toán thành công', 'FR-08', true,
      await title('Thanh toán thành công!').isVisible());
  }

  const ordersResponse = await afterResponse(page, 'GET', '/api/orders/my-orders', () => nav('Chào, ' + account.name).click());
  await title('Lịch sử đơn hàng').waitFor();
  const orders = await ordersResponse.json();
  if (rejected) {
    await check('CP12', 'Backend từ chối tổng sửa và không tạo đơn mới', 'FR-08',
      { path: '/profile', showError: true, ordersStatus: 200, orders: 0 },
      { path: pathOf(page.url()), showError: dialogMessages.length > 0,
        ordersStatus: ordersResponse.status(), orders: orders.length });
    return;
  }

  const saved = orders.find((entry) => entry.id === orderId);
  const orderRow = page.locator('tbody tr').filter({ has: page.getByRole('cell', { name: '#' + orderId, exact: true }) });
  if (saved) await orderRow.waitFor();
  const cells = await orderRow.getByRole('cell').allTextContents();
  const expectedAmount = amountCase ? subtotal : coupon.payable;
  await check('CP12', amountCase ? 'Đơn lưu phải dùng tổng tính từ giỏ' : 'Đơn vừa tạo trong Profile',
    amountCase ? 'FR-08' : 'FR-08 / FR-10',
    { path: '/profile', orderId, uiTotal: expectedAmount, uiStatus: order.statusLabel,
      apiTotal: expectedAmount, apiStatus: order.status },
    { path: pathOf(page.url()), orderId: cells[0] ? Number(cells[0].slice(1)) : null,
      uiTotal: money(cells[2] ?? ''), uiStatus: cells[3]?.trim() ?? null,
      apiTotal: saved?.total_amount ?? null, apiStatus: saved?.status ?? null });

  if (!amountCase) {
    await nav('Giỏ hàng').click();
    await page.waitForURL(webUrl + '/cart');
    await cartHeading.waitFor();
    const remaining = await readCart(page);
    await check('CP13', 'Giỏ phải trống sau thanh toán qua điều hướng SPA', 'FR-08',
      { empty: true, rows: 0, units: 0 },
      { empty: await title('Giỏ hàng của bạn đang trống').isVisible(),
        rows: remaining.length, units: remaining.reduce((sum, row) => sum + row.quantity, 0) });
  }
}

export async function runCheckout({ tool, open, defaultOutput }) {
  const ids = process.argv.length === 2 ? ['bigbuy', 'edited-total'] : process.argv.slice(2);
  if (ids.some((id) => !['bigbuy', 'edited-total'].includes(id)) || new Set(ids).size !== ids.length) {
    throw new Error('Pass bigbuy or edited-total, or omit arguments to run both.');
  }
  const mode = process.env.CHECKOUT_INTERACTION ?? 'ai';
  if (!['ai', 'replay'].includes(mode)) throw new Error('CHECKOUT_INTERACTION must be ai or replay.');
  const started = new Date().toISOString();
  const output = resolve(process.env.CHECKOUT_OUTPUT ?? join(defaultOutput, started.replace(/[:.]/g, '-')));
  await mkdir(output, { recursive: true });
  const report = { tool, mode, started, cases: [] };
  const logLine = (line) => {
    console.log(line);
    appendFileSync(join(output, 'run.log'), line + '\n');
  };
  logLine(`${tool} | ${mode} | ${started}`);
  try {
    await withDemo(output, products, async (freshBackend) => {
      for (const id of ids) {
        const entry = { id, steps: [], events: [] };
        const caseDir = join(output, id);
        const log = (kind, data) => {
          entry.events.push({ time: new Date().toISOString(), kind, data });
          logLine(`[${id}] ${kind} ${JSON.stringify(data)}`);
        };
        report.cases.push(entry);
        try {
          await mkdir(caseDir);
          await freshBackend(caseDir, async () => {
            log('setup', 'Backend đã seed. Browser profile mới.');
            const session = await open({ mode, id, output, caseDir });
            const { page, addProduct, record = async () => {} } = session;
            let stopRecording;
            try {
              if (process.env.CHECKOUT_RECORD === '1') stopRecording = await recordBrowser(page, caseDir);
              const check = async (checkpoint, title, requirement, expected, actual, options = {}) => {
                const pass = isDeepStrictEqual(expected, actual);
                const category = options.category ?? 'AUT';
                const status = pass ? 'PASS' : category === 'AUT' ? 'FAIL' : 'ERROR';
                const image = checkpoint + '.png';
                const step = { id: checkpoint, title, requirement, status, expected, actual };
                if (!pass) step.category = category;
                entry.steps.push(step);
                log('checkpoint', step);
                await page.screenshot({ path: join(caseDir, image) });
                step.image = image;
                await record(`${checkpoint} ${status} · ${title}`);
                if (!pass && !options.soft) throw new CheckpointFailed(title);
              };
              await runCase({ id, page, addProduct, record, check, log });
            } catch (error) {
              if (!(error instanceof CheckpointFailed)) {
                await page.screenshot({ path: join(caseDir, 'error.png'), timeout: 3000 }).catch(() => {});
              }
              throw error;
            } finally {
              try {
                await stopRecording?.();
              } finally {
                await session.close();
              }
            }
          });
        } catch (error) {
          if (!(error instanceof CheckpointFailed)) {
            const step = { id: 'RUN', title: 'Thực thi kịch bản', status: 'ERROR', category: 'SCRIPT / MÔI TRƯỜNG',
              expected: 'Case chạy tới checkpoint', actual: error.message };
            entry.steps.push(step);
            log('error', step);
          }
        }
        entry.status = entry.steps.some((step) => step.status === 'ERROR') ? 'ERROR'
          : entry.steps.some((step) => step.status === 'FAIL') ? 'FAIL' : 'PASS';
        logLine(`[${id}] ${entry.status}`);
      }
    });
  } catch (error) {
    report.error = error.message;
    logLine(`[MÔI TRƯỜNG] ERROR ${error.message}`);
  }
  await saveReport(output, report);
  logLine(`Report: ${join(output, 'report.html')}`);
  process.exitCode = report.error || report.cases.some((item) => item.status === 'ERROR') ? 2
    : report.cases.some((item) => item.status === 'FAIL') ? 1 : 0;
}
