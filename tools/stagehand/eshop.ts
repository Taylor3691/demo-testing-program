import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { localBrowser, Stagehand, type Page } from "@browserbasehq/stagehand";
import { z } from "zod/v4";
import { generateWithDeepSeek } from "./index.ts";

const mode = process.argv[2] ?? "pass";
if (!["flow", "pass", "fail", "data"].includes(mode)) {
  throw new Error("Usage: node eshop.ts flow|pass|fail|data");
}
const baseUrl = "http://localhost:5173";
const errorText = "Đăng nhập thất bại. Vui lòng kiểm tra lại.";
const products = ["iPhone 15 Pro Max", "Samsung Galaxy S24 Ultra", "MacBook Pro M3"];
const expectedTotal = mode === "fail" ? 999_000_000 : 103_000_000;
const runId = new Date().toISOString().replace(/[:.]/g, "-");
const output = new URL(`stagehand_run/${runId}-${mode}/`, import.meta.url);

const loginSchema = z.object({
  id: z.string().regex(/^[\w-]+$/),
  email: z.string(),
  password: z.string(),
  expected: z.enum(["success", "error", "required-email"]),
});
type LoginRow = z.infer<typeof loginSchema>;
type Result = {
  id: string;
  expected: string;
  status: "PASS" | "FAIL" | "COMPLETED";
  steps: string[];
  actual?: unknown;
  actualUrl?: string;
  error?: string;
  screenshots: string[];
  durationSeconds?: number;
};
const rows: LoginRow[] = mode === "data"
  ? z.array(loginSchema).min(1).parse(JSON.parse(await readFile(new URL("data/login-data.json", import.meta.url), "utf8")))
  : [{ id: `eshop-${mode}`, email: "test@eshop.com", password: "Test1234!", expected: "success" }];
assert.equal(new Set(rows.map((row) => row.id)).size, rows.length, "Data IDs must be unique");
await mkdir(output, { recursive: true });
const results: Result[] = [];

function escapeHtml(value: unknown) {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);
}

async function saveReport() {
  await writeFile(new URL("summary.json", output), JSON.stringify(results, null, 2));
  const cards = results.map((result) => `
    <article><h2>${escapeHtml(result.id)} — ${result.status}</h2>
    <p>Expected: ${escapeHtml(result.expected)} | URL: ${escapeHtml(result.actualUrl ?? "")}</p>
    <ol>${result.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
    <h3>Actual</h3><pre>${escapeHtml(JSON.stringify(result.actual ?? null, null, 2))}</pre>
    ${result.error ? `<h3>Error</h3><pre>${escapeHtml(result.error)}</pre>` : ""}
    ${result.screenshots.map((name) => `<figure><figcaption>${escapeHtml(name)}</figcaption><img src="${name}" alt="Final state for ${escapeHtml(result.id)}"></figure>`).join("")}
    </article>`).join("\n");
  await writeFile(new URL("report.html", output), `<!doctype html><html lang="vi"><meta charset="utf-8">
    <title>Stagehand EShop — ${mode}</title><style>body{font:18px/1.6 system-ui;max-width:1100px;margin:40px auto;padding:0 24px;background:#f8fafc;color:#172033}article{background:white;border:1px solid #ccd5e0;border-radius:12px;padding:24px;margin:24px 0}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#eef2f6;padding:16px}img{max-width:100%;border:1px solid #ccd5e0}figure{margin:20px 0}</style>
    <h1>Stagehand EShop — ${mode}</h1><p>Custom demo runner report • ${runId}</p>${cards}</html>`);
}

async function runRow(row: LoginRow) {
  const started = Date.now();
  const result: Result = {
    id: row.id,
    expected: mode === "data" ? row.expected : mode === "flow" ? "Complete shopping flow" : `Cart total = ${expectedTotal} VND`,
    status: mode === "flow" ? "COMPLETED" : "PASS",
    steps: [],
    screenshots: [],
  };
  let browser: Awaited<ReturnType<typeof localBrowser.launch>> | undefined;
  let stagehand: Stagehand | undefined;
  let page: Page | undefined;
  const step = (message: string) => {
    result.steps.push(message);
    console.log(`[${row.id}] ${message}`);
  };
  const screenshot = async (suffix: string) => {
    const name = `${row.id}-${suffix}.png`;
    await writeFile(new URL(name, output), await page!.screenshot({ fullPage: true }));
    result.screenshots.push(name);
  };
  try {
    // A separate browser profile per row isolates cookies, localStorage and React state.
    browser = await localBrowser.launch({ headless: process.env.HEADLESS === "true", viewport: { width: 1280, height: 800 } });
    stagehand = await Stagehand.create({ browser, model: { generate: generateWithDeepSeek } });
    const pages = await browser.context.pages();
    page = pages[0] ?? await browser.context.newPage();
    const act = async (instruction: string) => {
      const response = await stagehand!.act(instruction, { page, timeout: 60_000 });
      assert(response.data.success, response.data.message);
    };
    await page.goto(`${baseUrl}/login`);
    await page.waitForSelector('form button[type="submit"]', { timeout: 15_000 });
    const form = await page.evaluate(() => ({
      url: location.pathname,
      inputs: document.querySelectorAll("form input").length,
      enabled: !(document.querySelector('form button[type="submit"]') as HTMLButtonElement).disabled,
    }));
    assert.equal(form.url, "/login");
    assert.equal(form.inputs, 2);
    assert(form.enabled, "Sign In must be enabled");
    step("CP01 PASS: Login form visible, Sign In enabled, URL /login");
    if (row.email) await act(`Fill the Username input field with exactly ${JSON.stringify(row.email)}. Do not submit the form.`);
    if (row.password) await act(`Fill the Mật khẩu password input field with exactly ${JSON.stringify(row.password)}. Do not submit the form.`);
    await act("Click the Sign In button.");

    if (mode === "data" && row.expected === "required-email") {
      const missing = await page.evaluate(() => (document.querySelector("form input") as HTMLInputElement).validity.valueMissing);
      assert(missing, "Username must fail the required validation");
      assert.equal(new URL(await page.url()).pathname, "/login");
      result.actual = { usernameMissing: missing };
      step("PASS: Empty Username blocked by required validation; URL /login");
    } else if (mode === "data" && row.expected === "error") {
      await page.waitForFunction((text) => document.body.innerText.includes(text), errorText, { timeout: 15_000 });
      const extracted = await stagehand.extract(
        "Read the visible login error message exactly as displayed, without translating it.",
        z.object({ error: z.string() }),
        { page },
      );
      result.actual = extracted.data;
      assert.equal(extracted.data.error.trim(), errorText);
      assert.equal(new URL(await page.url()).pathname, "/login");
      step("PASS: Expected login error displayed; URL /login");
    } else {
      await page.waitForFunction(() => location.pathname === "/" && !!document.querySelector('header a[href="/profile"]'), undefined, { timeout: 15_000 });
      const extracted = await stagehand.extract(
        "Read the user greeting in the top navigation exactly as displayed, and whether the Thoát logout button is visible.",
        z.object({ greeting: z.string(), logoutVisible: z.boolean() }),
        { page },
      );
      result.actual = extracted.data;
      assert(extracted.data.greeting.includes("Test User"), "Expected greeting for Test User");
      assert(extracted.data.logoutVisible, "Expected Thoát button");
      assert.equal(await page.evaluate(() => !!document.querySelector('header a[href="/login"]')), false);
      step("CP02 PASS: Test User logged in, Thoát visible, URL /");

      if (mode !== "data") {
        await page.waitForFunction(() => document.querySelectorAll("h2").length >= 3, undefined, { timeout: 15_000 });
        for (const product of products) {
          await act(`Click the Thêm vào giỏ button on the product card named ${JSON.stringify(product)} exactly once.`);
          step(`Added: ${product}`);
        }
        await act("Click the Giỏ hàng link in the top navigation.");
        await page.waitForSelector("table tbody tr", { timeout: 15_000 });
        await screenshot("cart");
        if (mode !== "flow") {
          const cart = await stagehand.extract(
            "Read all product names in the cart table and the displayed Tổng tạm tính amount. Return the total as a whole number of Vietnamese dong, removing thousands separators. Read the page only; do not calculate a different total.",
            z.object({ products: z.array(z.string()), total: z.number().int() }),
            { page },
          );
          result.actual = cart.data;
          console.log(`Expected total: ${expectedTotal}; Actual total: ${cart.data.total}`);
          assert.deepEqual([...cart.data.products].sort(), [...products].sort(), "Cart must contain exactly the three selected products");
          // CHECKPOINT: compare the amount extracted from the page with the expected amount.
          assert.equal(cart.data.total, expectedTotal, `Cart total mismatch: expected ${expectedTotal}, actual ${cart.data.total}`);
          step(`CP03 PASS: Three products, total ${expectedTotal} VND`);
        } else {
          step("Shopping actions completed; cart screenshot saved");
        }
        await act("Click the Thoát logout button in the top navigation.");
        await page.waitForSelector('header a[href="/login"]', { timeout: 15_000 });
        await act("Click the Đăng nhập link in the top navigation.");
        await page.waitForSelector('form button[type="submit"]', { timeout: 15_000 });
        assert.equal(new URL(await page.url()).pathname, "/login");
        step("CP04 PASS: Logged out; login form displayed");
      }
    }
  } catch (error) {
    result.status = "FAIL";
    result.error = error instanceof Error ? error.message : String(error);
    console.error(`[${row.id}] FAIL: ${result.error}`);
  } finally {
    if (page) {
      result.actualUrl = await page.url().catch(() => "unavailable");
      await screenshot("final").catch((error) => console.error("Screenshot unavailable:", error.message));
    }
    await stagehand?.close().catch((error) => console.error("Stagehand cleanup:", error.message));
    await browser?.close().catch((error) => console.error("Browser cleanup:", error.message));
  }
  result.durationSeconds = Math.round((Date.now() - started) / 10) / 100;
  results.push(result);
  await saveReport();
}

for (const row of rows) await runRow(row);
console.table(results.map(({ id, expected, status, actualUrl }) => ({ id, expected, status, actualUrl })));
console.log(`Report: ${fileURLToPath(new URL("report.html", output))}`);
console.log(`Summary and screenshots: ${fileURLToPath(output)}`);
if (results.some((result) => result.status === "FAIL")) process.exitCode = 1;
