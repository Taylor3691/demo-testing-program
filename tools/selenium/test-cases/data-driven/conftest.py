"""CSV-specific option; browser fixtures live in the parent conftest.py."""

from pathlib import Path


def pytest_addoption(parser):
    tool_dir = Path(__file__).resolve().parents[2]
    parser.addoption("--data-file", default=str(tool_dir / "test-data/login-cases.csv"))
