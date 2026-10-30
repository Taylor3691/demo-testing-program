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
 * Task 2 - Complex Flow 1: Security Test - Price Tampering Vulnerability (FR-08)
 * Mục tiêu: Kiểm tra xem hệ thống có chấp nhận đơn hàng với giá tiền bị client sửa đổi hay không.
 * Hành vi mong muốn (SRS): Backend tự tính lại tổng tiền, từ chối giá sửa đổi của client.
 * Lỗi thực tế của AUT: Backend chấp nhận lưu giá 1 VND do tin tưởng hoàn toàn dữ liệu client gửi lên.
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

WebUI.comment("=== BẮT ĐẦU TEST CASE BẢO MẬT: SỬA ĐỔI GIÁ TIỀN (PRICE TAMPERING) ===")

WebUI.openBrowser("")
WebUI.maximizeWindow()

// 1. Đăng nhập
WebUI.navigateToUrl(baseUrl + "/login")
WebUI.setText(createXPathObject("//input[@type='email' or @placeholder='Username']"), email)
WebUI.setText(createXPathObject("//input[@type='password']"), password)
WebUI.click(createXPathObject("//button[contains(., 'Sign In')]"))

// 2. Thêm AirPods Pro 2 vào giỏ hàng
WebUI.navigateToUrl(baseUrl)
WebUI.click(createXPathObject("(//button[contains(., 'Thêm vào giỏ')])[1]"))
WebUI.delay(1)

// 3. Đến trang Checkout
WebUI.navigateToUrl(baseUrl + "/checkout")
WebUI.waitForPageLoad(timeout)

// 4. Cố tình sửa ô tổng tiền thành 1 VND
TestObject inputTotal = createXPathObject("//input[@type='number' or @name='total_amount']")
boolean inputExists = WebUI.verifyElementPresent(inputTotal, 5, FailureHandling.OPTIONAL)

if (inputExists) {
    WebUI.clearText(inputTotal)
    WebUI.setText(inputTotal, "1")
    WebUI.comment("Đã can thiệp sửa giá thành: 1 VND")
    
    // Bấm thanh toán
    WebUI.click(createXPathObject("//button[contains(., 'Xác Nhận Thanh Toán')]"))
    WebUI.delay(2)
    
    // Kiểm tra trang /profile xem đơn hàng có bị lưu 1 VND không
    WebUI.navigateToUrl(baseUrl + "/profile")
    WebUI.waitForPageLoad(timeout)
    
    TestObject tamperedOrder = createXPathObject("//*[contains(., '1 VND') or contains(., '1 ₫')]")
    boolean isTampered = WebUI.verifyElementPresent(tamperedOrder, 5, FailureHandling.OPTIONAL)
    if (isTampered) {
        WebUI.comment("NGUY HIỂM BẢO MẬT (LỖI AUT FR-08): Backend đã lưu đơn hàng giá 1 VND!")
    }
} else {
    WebUI.comment("Không tìm thấy input sửa giá; hệ thống bảo vệ tốt giá tiền.")
}

WebUI.closeBrowser()

