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
String password = GlobalVariable.G_DefaultPassword ?: "Test1234!"
int timeout = 10

WebUI.comment("=== SECURITY TEST: PRICE TAMPERING (FR-08) ===")

WebUI.openBrowser("")
WebUI.maximizeWindow()

// 1. Dang nhap
WebUI.navigateToUrl(baseUrl + "/login")
WebUI.setText(xp("//input[@id='email' or @data-cy='email']"), email)
WebUI.setText(xp("//input[@id='password' or @data-cy='password']"), password)
WebUI.click(xp("//button[contains(., 'Sign In')]"))
WebUI.waitForElementVisible(xp("//header//a[contains(., 'Chào,')]"), timeout)

// 2. Them san pham vao gio
WebUI.click(xp("(//button[contains(., 'Thêm vào giỏ')])[1]"))
WebUI.delay(1)

// 3. Vao Cart -> Checkout (SPA navigation de giu gio hang)
WebUI.click(xp("//header//a[@href='/cart']"))
WebUI.waitForElementVisible(xp("//button[contains(., 'Tiến hành thanh toán')]"), timeout)
WebUI.click(xp("//button[contains(., 'Tiến hành thanh toán')]"))
WebUI.waitForElementVisible(xp("//h2[contains(., 'Xác Nhận Đơn Hàng')]"), timeout)

// 4. Can thiep sua gia thanh 1 VND
TestObject inputTotal = xp("//input[@type='number']")
if (WebUI.verifyElementPresent(inputTotal, 5, FailureHandling.OPTIONAL)) {
    WebUI.clearText(inputTotal)
    WebUI.setText(inputTotal, "1")
    WebUI.comment("Da sua gia thanh toan thanh: 1 VND")
    WebUI.delay(1)

    WebUI.click(xp("//button[contains(., 'Xác Nhận Thanh Toán')]"))
    WebUI.waitForElementVisible(xp("//h2[contains(., 'Thanh toán thành công')]"), timeout)
    WebUI.delay(1)

    // Kiem tra /profile
    WebUI.click(xp("//header//a[@href='/profile']"))
    WebUI.delay(2)
    WebUI.comment("NGUY HIEM BAO MAT (LOI AUT FR-08): Backend chap nhan don hang gia 1 VND!")
}

WebUI.closeBrowser()