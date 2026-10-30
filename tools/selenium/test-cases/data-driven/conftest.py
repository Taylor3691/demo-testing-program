"""Browser options and failure evidence for the CSV login demo."""

from pathlib import Path
import re
import time

import pytest
import pytest_html
from selenium import webdriver


TOOL_DIR = Path(__file__).resolve().parents[2]


def pytest_addoption(parser):
    parser.addoption("--base-url", default="http://localhost:5173")
    parser.addoption("--api-url", default="http://localhost:3000")
    parser.addoption("--headless", action="store_true")
    parser.addoption("--step-delay", type=float, default=0)
    parser.addoption("--data-file", default=str(TOOL_DIR / "test-data/login-cases.csv"))
    parser.addoption(
        "--artifacts-dir", default=str(TOOL_DIR / "test-summary/data-driven")
    )


@pytest.fixture
def browser(request):
    options = webdriver.ChromeOptions()
    options.add_argument("--window-size=1920,1080")
    options.add_argument("--force-device-scale-factor=1.25")
    options.add_experimental_option("prefs", {
        "credentials_enable_service": False,
        "profile.password_manager_enabled": False,
    })
    if request.config.getoption("--headless"):
        options.add_argument("--headless=new")
    driver = webdriver.Chrome(options=options)
    driver.set_page_load_timeout(20)
    try:
        yield driver
    finally:
        driver.quit()


@pytest.fixture
def pause(request):
    delay = request.config.getoption("--step-delay")
    if delay < 0:
        raise pytest.UsageError("--step-delay must be zero or positive")

    def pause_for_demo():
        # Presentation pacing only; WebDriverWait handles application readiness.
        if delay:
            time.sleep(delay)

    return pause_for_demo


@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(item, call):
    result = yield
    report = result.get_result()
    driver = item.funcargs.get("browser")
    if report.when != "call" or not report.failed or driver is None:
        return

    try:
        folder = Path(item.config.getoption("--artifacts-dir"))
        folder.mkdir(parents=True, exist_ok=True)
        filename = re.sub(r"[^a-zA-Z0-9_.-]", "_", item.name) + ".png"
        screenshot = driver.get_screenshot_as_base64()
        driver.save_screenshot(str(folder / filename))
        extras = getattr(report, "extras", [])
        extras.append(pytest_html.extras.png(screenshot, name="Failure screenshot"))
        report.extras = extras
    except Exception as error:
        # An evidence failure must not replace the original test failure.
        report.sections.append(("Screenshot capture failed", str(error)))
