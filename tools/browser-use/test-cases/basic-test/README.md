# Agent-driven Browser Use CLI checkpoints

You give a coding agent a natural-language test goal. The agent inspects EShop,
chooses its next action from the observed page, calls `browser-use`, and checks
what actually happened. The seminar should show the agent conversation, CLI
calls, browser, and evidence. There is no fixed login-test runner.

```text
Your testing prompt -> Codex/Claude -> browser-use CLI -> local Chrome
                             ^              |
                             +--- evidence -+
```

Browser Use supplies browser control. Explicit Python comparisons provide
assertions; a small helper renders their observed results. This demonstrates
code-based checking by an agent, not a native Browser Use checkpoint feature.
Manual record/playback remains skipped.

Video: [Browser Use checkpoints/assertions](https://youtu.be/pb858hoK9Q8).

## Prepare once

Keep EShop's backend on port 3000 and frontend on port 5173 running. Do not
restart the backend between checks: its startup code reseeds the demo database.

This machine already has the Browser Use CLI and its skill. On another Windows
machine, install Chrome and uv, then the CLI distribution used here:

```powershell
uv tool install --python 3.12 "browser-use==0.13.11"
browser-use --help
```

The installed distribution is 0.13.11 and its Browser Harness backend is 0.1.13
(`browser-use --version` reports the latter). These instructions target the CLI
that accepts Python on standard input. It supplies helpers such as `new_tab`,
`page_info`, `fill_input`, and `click_at_xy`.

Use this Codex conversation, or another coding agent with the Browser Use skill
and shell access. The reasoning model belongs to the coding agent. A separate
LLM is not configured inside this local CLI connection. An agent application
still needs its own normal model access; no Browser Use cloud API key is needed
for local browser control.

Open the repository in the agent and prepare visible Chrome:

```powershell
powershell -NoProfile -File tools/browser-use/setup/start-session.ps1
```

This starts or reuses a separate local Chrome profile on port 9223 and writes
connection/evidence settings to `.runtime/session.json`. It performs no test
actions and does not start an AI agent. Leave port 9223 available for this demo.
The agent will create a fresh evidence folder for the actual run using
`start-session.ps1 -NewSession`; previous evidence is preserved.

## Give the agent the passing prompt

Start your screen recording with light theme, zoom 125-150%, and 1080p or better.
Paste the full text of
[`../../prompts/assertions-pass.md`](../../prompts/assertions-pass.md)
into the agent. A short equivalent is:

> Use the Browser Use skill to test EShop with browser-use CLI. Read
> tools/browser-use/prompts/assertions-pass.md and carry out that prompt live.
> Inspect the page and choose actions in small CLI calls. Explain the evidence
> between calls. Do not create or execute a complete automated test-flow script.

The agent should visibly alternate observation, decision, action, and checking:

1. Inspect the dedicated demo tab and accessibility tree. If already logged in,
   notice the logout button and sign out through the UI first.
2. Check the initial login page's URL/title, visible and enabled inputs/button,
   and absence of the error and logout button.
3. Create a unique demo-only account through the local registration API. Enter
   its email and a wrong password through the browser; verify the exact error
   `Đăng nhập thất bại. Vui lòng kiểm tra lại.`, logged-out state and `/login` URL.
4. Enter the correct password, then verify `/`, the account greeting, a visible
   and enabled logout control, absence of login controls, and a saved token.
5. Save screenshots, stop its native action recording, and show the report.

These are test goals, not a prewritten executable sequence. The agent chooses
controls from the current page. An unexpected state or genuine failure should
be reported, not hidden. The app's current generic title is `frontend-web`.
Its Sign In button is enabled even when the form is empty. The login heading
currently says `Đăng Ký`; observing this does not justify assuming it is correct.

## Show an intentional failed assertion

After the passing run, paste
[`../../prompts/assertions-fail.md`](../../prompts/assertions-fail.md)
or tell the agent:

> Follow tools/browser-use/prompts/assertions-fail.md. Demonstrate one intentional
> failed error-text assertion using the same Browser Use CLI session. Preserve
> the real failure, its screenshot, and the earlier passing evidence.

The agent should inspect the current state, use the visible logout control if
needed, return to login, and submit the wrong password. It then compares the
real error with the deliberately incorrect expected string
`This text is intentionally wrong`. The CLI command must visibly fail with
`AssertionError` and a nonzero exit status. A later CLI call writes the report
and stops the recording; it does not turn the failed checkpoint into a pass.

The report lists individual checkpoints. Its counts are not counts of three
test functions. The normal prompt should produce passing checkpoints across
three scenarios; the follow-up adds one deliberately failed checkpoint. The
exact number of checks can vary because the agent chooses the live checks.

## Where the CLI and assertions are visible

Every agent shell call loads the scoped settings, then invokes the actual CLI:

```powershell
. ./tools/browser-use/setup/use-session.ps1
@'
print(page_info())
'@ | browser-use
```

Use the same pattern for small actions and checks, not a complete test script.
`use-session.ps1` sets `BU_CDP_URL`, the named local daemon, workspace, encoding,
and evidence directory. It must be loaded for every fresh agent shell. It does
not execute browser actions. It changes that shell's environment only.

Task-specific helper functions are in
[`../../agent-workspace/agent_helpers.py`](../../agent-workspace/agent_helpers.py):

- `demo_ax_nodes` and `demo_ax_center` inspect controls by role/name.
- `demo_wait_for` polls an observed condition without choosing the next action.
- `demo_assert_equal` saves actual/expected values, captures a failure PNG, and
  raises a Python assertion if the values differ.
- `demo_report` turns stored checkpoints into a light-theme HTML table.

These helpers contain no login workflow. The agent supplies the actions and
actual values after inspecting the current browser state. EShop's labels are
not associated with the inputs, so their accessibility names are empty; the
agent can inspect their DOM labels and use `fill_input` for the React inputs.

## Evidence

The session file records the current evidence directory:

```text
tools/browser-use/test-summary/assertions/agent-<timestamp>/
  account.json          # Demo-only credentials created for this run
  checkpoints.json      # Observed actual/expected values and status
  report.html           # Custom report; open in a browser
  report-pass.html      # Passing report preserved before the failure follow-up
  cli.log               # Captured CLI output and assertion traceback
  recording.json        # Exact native recording directory for passing work
  failure-recording.json
  initial-page.png
  invalid-login.png
  successful-login.png
  failure-*.png         # Automatically saved when an assertion fails
```

Native traces/frames are under `agent-workspace/recordings/<recording-name>/`.
They capture what was actually done and are not replayable manual test cases.
No MP4 is produced automatically. Record the seminar yourself with your screen
recorder and provide Vietnamese narration or detailed subtitles.

All session state, browser profiles, reports, credentials, and traces are ignored
by Git. Keep screenshots beside the HTML when sharing because it links to them.
Close the dedicated Chrome window normally when finished. No cloud browser is
started, and no upload or publication is part of the prompts.

## References

- [Browser Use CLI](https://docs.browser-use.com/open-source/browser-use-cli)
- [Browser Harness setup](https://github.com/browser-use/browser-harness/blob/main/install.md)
