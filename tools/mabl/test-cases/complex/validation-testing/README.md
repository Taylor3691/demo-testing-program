# Task 2: Data-Driven Negative Testing & Validation (mabl)

## 1. Mục tiêu kiểm thử
Thực hiện kịch bản kiểm thử luồng phức tạp (**Complex Flow**) tập trung vào xác thực dữ liệu đầu vào không hợp lệ, cơ chế xử lý ngoại lệ, bảo mật khóa tài khoản (**FR-02**) và kiểm thử mã giảm giá (**FR-09**) trên ứng dụng **EShop** (`eshop-sut/`).

## 2. Kỹ thuật áp dụng
- **mabl DataTables + Assertions + Logic rẽ nhánh điều kiện**.
- Đối chiếu đặc tả yêu cầu nghiệp vụ: **FR-02, FR-09**.

## 3. Cấu trúc thư mục
```text
tools/mabl/test-cases/complex/validation-testing/
├── README.md                      # Tài liệu hướng dẫn và phân tích lỗi
├── data/
│   ├── login-validation.csv       # Tập dữ liệu kiểm thử xác thực đăng nhập (L01 - L04)
│   └── coupon-validation.csv      # Tập dữ liệu kiểm thử mã giảm giá (C01 - C04)
└── tests/
    └── tc-validation-testing.json # Kịch bản kiểm thử tích hợp các bộ dữ liệu
```

## 4. Hướng dẫn thực thi
```powershell
mabl tests run --id tc-mabl-complex-validation --environment-id env-local-sut
```

## 5. Liên kết Video Demo (YouTube Unlisted)
- Link video demo: `[Điền link YouTube unlisted tại đây]`

