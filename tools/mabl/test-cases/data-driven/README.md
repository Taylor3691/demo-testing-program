# Data-Driven Testing (mabl DataTables)

Thư mục này chứa kịch bản kiểm thử hướng dữ liệu (**Data-Driven Testing**) sử dụng cơ chế **DataTables** của nền tảng **mabl**.

## 1. Mục tiêu kịch bản
- Sử dụng bảng dữ liệu `login-datatable.csv` gồm 4 kịch bản đại diện (TC01 - TC04).
- Minh họa cách mabl tự động lặp qua từng kịch bản, gán các giá trị biến `{{email}}`, `{{password}}` vào các bước tương tác của test flow.
- Báo cáo kết quả chi tiết từng bộ dữ liệu trên bảng điều khiển (Dashboard) của mabl.

## 2. Cấu trúc DataTable trong mabl
File `login-datatable.csv` được nạp vào mabl dưới dạng một DataTable mang tên `dt-login-cases`:
| case_id | email | password | expected_result | expected_message |
| :---: | :--- | :--- | :---: | :--- |
| **TC01** | `test@eshop.com` | `Test1234!` | `PASS` | Đăng nhập thành công |
| **TC02** | `test@eshop.com` | `SaiPassword999!` | `FAIL` | Sai mật khẩu |
| **TC03** | `(để trống)` | `Test1234!` | `FAIL_EMPTY` | Thiếu trường bắt buộc |
| **TC04** | `notfound@eshop.com` | `Test1234!` | `FAIL` | Không tìm thấy tài khoản |

## 3. Hướng dẫn chạy lại kịch bản
```powershell
# Chạy Data-Driven Test với DataTable tương ứng qua mabl CLI
mabl tests run --id tc-mabl-datadriven-login --datatable-id dt-login-cases --environment-id env-local-sut
```

## 4. Liên kết Video Demo (YouTube Unlisted)
- Link video demo Data-Driven Testing: `[Điền link YouTube unlisted tại đây]`

