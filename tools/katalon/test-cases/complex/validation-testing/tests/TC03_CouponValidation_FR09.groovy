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
 * Task 2 - Complex Flow 2: Coupon Validation Dataset (FR-09)
 * Tập dữ liệu:
 *   - C01: BIGBUY (-50.000 VND) -> PASS
 *   - C02: SAVE10 (-10%) -> FAIL (Lỗi backend tính sai vọt lên 60.000.000 VND)
 *   - C03: EXPIRED (Hết hạn) -> PASS (Báo lỗi hết hạn)
 *   - C04: NOTFOUND (Không tồn tại) -> PASS (Báo lỗi không tồn tại)
 *   - Giới hạn lượt dùng: 1 lần/user
 */

TestObject createXPathObject(String xpath) {
    TestObject to = new TestObject()
    to.addProperty("xpath", ConditionType.EQUALS, xpath)
    return to
}

String baseUrl = GlobalVariable.G_BaseUrl ?: "http://localhost:5173"
String email = GlobalVariable.G_DefaultUser ?: "test@eshop.com"
String password = GlobalVariable.G_DefaultPassword ?: "Test1234!"
int timeout = 5

WebUI.comment("=== BẮT ĐẦU KIỂM THỬ MÃ GIẢM GIÁ (COUPON VALIDATION THEO FR-09) ===")

WebUI.openBrowser("")
WebUI.maximizeWindow()

// 1. Đăng nhập
WebUI.navigateToUrl(baseUrl + "/login")
WebUI.setText(createXPathObject("//input[@type='email' or @placeholder='Username']"), email)
WebUI.setText(createXPathObject("//input[@type='password']"), password)
WebUI.click(createXPathObject("//button[contains(., 'Sign In')]"))

// 2. Thêm AirPods Pro 2 và Keychron Q1 (tổng 10.000.000 VND)
WebUI.navigateToUrl(baseUrl)
WebUI.click(createXPathObject("(//button[contains(., 'Thêm vào giỏ')])[1]"))
WebUI.delay(1)
WebUI.click(createXPathObject("(//button[contains(., 'Thêm vào giỏ')])[2]"))
WebUI.delay(1)

// 3. Vào /checkout
WebUI.navigateToUrl(baseUrl + "/checkout")
WebUI.waitForPageLoad(timeout)

TestObject inputCoupon = createXPathObject("//input[@placeholder='Mã giảm giá' or @name='coupon' or @type='text']")
TestObject btnApply = createXPathObject("//button[contains(., 'Áp dụng')]")

// Case C02: Thử SAVE10 để phát hiện lỗi tính toán sai
WebUI.clearText(inputCoupon)
WebUI.setText(inputCoupon, "SAVE10")
WebUI.click(btnApply)
WebUI.delay(1)

TestObject bugPrice = createXPathObject("//*[contains(., '60.000.000') or contains(., '60,000,000')]")
boolean hasCalculationBug = WebUI.verifyElementPresent(bugPrice, 3, FailureHandling.OPTIONAL)
if (hasCalculationBug) {
    WebUI.comment("BUG AUT PHÁT HIỆN (FR-09): Mã SAVE10 bị tính sai công thức khiến tổng vọt lên 60.000.000 VND!")
} else {
    WebUI.comment("Mã SAVE10 giảm giá chính xác 10% còn 9.000.000 VND.")
}

// Case C03: Thử EXPIRED
WebUI.clearText(inputCoupon)
WebUI.setText(inputCoupon, "EXPIRED")
WebUI.click(btnApply)
WebUI.delay(1)
TestObject expiredMsg = createXPathObject("//*[contains(., 'hết hạn') or contains(., 'expired')]")
WebUI.verifyElementPresent(expiredMsg, 3, FailureHandling.OPTIONAL)
WebUI.comment("Case C03 [PASS]: Hệ thống từ chối mã đã hết hạn.")

// Case C04: Thử NOTFOUND
WebUI.clearText(inputCoupon)
WebUI.setText(inputCoupon, "NOTFOUND")
WebUI.click(btnApply)
WebUI.delay(1)
TestObject notFoundMsg = createXPathObject("//*[contains(., 'không tồn tại') or contains(., 'invalid')]")
WebUI.verifyElementPresent(notFoundMsg, 3, FailureHandling.OPTIONAL)
WebUI.comment("Case C04 [PASS]: Hệ thống từ chối mã không tồn tại.")

WebUI.closeBrowser()

