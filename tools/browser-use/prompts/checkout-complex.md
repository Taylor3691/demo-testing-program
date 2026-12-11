# Live Browser Use checkout demo

Run the two data-driven checkout cases against the dedicated local EShop demo at `http://localhost:5173`. Read `tools/browser-use/test-cases/complex/end-to-end-checkout/README.md` first. Use the test account documented in `eshop-sut/README.md` and the dedicated demo Chrome tab. The operator starts a fresh `complex-checkout` session and resets the demo backend before the run. Keep that backend running throughout both cases.

Use the Browser Use skill and call the installed `browser-use` CLI in small steps. Inspect the current page, choose a control, act through the UI, and explain the observed result briefly in Vietnamese. The checkout helper reads browser state and computes comparisons. The agent chooses the actions and their timing.

In each fresh PowerShell call, load the session and keep the CLI output in `cli.log`:

```powershell
. ./tools/browser-use/setup/use-session.ps1
@'
print(page_info())
'@ | browser-use 2>&1 | Tee-Object -FilePath (Join-Path $env:ESHOP_EVIDENCE_DIR 'cli.log') -Append
```

Inspect `current_tab()` and `list_tabs()` before attaching or opening a tab. Reuse the dedicated EShop tab for the demo, or create one tab at `/login`. Start a native action recording before the first test action and save the exact path returned by `start_recording()` in `recording.json`. Use the evidence folder name as part of the recording name. Keep the CLI on that tab throughout each case.

## Bind the dataset

Use this binding from the repository root in the CLI snippets that need the dataset or assertions. Select the current row by its ID. Save a byte-for-byte copy of the dataset as `dataset.json` in the evidence directory at the start of the run.

```python
from pathlib import Path
from runpy import run_path

scenario = Path('tools/browser-use/test-cases/complex/end-to-end-checkout')
checks = run_path(str(scenario / 'tests/checkout_checks.py'))
data = checks['load_checkout_data']()
case = next(row for row in data['cases'] if row['id'] == 'checkout-bigbuy')
expected = checks['checkout_expected'](data, case)
observe = checks['observe_checkout']
```

Use `demo_assert_equal(label, observe(js, stage), expected[stage], scenario=case['id'])`. The helper records every comparison and captures a screenshot on failure. Catch `AssertionError` from the `total_read_only` comparison so the failed result stays in the report and the checkout can proceed. Stop a case if a prerequisite for safe completion fails. Continue the other independent case when the application state permits it.

## Run both rows in file order

1. **FR-02 · Login** (`login`). Sign out through **Thoát** if the tab is already signed in, then load `/login` to start with a fresh cart. Use the EShop test account. Inspect the visible **Username** and **Mật khẩu** labels to choose the inputs. Submit once and wait for the home page or a login error. Compare the current path and authenticated greeting.
2. **FR-07 · Cart contents** (`cart`). Wait for both dataset product cards. Bind each product name to its card and click its **Thêm vào giỏ** control the number of times specified by `quantity`. Click the navigation **Giỏ hàng** link. Compare the cart path, row count, product names, unit prices, quantities, line totals, and subtotal. Save a cart screenshot.
3. **FR-08 · Checkout summary** (`checkout`). Click **Tiến hành thanh toán**, wait for the checkout view, and compare its path, heading, item list, and total. **FR-08 · Total is read-only** (`total_read_only`) is a separate soft assertion. Read the DOM property, save the failure screenshot if it differs, and leave the cart-derived amount in place.
4. **FR-09 · Coupon** (`coupon`). If the row provides a coupon, enter its code, click **Áp dụng** once, wait for the result, and compare savings and amount due. Capture the result. For the row with `coupon_code: null`, continue with the cart subtotal and skip the coupon assertion.
5. **FR-08 · Payment confirmation** (`confirmation`). Before pressing **Xác Nhận Thanh Toán**, enable CDP `Network` and clear old events with `drain_events()`. Click once and observe the success screen. Compare the heading. Find the `Network.requestWillBeSent` event for the browser's `POST http://localhost:3000/api/checkout` and read the response with `cdp('Network.getResponseBody', requestId=request_id)`. Keep only `orderId` from the response in `<case-id>-order.json`. Use the observed result and CLI log if the request fails or the ID is unavailable. Leave the network request to the storefront UI.
6. **FR-08 · Saved order** (`saved_order`). Click the authenticated greeting. Wait for the row whose displayed order ID matches the response, then pass the ID as the third argument to `observe(js, 'saved_order', order_id)`. Compare both the saved total and status on that row. Save a profile screenshot.
7. **FR-08 · Cart cleared** (`empty_cart`). When `verify_empty_cart` is true, click the header **Giỏ hàng** link in the same tab using the application's navigation. Preserve its state through this check. Assert the heading and row count, then save a cart screenshot.

Before the second row, reset only the browser state as in step 1. The no-coupon case inspects the field and completes a standard checkout at the cart-derived total.

## Close the run

Check `checkpoints.json` against the listed stages. A complete run has eight comparison rows for `checkout-bigbuy` and six for `checkout-no-coupon`. Record missing stages and their blockers in the CLI log or final summary so a partial run is easy to identify. Generate `report.html` with `demo_report()` whenever comparisons exist. Stop the native recording and keep the path originally captured in `recording.json`.

Finish in Vietnamese with observed passing and failing checkpoints and the report path. Explain a business-rule mismatch using its expected value, actual value, and screenshot. Report a missing control, timeout, session problem, or spent coupon with the evidence from that step.
