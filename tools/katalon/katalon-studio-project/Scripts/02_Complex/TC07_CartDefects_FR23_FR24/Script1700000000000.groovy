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

WebUI.comment("=== CART DEFECTS VERIFICATION (FR-23, FR-24) ===")

WebUI.openBrowser("")
WebUI.maximizeWindow()
WebUI.navigateToUrl(baseUrl)
WebUI.waitForPageLoad(timeout)

// 1. Them san pham va kiem tra Badge navbar (FR-23)
WebUI.click(xp("(//button[contains(., 'Thêm vào giỏ')])[1]"))
WebUI.delay(1)
boolean badgeExists = WebUI.verifyElementPresent(xp("//header//a[@href='/cart']//*[contains(@class, 'badge') or contains(@class, 'rounded-full')]"), 2, FailureHandling.OPTIONAL)
if (!badgeExists) {
    WebUI.comment("BUG AUT PHAT HIEN (FR-23): Navbar khong hien thi Badge dem so luong gio hang!")
}

// 2. Mo gio hang -> F5 reload -> Mat gio hang
WebUI.click(xp("//header//a[@href='/cart']"))
WebUI.waitForElementVisible(xp("//h2[contains(., 'Giỏ Hàng')]"), timeout)
WebUI.delay(2)

WebUI.refresh()
WebUI.waitForPageLoad(timeout)
WebUI.delay(2)

boolean cartLost = WebUI.verifyElementPresent(xp("//*[contains(., 'trống')]"), 3, FailureHandling.OPTIONAL)
if (cartLost) {
    WebUI.comment("BUG AUT PHAT HIEN: Du lieu gio hang bi mat sach sau khi reload F5!")
}

WebUI.closeBrowser()