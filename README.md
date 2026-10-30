# demo-testing-program

A repository for demonstrating testing tools against the [e-shop system](eshop-sut/README.md).

## Structure

```text
demo-testing-program/
|-- README.md
|-- eshop-sut/                  # Application under test
`-- tools/
    |-- demo-scenarios.md       # Shared scenarios for comparable demos
    |-- comparison.md           # Tool comparison and evaluation notes
    |-- katalon/
    |   `-- README.md
    |-- playwrite/             # Existing Playwright demo structure
    |   |-- README.md
    |   |-- setup/
    |   |-- test-cases/
    |   |   |-- ai-testing/
    |   |   |-- basic-test/
    |   |   |-- data-driven/
    |   |   `-- record-and-playback/
    |   |-- test-run/
    |   `-- test-summary/
    |-- selenium/
    |   |-- README.md
    |   |-- troubleshooting.md
    |   |-- setup/
    |   |-- page-objects/
    |   |-- test-data/
    |   |-- test-cases/
    |   |   |-- basic-test/
    |   |   |-- data-driven/
    |   |   `-- record-and-playback/
    |   |-- test-run/
    |   `-- test-summary/
    `-- browser-use/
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

Start with the shared [demo scenarios](tools/demo-scenarios.md), then follow the
[Selenium](tools/selenium/README.md) or [Browser Use](tools/browser-use/README.md)
folder guide. Use the [comparison document](tools/comparison.md) to record findings
across tools. The new tool folders are scaffolds; runnable demos will be added later.
