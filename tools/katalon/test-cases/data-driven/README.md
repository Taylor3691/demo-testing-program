# Data-Driven Testing (Katalon Studio)

Thư mục này chứa kịch bản kiểm thử hướng dữ liệu (**Data-Driven Testing**) sử dụng **Katalon Studio** kết hợp với tệp dữ liệu kiểm thử bên ngoài (`.csv`).

## 1. Mục tiêu kịch bản
- Thể hiện khả năng tự động hóa kiểm thử nhiều bộ dữ liệu (Equivalence Partitioning & Boundary Testing) mà không phải viết lặp lại mã nguồn.
- Đọc dữ liệu từ file `login-dataset.csv` gồm 4 bộ dữ liệu:
  - `TC01`: Tài khoản đúng (`test@eshop.com` / `Test1234!`) &rarr; Kết quả: `PASS`
  - `TC02`: Sai mật khẩu (`test@eshop.com` / `SaiPassword999!`) &rarr; Kết quả: `FAIL` (Hiển thị cảnh báo lỗi)
  - `TC03`: Để trống email (`` / `Test1234!`) &rarr; Kết quả: `FAIL_EMPTY` (HTML5 validation chặn submit)
  - `TC04`: Tài khoản không tồn tại (`notfound@eshop.com` / `Test1234!`) &rarr; Kết quả: `FAIL`
- Cho thấy công cụ tự động lặp qua từng dòng dữ liệu và thực thi tương ứng.

## 2. Cấu hình Data Binding trong Katalon Studio
1. Trong panel **Test Explorer**, chuột phải vào thư mục `Data Files` &rarr; chọn **New &rarr; Test Data**.
2. Đặt tên: `LoginData`, chọn **Data Type**: `CSV Data`.
3. Dẫn đường dẫn tới file `login-dataset.csv`.
4. Mở Test Case `TC_DataDriven_Login` hoặc tạo Test Suite gắn Test Data vào các biến: `email`, `password`, `expectedResult`.

## 3. Hướng dẫn chạy lại kịch bản
1. Khởi động EShop Backend (`port 3000`) và Frontend Web (`port 5173`).
2. Mở Katalon Studio & mở dự án tại `tools/katalon/setup/katalon-project.prj`.
3. Mở `test-cases/data-driven/TC_DataDriven_Login.groovy` &rarr; bấm **Run**.
4. Quan sát console log in ra kết quả từng dòng dữ liệu từ `TC01` đến `TC04`.

## 4. Liên kết Video Demo (YouTube Unlisted)
- Link video demo Data-Driven Testing: `[Điền link YouTube unlisted tại đây]`

