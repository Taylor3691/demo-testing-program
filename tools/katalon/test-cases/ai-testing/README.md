# AI Testing: Katalon StudioAssist & Self-Healing Locators

Thư mục này chứa kịch bản và tài liệu minh họa các tính năng AI của **Katalon Studio**:
1. **Katalon StudioAssist (Generate Code from Natural Language Prompt)**
2. **Katalon Self-Healing Locators**

## 1. Mục tiêu demo
- Cho người xem thấy cách sử dụng tính năng **StudioAssist (Ask Mode / Generate Code)** để tự động sinh mã Groovy từ comment ngôn ngữ tự nhiên.
- Đánh giá khả năng của cơ chế **Self-Healing**: khi cấu trúc DOM của AUT thay đổi, Katalon tự động thử các chiến lược locator thay thế (XPath, CSS, Robust Text) để kịch bản không bị gián đoạn.

## 2. Kịch bản StudioAssist
Trong trình soạn thảo Script View của Katalon Studio:
1. Gõ comment mô tả luồng kiểm thử:
   ```groovy
   // StudioAssist: Open EShop at http://localhost:5173, navigate to /login,
   // enter email "test@eshop.com" and password "Test1234!", click "Sign In",
   // verify welcome greeting is visible, add "AirPods Pro 2" to cart,
   // open cart at /cart, verify total is "6,000,000 VND", and click logout.
   ```
2. Bôi đen đoạn comment và bấm tổ hợp phím tắt của StudioAssist (hoặc chuột phải chọn **StudioAssist &rarr; Generate Code**).
3. StudioAssist phân tích ngữ cảnh và sinh ra toàn bộ các dòng lệnh WebUI tương ứng trong file `TC_StudioAssist_GenerateCartTest.groovy`.

## 3. Liên kết Video Demo (YouTube Unlisted)
- Link video demo AI Testing (StudioAssist): `[Điền link YouTube unlisted tại đây]`

