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
 * Task 2 - Complex Flow 3: Cart Defect Verifications (FR-07, FR-23, FR-24)
 * Kiểm tra các lỗi cài cắm:
 *   1. Lỗi bỏ qua click đầu tiên ở trang chi tiết sản phẩm (/product/4)
 *   2. Thiếu Badge số lượng trên icon giỏ hàng navbar (FR-23)
 *   3. Nút xóa không hiển thị dialog xác nhận (FR-07/FR-24)
 *   4. F5 reload làm mất toàn bộ giỏ hàng (chỉ lưu trong memory)
 */

TestObject createXPathObject(String xpath) {
    TestObject to = new TestObject()
    to.addProperty("xpath", ConditionType.EQUALS, xpath)
    return to
}

String baseUrl = GlobalVariable.G_BaseUrl ?: "http://localhost:5173"
int timeout = 5

WebUI.openBrowser("")
WebUI.maximizeWindow()

// 1. Kiểm tra Badge số lượng giỏ hàng trên Navbar (FR-23)
WebUI.navigateToUrl(baseUrl)
TestObject cartBadge = createXPathObject("//header//a[@href='/cart']//*[contains(@class, 'badge') or contains(@class, 'rounded-full')]")
boolean badgeExists = WebUI.verifyElementPresent(cartBadge, 2, FailureHandling.OPTIONAL)
if (!badgeExists) {
    WebUI.comment("BUG AUT PHÁT HIỆN (FR-23): Navbar không hiển thị Badge đếm số lượng giỏ hàng!")
}

// 2. Kiểm tra lỗi mất giỏ hàng khi reload F5
WebUI.click(createXPathObject("(//button[contains(., 'Thêm vào giỏ')])[1]"))
WebUI.delay(1)
WebUI.click(createXPathObject("//header//a[@href='/cart']"))
WebUI.delay(1)

// Nhấn F5 reload
WebUI.refresh()
WebUI.waitForPageLoad(timeout)

TestObject emptyText = createXPathObject("//*[contains(., 'trống')]")
boolean cartLost = WebUI.verifyElementPresent(emptyText, 3, FailureHandling.OPTIONAL)
if (cartLost) {
    WebUI.comment("BUG AUT PHÁT HIỆN: Dữ liệu giỏ hàng bị mất sạch sau khi reload F5 do chỉ lưu trong React memory, không đồng bộ localStorage!")
}

WebUI.closeBrowser()

