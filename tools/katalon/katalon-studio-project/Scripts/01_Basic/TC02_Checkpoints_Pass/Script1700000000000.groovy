import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.model.FailureHandling
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import internal.GlobalVariable as GlobalVariable

/**
 * ============================================================================
 * TASK 1 - LUỒNG CƠ BẢN 2A: CHECKPOINTS & ASSERTIONS (PASS CASE)
 * ============================================================================
 * Mục tiêu : Xác minh 5 Checkpoint chuẩn trên luồng Đăng nhập -> Giỏ hàng -> Thoát.
 *
 * Dữ liệu seed (Profiles/default.glbl):
 *   - Base URL : http://localhost:5173
 *   - Email    : test@eshop.com
 *   - Password : Test1234!
 *
 * Danh sách 5 Checkpoints cần xác thực (Tất cả kỳ vọng PASS):
 *   - Checkpoint 1: Trang chủ hiển thị tiêu đề "Danh sách sản phẩm"
 *   - Checkpoint 2: Điều hướng đúng sang URL chứa "/login"
 *   - Checkpoint 3: Đăng nhập thành công, Header hiển thị "Chào, Test User"
 *   - Checkpoint 4: Trang Giỏ hàng đúng URL "/cart", có tiêu đề "Giỏ Hàng" và >= 1 dòng sản phẩm
 *   - Checkpoint 5: Đăng xuất thành công, liên kết "Đăng nhập" xuất hiện lại trên Header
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

WebUI.comment("=== [CHECKPOINTS PASS] BẮT ĐẦU KIỂM TRA 5 CHECKPOINTS ===")
WebUI.comment("Seed Data -> URL: ${baseUrl} | Account: ${email} / ${password}")

WebUI.openBrowser("")
WebUI.maximizeWindow()
WebUI.navigateToUrl(baseUrl)
WebUI.waitForPageLoad(timeout)

// Checkpoint 1: Kiểm tra tiêu đề trang chủ "Danh sách sản phẩm"
WebUI.verifyElementPresent(xp("//main//h1[contains(., 'Danh sách sản phẩm')]"), timeout, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Checkpoint 1 [PASS]: Trang chủ hiển thị tiêu đề 'Danh sách sản phẩm'")

// Chuyển sang trang Đăng nhập
WebUI.click(xp("//header//a[@href='/login']"))
WebUI.waitForPageLoad(timeout)

// Checkpoint 2: Kiểm tra URL hiện tại khớp /login
String currentUrl = WebUI.getUrl()
WebUI.verifyMatch(currentUrl, ".*/login.*", true, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Checkpoint 2 [PASS]: URL chuyển hướng đúng '/login' -> " + currentUrl)

// Điền thông tin tài khoản seed và bấm Sign In
WebUI.setText(xp("//input[@id='email' or @data-cy='email']"), email)
WebUI.setText(xp("//input[@id='password' or @data-cy='password']"), password)
WebUI.click(xp("//button[contains(., 'Sign In')]"))

// Checkpoint 3: Kiểm tra lời chào "Chào, Test User" xuất hiện trên Header
WebUI.verifyElementPresent(xp("//header//a[contains(., 'Chào, Test User')]"), timeout, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Checkpoint 3 [PASS]: Đăng nhập thành công, hiển thị 'Chào, Test User'")
WebUI.delay(1)

// Thêm sản phẩm đầu tiên vào giỏ hàng
TestObject btnAdd = xp("(//button[contains(., 'Thêm vào giỏ')])[1]")
WebUI.verifyElementVisible(btnAdd, FailureHandling.STOP_ON_FAILURE)
WebUI.click(btnAdd)
WebUI.delay(1)

// Mở trang Giỏ hàng
WebUI.click(xp("//header//a[@href='/cart']"))
WebUI.waitForPageLoad(timeout)

// Checkpoint 4: Xác thực URL /cart, tiêu đề "Giỏ Hàng" và bảng có ít nhất 1 dòng sản phẩm
currentUrl = WebUI.getUrl()
WebUI.verifyMatch(currentUrl, ".*/cart.*", true, FailureHandling.STOP_ON_FAILURE)
WebUI.verifyElementPresent(xp("//h2[contains(., 'Giỏ Hàng')]"), timeout, FailureHandling.STOP_ON_FAILURE)
WebUI.verifyElementPresent(xp("//main//tbody//tr"), timeout, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Checkpoint 4 [PASS]: URL '/cart' hợp lệ và bảng giỏ hàng hiển thị sản phẩm")
WebUI.delay(2)

// Đăng xuất khỏi hệ thống
WebUI.click(xp("//header//button[contains(., 'Thoát')]"))

// Checkpoint 5: Xác nhận nút 'Đăng nhập' quay trở lại trên Header
WebUI.verifyElementPresent(xp("//header//a[@href='/login']"), timeout, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Checkpoint 5 [PASS]: Đăng xuất hoàn tất, nút 'Đăng nhập' hiển thị lại")
WebUI.delay(1)

WebUI.comment("=== [CHECKPOINTS PASS] TẤT CẢ 5/5 CHECKPOINTS ĐỀU PASSED ===")
WebUI.closeBrowser()
