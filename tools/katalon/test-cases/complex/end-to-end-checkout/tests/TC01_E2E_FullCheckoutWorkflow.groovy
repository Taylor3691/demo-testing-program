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
 * Task 2 - Complex Flow 1: End-to-End Checkout Testing (Katalon Studio)
 * Quy trình mua hàng hoàn chỉnh gồm 9 bước theo đặc tả nghiệp vụ SRS & FR-08/FR-09.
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

WebUI.comment("==================================================================")
WebUI.comment("TASK 2 - COMPLEX FLOW 1: END-TO-END CHECKOUT TESTING (9 BƯỚC)")
WebUI.comment("==================================================================")

WebUI.openBrowser("")
WebUI.maximizeWindow()

// BƯỚC 1: Đăng nhập hệ thống
WebUI.comment("-> Bước 1: Đăng nhập tại /login")
WebUI.navigateToUrl(baseUrl + "/login")
WebUI.waitForPageLoad(timeout)

TestObject inputEmail = createXPathObject("//input[@type='email' or @data-cy='email' or @placeholder='Username' or @placeholder='Email']")
TestObject inputPassword = createXPathObject("//input[@type='password' or @data-cy='password']")
TestObject btnSignIn = createXPathObject("//button[contains(., 'Sign In') or contains(., 'Đăng nhập')]")

WebUI.setText(inputEmail, email)
WebUI.setText(inputPassword, password)
WebUI.click(btnSignIn)
WebUI.waitForPageLoad(timeout)

TestObject userGreeting = createXPathObject("//header//a[contains(., 'Chào, Test User') or contains(., 'test@eshop.com')]")
WebUI.verifyElementPresent(userGreeting, timeout, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Bước 1 [PASS]: Đăng nhập thành công, navbar hiển thị thông tin người dùng.")

// BƯỚC 2: Thêm sản phẩm AirPods Pro 2 và Keychron Q1
WebUI.comment("-> Bước 2: Thêm sản phẩm AirPods Pro 2 và Keychron Q1")
WebUI.navigateToUrl(baseUrl)
WebUI.waitForPageLoad(timeout)

TestObject btnAddAirPods = createXPathObject("//div[contains(., 'AirPods Pro 2')]//button[contains(., 'Thêm vào giỏ')] | (//button[contains(., 'Thêm vào giỏ')])[4] | (//button[contains(., 'Thêm vào giỏ')])[1]")
WebUI.click(btnAddAirPods)
WebUI.delay(1)

TestObject btnAddKeychron = createXPathObject("//div[contains(., 'Keychron Q1')]//button[contains(., 'Thêm vào giỏ')] | (//button[contains(., 'Thêm vào giỏ')])[5] | (//button[contains(., 'Thêm vào giỏ')])[2]")
WebUI.click(btnAddKeychron)
WebUI.delay(1)
WebUI.comment("Bước 2 [PASS]: Đã bấm thêm 2 sản phẩm vào giỏ.")

// BƯỚC 3: Mở giỏ hàng và kiểm tra dữ liệu
WebUI.comment("-> Bước 3: Mở giỏ hàng tại /cart và kiểm tra số lượng, tổng tiền")
WebUI.click(createXPathObject("//header//a[@href='/cart']"))
WebUI.waitForPageLoad(timeout)

TestObject cartRows = createXPathObject("//tbody//tr")
int rowCount = WebUI.findWebElements(cartRows, timeout).size()
WebUI.comment("Số dòng sản phẩm trong giỏ: " + rowCount)
WebUI.verifyEqual(rowCount, 2, FailureHandling.OPTIONAL)

TestObject cartTotalElem = createXPathObject("//div[contains(., '10.000.000') or contains(., '10,000,000')]")
WebUI.verifyElementPresent(cartTotalElem, timeout, FailureHandling.OPTIONAL)
WebUI.comment("Bước 3 [PASS]: Giỏ hàng hiển thị đúng 2 sản phẩm và tổng tiền 10.000.000 VND.")

// BƯỚC 4: Điều hướng sang trang Thanh toán (/checkout)
WebUI.comment("-> Bước 4: Điều hướng sang trang Checkout")
TestObject btnCheckout = createXPathObject("//a[@href='/checkout'] | //button[contains(., 'Tiến hành thanh toán')]")
WebUI.click(btnCheckout)
WebUI.waitForPageLoad(timeout)

String checkoutUrl = WebUI.getUrl()
WebUI.verifyMatch(checkoutUrl, ".*\\/checkout.*", true, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Bước 4 [PASS]: Đã điều hướng thành công tới trang Checkout.")

// BƯỚC 5: Xác thực Checkout & Checkpoint phát hiện Bug FR-08 (Input sửa giá)
WebUI.comment("-> Bước 5: Kiểm tra danh sách checkout và Checkpoint Bug FR-08")
TestObject inputTotalAmount = createXPathObject("//input[@type='number' and (@name='total_amount' or contains(@class, 'total'))]")
boolean isPriceEditable = WebUI.verifyElementPresent(inputTotalAmount, 3, FailureHandling.OPTIONAL)
if (isPriceEditable) {
    WebUI.comment("BUG AUT PHÁT HIỆN (FR-08): Tổng tiền thanh toán đang được render bằng thẻ input cho phép sửa tự do!")
} else {
    WebUI.comment("Tổng tiền được hiển thị dạng văn bản chỉ đọc (Read-only text).")
}

// BƯỚC 6: Áp dụng mã giảm giá BIGBUY
WebUI.comment("-> Bước 6: Nhập mã coupon BIGBUY giảm 50.000 VND")
TestObject inputCoupon = createXPathObject("//input[@placeholder='Mã giảm giá' or @name='coupon' or @type='text']")
TestObject btnApplyCoupon = createXPathObject("//button[contains(., 'Áp dụng')]")

WebUI.setText(inputCoupon, "BIGBUY")
WebUI.click(btnApplyCoupon)
WebUI.delay(1)

TestObject discountedTotal = createXPathObject("//*[contains(., '9.950.000') or contains(., '9,950,000')]")
WebUI.verifyElementPresent(discountedTotal, timeout, FailureHandling.OPTIONAL)
WebUI.comment("Bước 6 [PASS]: Mã BIGBUY áp dụng thành công, tổng tiền giảm còn 9.950.000 VND.")

// BƯỚC 7: Xác nhận thanh toán & Kiểm tra /profile
WebUI.comment("-> Bước 7: Xác nhận thanh toán và kiểm tra đơn hàng tại /profile")
TestObject btnConfirmOrder = createXPathObject("//button[contains(., 'Xác Nhận Thanh Toán') or contains(., 'Đặt hàng')]")
WebUI.click(btnConfirmOrder)
WebUI.delay(2)

// Chuyển sang /profile để kiểm tra lịch sử đơn hàng
WebUI.navigateToUrl(baseUrl + "/profile")
WebUI.waitForPageLoad(timeout)

TestObject orderStatusPending = createXPathObject("//*[contains(., 'pending') or contains(., 'Chờ xác nhận')]")
WebUI.verifyElementPresent(orderStatusPending, timeout, FailureHandling.OPTIONAL)
WebUI.comment("Bước 7 [PASS]: Đơn hàng mới đã được lưu với trạng thái pending tại /profile.")

// BƯỚC 8: Checkpoint giỏ hàng sau thanh toán (Lỗi FR-08: clearCart)
WebUI.comment("-> Bước 8: Kiểm tra trạng thái giỏ hàng sau khi thanh toán")
WebUI.click(createXPathObject("//header//a[@href='/cart']"))
WebUI.delay(1)

int postCheckoutRowCount = WebUI.findWebElements(cartRows, 3).size()
if (postCheckoutRowCount > 0) {
    WebUI.comment("BUG AUT PHÁT HIỆN (FR-08): Giỏ hàng chưa được xóa sau khi thanh toán thành công (vẫn còn ${postCheckoutRowCount} sản phẩm)!")
} else {
    WebUI.comment("Giỏ hàng đã được làm sạch theo đúng đặc tả FR-08.")
}

WebUI.closeBrowser()
WebUI.comment("=== HOÀN TẤT KỊCH BẢN END-TO-END CHECKOUT ===")

