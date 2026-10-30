# Selenium checkpoints and assertions demo

Selenium WebDriver performs the actions and Python assertions check the expected
results. Pytest reports which test failed; pytest-html shows the report and a
screenshot captured by our shared failure hook. This demo uses the same Python
environment as the data-driven scenario and does not require Selenium IDE.

Video: [Selenium checkpoints/assertions](https://youtu.be/Fvep0A5g69U).

## Checkpoints

Open [`test_assertions.py`](test_assertions.py) to show these explicit checks:

| Test | Checkpoints |
| --- | --- |
| `test_login_page_checkpoints` | URL is `/login`; title is `frontend-web`; inputs are visible and enabled; Sign In is enabled; error and logout button are absent |
| `test_invalid_login_checkpoints` | Wrong password shows the exact error text; URL stays `/login`; Sign In remains enabled; logout is absent; no authentication token is saved |
| `test_successful_login_checkpoints` | Correct password navigates to `/`; the greeting matches the account name; logout is visible and enabled; login link and form are absent; a token is saved |

The actual EShop login error is:

```text
Đăng nhập thất bại. Vui lòng kiểm tra lại.
```

EShop currently uses the generic document title `frontend-web`; this assertion
demonstrates checking the current title, not a requirement for a descriptive
business title. This app's successful login route is `/`, not SauceDemo's
`/inventory.html`. The login button is enabled even when inputs are empty, so we
check its enabled state; we do not alter the DOM to invent a disabled state.
UI elements described as absent are checked for absence, rather than claiming
they are present but hidden.

`WebDriverWait` waits for the page, error element, and successful navigation.
The `assert` statements then compare actual values with expected ones. A wait
timeout can also fail the test if the expected page state never appears.

## Setup and run

Run commands from the repository root. Keep the existing EShop backend on port
3000 and frontend on port 5173 running. Do not restart the backend between tests:
its startup code rebuilds and seeds the demo database.

If the Selenium Python environment has not been prepared on this machine:

```powershell
python -m venv tools/selenium/.venv
.\tools\selenium\.venv\Scripts\python.exe -m pip install -r tools/selenium/setup/requirements.txt
```

You need Python 3.10+ and Chrome. Selenium Manager resolves the ChromeDriver
version; initial setup may require internet access. A session fixture registers
a unique `Selenium Assertions User` through the API. Login and all checkpoints
then run through the browser. Each test gets a fresh Chrome session. The demo
account stays in the local demo database and existing accounts are left alone.

Run the passing demonstration:

```powershell
powershell -NoProfile -File tools/selenium/test-run/assertions.ps1
```

Expected result: **3 passed**, exit code **0**.

Run the same tests with one deliberately wrong expectation:

```powershell
powershell -NoProfile -File tools/selenium/test-run/assertions.ps1 -DemoFail
```

Expected result: **2 passed, 1 failed**, exit code **1**. The invalid-login test
expects `This text is intentionally wrong` instead of the actual Vietnamese
error. The test inputs and application behavior stay the same. This failure is
an intentional expectation mismatch, not an application defect. It is a normal
failed assertion, not an `xfail` or a failure swallowed by the runner.

The default runner pauses one second at key steps for recording. `-StepDelay 2`
slows it further; these pauses are for presentation, not application readiness.
Use `-BaseUrl http://localhost:5175` if Vite uses another port. `-ApiUrl` changes
the registration endpoint only; the frontend must also point to that backend.

For quick verification:

```powershell
powershell -NoProfile -File tools/selenium/test-run/assertions.ps1 -Headless -StepDelay 0
powershell -NoProfile -File tools/selenium/test-run/assertions.ps1 -DemoFail -Headless -StepDelay 0
```

## Reports and failure evidence

The runner prints the HTML report path and keeps pass/fail runs in separate
timestamped folders:

```text
tools/selenium/test-summary/assertions/<timestamp>-pass/
  report.html
  results.xml
tools/selenium/test-summary/assertions/<timestamp>-fail/
  report.html
  results.xml
  test_invalid_login_checkpoints.png
```

Open each `report.html` in a browser. Expand the failed test to see expected vs
actual text, its source line, and the embedded screenshot. The PNG is also saved
beside the report. The shared hook in [`../conftest.py`](../conftest.py) captures
screenshots before the browser is closed when the test body fails. It does not
record video or capture browser-startup failures. Generated evidence is ignored
by Git; copy the desired files into your submission materials.

## Recording walkthrough

Use light theme, zoom 125-150%, and a recording resolution of at least 1080p.
Show the code at a readable font size and explain it in Vietnamese.

1. **Introduce the purpose.** Explain that successful clicks do not prove the
   result is correct. Show the login page and describe expected vs actual.
2. **Show the assertions.** In `test_assertions.py`, point to text comparisons,
   `is_displayed()`, `is_enabled()`, absence checks, and the URL/title assertions.
3. **Run the passing command.** Let Chrome complete the three tests without
   intervening. Show `3 passed` and open the `-pass/report.html` report.
4. **Show the changed expectation.** Open `basic-test/conftest.py` to show the
   normal `--expected-error` value. Then open `test-run/assertions.ps1` and point
   to the `DemoFail` option, which overrides only that expected string.
5. **Run with `-DemoFail`.** Show `2 passed, 1 failed`, then explain the exact
   error-text mismatch in the assertion log. Later tests still run, although
   assertions after a failure in the same test are not executed.
6. **Open the failure report and screenshot.** Identify the failed test, expected
   and actual values, and automatically saved evidence. Conclude with the
   maintenance tradeoff: explicit assertions are clear but must track the
   application's requirements and UI.

Suggested narration:

> Trong phần này, mình kiểm tra kết quả mong đợi thay vì chỉ chạy thao tác.
> Selenium lấy nội dung, trạng thái và URL từ trình duyệt; các câu lệnh assert
> so sánh chúng với giá trị expected. Đầu tiên, cả ba test đều Passed. Sau đó,
> mình chỉ thay đổi thông báo mong đợi bằng tùy chọn DemoFail. Ứng dụng vẫn xử
> lý như cũ, nhưng test Failed vì actual khác expected. Báo cáo hiển thị phép
> so sánh bị sai và ảnh chụp màn hình được lưu tự động để hỗ trợ phân tích.

## References

- [pytest assertions](https://docs.pytest.org/en/stable/how-to/assert.html)
- [Selenium expected conditions](https://www.selenium.dev/documentation/webdriver/support_features/expected_conditions/)
- [pytest-html reports](https://pytest-html.readthedocs.io/en/latest/user_guide.html)
