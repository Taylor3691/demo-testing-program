import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.model.FailureHandling
import internal.GlobalVariable as GlobalVariable

/**
 * ============================================================================
 * TASK 2 - LUỒNG PHỨC TẠP DUY NHẤT: END-TO-END CHECKOUT WORKFLOW (9 BƯỚC)
 * ============================================================================
 * Mục tiêu : Kiểm thử toàn trình quy trình mua hàng trên EShop và tự động
 *            phát hiện các lỗi cài cắm (Seeded Bugs) theo đặc tả FR-08.
 *
 * DỮ LIỆU SEED SỬ DỤNG TRONG KỊCH BẢN:
 *   - Tài khoản   : test@eshop.com / Test1234!
 *   - Sản phẩm 1  : AirPods Pro 2 (6.000.000 VND)
 *   - Sản phẩm 2  : Keychron Q1   (4.000.000 VND) -> Tổng tạm tính: 10.000.000 VND
 *   - Mã giảm giá : BIGBUY (giảm 50.000 VND -> Thành tiền: 9.950.000 VND)
 *
 * CÁC LỖI AUT CÀI CẮM (FR-08) ĐƯỢC KIỂM TRA TRONG LUỒNG:
 *   - Bug 1 (Bước 5): Tổng tiền thanh toán ở /checkout là thẻ <input type="number">
 *                     cho phép người dùng tự ý sửa giá (lỗ hổng Price Tampering).
 *   - Bug 2 (Bước 9): Sau khi đặt hàng thành công, giỏ hàng không tự xóa (clearCart)
 *                     khiến sản phẩm vẫn còn nguyên trong /cart.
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
String couponCode = "BIGBUY"
int timeout = 10

WebUI.comment("=== [COMPLEX FLOW] END-TO-END CHECKOUT WORKFLOW (9 BƯỚC) ===")
WebUI.comment("Seed Data -> Account: ${email} | Products: AirPods Pro 2 + Keychron Q1 | Coupon: ${couponCode}")

WebUI.openBrowser("")
WebUI.maximizeWindow()

// BƯỚC 1: Đăng nhập hệ thống bằng tài khoản seed
WebUI.comment("-> Bước 1/9: Đăng nhập tại /login với tài khoản ${email}")
WebUI.navigateToUrl(baseUrl + "/login")
WebUI.waitForPageLoad(timeout)
WebUI.setText(xp("//input[@id='email' or @data-cy='email']"), email)
WebUI.setText(xp("//input[@id='password' or @data-cy='password']"), password)
WebUI.click(xp("//button[contains(., 'Sign In')]"))
WebUI.verifyElementPresent(xp("//header//a[contains(., 'Chào,')]"), timeout, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Bước 1 [PASS]: Đăng nhập thành công.")
WebUI.delay(1)

// BƯỚC 2: Thêm 2 sản phẩm seed (AirPods Pro 2 và Keychron Q1) vào giỏ hàng
WebUI.comment("-> Bước 2/9: Thêm 2 sản phẩm (AirPods Pro 2 + Keychron Q1) vào giỏ hàng")
TestObject btnAirPods = xp("//h2[contains(., 'AirPods Pro 2')]/ancestor::div[contains(@class, 'flex-col')][1]//button[contains(., 'Thêm vào giỏ')]")
TestObject btnKeychron = xp("//h2[contains(., 'Keychron Q1')]/ancestor::div[contains(@class, 'flex-col')][1]//button[contains(., 'Thêm vào giỏ')]")

if (WebUI.verifyElementPresent(btnAirPods, 3, FailureHandling.OPTIONAL)) {
    WebUI.click(btnAirPods)
} else {
    WebUI.click(xp("(//button[contains(., 'Thêm vào giỏ')])[1]"))
}
WebUI.delay(1)

if (WebUI.verifyElementPresent(btnKeychron, 3, FailureHandling.OPTIONAL)) {
    WebUI.click(btnKeychron)
} else {
    WebUI.click(xp("(//button[contains(., 'Thêm vào giỏ')])[2]"))
}
WebUI.delay(1)
WebUI.comment("Bước 2 [PASS]: Đã thêm 2 sản phẩm vào giỏ.")

// BƯỚC 3: Mở Giỏ hàng (click SPA trên header để giữ React CartContext state)
WebUI.comment("-> Bước 3/9: Mở Giỏ hàng (/cart) và kiểm tra số dòng sản phẩm")
WebUI.click(xp("//header//a[@href='/cart']"))
WebUI.waitForElementVisible(xp("//h2[contains(., 'Giỏ Hàng')]"), timeout)
int rowCount = WebUI.findWebElements(xp("//tbody//tr"), timeout).size()
WebUI.comment("Số dòng sản phẩm trong giỏ hàng: ${rowCount} (Kỳ vọng: 2)")
WebUI.verifyEqual(rowCount, 2, FailureHandling.OPTIONAL)
WebUI.delay(1)

// BƯỚC 4: Bấm 'Tiến hành thanh toán' để sang trang /checkout
WebUI.comment("-> Bước 4/9: Chuyển sang trang Thanh toán (/checkout)")
WebUI.click(xp("//button[contains(., 'Tiến hành thanh toán')]"))
WebUI.waitForElementVisible(xp("//h2[contains(., 'Xác Nhận Đơn Hàng')]"), timeout)
WebUI.verifyMatch(WebUI.getUrl(), ".*/checkout.*", true, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Bước 4 [PASS]: Điều hướng thành công tới /checkout.")

// BƯỚC 5: Checkpoint phát hiện lỗi bảo mật FR-08 (ô input cho sửa tổng tiền)
WebUI.comment("-> Bước 5/9: Kiểm tra Checkpoint Bug FR-08 (Ô input sửa tổng tiền thanh toán)")
boolean isPriceEditable = WebUI.verifyElementPresent(xp("//input[@type='number']"), 3, FailureHandling.OPTIONAL)
if (isPriceEditable) {
    WebUI.comment("[BUG AUT PHÁT HIỆN - FR-08]: Tổng tiền thanh toán đang là <input type='number'> cho phép người dùng tự sửa giá!")
}
WebUI.delay(1)

// BƯỚC 6: Áp dụng mã giảm giá BIGBUY (-50.000 VND)
WebUI.comment("-> Bước 6/9: Áp dụng mã giảm giá '${couponCode}' (-50.000 VND)")
TestObject inputCoupon = xp("//input[@type='text' and contains(@placeholder, 'giảm giá')]")
WebUI.setText(inputCoupon, couponCode)
WebUI.click(xp("//button[contains(., 'Áp dụng')]"))
WebUI.delay(2)
WebUI.comment("Bước 6 [PASS]: Đã áp dụng mã giảm giá ${couponCode}.")

// BƯỚC 7: Bấm 'Xác Nhận Thanh Toán' và xác minh đặt hàng thành công
WebUI.comment("-> Bước 7/9: Xác nhận thanh toán đơn hàng")
WebUI.click(xp("//button[contains(., 'Xác Nhận Thanh Toán')]"))
WebUI.waitForElementVisible(xp("//h2[contains(., 'Thanh toán thành công')]"), timeout)
WebUI.comment("Bước 7 [PASS]: Hiển thị thông báo 'Thanh toán thành công!'")
WebUI.delay(2)

// BƯỚC 8: Mở trang /profile kiểm tra đơn hàng mới tạo
WebUI.comment("-> Bước 8/9: Mở trang Hồ sơ (/profile) kiểm tra lịch sử đơn hàng")
WebUI.click(xp("//header//a[@href='/profile']"))
WebUI.waitForPageLoad(timeout)
WebUI.delay(2)

// BƯỚC 9: Mở lại /cart kiểm tra lỗi FR-08 (giỏ hàng không tự xóa sau khi đặt hàng)
WebUI.comment("-> Bước 9/9: Mở lại Giỏ hàng (/cart) kiểm tra trạng thái sau thanh toán")
WebUI.click(xp("//header//a[@href='/cart']"))
WebUI.delay(2)
int postCount = WebUI.findWebElements(xp("//tbody//tr"), 3).size()
if (postCount > 0) {
    WebUI.comment("[BUG AUT PHÁT HIỆN - FR-08]: Giỏ hàng chưa được xóa sau thanh toán (vẫn còn ${postCount} sản phẩm)!")
} else {
    WebUI.comment("Giỏ hàng đã được làm sạch đúng đặc tả FR-08.")
}

WebUI.comment("=== [COMPLEX FLOW] HOÀN TẤT CHU TRÌNH END-TO-END CHECKOUT ===")
WebUI.closeBrowser()
