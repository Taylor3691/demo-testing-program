import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.model.FailureHandling
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.configuration.RunConfiguration
import internal.GlobalVariable as GlobalVariable

/**
 * ============================================================================
 * TASK 1 - LUỒNG CƠ BẢN 2B: CHECKPOINTS & ASSERTIONS (DELIBERATE FAIL CASE)
 * ============================================================================
 * Mục tiêu : Minh họa cách Katalon Studio bắt lỗi Assertion mismatch, ghi log
 *            chi tiết (Log Viewer màu đỏ) và tự động chụp ảnh màn hình bằng chứng.
 *
 * Dữ liệu seed:
 *   - Account : test@eshop.com / Test1234!
 *
 * Kịch bản cố tình FAIL:
 *   - URL thực tế (Actual)   : http://localhost:5173/cart
 *   - URL kỳ vọng (Expected) : .*\/inventory\.html.* (cố tình đặt sai)
 *   - Kết quả mong đợi       : Bước verifyMatch báo FAILED + lưu ảnh màn hình tại
 *                              screenshots/TC03_Assertion_Fail.png
 * ============================================================================
 */

TestObject xp(String xpath) {
    TestObject to = new TestObject()
    to.addProperty("xpath", ConditionType.EQUALS, xpath)
    return to
}

String baseUrl = GlobalVariable.G_BaseUrl ?: "http://localhost:5173"
String email = GlobalVariable.G_DefaultUser ?: "test@eshop.com"
String password = GlobalVariable.G_DefaultPassword ?: "Test1234!"
int timeout = 10

WebUI.comment("=== [CHECKPOINTS FAIL] BẮT ĐẦU KỊCH BẢN CỐ TÌNH FAIL ĐỂ DEMO BÁO LỖI ===")

WebUI.openBrowser("")
WebUI.maximizeWindow()
WebUI.navigateToUrl(baseUrl)
WebUI.waitForPageLoad(timeout)

// 1. Đăng nhập với tài khoản seed
WebUI.click(xp("//header//a[@href='/login']"))
WebUI.setText(xp("//input[@id='email' or @data-cy='email']"), email)
WebUI.setText(xp("//input[@id='password' or @data-cy='password']"), password)
WebUI.click(xp("//button[contains(., 'Sign In')]"))
WebUI.waitForElementVisible(xp("//header//a[contains(., 'Chào,')]"), timeout)

// 2. Thêm sản phẩm đầu tiên và mở trang Giỏ hàng (/cart)
WebUI.click(xp("(//button[contains(., 'Thêm vào giỏ')])[1]"))
WebUI.delay(1)
WebUI.click(xp("//header//a[@href='/cart']"))
WebUI.waitForElementVisible(xp("//h2[contains(., 'Giỏ Hàng')]"), timeout)

// 3. Chụp ảnh màn hình bằng chứng tại trang /cart
String actualUrl = WebUI.getUrl()
String screenshotPath = RunConfiguration.getProjectDir() + "/screenshots/TC03_Assertion_Fail.png"
WebUI.takeScreenshot(screenshotPath)
WebUI.comment("Đã lưu ảnh chụp màn hình bằng chứng tại: " + screenshotPath)

// 4. CHECKPOINT CỐ TÌNH SAI: So sánh URL thực tế (/cart) với Expected sai (/inventory.html)
WebUI.comment("Actual URL   : " + actualUrl)
WebUI.comment("Expected URL : .*/inventory.html.* (Cố tình đặt sai để kích hoạt FAIL)")

try {
    WebUI.verifyMatch(actualUrl, ".*/inventory\\.html.*", true, FailureHandling.CONTINUE_ON_FAILURE)
} finally {
    WebUI.delay(1)
    WebUI.closeBrowser()
}
