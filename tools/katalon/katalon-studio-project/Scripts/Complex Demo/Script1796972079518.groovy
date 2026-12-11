import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.util.KeywordUtil
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

def pageContent = {
    WebUI.executeJavaScript('''
        var bodyText = document.body ? (document.body.innerText || document.body.textContent || '') : '';
        var controlValues = Array.from(document.querySelectorAll('input, textarea, select'))
            .map(function (element) {
                return element.value || element.textContent || '';
            })
            .join(' ');
        return bodyText + ' ' + controlValues;
    ''', [])?.toString() ?: ''
}

def normalizedText = { String value ->
    value.replace('\u00A0', ' ').replaceAll(/\s+/, ' ').trim()
}

def normalizedPageContent = {
    normalizedText(pageContent()).replaceAll('[^0-9]', '')
}

def tableRowCount = {
    def count = WebUI.executeJavaScript('''
        return document.querySelectorAll('table tbody tr').length;
    ''', [])
    (count as Number).intValue()
}

def pollUntil = { String description, int timeoutSeconds, Closure condition ->
    long deadline = System.currentTimeMillis() + (timeoutSeconds * 1000L)
    String lastContent = ''

    while (System.currentTimeMillis() < deadline) {
        lastContent = normalizedText(pageContent())

        if (condition()) {
            return true
        }

        WebUI.delay(1)
    }

    KeywordUtil.markFailed(
        "Timed out after ${timeoutSeconds}s waiting for ${description}. " +
        "Current page content: ${lastContent}"
    )
    return false
}

def assertPageContains = { String expected ->
    String actual = normalizedText(pageContent())
    assert actual.contains(expected) :
        "Expected page to contain '${expected}', but it did not. Actual page content: ${actual}"
}

def assertAmountPresent = { String amount ->
    assert normalizedPageContent().contains(amount) :
        "Expected amount ${amount} to be present in page text or form-control values."
}

WebUI.openBrowser(null)
WebUI.navigateToUrl('http://localhost:5173')
WebUI.waitForPageLoad(10)

WebUI.click(findTestObject('Page_frontend-web/a_ng nhp'))
assert WebUI.getUrl().contains('/login') : 'Expected to be on /login after clicking Đăng nhập.'

WebUI.click(findTestObject('Page_frontend-web/main_ng KUsernameMt khuQun mt khu_Sign I'))
WebUI.setText(findTestObject('Page_frontend-web/input_email'), 'test@eshop.com')
WebUI.click(findTestObject('Page_frontend-web/main_ng KUsernameMt khuQun mt khu_Sign I_1'))
WebUI.setText(findTestObject('Page_frontend-web/input_password'), 'Test1234!')
WebUI.click(findTestObject('Page_frontend-web/button_Sign In'))

assert pollUntil('authenticated user header', 15) {
    normalizedText(pageContent()).contains('Chào, Test User')
} : 'Authenticated user header was not displayed.'

WebUI.click(findTestObject('Page_frontend-web/button_Thm vo gi'))
WebUI.click(findTestObject('Page_frontend-web/button_Thm vo gi_1'))
WebUI.click(findTestObject('Page_frontend-web/a_Gi hng'))

assert pollUntil('cart page', 15) {
    WebUI.getUrl().contains('/cart') &&
        normalizedText(pageContent()).contains('Giỏ Hàng') &&
        tableRowCount() == 2
} : 'The cart page did not contain the expected two items.'

assertAmountPresent('10000000')

// The repository object name intentionally uses the existing encoded ID.
WebUI.click(findTestObject('Page_frontend-web/button_Tin hnh thanh ton'))

assert pollUntil('checkout page', 15) {
    WebUI.getUrl().contains('/checkout')
} : 'The checkout page was not displayed.'

// FR-08 diagnostic: flag only an enabled numeric control identified as a total,
// while ignoring quantity controls.
def editableTotal = WebUI.executeJavaScript('''
    var inputs = Array.from(document.querySelectorAll('input[type="number"]'));
    return inputs.some(function (input) {
        var attributes = [
            input.id || '',
            input.name || '',
            input.getAttribute('aria-label') || '',
            input.getAttribute('data-testid') || ''
        ].join(' ').toLowerCase();
        var context = (input.parentElement ? input.parentElement.innerText : '').toLowerCase();
        var identifiesTotal = /(total|amount|grand|tong|tien)/.test(attributes + ' ' + context);
        var identifiesQuantity = /(quantity|qty|so luong|số lượng)/.test(attributes + ' ' + context);
        return identifiesTotal && !identifiesQuantity && !input.disabled && !input.readOnly;
    });
''', []) as Boolean

if (editableTotal) {
    KeywordUtil.markFailed('FR-08 defect: checkout total is rendered as an editable input[type="number"].')
}

WebUI.click(findTestObject('Page_frontend-web/input_Nhp m gim gi'))
WebUI.setText(findTestObject('Page_frontend-web/input_Nhp m gim gi'), 'BIGBUY')
WebUI.click(findTestObject('Page_frontend-web/button_p dng'))

assert pollUntil('BIGBUY discount of 50,000 VND', 15) {
    normalizedPageContent().contains('50000')
} : 'The BIGBUY discount of 50,000 VND was not displayed.'

assert pollUntil('final total of 9,950,000 VND', 15) {
    normalizedPageContent().contains('9950000')
} : 'The final total of 9,950,000 VND was not displayed.'

WebUI.click(findTestObject('Page_frontend-web/button_Xc Nhn Thanh Ton'))

assert pollUntil('payment success message', 15) {
    def content = normalizedText(pageContent())
    content.contains('Thanh toán thành công!') || content.contains('Thanh toán thành công')
} : 'The payment success message was not displayed.'

WebUI.navigateToUrl('http://localhost:5173/profile')
WebUI.waitForPageLoad(10)

assert pollUntil('profile order-history heading', 15) {
    normalizedText(pageContent()).contains('Lịch sử đơn hàng')
} : 'The profile order-history heading was not displayed.'

// The profile UI displays order number, date, total, status, and actions;
// it does not display individual product names.
assert pollUntil('new order in profile history', 15) {
    def content = normalizedText(pageContent())
    def numericContent = content.replaceAll('[^0-9]', '')

    tableRowCount() >= 1 &&
        numericContent.contains('9950000') &&
        content.contains('Chờ xác nhận')
} : 'The new order was not displayed with total 9,950,000 VND and status Chờ xác nhận.'

WebUI.navigateToUrl('http://localhost:5173/cart')
WebUI.waitForPageLoad(10)

assert pollUntil('cart after checkout', 15) {
    WebUI.getUrl().contains('/cart')
} : 'The cart page was not displayed after checkout.'

def remainingRows = tableRowCount()
if (remainingRows > 0) {
    KeywordUtil.markFailed(
        "FR-08 defect: cart was not cleared after checkout; ${remainingRows} item row(s) remain."
    )
}
assert remainingRows == 0 :
    "Expected cart to be cleared after checkout, but found ${remainingRows} row(s)."

WebUI.closeBrowser()
