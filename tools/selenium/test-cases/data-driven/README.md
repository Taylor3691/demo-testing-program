# Selenium data-driven login demo

Run one browser login flow against five rows in an external CSV file. Selenium
WebDriver controls Chrome, pytest creates a separate test for each row, and
pytest-html produces the report. This is a Python demo, separate from the
Selenium IDE recording. The saved `.side` project is not required here.

Video: [Selenium data-driven testing](https://youtu.be/GKmPMkZSmpM).

## Dataset and binding

Open [`../../test-data/login-cases.csv`](../../test-data/login-cases.csv) alongside
[`test_login_csv.py`](test_login_csv.py).

| Case | Input category | Correct application behavior |
| --- | --- | --- |
| `valid_login` | Correct email and password | Home page, user greeting, authenticated session |
| `wrong_password` | Registered email, wrong password | Login error, remain logged out |
| `unknown_user` | Unregistered email | Same login error, remain logged out |
| `empty_username` | Empty email boundary | Native required-field validation blocks submission |
| `empty_password` | Empty password boundary | Native required-field validation blocks submission |

The checked-in CSV deliberately sets `wrong_password.expected_outcome` to
`authenticated` to demonstrate a failed assertion. The app should reject that
login, so the default run should report **4 passed, 1 failed**. This intentional
expectation mismatch is not evidence of an application defect.

`pytest_generate_tests` reads the CSV with `csv.DictReader` and calls
`metafunc.parametrize("case", cases, ids=ids)`. This makes each CSV row a separate
test with its `case_id` in the report. Inside `test_login_from_csv`:

| CSV column | Binding in the test |
| --- | --- |
| `email` | Username input; `{demo_email}` resolves to the run's demo account |
| `password` | Password input; empty cells stay empty |
| `expected_outcome` | Compared with the observed authentication/error/validation state |
| `expected_path` | Compared with the actual URL path |
| `expected_text` | Compared with the displayed greeting or error text |

A session fixture registers one uniquely named **Selenium DDT User** through
`POST /api/register` before testing. Its password is `Test1234!`. `{demo_email}`
and `{run_id}` in the CSV are replaced at runtime. A new account prevents failed
login counters and locks from affecting later runs, including a single-case run.
The account remains in the demo database; no existing accounts are modified.
Browser login, input validation, and outcome checks all happen through Selenium.
Each row gets a fresh Chrome session.

## Setup

Run all commands below from the repository root. You need Python 3.10+, Chrome,
Node.js compatible with the app, and running EShop backend/frontend servers.
This demo was verified with Python 3.15 on Windows. Selenium Manager resolves
ChromeDriver automatically; the first run may need internet access.

```powershell
python -m venv tools/selenium/.venv
.\tools\selenium\.venv\Scripts\python.exe -m pip install -r tools/selenium/setup/requirements.txt
```

You can skip these two commands on the current machine: this environment has
already been prepared here. Do run them when reproducing on another machine.

If EShop is not running, use two terminals:

```powershell
cd eshop-sut/backend
npm install
node server.js
```

```powershell
cd eshop-sut/frontend-web
npm install
npm run dev
```

Starting this backend rebuilds and seeds its demo database. Do not restart it
between CSV rows. Keep both servers running throughout the demonstration.

## Run and inspect results

```powershell
powershell -NoProfile -File tools/selenium/test-run/data-driven.ps1
```

Chrome opens once per row, with a one-second pause after each input and result so
viewers can follow the run. Explicit waits handle application readiness; these
pauses only slow down the presentation. Do not interact with the automated
browser. Expected summary: **4 passed, 1 failed**, with exit code 1 because of
the deliberately incorrect expectation described above.

The terminal prints the report path. Each run has its own directory:

```text
tools/selenium/test-summary/data-driven/<timestamp>/
  report.html       # One result per CSV row; open in your browser
  results.xml       # JUnit results for sharing or CI
  *.png             # Screenshots for failed test calls, if any
```

Screenshots are also embedded in the self-contained HTML report. Generated
reports and the local Python environment are ignored by Git. Copy the desired
report into your submission materials separately.

For faster verification without a visible browser:

```powershell
powershell -NoProfile -File tools/selenium/test-run/data-driven.ps1 -Headless -StepDelay 0
```

If Vite uses a different port:

```powershell
powershell -NoProfile -File tools/selenium/test-run/data-driven.ps1 -BaseUrl http://localhost:5175
```

Use `-ApiUrl` only if the frontend is also configured to call that backend;
the current frontend calls port 3000. Use `-DataFile path/to/cases.csv` to load
another CSV with the same columns.

To show an all-passing run, copy the dataset and change only `wrong_password`'s
`expected_outcome` from `authenticated` to `rejected`. Run with `-DataFile`
pointing at the copy; expect **5 passed** and exit code 0. Keep the original CSV
to demonstrate **4 passed, 1 failed** and the automatically saved screenshot.
A wrong password is a **passing negative test** when rejection is expected;
red/failed means the observed result differs from the dataset's expectation.

## What to record

1. Use light theme, zoom 125-150%, and capture at least 1920x1080.
2. Show the five CSV rows and explain valid/invalid input groups and empty-field
   boundaries.
3. Show `pytest_generate_tests` and the input/expectation bindings in
   `test_login_from_csv`. There is one test flow, not five copies.
4. Run the headed command and let all five rows complete.
5. Open `report.html`, show the deliberate `wrong_password` failure, its log and
   screenshot. Use the corrected copy to explain why negative login cases can pass.

Suggested Vietnamese narration:

> Mình lưu dữ liệu đầu vào và kết quả mong đợi trong file CSV. Mỗi dòng là một
> trường hợp kiểm thử. Pytest đọc từng dòng và truyền vào cùng một hàm test;
> Selenium điền email, mật khẩu và bấm đăng nhập. Với mật khẩu sai, ứng dụng phải
> từ chối đăng nhập. Trong file hiện tại, mình cố tình đặt expected là đăng nhập
> thành công để minh họa một trường hợp Failed. Khi sửa expected thành rejected,
> trường hợp này sẽ Passed nếu ứng dụng từ chối đúng. Báo cáo cho biết kết quả riêng của từng dòng dữ
> liệu, giúp mình thêm trường hợp mới mà không cần sao chép mã kiểm thử.

## References

- [pytest parametrization](https://docs.pytest.org/en/stable/how-to/parametrize.html)
- [Selenium expected conditions](https://www.selenium.dev/documentation/webdriver/support_features/expected_conditions/)
- [pytest-html reports and screenshots](https://pytest-html.readthedocs.io/en/latest/user_guide.html)
