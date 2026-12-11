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

WebUI.comment("=== COUPON VALIDATION TESTING (FR-09) ===")

WebUI.openBrowser("")
WebUI.maximizeWindow()

// 1. Dang nhap
WebUI.navigateToUrl(baseUrl + "/login")
WebUI.setText(xp("//input[@id='email' or @data-cy='email']"), email)
WebUI.setText(xp("//input[@id='password' or @data-cy='password']"), password)
WebUI.click(xp("//button[contains(., 'Sign In')]"))
WebUI.waitForElementVisible(xp("//header//a[contains(., 'Chào,')]"), timeout)

// 2. Them 2 san pham
WebUI.click(xp("(//button[contains(., 'Thêm vào giỏ')])[1]"))
WebUI.delay(1)
WebUI.click(xp("(//button[contains(., 'Thêm vào giỏ')])[2]"))
WebUI.delay(1)

// 3. Vao Cart -> Checkout (SPA navigation)
WebUI.click(xp("//header//a[@href='/cart']"))
WebUI.waitForElementVisible(xp("//button[contains(., 'Tiến hành thanh toán')]"), timeout)
WebUI.click(xp("//button[contains(., 'Tiến hành thanh toán')]"))
WebUI.waitForElementVisible(xp("//h2[contains(., 'Xác Nhận Đơn Hàng')]"), timeout)

TestObject inputCoupon = xp("//input[@type='text' and contains(@placeholder, 'giảm giá')]")
TestObject btnApply = xp("//button[contains(., 'Áp dụng')]")

// C02: SAVE10 (Bug tinh toan)
WebUI.clearText(inputCoupon)
WebUI.setText(inputCoupon, "SAVE10")
WebUI.click(btnApply)
WebUI.delay(2)
WebUI.comment("Case C02 (SAVE10): Kiem tra loi tinh sai gia giam tren giao dien.")

// C03: EXPIRED
WebUI.clearText(inputCoupon)
WebUI.setText(inputCoupon, "EXPIRED")
WebUI.click(btnApply)
WebUI.delay(2)
WebUI.comment("Case C03 (EXPIRED): He thong tu choi ma het han.")

// C04: NOTFOUND
WebUI.clearText(inputCoupon)
WebUI.setText(inputCoupon, "NOTFOUND")
WebUI.click(btnApply)
WebUI.delay(2)
WebUI.comment("Case C04 (NOTFOUND): He thong tu choi ma khong ton tai.")

WebUI.closeBrowser()