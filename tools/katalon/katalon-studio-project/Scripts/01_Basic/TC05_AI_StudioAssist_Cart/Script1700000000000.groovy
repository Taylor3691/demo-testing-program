import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.model.FailureHandling
import internal.GlobalVariable as GlobalVariable

/**
 * ============================================================================
 * TASK 1 - LUỒNG CƠ BẢN 4: AI TESTING (KATALON STUDIOASSIST)
 * ============================================================================
 * Mục tiêu : Minh họa tính năng sinh mã kiểm thử từ ngôn ngữ tự nhiên
 *            (Prompt-to-Code) của trợ lý AI Katalon StudioAssist.
 *
 * PROMPT ĐẦU VÀO CHO STUDIOASSIST:
 *   // StudioAssist: Open EShop at http://localhost:5173, navigate to /login,
 *   // enter email "test@eshop.com" and password "Test1234!", click "Sign In",
 *   // verify welcome greeting is visible, add first product to cart,
 *   // open cart at /cart, verify cart total is visible, and click logout.
 *
 * Dữ liệu seed sử dụng:
 *   - Base URL : http://localhost:5173
 *   - Account  : test@eshop.com / Test1234!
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

WebUI.comment("=== [AI STUDIOASSIST] THỰC THI KỊCH BẢN DO AI SINH TỰ ĐỘNG ===")

// [AI Generated] Bước 1: Mở trình duyệt và truy cập trang chủ EShop
WebUI.openBrowser("")
WebUI.maximizeWindow()
WebUI.navigateToUrl(baseUrl)
WebUI.waitForPageLoad(timeout)

// [AI Generated] Bước 2: Chuyển sang trang đăng nhập và điền tài khoản seed
WebUI.click(xp("//header//a[@href='/login']"))
WebUI.setText(xp("//input[@id='email' or @data-cy='email']"), email)
WebUI.setText(xp("//input[@id='password' or @data-cy='password']"), password)
WebUI.click(xp("//button[contains(., 'Sign In')]"))

// [AI Generated] Bước 3: Xác minh lời chào người dùng hiển thị trên Header
WebUI.verifyElementVisible(xp("//header//a[contains(., 'Chào, Test User')]"), FailureHandling.STOP_ON_FAILURE)
WebUI.comment("AI Step [PASS]: Hiển thị lời chào 'Chào, Test User'")
WebUI.delay(1)

// [AI Generated] Bước 4: Thêm sản phẩm đầu tiên vào giỏ hàng
WebUI.click(xp("(//button[contains(., 'Thêm vào giỏ')])[1]"))
WebUI.delay(1)

// [AI Generated] Bước 5: Mở Giỏ hàng và kiểm tra dòng 'Tổng tạm tính'
WebUI.click(xp("//header//a[@href='/cart']"))
WebUI.waitForElementVisible(xp("//h2[contains(., 'Giỏ Hàng')]"), timeout)
WebUI.verifyElementPresent(xp("//div[contains(., 'Tổng tạm tính')]"), timeout, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("AI Step [PASS]: Giỏ hàng hiển thị 'Tổng tạm tính' chính xác")
WebUI.delay(2)

// [AI Generated] Bước 6: Đăng xuất và đóng trình duyệt
WebUI.click(xp("//header//button[contains(., 'Thoát')]"))
WebUI.waitForElementVisible(xp("//header//a[@href='/login']"), timeout)

WebUI.comment("=== [AI STUDIOASSIST] HOÀN TẤT THỰC THI ===")
WebUI.closeBrowser()
