Continue the live Browser Use CLI checkpoints demonstration from the passing
run. Read `tools/browser-use/test-cases/basic-test/README.md` if needed. Use
the same scoped session and demo-only account in the evidence directory.
Dot-source `. ./tools/browser-use/setup/use-session.ps1` in every shell call.

Demonstrate one genuine failed assertion by changing only an expected value.
Use several small CLI calls with page inspection and decisions between calls;
do not create or execute a complete scenario script or a pytest suite.

Start a new action recording and retain its exact returned path separately as
`failure-recording.json`. If already authenticated, use the visible logout
control in the demo tab, then open login through the UI. Inspect the current
page before choosing controls. Enter the demo email and `Wrong123!`, submit,
and wait for the visible error. If the account is unexpectedly locked, report
the condition rather than changing the app or suppressing results.

Explain that the intentionally incorrect expected text is
`This text is intentionally wrong`, while the app should display the Vietnamese
login error. Read the actual visible error text from the browser. Call:

```python
demo_assert_equal('Deliberately wrong error text', actual_error_text,
                  'This text is intentionally wrong', scenario='intentional failure')
```

Let this command raise AssertionError so its failing process status and
expected/actual difference are visible. It saves a PNG and appends a failed
checkpoint before raising. Do not swallow the assertion, change actual values,
mark it passed, or fix the expected text in this demonstration.

When capturing stderr with `Tee-Object` in Windows PowerShell 5, temporarily use
`$ErrorActionPreference = 'Continue'` for that shell call so the whole traceback
is logged. Save `$LASTEXITCODE` immediately after the CLI pipeline and exit
that shell call with the same code. This preserves the real nonzero result;
finalize the report and recording in a separate later call.

In a subsequent CLI call, regenerate `demo_report()` so it includes the failure,
and stop the native recording. Preserve the earlier passing evidence and the
exact recording paths. Explain in Vietnamese where the screenshot, traceback,
and failed checkpoint are stored, and that this is an intentional expectation
mismatch rather than an application defect. Do not upload or publish anything.
