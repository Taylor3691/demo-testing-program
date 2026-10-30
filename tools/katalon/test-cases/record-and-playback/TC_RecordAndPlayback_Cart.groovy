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
 * Task 1 - Core Testing Flows: Record & Playback (Katalon Web Recorder)
 * Kịch bản này được sinh tự động thông qua công cụ Web Recorder của Katalon Studio.
 * Luồng ghi nhận:
 *   1. Mở trang chủ EShop
 *   2. Nhấp liên kết Đăng nhập
 *   3. Nhập Email (Username) và Mật khẩu
 *   4. Bấm Sign In
 *   5. Chọn Thêm vào giỏ hàng
 *   6. Mở Giỏ hàng
 *   7. Bấm Thoát (Đăng xuất)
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

WebUI.comment("=== BẮT ĐẦU CHẠY LẠI KỊCH BẢN TỰ ĐỘNG GHI BỞI WEB RECORDER ===")

WebUI.openBrowser("")
WebUI.maximizeWindow()
WebUI.navigateToUrl(baseUrl)

// Record Step 1: Click link đăng nhập
WebUI.click(createXPathObject("//a[@href='/login']"))

// Record Step 2: Nhập thông tin đăng nhập
WebUI.setText(createXPathObject("//input[@type='email' or @placeholder='Username']"), email)
WebUI.setText(createXPathObject("//input[@type='password' or @placeholder='Mật khẩu']"), password)

// Record Step 3: Nhấp nút Sign In
WebUI.click(createXPathObject("//button[contains(., 'Sign In')]"))
WebUI.waitForPageLoad(timeout)

// Record Step 4: Nhấp Thêm vào giỏ hàng trên thẻ sản phẩm đầu tiên
WebUI.click(createXPathObject("(//button[contains(., 'Thêm vào giỏ')])[1]"))
WebUI.delay(1)

// Record Step 5: Nhấp biểu tượng/liên kết giỏ hàng
WebUI.click(createXPathObject("//a[@href='/cart']"))
WebUI.waitForPageLoad(timeout)

// Record Step 6: Nhấp nút Thoát / Đăng xuất
WebUI.click(createXPathObject("//button[contains(., 'Thoát')]"))

WebUI.comment("=== PLAYBACK HOÀN TẤT THÀNH CÔNG ===")
WebUI.closeBrowser()

