# Browser Use complex checkout demo

Run two data-driven checkout cases with checkpoints from login through the saved order. Paste a testing prompt into Codex or Claude. The agent reads the dataset, inspects the page, and chooses actions through Browser Use CLI. Python supplies the explicit assertions and HTML report. This demo combines **Data-Driven Testing** and **Checkpoints / Assertions**.

- Load the products, coupon options, and expected texts from [checkout-cases.json](data/checkout-cases.json).
- Use the [checkout helpers](tests/checkout_checks.py) to calculate expected totals and read actual values from the browser.
- Paste the [agent prompt](../../../prompts/checkout-complex.md) when you are ready to run.
- If you have the local Vietnamese recording script (`recording-script.md`), use it for the nine-minute submission and the shorter classroom cut.

## Prepare and run

1. Start EShop with Node.js 24.x. Use a dedicated demo backend at `http://localhost:3000` and the web frontend at `http://localhost:5173`. Restart the demo backend before each complete run so the seed account has an unused BIGBUY coupon. Startup reseeds its database. [EShop setup](../../../../../eshop-sut/setup_guide.md)
2. Install the Browser Use CLI and Chrome if needed. Use the Python-on-stdin CLI from the existing Browser Use demos. [Browser Use setup](../../basic-test/README.md#prepare-once)
3. At the repository root, start a fresh evidence session in the dedicated Chrome profile.

   ```powershell
   powershell -NoProfile -File tools/browser-use/setup/start-session.ps1 -Demo complex-checkout -NewSession
   ```

4. Begin your screen recording and paste the agent prompt. The agent runs `checkout-bigbuy` first and `checkout-no-coupon` second. Keep the backend running throughout both. Between cases, the agent signs out through the dedicated tab and loads `/login` in that tab to clear the cart in browser memory.
5. Open `report.html` in the evidence folder printed by the setup command. Compare each actual result with its expected result and inspect the linked failure screenshots and `cli.log`.

## Acceptance checks

| Requirement | Checkpoint | Expected |
| --- | --- | --- |
| FR-02 | Sign in with the [EShop test account](../../../../../eshop-sut/README.md#1-tổng-quan-hệ-thống) | `/` and `Chào, Test User` |
| FR-07 | Add the two products once each and open the cart | Two rows, quantity 1 each, correct unit prices and line totals, subtotal `10000000` VND |
| FR-08 | Open checkout and compare its contents | `/checkout`, `Xác Nhận Đơn Hàng`, matching items, and `10000000` VND in the total field |
| FR-08 | Inspect the total field in both cases | `readOnly` equals `true`. A mismatch is recorded as a soft failure. |
| FR-09 | Apply BIGBUY in `checkout-bigbuy` | Discount `50000` VND and amount due `9950000` VND |
| FR-08 | Complete each checkout and match the response order ID in the profile | `Thanh toán thành công!`, `Chờ xác nhận`, and saved total `9950000` VND with BIGBUY or `10000000` VND without a coupon |
| FR-08 | In `checkout-bigbuy`, click the cart link after payment in the same tab | `Giỏ hàng của bạn đang trống` and zero product rows |

Coverage of the independent FR-08 case is limited to field editability and the saved total for a standard no-coupon purchase. On the current build, the editable total and retained cart can produce genuine FR-08 failures. Use the observed results in the submission. [EShop requirements](../../../../../eshop-sut/README.md#fr-08-thanh-toán-checkout)

## Evidence and video

Each run writes to `tools/browser-use/test-summary/complex-checkout/agent-<timestamp>/`.

| File | What to show |
| --- | --- |
| `dataset.json` | Exact inputs and expectations used in the run |
| `checkpoints.json` and `report.html` | Per-checkpoint expected, actual, and status |
| `cli.log` | Agent's Browser Use observations and incomplete steps, if any |
| `*-order.json` and `*.png` | IDs from the checkout responses, matching profile rows, and failure evidence |
| `recording.json` | Path to the native action trace for this run |

Keep the screenshots beside `report.html` so its links work. [Watch the Browser Use end-to-end checkout demo](https://youtu.be/80DbCZ3ZG94).
