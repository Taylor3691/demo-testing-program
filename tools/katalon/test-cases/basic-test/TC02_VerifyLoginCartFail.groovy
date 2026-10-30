import static com.kms.katalon.core.checkpoint.CheckpointFactory.findCheckpoint
import static com.kms.katalon.core.testcase.TestCaseFactory.findTestCase
import static com.kms.katalon.core.testdata.TestDataFactory.findTestData
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.model.FailureHandling
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import internal.GlobalVariable as GlobalVariable

/**
 * Task 1 - Core Testing Flows (Basic Test): Checkpoints & Assertions (Deliberate Fail Case)
 * Mục tiêu: Chứng minh khả năng bắt lỗi, ghi log chi tiết và chụp ảnh màn hình của Katalon khi Assertions không khớp.
 * Kịch bản: Cố tình kiểm tra URL kỳ vọng là '/inventory.html' thay vì URL thực tế là '/cart'.
 */

TestObject createXPathObject(String xpath) {
    TestObject to = new TestObject()
    to.addProperty("xpath", ConditionType.EQUALS, xpath)
    return to
}

String baseUrl = GlobalVariable.G_BaseUrl ?: "http://localhost:5173"
String email = GlobalVariable.G_DefaultUser ?: "test@eshop.com"
String password = GlobalVariable.G_DefaultPassword ?: "Test1234!"
int timeout = 10

WebUI.comment("=== BẮT ĐẦU KỊCH BẢN CỐ TÌNH FAIL ĐỂ PHÂN TÍCH BÁO CÁO LỖI ===")

WebUI.openBrowser("")
WebUI.maximizeWindow()
WebUI.navigateToUrl(baseUrl)

// 1. Chuyển sang /login
TestObject loginLink = createXPathObject("//header//a[@href='/login']")
WebUI.click(loginLink)

// 2. Nhập thông tin đăng nhập
TestObject inputEmail = createXPathObject("//input[@type='email' or @data-cy='email' or @placeholder='Username' or @placeholder='Email']")
TestObject inputPassword = createXPathObject("//input[@type='password' or @data-cy='password']")
TestObject btnSignIn = createXPathObject("//button[contains(., 'Sign In') or contains(., 'Đăng nhập')]")

WebUI.setText(inputEmail, email)
WebUI.setText(inputPassword, password)
WebUI.click(btnSignIn)

// 3. Thêm sản phẩm vào giỏ
TestObject btnAddToCart = createXPathObject("(//button[contains(., 'Thêm vào giỏ')])[1]")
WebUI.waitForElementVisible(btnAddToCart, timeout)
WebUI.click(btnAddToCart)

// 4. Mở trang Giỏ hàng
TestObject cartLink = createXPathObject("//header//a[@href='/cart']")
WebUI.click(cartLink)
WebUI.waitForPageLoad(timeout)

String actualUrl = WebUI.getUrl()
WebUI.comment("URL thực tế của trang giỏ hàng: " + actualUrl)

// CHECKPOINT CỐ TÌNH SAI (DELIBERATE FAILURE):
// Thực tế URL là '/cart', nhưng kỳ vọng sai là '/inventory.html' (giả định từ SauceDemo)
WebUI.comment("Đang thực hiện checkpoint kiểm tra Expected URL sai: '/inventory.html'...")
try {
    WebUI.verifyMatch(actualUrl, ".*\\/inventory\\.html.*", true, FailureHandling.CONTINUE_ON_FAILURE)
} catch (Exception e) {
    WebUI.comment("Katalon đã bắt được ngoại lệ Assertion: " + e.getMessage())
}

// Chụp ảnh màn hình bằng chứng lỗi tự động
WebUI.takeScreenshot("test-summary/screenshots/TC02_Katalon_Assertion_Fail.png")

WebUI.comment("Đã lưu screenshot minh chứng lỗi. Katalon đánh dấu trạng thái FAIL đúng như thiết kế.")
WebUI.closeBrowser()

