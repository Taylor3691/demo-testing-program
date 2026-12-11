import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import internal.GlobalVariable as GlobalVariable

/**
 * ============================================================================
 * TASK 1 - LUỒNG CƠ BẢN 1: RECORD & PLAYBACK (Katalon Web Recorder)
 * ============================================================================
 * Mục tiêu : Minh họa ghi thao tác người dùng và phát lại tự động trên Chrome.
 *
 * Dữ liệu seed (Profiles/default.glbl):
 *   - Base URL : http://localhost:5173
 *   - Email    : test@eshop.com
 *   - Password : Test1234!
 *
 * Các bước thực thi:
 *   Bước 1: Mở trình duyệt & truy cập trang chủ EShop
 *   Bước 2: Chuyển sang trang Đăng nhập (/login)
 *   Bước 3: Nhập tài khoản seed (test@eshop.com / Test1234!) và bấm Sign In
 *   Bước 4: Thêm sản phẩm đầu tiên vào giỏ hàng
 *   Bước 5: Mở Giỏ hàng (/cart) kiểm tra sản phẩm đã thêm
 *   Bước 6: Bấm Thoát (Đăng xuất) và đóng trình duyệt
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

WebUI.comment("=== [RECORD & PLAYBACK] BẮT ĐẦU PHÁT LẠI KỊCH BẢN TRÊN ESHOP ===")
WebUI.comment("Seed Data -> URL: ${baseUrl} | Account: ${email} / ${password}")

// Bước 1: Mở trình duyệt và truy cập trang chủ EShop
WebUI.comment("Bước 1: Mở Chrome và truy cập trang chủ ${baseUrl}")
WebUI.openBrowser("")
WebUI.maximizeWindow()
WebUI.navigateToUrl(baseUrl)
WebUI.waitForPageLoad(timeout)
WebUI.delay(1)

// Bước 2: Nhấp liên kết 'Đăng nhập' trên thanh điều hướng
WebUI.comment("Bước 2: Nhấp liên kết 'Đăng nhập' trên Header")
WebUI.click(xp("//header//a[@href='/login']"))
WebUI.waitForPageLoad(timeout)

// Bước 3: Nhập Email & Mật khẩu từ tài khoản seed rồi bấm Sign In
WebUI.comment("Bước 3: Nhập email '${email}' và mật khẩu '${password}', bấm 'Sign In'")
WebUI.setText(xp("//input[@id='email' or @data-cy='email']"), email)
WebUI.setText(xp("//input[@id='password' or @data-cy='password']"), password)
WebUI.delay(1)
WebUI.click(xp("//button[contains(., 'Sign In')]"))
WebUI.waitForElementVisible(xp("//header//a[contains(., 'Chào,')]"), timeout)
WebUI.delay(1)

// Bước 4: Nhấp 'Thêm vào giỏ' ở sản phẩm đầu tiên
WebUI.comment("Bước 4: Thêm sản phẩm đầu tiên trên trang chủ vào giỏ hàng")
WebUI.click(xp("(//button[contains(., 'Thêm vào giỏ')])[1]"))
WebUI.delay(1)

// Bước 5: Mở trang Giỏ hàng (/cart)
WebUI.comment("Bước 5: Mở trang Giỏ hàng (/cart) để xem sản phẩm")
WebUI.click(xp("//header//a[@href='/cart']"))
WebUI.waitForElementVisible(xp("//h2[contains(., 'Giỏ Hàng')]"), timeout)
WebUI.delay(2)

// Bước 6: Bấm nút 'Thoát' để đăng xuất
WebUI.comment("Bước 6: Bấm nút 'Thoát' đăng xuất khỏi hệ thống")
WebUI.click(xp("//header//button[contains(., 'Thoát')]"))
WebUI.waitForElementVisible(xp("//header//a[@href='/login']"), timeout)
WebUI.delay(1)

WebUI.comment("=== [RECORD & PLAYBACK] HOÀN TẤT THÀNH CÔNG ===")
WebUI.closeBrowser()
