"""Explicit checkpoints for page state, error text, and successful navigation."""

import json
from urllib.request import Request, urlopen
from uuid import uuid4

import pytest
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait


LOGOUT = (By.XPATH, "//header//button[normalize-space()='Thoát']")
LOGIN_LINK = (By.CSS_SELECTOR, "header a[href='/login']")
ERROR = (By.CSS_SELECTOR, "form + .bg-red-100")


@pytest.fixture(scope="session")
def assertion_account(request):
    account = {
        "name": "Selenium Assertions User",
        "email": f"selenium-assertions-{uuid4().hex}@example.com",
        "password": "Test1234!",
    }
    registration = Request(
        request.config.getoption("--api-url").rstrip("/") + "/api/register",
        data=json.dumps(account).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urlopen(registration, timeout=10) as response:
        assert response.status == 200, "Could not create assertion-demo account"
    print(f"\nDemo account: {account['email']}")
    return account


@pytest.fixture
def login_page(browser, request, pause):
    browser.get(request.config.getoption("--base-url").rstrip("/") + "/login")
    wait = WebDriverWait(browser, 10)
    wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "form input")))
    pause()
    return wait


def submit_login(browser, email, password, pause):
    email_input, password_input = browser.find_elements(By.CSS_SELECTOR, "form input")
    email_input.send_keys(email)
    pause()
    password_input.send_keys(password)
    pause()
    browser.find_element(By.CSS_SELECTOR, "form button[type='submit']").click()


def test_login_page_checkpoints(browser, login_page, request, pause):
    """Checkpoint 1: initial URL/title, visible inputs, enabled button, no error."""
    expected_url = request.config.getoption("--base-url").rstrip("/") + "/login"
    print(f"[URL] expected={expected_url!r}, actual={browser.current_url!r}")
    assert browser.current_url == expected_url
    print(f"[Title] expected='frontend-web', actual={browser.title!r}")
    assert browser.title == "frontend-web"

    email_input, password_input = browser.find_elements(By.CSS_SELECTOR, "form input")
    submit = browser.find_element(By.CSS_SELECTOR, "form button[type='submit']")
    print("[State] Login inputs must be visible and enabled; Sign In must be enabled")
    assert email_input.is_displayed() and email_input.is_enabled()
    assert password_input.is_displayed() and password_input.is_enabled()
    assert submit.is_displayed() and submit.is_enabled()
    print("[State] Login link must be visible; error and logout button must be absent")
    assert browser.find_element(*LOGIN_LINK).is_displayed()
    assert not browser.find_elements(*ERROR)
    assert not browser.find_elements(*LOGOUT)
    pause()


def test_invalid_login_checkpoints(browser, login_page, assertion_account, request, pause):
    """Checkpoint 2: a wrong password produces exactly the expected UI error."""
    submit_login(browser, assertion_account["email"], "Wrong123!", pause)
    error = login_page.until(EC.visibility_of_element_located(ERROR))
    pause()

    expected_url = request.config.getoption("--base-url").rstrip("/") + "/login"
    assert browser.current_url == expected_url
    assert browser.find_element(By.CSS_SELECTOR, "form button[type='submit']").is_enabled()
    assert not browser.find_elements(*LOGOUT)
    assert browser.execute_script("return localStorage.getItem('token')") is None

    expected_error = request.config.getoption("--expected-error")
    print(f"[Error text] expected={expected_error!r}, actual={error.text!r}")
    assert error.is_displayed()
    assert error.text == expected_error, "The displayed login error must match the expected text"


def test_successful_login_checkpoints(browser, login_page, assertion_account, request, pause):
    """Checkpoint 3: correct credentials change URL and authenticated UI state."""
    submit_login(browser, assertion_account["email"], assertion_account["password"], pause)
    expected_url = request.config.getoption("--base-url").rstrip("/") + "/"
    login_page.until(EC.url_to_be(expected_url))
    logout = login_page.until(EC.visibility_of_element_located(LOGOUT))
    pause()

    print(f"[Navigation] expected={expected_url!r}, actual={browser.current_url!r}")
    assert browser.current_url == expected_url
    greeting = browser.find_element(By.CSS_SELECTOR, "header a[href='/profile']")
    expected_greeting = f"Chào, {assertion_account['name']}"
    print(f"[Greeting] expected={expected_greeting!r}, actual={greeting.text!r}")
    assert greeting.text == expected_greeting
    print("[State] Logout must be enabled; login link, login form, and error must be absent")
    assert logout.is_displayed() and logout.is_enabled()
    assert not browser.find_elements(*LOGIN_LINK)
    assert not browser.find_elements(By.XPATH, "//form[.//button[normalize-space()='Sign In']]")
    assert not browser.find_elements(*ERROR)
    assert browser.execute_script("return localStorage.getItem('token')")
