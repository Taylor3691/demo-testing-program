import static com.kms.katalon.core.checkpoint.CheckpointFactory.findCheckpoint
import static com.kms.katalon.core.testcase.TestCaseFactory.findTestCase
import static com.kms.katalon.core.testdata.TestDataFactory.findTestData
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.webui.driver.DriverFactory
import com.kms.katalon.core.model.FailureHandling
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import internal.GlobalVariable as GlobalVariable
import org.openqa.selenium.By
import org.openqa.selenium.WebDriver
import org.openqa.selenium.WebElement

/**
 * Task 1 - Core Testing Flows (Basic Test): Checkpoints & Assertions (Pass Case)
 * Luồng chuẩn: Đăng nhập -> Thêm sản phẩm vào giỏ -> Mở giỏ hàng -> Đăng xuất
 * Kỳ vọng: Tất cả các checkpoint (URL, title, text, visibility) đều PASS
 */

// Helper tạo TestObject động qua XPath
TestObject createXPathObject(String xpath) {
    TestObject to = new TestObject()
    to.addProperty("xpath", ConditionType.EQUALS, xpath)
    return to
}

String baseUrl = GlobalVariable.G_BaseUrl ?: "http://localhost:5173"
String email = GlobalVariable.G_DefaultUser ?: "test@eshop.com"
String password = GlobalVariable.G_DefaultPassword ?: "Test1234!"
int timeout = 10

WebUI.comment("=== BẮT ĐẦU KỊCH BẢN PASS CHECKPOINTS & ASSERTIONS ===")

// 1. Mở trình duyệt và truy cập trang chủ
WebUI.openBrowser("")
WebUI.maximizeWindow()
WebUI.navigateToUrl(baseUrl)
WebUI.waitForPageLoad(timeout)

// Checkpoint 1: Xác minh tiêu đề hoặc phần tử trang chủ hiển thị
TestObject homeHeading = createXPathObject("//main//h1[contains(., 'Danh Sách') or contains(., 'Sản Phẩm') or text()]")
WebUI.verifyElementPresent(homeHeading, timeout, FailureHandling.STOP_ON_FAILURE)

// 2. Chuyển sang trang Đăng nhập (/login)
TestObject loginLink = createXPathObject("//header//a[@href='/login']")
WebUI.click(loginLink)
WebUI.waitForPageLoad(timeout)

// Checkpoint 2: Xác thực URL chuyển hướng đúng sang /login
String currentUrl = WebUI.getUrl()
WebUI.verifyMatch(currentUrl, ".*\\/login.*", true, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Checkpoint URL Login [PASS]: " + currentUrl)

// 3. Nhập email, mật khẩu và bấm Sign In
TestObject inputEmail = createXPathObject("//input[@type='email' or @data-cy='email' or @placeholder='Username' or @placeholder='Email']")
TestObject inputPassword = createXPathObject("//input[@type='password' or @data-cy='password']")
TestObject btnSignIn = createXPathObject("//button[contains(., 'Sign In') or contains(., 'Đăng nhập')]")

WebUI.setText(inputEmail, email)
WebUI.setEncryptedText(inputPassword, password) // Hoặc WebUI.setText nếu plain-text
WebUI.click(btnSignIn)

// Checkpoint 3: Xác nhận đăng nhập thành công - Chuyển về trang chủ và hiển thị tên người dùng
TestObject userGreeting = createXPathObject("//header//a[contains(., 'Chào, Test User') or contains(., 'test@eshop.com')]")
WebUI.verifyElementPresent(userGreeting, timeout, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Checkpoint Người dùng đăng nhập thành công [PASS]")

// 4. Thêm sản phẩm đầu tiên vào giỏ hàng (AirPods Pro 2 hoặc item đầu tiên)
TestObject btnAddToCart = createXPathObject("(//button[contains(., 'Thêm vào giỏ')])[1]")
WebUI.verifyElementVisible(btnAddToCart, FailureHandling.STOP_ON_FAILURE)
WebUI.click(btnAddToCart)
WebUI.delay(1)

// 5. Mở trang Giỏ hàng (/cart)
TestObject cartLink = createXPathObject("//header//a[@href='/cart']")
WebUI.click(cartLink)
WebUI.waitForPageLoad(timeout)

// Checkpoint 4: Xác thực URL giỏ hàng và bảng danh sách sản phẩm
currentUrl = WebUI.getUrl()
WebUI.verifyMatch(currentUrl, ".*\\/cart.*", true, FailureHandling.STOP_ON_FAILURE)

TestObject cartHeading = createXPathObject("//h2[contains(., 'Giỏ Hàng')]")
WebUI.verifyElementPresent(cartHeading, timeout, FailureHandling.STOP_ON_FAILURE)

TestObject cartTable = createXPathObject("//main//tbody//tr")
WebUI.verifyElementPresent(cartTable, timeout, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Checkpoint Danh sách sản phẩm trong giỏ hàng hiển thị chính xác [PASS]")

// 6. Đăng xuất khỏi hệ thống
TestObject btnLogout = createXPathObject("//header//button[contains(., 'Thoát') or contains(., 'Đăng xuất')]")
WebUI.click(btnLogout)
WebUI.delay(1)

// Checkpoint 5: Xác nhận đã đăng xuất (Nút đăng nhập quay lại trên navbar)
WebUI.verifyElementPresent(loginLink, timeout, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Checkpoint Đăng xuất hoàn tất [PASS]")

WebUI.closeBrowser()
WebUI.comment("=== HOÀN TẤT KỊCH BẢN PASS VỚI TOÀN BỘ CHECKPOINT HỢP LỆ ===")

