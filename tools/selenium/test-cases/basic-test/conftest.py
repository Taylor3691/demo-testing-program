"""Expected error text can be changed to demonstrate an assertion failure."""


def pytest_addoption(parser):
    parser.addoption(
        "--expected-error",
        default="Đăng nhập thất bại. Vui lòng kiểm tra lại.",
    )
