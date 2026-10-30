# Basic Test: Checkpoints & Assertions (Katalon Studio)

Thư mục này chứa kịch bản kiểm thử luồng cơ bản kết hợp kỹ thuật **Checkpoints & Assertions** trên công cụ **Katalon Studio**.

## 1. Mục tiêu kịch bản
- Xác minh tính đúng đắn của chu trình kiểm thử: **Đăng nhập &rarr; Thêm vào giỏ &rarr; Mở giỏ hàng &rarr; Đăng xuất**.
- Thể hiện rõ 2 trường hợp:
  - **Test Pass (`TC01_VerifyLoginCartPass.groovy`)**: Mọi checkpoint (URL, Header, Element Visible, Text chào mừng) đều khớp chính xác, kết quả xanh (PASSED).
  - **Test Fail (`TC02_VerifyLoginCartFail.groovy`)**: Cố tình kiểm tra sai Expected URL (`/inventory.html` thay vì `/cart`) để minh họa cách Katalon bắt lỗi, ghi Execution Log chi tiết và tự động chụp ảnh màn hình (screenshot).

## 2. Danh sách Checkpoints trong kịch bản
1. **URL Checkpoint**: Xác minh trang chuyển từ `/` sang `/login` và sau đó sang `/cart`.
2. **UI Element Checkpoint**: Kiểm tra tiêu đề trang và danh sách sản phẩm hiển thị.
3. **State / Text Checkpoint**: Kiểm tra lời chào `Chào, Test User` xuất hiện trên navbar sau khi đăng nhập.
4. **Session Cleanup Checkpoint**: Kiểm tra nút đăng nhập hiển thị lại sau khi đăng xuất.

## 3. Hướng dẫn chạy lại kịch bản (Reproduction Steps)
1. Khởi động EShop Backend (`localhost:3000`) và Frontend (`localhost:5173`).
2. Mở Katalon Studio, chọn `Open Project` &rarr; dẫn tới thư mục `tools/katalon/setup/katalon-project.prj`.
3. Trong panel **Test Explorer**, mở:
   - `test-cases/basic-test/TC01_VerifyLoginCartPass` &rarr; bấm **Run** (chọn Chrome).
   - `test-cases/basic-test/TC02_VerifyLoginCartFail` &rarr; bấm **Run** (chọn Chrome).
4. Quan sát kết quả trong tab **Log Viewer** và ảnh chụp màn hình trong `test-summary/screenshots/`.

## 4. Liên kết Video Demo (YouTube Unlisted)
- Link video demo Checkpoints & Assertions: `[Điền link YouTube unlisted tại đây]`

