# Task 1: End-to-End Checkout Testing (mabl)

## 1. Mục tiêu kiểm thử
Thực hiện kịch bản kiểm thử luồng phức tạp (**Complex Flow / End-to-End Testing**) cho quy trình mua hàng hoàn chỉnh trên ứng dụng thương mại điện tử **EShop** (`eshop-sut/`).

## 2. Kỹ thuật áp dụng
- Kết hợp: **mabl Trainer Flow + Checkpoints/Assertions + Data-Driven Testing + Custom JavaScript API Step**.
- Đối chiếu đặc tả yêu cầu nghiệp vụ: **FR-02, FR-06 - FR-09, FR-23 - FR-24**.

## 3. Cấu trúc thư mục
```text
tools/mabl/test-cases/complex/end-to-end-checkout/
├── README.md                      # Tài liệu hướng dẫn và phân tích lỗi
├── data/
│   └── checkout-data.json         # Dữ liệu sản phẩm mẫu và mã coupon
└── tests/
    ├── tc-e2e-checkout.json       # Kịch bản low-code 9 bước mua hàng hoàn chỉnh
    └── validate-order-api.js      # Đoạn mã JavaScript kiểm tra API đơn hàng
```

## 4. Hướng dẫn thực thi
```powershell
mabl tests run --id tc-mabl-complex-e2e-checkout --environment-id env-local-sut
```

## 5. Liên kết Video Demo (YouTube Unlisted)
- Link video demo: `[Điền link YouTube unlisted tại đây]`

