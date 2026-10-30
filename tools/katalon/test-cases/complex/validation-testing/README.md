# Task 2: Data-Driven Negative Testing & Validation (Katalon Studio)

## 1. Mục tiêu kiểm thử
Thực hiện kịch bản kiểm thử luồng phức tạp (**Complex Flow**) tập trung vào xác thực dữ liệu đầu vào không hợp lệ, cơ chế xử lý ngoại lệ, bảo mật khóa tài khoản (**FR-02**) và kiểm thử mã giảm giá (**FR-09**) trên ứng dụng **EShop** (`eshop-sut/`).

## 2. Kỹ thuật áp dụng
- **Data-Driven Testing + Assertions + Logic rẽ nhánh điều kiện**.
- Đối chiếu đặc tả yêu cầu nghiệp vụ: **FR-02, FR-09**.

## 3. Cấu trúc thư mục
```text
tools/katalon/test-cases/complex/validation-testing/
├── README.md                               # Tài liệu hướng dẫn và phân tích lỗi
├── data/
│   ├── login-validation.csv                # Tập dữ liệu kiểm thử xác thực đăng nhập (L01 - L04)
│   └── coupon-validation.csv               # Tập dữ liệu kiểm thử mã giảm giá (C01 - C04)
└── tests/
    ├── TC01_LoginNegativeValidation.groovy # Kiểm thử dữ liệu đăng nhập không hợp lệ
    ├── TC02_AccountLockout_FR02.groovy     # Kiểm thử cơ chế tạm khóa tài khoản (FR-02)
    └── TC03_CouponValidation_FR09.groovy   # Kiểm thử điều kiện & tính toán mã giảm giá (FR-09)
```

## 4. Tập dữ liệu & Chi tiết kịch bản
### Bảng dữ liệu Đăng nhập (L01 - L04)
| Mã Case | Email | Mật khẩu | Kết quả kỳ vọng | Ghi chú kỹ thuật |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | `test@eshop.com` | `Test1234!` | Chuyển về `/`, hiển thị chào mừng | Đăng nhập hợp lệ |
| **L02** | `test@eshop.com` | `SaiPassword999!` | Ở lại `/login`, hiện thông báo lỗi | Sai mật khẩu lần 1 |
| **L03** | `(để trống)` | `Test1234!` | HTML5 validation chặn submit | Form validation |
| **L04** | `notfound@eshop.com` | `Test1234!` | Ở lại `/login`, hiện lỗi | Tài khoản không tồn tại |

### Kịch bản khóa tài khoản (Account Lockout FR-02)
- **Đặc tả đúng:** Khóa tạm thời 30 giây sau 3 lần sai liên tiếp trong 30 giây.
- **Lỗi thực tế phát hiện:** Khóa ngay sau 2 lần sai; thời gian khóa lên tới 180 giây &rarr; Ghi nhận lỗi AUT.

### Bảng dữ liệu Mã giảm giá (C01 - C04)
- **C01 (`BIGBUY`):** Giảm 50.000 VND &rarr; Tổng còn 9.950.000 VND (PASS).
- **C02 (`SAVE10`):** Giảm 10% &rarr; Lỗi backend tính sai vọt lên 60.000.000 VND &rarr; Ghi nhận lỗi AUT (FAIL).
- **C03 (`EXPIRED`):** Mã hết hạn &rarr; Báo lỗi hết hạn, giữ nguyên 10.000.000 VND (PASS).
- **C04 (`NOTFOUND`):** Mã không tồn tại &rarr; Báo lỗi không tồn tại (PASS).

## 5. Hướng dẫn thực thi
1. Khởi động Backend EShop tại `eshop-sut/backend` và Frontend tại `eshop-sut/frontend-web`.
2. Mở Katalon Studio & chọn test case cần chạy (`TC01`, `TC02`, hoặc `TC03`).
3. Bấm **Run (Chrome)** và theo dõi log thực thi.

## 6. Liên kết Video Demo (YouTube Unlisted)
- Link video demo: `[Điền link YouTube unlisted tại đây]`
