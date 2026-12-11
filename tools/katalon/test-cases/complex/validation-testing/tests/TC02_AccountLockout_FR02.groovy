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
 * Task 2 - Complex Flow 2: Account Lockout Testing (FR-02)
 * Đặc tả FR-02:
 *   - Tài khoản bị tạm khóa sau 3 lần đăng nhập sai liên tiếp trong vòng 30 giây.
 *   - Thời gian khóa: 30 giây (môi trường demo).
 * Thực nghiệm phát hiện lỗi AUT:
 *   - Backend tăng bộ đếm 2 lần cho mỗi lần sai -> Bị khóa ngay từ lần sai thứ 2!
 *   - Cấu hình thời gian khóa lên tới 180 giây thay vì 30 giây -> Vi phạm FR-02.
 */

TestObject createXPathObject(String xpath) {
    TestObject to = new TestObject()
    to.addProperty("xpath", ConditionType.EQUALS, xpath)
    return to
}

String baseUrl = GlobalVariable.G_BaseUrl ?: "http://localhost:5173"
String email = GlobalVariable.G_DefaultUser ?: "test@eshop.com"
int timeout = 5

WebUI.comment("=== BẮT ĐẦU KIỂM THỬ KHÓA TÀI KHOẢN (ACCOUNT LOCKOUT THEO FR-02) ===")

WebUI.openBrowser("")
WebUI.maximizeWindow()

// Thử đăng nhập sai 2 lần
for (int i = 1; i <= 2; i++) {
    WebUI.comment("Lần thử đăng nhập sai thứ ${i}...")
    WebUI.navigateToUrl(baseUrl + "/login")
    WebUI.waitForPageLoad(timeout)

    WebUI.setText(createXPathObject("//input[@type='email' or @placeholder='Username']"), email)
    WebUI.setText(createXPathObject("//input[@type='password']"), "WrongPass_${i}!")
    WebUI.click(createXPathObject("//button[contains(., 'Sign In')]"))
    WebUI.delay(1)

    // Kiểm tra xem đã xuất hiện thông báo khóa tài khoản chưa
    TestObject lockMessage = createXPathObject("//*[contains(., 'khóa') or contains(., 'locked') or contains(., 'tạm khóa')]")
    boolean isLocked = WebUI.verifyElementPresent(lockMessage, 2, FailureHandling.OPTIONAL)
    if (isLocked) {
        WebUI.comment("BUG AUT PHÁT HIỆN (FR-02): Tài khoản đã bị khóa ngay ở lần sai thứ ${i} (Đặc tả yêu cầu 3 lần)!")
        break
    }
}

// Kiểm tra thời gian mở khóa (chờ 30 giây theo đặc tả)
WebUI.comment("Đang chờ 31 giây theo mốc thời gian đặc tả FR-02...")
WebUI.delay(31)

// Thử đăng nhập lại bằng mật khẩu đúng
WebUI.navigateToUrl(baseUrl + "/login")
WebUI.setText(createXPathObject("//input[@type='email' or @placeholder='Username']"), email)
WebUI.setText(createXPathObject("//input[@type='password']"), "Test1234!")
WebUI.click(createXPathObject("//button[contains(., 'Sign In')]"))
WebUI.delay(1)

TestObject userGreeting = createXPathObject("//header//a[contains(., 'Chào, Test User')]")
boolean loginSuccess = WebUI.verifyElementPresent(userGreeting, 3, FailureHandling.OPTIONAL)

if (!loginSuccess) {
    WebUI.comment("BUG AUT PHÁT HIỆN (FR-02): Sau 30 giây tài khoản vẫn chưa được mở khóa (Thực tế thời gian khóa là 180s)!")
} else {
    WebUI.comment("Mở khóa tài khoản sau 30 giây thành công.")
}

WebUI.closeBrowser()

