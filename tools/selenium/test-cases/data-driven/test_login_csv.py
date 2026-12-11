"""One login flow, parametrized from an external CSV file."""

import csv
import json
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import Request, urlopen
from uuid import uuid4

import pytest
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait


def pytest_generate_tests(metafunc):
    if "case" not in metafunc.fixturenames:
        return
    data_file = Path(metafunc.config.getoption("--data-file"))
    with data_file.open(encoding="utf-8-sig", newline="") as source:
        cases = list(csv.DictReader(source))
    required = {"case_id", "email", "password", "expected_outcome", "expected_path", "expected_text"}
    if not cases or any(set(case) != required or None in case.values() for case in cases):
        raise pytest.UsageError(f"CSV must contain complete rows with columns {sorted(required)}")
    ids = [case["case_id"] for case in cases]
    if any(not case_id for case_id in ids) or len(ids) != len(set(ids)):
        raise pytest.UsageError("CSV case_id values must be nonempty and unique")
    metafunc.parametrize("case", cases, ids=ids)


@pytest.fixture(scope="session")
def demo_account(request):
    # Fresh credentials prevent account-lock state leaking between demo runs.
    run_id = uuid4().hex
    account = {"demo_email": f"selenium-ddt-{run_id}@example.com", "run_id": run_id}
    payload = json.dumps({"name": "Selenium DDT User", "email": account["demo_email"],
                          "password": "Test1234!"}).encode("utf-8")
    registration = Request(
        request.config.getoption("--api-url").rstrip("/") + "/api/register",
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urlopen(registration, timeout=10) as response:
        assert response.status == 200, "Could not create demo account"
    print(f"\nDemo account for this run: {account['demo_email']}")
    return account


def test_login_from_csv(browser, case, demo_account, request, pause):
    # Data binding: CSV columns -> input values and expected results.
    email = case["email"].format(**demo_account)
    password = case["password"]
    base_url = request.config.getoption("--base-url").rstrip("/")
    wait = WebDriverWait(browser, 10)

    browser.get(base_url + "/login")
    wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "form input")))
    inputs = browser.find_elements(By.CSS_SELECTOR, "form input")
    username_input, password_input = inputs[0], inputs[1]
    username_input.send_keys(email)
    pause()
    password_input.send_keys(password)
    pause()
    browser.find_element(By.CSS_SELECTOR, "form button[type='submit']").click()

    # Observe what the app actually does before comparing it with the CSV.
    if not email or not password:
        invalid_input = username_input if not email else password_input
        wait.until(lambda _: browser.execute_script(
            "return arguments[0].validity.valueMissing && arguments[0].matches(':invalid')",
            invalid_input,
        ))
        actual_outcome = "email_required" if not email else "password_required"
        actual_text = ""
    else:
        def login_result(driver):
            logout = driver.find_elements(By.XPATH, "//header//button[normalize-space()='Thoát']")
            if logout and logout[0].is_displayed():
                greeting = driver.find_element(By.CSS_SELECTOR, "header a[href='/profile']")
                return "authenticated", greeting.text
            errors = driver.find_elements(By.CSS_SELECTOR, "form + .bg-red-100")
            if errors and errors[0].is_displayed():
                return "rejected", errors[0].text
            return False

        actual_outcome, actual_text = wait.until(login_result)

    pause()
    print(f"{case['case_id']}: expected={case['expected_outcome']}, actual={actual_outcome}")
    assert actual_outcome == case["expected_outcome"], (
        f"{case['case_id']}: expected {case['expected_outcome']!r}, got {actual_outcome!r}"
    )
    assert urlparse(browser.current_url).path == case["expected_path"]
    assert actual_text == case["expected_text"]
    token = browser.execute_script("return localStorage.getItem('token')")
    assert bool(token) == (actual_outcome == "authenticated")
