Use the Browser Use skill and the installed `browser-use` CLI to test EShop at
http://localhost:5173. You are the agent deciding what to do from the current
page. Perform the task live, in several small CLI calls: inspect the page,
choose an action, run it, read the result, then choose the next action. Explain
your observations briefly between calls so I can record the demonstration.

This is a checkpoints/assertions demonstration. Browser Use supplies browser
control; Python comparisons supply assertions. Do not describe custom checks
or our report as built-in Browser Use test features. Do not create or run a
complete test-flow script, a pytest suite, Selenium, Playwright, or a script
that loops through all scenarios. Do not substitute an agent's claim of success
for observed evidence.

Read `tools/browser-use/test-cases/basic-test/README.md` first. Keep EShop's
existing servers running. Run `tools/browser-use/setup/start-session.ps1 -NewSession`
at the start of this demonstration to preserve previous evidence in its own
folder. At the start of EVERY shell call, dot-source
`. ./tools/browser-use/setup/use-session.ps1` so fresh agent shells inherit the
local connection and evidence settings. The actual browser invocation must be
visible as a PowerShell here-string piped directly to `browser-use`:

```powershell
. ./tools/browser-use/setup/use-session.ps1
@'
print(page_info())
'@ | browser-use
```

Use only the dedicated demo Chrome profile. Do not inspect unrelated tabs.
Start a new native action recording for this run, retain its exact returned
directory, and save it to `recording.json` inside `ESHOP_EVIDENCE_DIR`. Reuse the
demo tab; inspect current/listed tabs before creating one. Bring the dedicated
tab forward for the visible demo and reliable screenshot rendering.

You are authorized to create a uniquely named demo-only account through the
local backend's `POST http://localhost:3000/api/register` and to log into that
account. Use name `Browser Use Agent Demo` and password `Test1234!`, with a new
unique email. Save these demo-only credentials to `account.json` inside the
evidence directory. Do not modify existing accounts or application source.
API calls are for account setup only; browser login must use CLI interactions.

Inspect the actual accessibility tree and page state before selecting inputs
and buttons. Prefer role/name discovery and coordinate clicks. You may use
`fill_input` for React-controlled fields and JavaScript to read page state.
The reusable `demo_ax_nodes`, `demo_ax_center`, `demo_wait_for`, and
`demo_assert_equal` helpers are available. They do not contain the test flow.
Perform explicit assertions in small observed checkpoints, for these goals:

1. Initial login page: URL ends with `/login`, title is `frontend-web`, username
   and password inputs are visible and enabled, Sign In is visible and enabled,
   the error is absent, and logout is absent. Inspect the page rather than
   assuming the heading or field labels are correct. If the demo profile is
   already authenticated, use its visible logout control first and observe the
   logged-out header before checking the initial state. If an earlier attempt's
   error is still present, navigate/reload the login page through the browser
   before checking the fresh initial state; do not erase the error via DOM edits.
2. Invalid login: use the demo email and password `Wrong123!`. Wait for the
   response. Assert the visible error text equals exactly
   `Đăng nhập thất bại. Vui lòng kiểm tra lại.`. Assert URL stays `/login`, Sign In
   stays enabled, logout is absent, and no authentication token is saved.
3. Successful login: use the account's correct password. Assert navigation to
   `/`, the greeting `Chào, Browser Use Agent Demo`, visible/enabled logout,
   absence of the login link and login form, and a saved token. The home page
   has its own search form, so do not mistake that for the login form.

Call `demo_assert_equal(label, actual, expected, scenario=...)` with values read
from the browser. It records expected/actual values and raises a real Python
assertion on mismatch, saving a screenshot first. On a real failure, preserve
the failed result and report it; do not edit the expected value, retries, or
application merely to make the test pass. Transient page readiness can be
handled with polling waits. Continue independent checks only when appropriate.

Save screenshots for the initial page, visible login error, and successful
login in the evidence directory. Keep CLI output in `cli.log` (for example pipe
to `Tee-Object -Append` after `browser-use`). Call `demo_report()` to create the
custom HTML expected/actual report and save a copy as `report-pass.html` before
the intentional-failure follow-up. Stop the native recording after verifying
the result and keep the exact path. Leave the visible browser available for
review and do not generate a video or upload anything.

Finish in Vietnamese with a short table of the three scenarios, observed
results, and evidence paths. Explain that the next follow-up deliberately
changes one expected value to demonstrate a failed assertion.
