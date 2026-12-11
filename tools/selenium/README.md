# Selenium demos

This folder will demonstrate Selenium against the repository's e-shop application.
It follows the existing `tools/playwrite/` layout, with dedicated folders for page
objects and test data. Runnable [checkpoints/assertions](test-cases/basic-test/README.md)
and [CSV data-driven login](test-cases/data-driven/README.md) demos are available.
The record-and-playback folder is reserved for your Selenium IDE project.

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

## Run the checkpoints/assertions demo

Use the same Python environment and running EShop servers as the data-driven
demo. From the repository root, run:

```powershell
powershell -NoProfile -File tools/selenium/test-run/assertions.ps1
powershell -NoProfile -File tools/selenium/test-run/assertions.ps1 -DemoFail
```

The first run should report three passes; the second should report two passes
and one deliberate error-text assertion failure. See the
[assertions guide](test-cases/basic-test/README.md) for checkpoints, recording
steps, reports, and screenshots. Both Python demos share browser and evidence
fixtures in `test-cases/conftest.py`.

## Run the data-driven demo

Keep the EShop backend and frontend running, then follow the
[data-driven setup and recording guide](test-cases/data-driven/README.md).
On a prepared Windows machine, run from the repository root:

```powershell
powershell -NoProfile -File tools/selenium/test-run/data-driven.ps1
```

This uses Selenium WebDriver, pytest, and an external CSV to test five login
cases, with per-row HTML/JUnit results and screenshots when a test fails.

## Suggested learning sequence

1. Define the example using the shared [demo scenarios](../demo-scenarios.md).
2. Prepare the application and dependencies using `setup/`.
3. Start with `basic-test/`, then explore data-driven and recording examples.
4. Run examples through `test-run/` and capture findings in `test-summary/`.
5. Add measured observations to the shared [tool comparison](../comparison.md).

See the [application requirements](../../eshop-sut/README.md) and
[application setup guide](../../eshop-sut/setup_guide.md) when preparing demos.

## Demonstration videos

| Topic | Video |
| --- | --- |
| Installation | [Demo Selenium installation](https://youtu.be/nB9v7bolzTw) |
| Record and playback | [Selenium record and playback](https://youtu.be/0GxGxQp4OrY) |
| Checkpoints/assertions | [Selenium checkpoints/assertions](https://youtu.be/Fvep0A5g69U) |
| Data-driven | [Selenium data-driven testing](https://youtu.be/GKmPMkZSmpM) |
| Complex checkout | [Selenium end-to-end checkout](https://youtu.be/KLzQP9TXjIo) |

