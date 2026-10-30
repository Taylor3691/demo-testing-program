# Task 3: Shopping Cart State & Workflow Integrity Testing (mabl)

## 1. Mục tiêu kiểm thử
Thực hiện kịch bản kiểm thử luồng phức tạp (**Complex Flow**) nhằm đánh giá tính toàn vẹn dữ liệu của giỏ hàng khi người dùng liên tục thêm, xóa và tương tác qua lại giữa các trang trên ứng dụng **EShop** (`eshop-sut/`).

## 2. Kỹ thuật áp dụng
- **mabl DataTables + Assertions + Điều hướng liên trang**.
- Đối chiếu đặc tả yêu cầu nghiệp vụ: **FR-07, FR-23, FR-24**.

## 3. Cấu trúc thư mục
```text
tools/mabl/test-cases/complex/cart-state-testing/
├── README.md                          # Tài liệu hướng dẫn và phân tích lỗi
├── data/
│   └── cart-operations.csv            # Tập dữ liệu kịch bản thao tác giỏ hàng (S01 - S04)
└── tests/
    └── tc-cart-state-integrity.json   # Kịch bản kiểm thử trạng thái giỏ hàng
```

## 4. Hướng dẫn thực thi
```powershell
mabl tests run --id tc-mabl-complex-cart-integrity --environment-id env-local-sut
```

## 5. Liên kết Video Demo (YouTube Unlisted)
- Link video demo: `[Điền link YouTube unlisted tại đây]`

