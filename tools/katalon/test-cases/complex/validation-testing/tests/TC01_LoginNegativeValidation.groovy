import static com.kms.katalon.core.checkpoint.CheckpointFactory.findCheckpoint
import static com.kms.katalon.core.testcase.TestCaseFactory.findTestCase
import static com.kms.katalon.core.testdata.TestDataFactory.findTestData
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.model.FailureHandling
import internal.GlobalVariable as GlobalVariable

/**
 * Task 2 - Complex Flow 2: Data-Driven Negative Testing & Validation (Katalon Studio)
 * Tập dữ liệu: L01, L02, L03, L04
 */

TestObject createXPathObject(String xpath) {
    TestObject to = new TestObject()
    to.addProperty("xpath", ConditionType.EQUALS, xpath)
    return to
}

String baseUrl = GlobalVariable.G_BaseUrl ?: "http://localhost:5173"
int timeout = 5

def dataset = [
    [caseId: "L01", email: "test@eshop.com", password: "Test1234!", expected: "PASS", note: "Hop le"],
    [caseId: "L02", email: "test@eshop.com", password: "SaiPassword999!", expected: "FAIL", note: "Sai mat khau"],
    [caseId: "L03", email: "", password: "Test1234!", expected: "FAIL_EMPTY", note: "De trong email"],
    [caseId: "L04", email: "notfound@eshop.com", password: "Test1234!", expected: "FAIL", note: "Khong ton tai"]
]

WebUI.openBrowser("")
WebUI.maximizeWindow()

for (item in dataset) {
    WebUI.comment("Executing Case [${item.caseId}]: ${item.note}")
    WebUI.navigateToUrl(baseUrl + "/login")
    WebUI.waitForPageLoad(timeout)

    TestObject inputEmail = createXPathObject("//input[@type='email' or @placeholder='Username']")
    TestObject inputPwd = createXPathObject("//input[@type='password']")
    TestObject btnSubmit = createXPathObject("//button[contains(., 'Sign In')]")

    WebUI.clearText(inputEmail)
    if (item.email) WebUI.setText(inputEmail, item.email)

    WebUI.clearText(inputPwd)
    if (item.password) WebUI.setText(inputPwd, item.password)

    WebUI.click(btnSubmit)
    WebUI.delay(1)

    if (item.expected == "PASS") {
        TestObject greeting = createXPathObject("//header//a[contains(., 'Chào, Test User')]")
        WebUI.verifyElementPresent(greeting, timeout, FailureHandling.STOP_ON_FAILURE)
        WebUI.click(createXPathObject("//header//button[contains(., 'Thoát')]"))
        WebUI.comment("Case ${item.caseId} [PASS]: Đăng nhập hợp lệ.")
    } else if (item.expected == "FAIL") {
        String url = WebUI.getUrl()
        WebUI.verifyMatch(url, ".*\\/login.*", true, FailureHandling.STOP_ON_FAILURE)
        WebUI.comment("Case ${item.caseId} [PASS]: Bị chặn đăng nhập và giữ ở /login.")
    } else if (item.expected == "FAIL_EMPTY") {
        String url = WebUI.getUrl()
        WebUI.verifyMatch(url, ".*\\/login.*", true, FailureHandling.STOP_ON_FAILURE)
        WebUI.comment("Case ${item.caseId} [PASS]: HTML5 form validation chặn submit.")
    }
}

WebUI.closeBrowser()

