# Agent-driven data-driven testing with Browser Use CLI

Give the agent one CSV file and a test goal. It reads each row, maps the row's
values into the browser inputs, inspects the actual response, and records a
separate result for that row. Browser actions happen through small live CLI
calls, not a fixed script that executes the entire dataset.

Browser Use supplies browser control. CSV iteration/binding, assertions, and
reports come from the agent and our Python helpers. They are not built-in
Browser Use testing features. This uses the same local CLI and coding agent as
the checkpoints demo; the model belongs to the agent, not the CLI connection.

Video: [Browser Use data-driven testing](https://youtu.be/YqiCXjU28Lw).

## Data and binding

Open [`../../test-data/login-cases.csv`](../../test-data/login-cases.csv).

| Row | Input group | Expected result |
| --- | --- | --- |
| `valid_login` | Registered email and correct password | Authenticated, `/`, account greeting |
| `wrong_password` | Registered email and wrong password | Rejected, `/login`, exact login error |
| `unknown_user` | Unregistered email | Rejected, `/login`, same error |
| `empty_username` | Empty required-field boundary | Native email-required validation, `/login` |
| `empty_password` | Empty required-field boundary | Native password-required validation, `/login` |

The first three rows cover valid and invalid input groups. The last two cover
the empty/nonempty boundary for required fields; this is not an exhaustive
password-length or email-format boundary suite.

`demo_load_cases(path)` uses Python `csv.DictReader` to load and validate the
file. It does not execute browser actions. The agent reads one row at a time:

```python
email = case['email'].format(demo_email=account['email'], run_id=account['run_id'])
password = case['password']
expected = {
    'outcome': case['expected_outcome'],
    'path': case['expected_path'],
    'text': case['expected_text'],
}
```

`{demo_email}` refers to a uniquely registered demo-only account for this run.
`{run_id}` makes the unknown email unique too. Blank CSV cells stay blank.
The agent creates `Browser Use Data Demo` with password `Test1234!` through the
local registration API; account setup is the only API operation. All login
attempts and actual-state checks happen in the CLI-controlled browser.

A fresh account prevents previous failed attempts or lock state from affecting
the run. The account remains in the local demo database. Existing accounts and
application code are left alone.

## Run the demonstration

Keep EShop's backend on port 3000 and frontend on 5173 running. On this machine,
the CLI and skill are already installed. For another machine, see the
[CLI setup requirements](../basic-test/README.md#prepare-once).

Prepare visible Chrome from the repository root:

```powershell
powershell -NoProfile -File tools/browser-use/setup/start-session.ps1 -Demo data-driven
```

Start recording your agent chat and the dedicated Chrome window. Paste
[`../../prompts/data-driven.md`](../../prompts/data-driven.md), or use:

> Follow tools/browser-use/prompts/data-driven.md. Perform the CSV-driven EShop
> login tests live with Browser Use CLI. Read and bind each row, inspect browser
> evidence between actions, and report a separate result for every CSV row.

The prompt starts a new data-driven evidence session. Setup only prepares the
connection; no tests run until the agent acts. Each fresh agent shell loads
`setup/use-session.ps1`, then visibly pipes small Python snippets into the CLI:

```powershell
. ./tools/browser-use/setup/use-session.ps1
@'
print(page_info())
'@ | browser-use
```

The agent works through the rows without manual browser intervention, using
the same login goal and new inputs rather than copying five complete tests.
Before each row it inspects state, logs out via the UI when necessary, and
opens/reloads login to clear old input/error state. It chooses controls from
the current page and waits for actual responses.

For required-field rows, native HTML validation blocks form submission. The
agent observes `validity.valueMissing`, invalid/focus state and the validation
message. It checks that the URL remains `/login` and no token is saved. The
native message is retained in observation evidence but normalized to empty
`text` in the row comparison because its wording varies by browser language.

## One result per row

The agent derives an actual dictionary from browser evidence and compares it
with the CSV's expected dictionary:

```python
demo_assert_equal(case['case_id'], actual, expected, scenario='CSV row')
```

One dictionary comparison gives exactly one stored result for each row. All
three fields must match for Pass. Wrong-password and unknown-user rows are
passing negative tests when the application correctly rejects them.

The agent checks that all CSV row IDs appear once in `checkpoints.json` before
creating the report. Missing, duplicate, or unexecuted rows are not passes. A
row that cannot complete must be recorded as an error/failure, with its actual
details. The agent can continue independent later rows after preserving a
failure, but must not change expectations or application state to manufacture
a passing result.

With the original CSV and current EShop behavior, expect **5 passed, 0 failed
rows**. Real observed results take precedence over that prediction.

To demonstrate a failing row too, use the optional
[intentional-failure prompt](../../prompts/data-driven-fail.md). It creates a
copy of the CSV with one wrong expected outcome and runs it in a new evidence
session. Expected: **4 passed, 1 intentionally failed row**. The original CSV
and previous evidence stay intact.

## Evidence and reports

Session settings point at a fresh folder for each run:

```text
tools/browser-use/test-summary/data-driven/agent-<timestamp>/
  dataset.csv           # Exact source dataset used
  account.json          # Run-specific demo account
  checkpoints.json      # One comparison per CSV row
  report.html           # Per-row expected/actual/status table
  cli.log               # CLI output and failure traceback, if any
  recording.json        # Exact native action-recording directory
  valid_login.json      # Raw observed state for each row
  valid_login.png       # Screenshot per row (same naming for the other IDs)
  failure-*.png         # Automatic screenshot for a failed assertion
```

The report uses the existing generic `demo_report` helper. Its scenario column
is `CSV row`, and its checkpoint column is the `case_id`. Every checkpoint in
this session corresponds to one entire data row, not one field-level check.
Keep any linked PNGs beside the HTML when sharing.

Native traces/frames are under `agent-workspace/recordings/<recording-name>/`.
The agent starts recording before browser work and stops after verification.
This is evidence capture, not manual record/playback. Chrome profiles, session
credentials, traces and generated reports are ignored by Git.

## What to show in the video

1. Use light theme, zoom 125-150%, and at least 1080p.
2. Show the CSV, input groups, required-field boundaries and expected columns.
3. Paste the agent prompt and show the CSV-to-input/expectation binding.
4. Let the agent work through all rows with visible Browser Use CLI calls,
   inspecting the page between actions. Do not intervene in the browser.
5. Open the report and show a separate result for every row. Explain why an
   expected rejected login is Pass. Optionally demonstrate the modified CSV.

Suggested Vietnamese narration:

> Trong demo này, mình đưa cho agent một file CSV gồm năm bộ dữ liệu đăng nhập.
> Agent đọc từng dòng, ánh xạ email và mật khẩu vào các ô nhập, rồi dùng
> Browser Use CLI thao tác trên EShop. Kết quả thực tế được so sánh với các cột
> expected trong file, vì vậy mình có thể thêm bộ dữ liệu mà không cần sao
> chép toàn bộ kịch bản. Với trường bắt buộc bị để trống, trình duyệt chặn gửi
> biểu mẫu; đây là kết quả cần kiểm tra, không phải lỗi kết nối backend. Báo cáo
> hiển thị kết quả riêng cho từng dòng. Phần đọc dữ liệu, assertion và báo cáo
> là mã hỗ trợ của demo; Browser Use CLI đảm nhiệm điều khiển trình duyệt.

## References

- [Browser Use CLI](https://docs.browser-use.com/open-source/browser-use-cli)
- [Python CSV reader](https://docs.python.org/3/library/csv.html)
