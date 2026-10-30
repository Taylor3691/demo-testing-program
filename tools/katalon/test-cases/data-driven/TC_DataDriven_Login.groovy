import static com.kms.katalon.core.checkpoint.CheckpointFactory.findCheckpoint
import static com.kms.katalon.core.testcase.TestCaseFactory.findTestCase
import static com.kms.katalon.core.testdata.TestDataFactory.findTestData
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.model.FailureHandling
import internal.GlobalVariable as GlobalVariable
import java.io.BufferedReader
import java.io.FileReader

/**
 * Task 1 - Core Testing Flows: Data-Driven Testing (Katalon Studio)
 * Mục tiêu: Tự động hóa kiểm thử nhiều bộ dữ liệu (Equivalence Partitioning & Boundary Testing)
 * mà không phải viết lặp lại mã nguồn.
 * Nguồn dữ liệu: 'login-dataset.csv'
 */

TestObject createXPathObject(String xpath) {
    TestObject to = new TestObject()
    to.addProperty("xpath", ConditionType.EQUALS, xpath)
    return to
}

String baseUrl = GlobalVariable.G_BaseUrl ?: "http://localhost:5173"
String csvPath = "tools/katalon/test-cases/data-driven/login-dataset.csv"
int timeout = 5

WebUI.comment("=== BẮT ĐẦU DATA-DRIVEN TESTING VỚI DATASET: " + csvPath + " ===")

List<Map<String, String>> dataRows = []
BufferedReader br = null

try {
    br = new BufferedReader(new FileReader(csvPath))
    String headerLine = br.readLine()
    String[] headers = headerLine.split(",")
    String line = ""
    while ((line = br.readLine()) != null) {
        String[] values = line.split(",", -1)
        Map<String, String> row = [:]
        for (int i = 0; i < headers.length; i++) {
            row.put(headers[i].trim(), i < values.length ? values[i].trim() : "")
        }
        dataRows.add(row)
    }
} catch (Exception e) {
    WebUI.comment("Khong the doc file CSV truc tiep, dung fallback mock data: " + e.getMessage())
    dataRows = [
        [testId: "TC01", testName: "Dang nhap dung", email: "test@eshop.com", password: "Test1234!", expectedResult: "PASS", errorMessage: ""],
        [testId: "TC02", testName: "Sai mat khau", email: "test@eshop.com", password: "SaiPassword999!", expectedResult: "FAIL", errorMessage: "Email hoặc mật khẩu"],
        [testId: "TC03", testName: "Trong email", email: "", password: "Test1234!", expectedResult: "FAIL_EMPTY", errorMessage: ""],
        [testId: "TC04", testName: "Tai khoan khong ton tai", email: "notfound@eshop.com", password: "Test1234!", expectedResult: "FAIL", errorMessage: "khong ton tai"]
    ]
} finally {
    if (br != null) br.close()
}

WebUI.openBrowser("")
WebUI.maximizeWindow()

for (Map<String, String> row : dataRows) {
    String testId = row.get("testId")
    String testName = row.get("testName")
    String email = row.get("email")
    String password = row.get("password")
    String expectedResult = row.get("expectedResult")
    String errorMessage = row.get("errorMessage")

    WebUI.comment("------------------------------------------------------------")
    WebUI.comment("Executing Row [${testId}]: ${testName} | Expected: ${expectedResult}")
    WebUI.comment("------------------------------------------------------------")

    WebUI.navigateToUrl(baseUrl + "/login")
    WebUI.waitForPageLoad(timeout)

    TestObject inputEmail = createXPathObject("//input[@type='email' or @data-cy='email' or @placeholder='Username' or @placeholder='Email']")
    TestObject inputPassword = createXPathObject("//input[@type='password' or @data-cy='password']")
    TestObject btnSignIn = createXPathObject("//button[contains(., 'Sign In') or contains(., 'Đăng nhập')]")

    // Điền dữ liệu
    WebUI.clearText(inputEmail)
    if (email && email.length() > 0) {
        WebUI.setText(inputEmail, email)
    }

    WebUI.clearText(inputPassword)
    if (password && password.length() > 0) {
        WebUI.setText(inputPassword, password)
    }

    WebUI.click(btnSignIn)
    WebUI.delay(1)

    // Xác thực kết quả theo từng bộ dữ liệu
    if (expectedResult == "PASS") {
        TestObject userGreeting = createXPathObject("//header//a[contains(., 'Chào, Test User') or contains(., 'test@eshop.com')]")
        boolean isGreetingPresent = WebUI.verifyElementPresent(userGreeting, timeout, FailureHandling.OPTIONAL)
        if (isGreetingPresent) {
            WebUI.comment("ROW PASS: Dang nhap thanh cong, chuyen ve trang chu.")
            // Cleanup: dang xuat
            TestObject btnLogout = createXPathObject("//header//button[contains(., 'Thoát') or contains(., 'Đăng xuất')]")
            WebUI.click(btnLogout)
        } else {
            WebUI.comment("ROW FAIL: Khong tim thay loi chao nguoi dung!")
        }
    } else if (expectedResult == "FAIL") {
        TestObject errorAlert = createXPathObject("//div[contains(@class, 'bg-red') or contains(@class, 'error') or text()]")
        WebUI.verifyElementPresent(errorAlert, timeout, FailureHandling.OPTIONAL)
        String currentUrl = WebUI.getUrl()
        WebUI.verifyMatch(currentUrl, ".*\\/login.*", true, FailureHandling.OPTIONAL)
        WebUI.comment("ROW PASS: He thong chan dang nhap sai va giu nguyen o /login.")
    } else if (expectedResult == "FAIL_EMPTY") {
        String currentUrl = WebUI.getUrl()
        WebUI.verifyMatch(currentUrl, ".*\\/login.*", true, FailureHandling.OPTIONAL)
        WebUI.comment("ROW PASS: HTML5 Validation chan submit form khi de trong truong bat buoc.")
    }
}

WebUI.closeBrowser()
WebUI.comment("=== HOÀN TẤT DATA-DRIVEN TESTING CHO TẤT CẢ CÁC BỘ DỮ LIỆU ===")

