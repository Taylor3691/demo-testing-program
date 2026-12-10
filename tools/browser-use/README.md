# Browser Use demos

This folder will demonstrate Browser Use against the repository's e-shop
application using the **Browser Use CLI**. The
[agent-driven checkpoints/assertions demo](test-cases/basic-test/README.md)
and [data-driven login demo](test-cases/data-driven/README.md) are available.
The [complex checkout demo](test-cases/complex/end-to-end-checkout/README.md)
combines a checkout dataset with assertions across several pages.
You prompt Codex or Claude; the agent inspects the page, chooses
actions, and calls the CLI live. Browser control comes from the CLI; explicit
comparisons and reports are custom Python helpers. Manual record/playback is
skipped. The agent-workflows folder remains a scaffold.

## Structure

```text
browser-use/
|-- README.md
|-- troubleshooting.md
|-- setup/
|-- agent-workspace/          # Observation/assertion helpers, no test flow
|-- prompts/
|-- test-data/
|-- test-cases/
|   |-- basic-test/
|   |-- complex/end-to-end-checkout/
|   |-- data-driven/
|   `-- agent-workflows/
|-- test-run/
`-- test-summary/
```

## What belongs where

| Path | Purpose |
| --- | --- |
| `README.md` | Entry point explaining the demo layout and learning sequence. |
| `troubleshooting.md` | Common setup and execution errors, debugging steps, and fixes. |
| `setup/` | Installation instructions, browser and model configuration, dependencies, and environment templates. |
| `prompts/` | Reusable task instructions, constraints, and expected outcomes referenced by demos. |
| `test-data/` | Sample inputs and expected outcomes for data-driven examples. |
| `test-cases/basic-test/` | Introductory examples of a small browser task with explicit success criteria. |
| `test-cases/complex/end-to-end-checkout/` | Dataset, assertion helpers, and run instructions for the checkout assignment. |
| `test-cases/data-driven/` | Examples that run a task with multiple inputs from `test-data/`. |
| `test-cases/agent-workflows/` | Multistep tasks combining navigation, decisions, and checks of the final outcome. |
| `test-run/` | Runner scripts, execution commands, and instructions for running selected demos. |
| `test-summary/` | Recorded outcomes, execution traces, screenshots, timing, usage costs, and observations. |

Empty directories contain `.gitkeep` files so Git preserves the structure.

## Run checkpoints/assertions

Keep the EShop backend and frontend running. Prepare a dedicated local Chrome
connection from the repository root:

```powershell
powershell -NoProfile -File tools/browser-use/setup/start-session.ps1
```

Then paste [the passing prompt](prompts/assertions-pass.md) into your coding
agent, followed by [the intentional-failure prompt](prompts/assertions-fail.md).
The setup command only prepares a connection. The agent chooses the browser
actions after reading the current page; there is no fixed test-flow runner.
Your agent supplies the reasoning model. The local CLI connection needs no
Browser Use cloud API key. Follow the
[setup and recording guide](test-cases/basic-test/README.md).

## Run data-driven testing

Prepare the same local browser connection for a data-driven session:

```powershell
powershell -NoProfile -File tools/browser-use/setup/start-session.ps1 -Demo data-driven
```

Paste [the data-driven prompt](prompts/data-driven.md) into the agent. It reads
[the CSV](test-data/login-cases.csv), binds each row to browser inputs and
expectations, and reports one observed result per row. The original dataset
should give five passes; the optional
[failure prompt](prompts/data-driven-fail.md) demonstrates a copied dataset
with one deliberately wrong expectation. See the
[data-driven guide](test-cases/data-driven/README.md) for setup and recording.

## Suggested learning sequence

1. Define the example using the shared [demo scenarios](../demo-scenarios.md).
2. Prepare the application and dependencies using `setup/`.
3. Start with `basic-test/`, then explore data-driven examples and agent workflows.
4. Reuse instructions from `prompts/` and check outcomes against the scenario's
   expected results.
5. Run the prompts with your coding agent and capture observed results and
   evidence in `test-summary/`.

See the [application requirements](../../eshop-sut/README.md) and
[application setup guide](../../eshop-sut/setup_guide.md) when preparing demos.


## Demonstration videos

| Topic | Video |
| --- | --- |
| Installation | [Demo Browser Use installation](https://youtu.be/5zfyfkAiPEw) |
| Record and playback | None |
| Checkpoints/assertions | [Browser Use checkpoints/assertions](https://youtu.be/pb858hoK9Q8) |
| Data-driven | [Browser Use data-driven testing](https://youtu.be/YqiCXjU28Lw) |
| Complex checkout | [Browser Use end-to-end checkout](https://youtu.be/80DbCZ3ZG94) |

&nbsp;
