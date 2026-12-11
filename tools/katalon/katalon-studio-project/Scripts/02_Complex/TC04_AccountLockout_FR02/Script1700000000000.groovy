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
String email = GlobalVariable.G_DefaultUser ?: "test@eshop.com"
int timeout = 5

WebUI.comment("=== ACCOUNT LOCKOUT TESTING (FR-02) ===")

WebUI.openBrowser("")
WebUI.maximizeWindow()

// Thu dang nhap sai 2 lan lien tiep
for (int i = 1; i <= 2; i++) {
    WebUI.comment("Lan dang nhap sai thu ${i}...")
    WebUI.navigateToUrl(baseUrl + "/login")
    WebUI.waitForPageLoad(timeout)

    WebUI.setText(xp("//input[@id='email' or @data-cy='email']"), email)
    WebUI.setText(xp("//input[@id='password' or @data-cy='password']"), "WrongPass_${i}!")
    WebUI.click(xp("//button[contains(., 'Sign In')]"))
    WebUI.delay(2)
}

// Thu dang nhap bang mat khau DUNG ngay sau 2 lan sai -> Kiem tra co bi khoa som khong
WebUI.comment("Thu dang nhap lai bang mat khau DUNG sau 2 lan sai...")
WebUI.navigateToUrl(baseUrl + "/login")
WebUI.setText(xp("//input[@id='email' or @data-cy='email']"), email)
WebUI.setText(xp("//input[@id='password' or @data-cy='password']"), "Test1234!")
WebUI.click(xp("//button[contains(., 'Sign In')]"))
WebUI.delay(2)

boolean loginSuccess = WebUI.verifyElementPresent(xp("//header//a[contains(., 'Chào,')]"), 3, FailureHandling.OPTIONAL)
if (!loginSuccess) {
    WebUI.comment("BUG AUT PHAT HIEN (FR-02): Tai khoan bi khoa ngay sau 2 lan sai (dac ta yeu cau 3 lan) va khoa 180s!")
} else {
    WebUI.comment("Dang nhap thanh cong.")
}

WebUI.closeBrowser()