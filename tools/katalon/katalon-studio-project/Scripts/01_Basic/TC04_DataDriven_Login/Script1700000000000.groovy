import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.model.FailureHandling
import com.kms.katalon.core.configuration.RunConfiguration
import internal.GlobalVariable as GlobalVariable
import java.io.BufferedReader
import java.io.FileInputStream
import java.io.InputStreamReader

/**
 * ============================================================================
 * TASK 1 - LUỒNG CƠ BẢN 3: DATA-DRIVEN TESTING (ĐỌC DỮ LIỆU TỪ FILE CSV)
 * ============================================================================
 * Mục tiêu : Chạy lặp 1 kịch bản đăng nhập duy nhất qua 4 bộ dữ liệu khác nhau
 *            nạp từ file 'Data Files/login-dataset.csv' (Phân vùng tương đương
 *            & Kiểm thử giá trị biên / dữ liệu rỗng).
 *
 * DANH SÁCH 4 BỘ DỮ LIỆU ĐƯỢC SEED TRONG 'Data Files/login-dataset.csv':
 * +------+-------------------------+---------------------+------------------+----------------+-------------------------------------+
 * | ID   | Tên kịch bản            | Email               | Password         | Expected       | Hành vi kỳ vọng                     |
 * +------+-------------------------+---------------------+------------------+----------------+-------------------------------------+
 * | TC01 | Dang nhap thanh cong    | test@eshop.com      | Test1234!        | PASS           | Vào trang chủ, hiện 'Chào, Test User'|
 * | TC02 | Sai mat khau            | test@eshop.com      | SaiPassword999!  | FAIL           | Báo lỗi đỏ, giữ nguyên ở /login     |
 * | TC03 | De trong email          | (trống)             | Test1234!        | FAIL_EMPTY     | HTML5 required chặn submit form     |
 * | TC04 | Tai khoan khong ton tai | notfound@eshop.com  | Test1234!        | FAIL           | Báo lỗi đỏ, giữ nguyên ở /login     |
 * +------+-------------------------+---------------------+------------------+----------------+-------------------------------------+
 * ============================================================================
 */

TestObject xp(String xpath) {
    TestObject to = new TestObject()
    to.addProperty("xpath", ConditionType.EQUALS, xpath)
    return to
}

String baseUrl = GlobalVariable.G_BaseUrl ?: "http://localhost:5173"
String csvPath = RunConfiguration.getProjectDir() + "/Data Files/login-dataset.csv"
int timeout = 5

WebUI.comment("=== [DATA-DRIVEN TESTING] NẠP DỮ LIỆU TỪ CSV: ${csvPath} ===")

// Đọc toàn bộ các dòng dữ liệu seed từ file CSV (UTF-8)
List<Map<String, String>> dataRows = []
BufferedReader br = null
try {
    br = new BufferedReader(new InputStreamReader(new FileInputStream(csvPath), "UTF-8"))
    String headerLine = br.readLine()
    String[] headers = headerLine.split(",")
    String line
    while ((line = br.readLine()) != null) {
        if (line.trim().isEmpty()) continue
        String[] values = line.split(",", -1)
        Map<String, String> row = [:]
        for (int i = 0; i < headers.length; i++) {
            row.put(headers[i].trim(), i < values.length ? values[i].trim() : "")
        }
        dataRows.add(row)
    }
} finally {
    if (br != null) br.close()
}

WebUI.comment("Tổng số bộ dữ liệu (rows) nạp thành công từ CSV: " + dataRows.size())

WebUI.openBrowser("")
WebUI.maximizeWindow()

// Lặp qua từng bộ dữ liệu seed trong CSV
for (Map<String, String> row : dataRows) {
    String testId = row.get("testId")
    String testName = row.get("testName")
    String email = row.get("email")
    String password = row.get("password")
    String expectedResult = row.get("expectedResult")

    WebUI.comment("============================================================")
    WebUI.comment("Đang chạy [${testId}] - ${testName}")
    WebUI.comment("  -> Input Seed : email='${email ?: "(trống)"}' | password='${password}'")
    WebUI.comment("  -> Expected   : ${expectedResult}")
    WebUI.comment("============================================================")

    // Truy cập trang /login cho mỗi vòng lặp
    WebUI.navigateToUrl(baseUrl + "/login")
    WebUI.waitForPageLoad(timeout)

    TestObject inputEmail = xp("//input[@id='email' or @data-cy='email']")
    TestObject inputPassword = xp("//input[@id='password' or @data-cy='password']")
    TestObject btnSignIn = xp("//button[contains(., 'Sign In')]")

    // Xóa cũ và điền dữ liệu từ dòng CSV hiện tại
    WebUI.clearText(inputEmail)
    if (email) WebUI.setText(inputEmail, email)

    WebUI.clearText(inputPassword)
    if (password) WebUI.setText(inputPassword, password)

    WebUI.click(btnSignIn)
    WebUI.delay(1)

    // Đối chiếu kết quả thực tế theo cột expectedResult trong CSV
    if (expectedResult == "PASS") {
        // TC01: Kỳ vọng đăng nhập thành công -> hiện lời chào người dùng -> đăng xuất để chạy dòng tiếp theo
        WebUI.verifyElementPresent(xp("//header//a[contains(., 'Chào,')]"), timeout, FailureHandling.STOP_ON_FAILURE)
        WebUI.comment("KẾT QUẢ [${testId}] -> PASS: Đăng nhập thành công với tài khoản hợp lệ.")
        WebUI.click(xp("//header//button[contains(., 'Thoát')]"))
        WebUI.delay(1)
    } else if (expectedResult == "FAIL") {
        // TC02 & TC04: Kỳ vọng hệ thống báo lỗi đỏ và giữ nguyên trang /login
        WebUI.verifyElementPresent(xp("//div[contains(@class, 'bg-red')]"), timeout, FailureHandling.OPTIONAL)
        WebUI.verifyMatch(WebUI.getUrl(), ".*/login.*", true, FailureHandling.STOP_ON_FAILURE)
        WebUI.comment("KẾT QUẢ [${testId}] -> PASS: Hệ thống chặn đăng nhập sai và giữ nguyên tại /login.")
    } else {
        // TC03: Kỳ vọng HTML5 form validation (required) chặn submit khi bỏ trống email
        WebUI.verifyMatch(WebUI.getUrl(), ".*/login.*", true, FailureHandling.STOP_ON_FAILURE)
        WebUI.comment("KẾT QUẢ [${testId}] -> PASS: HTML5 Validation chặn submit khi để trống Email.")
    }
}

WebUI.closeBrowser()
WebUI.comment("=== [DATA-DRIVEN TESTING] HOÀN TẤT TẤT CẢ ${dataRows.size()}/${dataRows.size()} BỘ DỮ LIỆU ===")
