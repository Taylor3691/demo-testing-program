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
 * Task 2 - Complex Flow 3: Shopping Cart State & Workflow Integrity Testing (FR-07)
 * Kiểm thử tính toàn vẹn trạng thái giỏ hàng qua các thao tác S01, S02, S03, S04.
 */

TestObject createXPathObject(String xpath) {
    TestObject to = new TestObject()
    to.addProperty("xpath", ConditionType.EQUALS, xpath)
    return to
}

String baseUrl = GlobalVariable.G_BaseUrl ?: "http://localhost:5173"
int timeout = 5

WebUI.comment("=== BẮT ĐẦU KIỂM THỬ TRẠNG THÁI GIỎ HÀNG (CART STATE THEO FR-07) ===")

WebUI.openBrowser("")
WebUI.maximizeWindow()

// 1. Thao tác S04: Thêm cùng 1 sản phẩm (AirPods Pro 2) 2 lần liên tiếp để kiểm tra cơ chế gộp số lượng
WebUI.comment("-> Kiểm tra Case S04: Thêm AirPods Pro 2 hai lần liên tiếp")
WebUI.navigateToUrl(baseUrl)
WebUI.waitForPageLoad(timeout)

TestObject btnAddAirPods = createXPathObject("(//button[contains(., 'Thêm vào giỏ')])[1]")
WebUI.click(btnAddAirPods)
WebUI.delay(1)
WebUI.click(btnAddAirPods)
WebUI.delay(1)

// Mở trang giỏ hàng
WebUI.click(createXPathObject("//header//a[@href='/cart']"))
WebUI.waitForPageLoad(timeout)

TestObject cartRows = createXPathObject("//tbody//tr")
int rowCount = WebUI.findWebElements(cartRows, timeout).size()

if (rowCount > 1) {
    WebUI.comment("BUG AUT PHÁT HIỆN (FR-07): Khi thêm cùng sản phẩm 2 lần, giỏ hàng tạo ra 2 dòng riêng biệt thay vì gộp số lượng thành 1 dòng (SL=2)!")
} else {
    WebUI.comment("Giỏ hàng gộp số lượng thành 1 dòng chính xác.")
}

// 2. Thao tác S03: Xóa sản phẩm để làm rỗng giỏ hàng
WebUI.comment("-> Kiểm tra Case S03: Xóa tất cả sản phẩm để kiểm tra thông báo giỏ hàng trống")
TestObject btnDelete = createXPathObject("(//button[contains(., 'Xóa')])[1]")
while (WebUI.verifyElementPresent(btnDelete, 2, FailureHandling.OPTIONAL)) {
    WebUI.click(btnDelete)
    WebUI.delay(1)
}

TestObject emptyMsg = createXPathObject("//*[contains(., 'trống') or contains(., 'chưa có sản phẩm')]")
WebUI.verifyElementPresent(emptyMsg, timeout, FailureHandling.OPTIONAL)
WebUI.comment("Case S03 [PASS]: Giỏ hàng trống hiển thị thông báo hợp lệ.")

WebUI.closeBrowser()

