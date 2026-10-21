# Selenium demos

This folder will demonstrate Selenium against the repository's e-shop application.
It follows the existing `tools/playwrite/` layout, with dedicated folders for page
objects and test data. This is a scaffold; runnable examples will be added later.

## Structure

```text
selenium/
|-- README.md
|-- troubleshooting.md
|-- setup/
|-- page-objects/
|-- test-data/
|-- test-cases/
|   |-- basic-test/
|   |-- data-driven/
|   `-- record-and-playback/
|-- test-run/
`-- test-summary/
```

## What belongs where

| Path | Purpose |
| --- | --- |
| `README.md` | Entry point explaining the demo layout and learning sequence. |
| `troubleshooting.md` | Common setup and execution errors, debugging steps, and fixes. |
| `setup/` | Installation instructions, dependencies, browser configuration, and environment templates. |
| `page-objects/` | Reusable page interactions and selectors used by test cases. |
| `test-data/` | Sample inputs and expected outcomes for data-driven examples. |
| `test-cases/basic-test/` | Introductory examples demonstrating navigation, interactions, waits, and assertions. |
| `test-cases/data-driven/` | Examples that run a scenario with multiple inputs from `test-data/`. |
| `test-cases/record-and-playback/` | Selenium IDE recordings, playback instructions, and exported examples. |
| `test-run/` | Runner scripts, execution commands, and instructions for running selected demos. |
| `test-summary/` | Recorded results, reports, screenshots, and observations from demo runs. |

Empty directories contain `.gitkeep` files so Git preserves the structure.

## Suggested learning sequence

1. Define the example using the shared [demo scenarios](../demo-scenarios.md).
2. Prepare the application and dependencies using `setup/`.
3. Start with `basic-test/`, then explore data-driven and recording examples.
4. Run examples through `test-run/` and capture findings in `test-summary/`.
5. Add measured observations to the shared [tool comparison](../comparison.md).

See the [application requirements](../../eshop-sut/README.md) and
[application setup guide](../../eshop-sut/setup_guide.md) when preparing demos.

## Demonstration video
[Demo Selenium installation](https://youtu.be/nB9v7bolzTw)

