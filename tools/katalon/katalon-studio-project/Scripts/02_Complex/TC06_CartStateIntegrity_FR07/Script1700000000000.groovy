import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.model.FailureHandling
import internal.GlobalVariable as GlobalVariable

TestObject xp(String xpath) {
    TestObject to = new TestObject()
    to.addProperty("xpath", ConditionType.EQUALS, xpath)
    return to
}

String baseUrl = GlobalVariable.G_BaseUrl ?: "http://localhost:5173"
int timeout = 10

WebUI.comment("=== CART STATE INTEGRITY (FR-07) ===")

WebUI.openBrowser("")
WebUI.maximizeWindow()
WebUI.navigateToUrl(baseUrl)
WebUI.waitForPageLoad(timeout)

// Them cung 1 san pham 2 lan lien tiep
TestObject btnAdd1 = xp("(//button[contains(., 'Thêm vào giỏ')])[1]")
WebUI.click(btnAdd1)
WebUI.delay(1)
WebUI.click(btnAdd1)
WebUI.delay(1)

// Mo gio hang
WebUI.click(xp("//header//a[@href='/cart']"))
WebUI.waitForElementVisible(xp("//h2[contains(., 'Giỏ Hàng')]"), timeout)
WebUI.delay(2)

int rowCount = WebUI.findWebElements(xp("//tbody//tr"), timeout).size()
if (rowCount > 1) {
    WebUI.comment("BUG AUT PHAT HIEN (FR-07): Them cung san pham 2 lan tao ra ${rowCount} dong rieng biet thay vi gop SL=2!")
}

// Xoa tat ca san pham trong gio
TestObject btnDelete = xp("(//button[contains(., 'Xóa')])[1]")
while (WebUI.verifyElementPresent(btnDelete, 2, FailureHandling.OPTIONAL)) {
    WebUI.click(btnDelete)
    WebUI.delay(1)
}

WebUI.verifyElementPresent(xp("//*[contains(., 'trống')]"), timeout, FailureHandling.STOP_ON_FAILURE)
WebUI.comment("Case S03 [PASS]: Gio hang trong hien thi thong bao hop le.")
WebUI.delay(2)

WebUI.closeBrowser()