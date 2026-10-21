# Browser Use demos

This folder will demonstrate Browser Use against the repository's e-shop
application. It follows the existing `tools/playwrite/` layout, with dedicated
folders for prompts, test data, and agent workflows. This is a scaffold; runnable
examples will be added later.

## Structure

```text
browser-use/
|-- README.md
|-- troubleshooting.md
|-- setup/
|-- prompts/
|-- test-data/
|-- test-cases/
|   |-- basic-test/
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
| `test-cases/data-driven/` | Examples that run a task with multiple inputs from `test-data/`. |
| `test-cases/agent-workflows/` | Multistep tasks combining navigation, decisions, and checks of the final outcome. |
| `test-run/` | Runner scripts, execution commands, and instructions for running selected demos. |
| `test-summary/` | Recorded outcomes, execution traces, screenshots, timing, usage costs, and observations. |

Empty directories contain `.gitkeep` files so Git preserves the structure.

## Suggested learning sequence

1. Define the example using the shared [demo scenarios](../demo-scenarios.md).
2. Prepare the application and dependencies using `setup/`.
3. Start with `basic-test/`, then explore data-driven examples and agent workflows.
4. Reuse instructions from `prompts/` and check outcomes against the scenario's
   expected results.
5. Run examples through `test-run/`, capture findings in `test-summary/`, and add
   measured observations to the shared [tool comparison](../comparison.md).

See the [application requirements](../../eshop-sut/README.md) and
[application setup guide](../../eshop-sut/setup_guide.md) when preparing demos.


## Demonstration video
[Demo Browser Use installation](https://youtu.be/5zfyfkAiPEw)

&nbsp;