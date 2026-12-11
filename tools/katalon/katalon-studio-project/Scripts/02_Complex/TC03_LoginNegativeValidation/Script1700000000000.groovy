import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.model.FailureHandling
import internal.GlobalVariable as GlobalVariable

TestObject xp(String xpath) {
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

    TestObject inputEmail = xp("//input[@id='email' or @data-cy='email']")
    TestObject inputPwd = xp("//input[@id='password' or @data-cy='password']")
    TestObject btnSubmit = xp("//button[contains(., 'Sign In')]")

    WebUI.clearText(inputEmail)
    if (item.email) WebUI.setText(inputEmail, item.email)

    WebUI.clearText(inputPwd)
    if (item.password) WebUI.setText(inputPwd, item.password)

    WebUI.click(btnSubmit)
    WebUI.delay(1)

    if (item.expected == "PASS") {
        WebUI.verifyElementPresent(xp("//header//a[contains(., 'Chào,')]"), timeout, FailureHandling.STOP_ON_FAILURE)
        WebUI.click(xp("//header//button[contains(., 'Thoát')]"))
        WebUI.comment("Case ${item.caseId} [PASS]: Dang nhap hop le.")
    } else {
        WebUI.verifyMatch(WebUI.getUrl(), ".*/login.*", true, FailureHandling.STOP_ON_FAILURE)
        WebUI.comment("Case ${item.caseId} [PASS]: Bi chan dang nhap va giu o /login.")
    }
}

WebUI.closeBrowser()