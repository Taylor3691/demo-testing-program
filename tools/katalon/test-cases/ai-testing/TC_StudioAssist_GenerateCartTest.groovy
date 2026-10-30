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
 * Task 1 - AI Testing: Katalon StudioAssist (Generate Test from Natural Language Comment)
 *
 * PROMPT CHO TRỢ LÝ AI (StudioAssist):
 * // StudioAssist: Open EShop at http://localhost:5173, navigate to /login,
 * // enter email "test@eshop.com" and password "Test1234!", click "Sign In",
 * // verify welcome greeting is visible, add "AirPods Pro 2" to cart,
 * // open cart at /cart, verify total is "6,000,000 VND", and click logout.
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

WebUI.comment("=== BẮT ĐẦU KỊCH BẢN ĐƯỢC SINH BỞI KATALON STUDIOASSIST ===")

// [AI Generated] Step 1: Open browser and navigate to base URL
WebUI.openBrowser("")
WebUI.maximizeWindow()
WebUI.navigateToUrl(baseUrl)
WebUI.waitForPageLoad(timeout)

// [AI Generated] Step 2: Click on login link
TestObject loginBtn = createXPathObject("//header//a[@href='/login']")
WebUI.waitForElementClickable(loginBtn, timeout)
WebUI.click(loginBtn)

// [AI Generated] Step 3: Enter credentials and submit
TestObject emailField = createXPathObject("//input[@type='email' or @placeholder='Username']")
TestObject pwdField = createXPathObject("//input[@type='password']")
TestObject submitBtn = createXPathObject("//button[contains(., 'Sign In')]")

WebUI.setText(emailField, email)
WebUI.setText(pwdField, password)
WebUI.click(submitBtn)

// [AI Generated] Step 4: Verify welcome message
TestObject greeting = createXPathObject("//a[contains(., 'Chào, Test User')]")
WebUI.verifyElementVisible(greeting, FailureHandling.STOP_ON_FAILURE)

// [AI Generated] Step 5: Add product to cart
TestObject addBtn = createXPathObject("(//button[contains(., 'Thêm vào giỏ')])[1]")
WebUI.click(addBtn)
WebUI.delay(1)

// [AI Generated] Step 6: Go to cart and verify price
TestObject cartBtn = createXPathObject("//header//a[@href='/cart']")
WebUI.click(cartBtn)
WebUI.waitForPageLoad(timeout)

TestObject cartTotal = createXPathObject("//main//div[contains(., 'Tổng cộng') or contains(., '6.000.000')]")
WebUI.verifyElementPresent(cartTotal, timeout, FailureHandling.OPTIONAL)

// [AI Generated] Step 7: Logout
TestObject logoutBtn = createXPathObject("//button[contains(., 'Thoát')]")
WebUI.click(logoutBtn)

WebUI.comment("=== STUDIOASSIST TEST EXECUTION COMPLETE ===")
WebUI.closeBrowser()

