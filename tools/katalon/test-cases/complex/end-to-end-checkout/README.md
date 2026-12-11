# Task 1: End-to-End Checkout Testing (Katalon Studio)

## 1. Mục tiêu kiểm thử
Thực hiện kịch bản kiểm thử luồng phức tạp (**Complex Flow / End-to-End Testing**) cho quy trình mua hàng hoàn chỉnh trên ứng dụng thương mại điện tử **EShop** (`eshop-sut/`).

## 2. Kỹ thuật áp dụng
- Kết hợp: **Record & Playback + Checkpoints/Assertions + Data-Driven Testing**.
- Đối chiếu đặc tả yêu cầu nghiệp vụ: **FR-02, FR-06 - FR-09, FR-23 - FR-24**.

## 3. Cấu trúc thư mục
```text
tools/katalon/test-cases/complex/end-to-end-checkout/
├── README.md                                  # Tài liệu hướng dẫn và phân tích lỗi
├── data/
│   └── checkout-products.csv                  # Dữ liệu sản phẩm mẫu và mã coupon
└── tests/
    ├── TC01_E2E_FullCheckoutWorkflow.groovy   # Kịch bản 9 bước chu trình mua hàng hoàn chỉnh
    └── TC02_Security_PriceTampering.groovy    # Kịch bản kiểm thử bảo mật sửa giá (Price Tampering)
```

## 4. Trình tự 9 bước kiểm thử & Phân tích lỗi AUT
1. **Đăng nhập:** `/login` bằng tài khoản `test@eshop.com` / `Test1234!`. Navbar hiển thị tên người dùng.
2. **Thêm sản phẩm:** Thêm *AirPods Pro 2* (6.000.000 VND) và *Keychron Q1* (4.000.000 VND).
3. **Kiểm tra giỏ hàng:** Mở `/cart`, kiểm tra 2 dòng sản phẩm, số lượng 1 mỗi món, tổng tiền 10.000.000 VND.
4. **Điều hướng thanh toán:** Chuyển sang `/checkout`.
5. **Xác thực Checkout & Lỗi FR-08:** Tổng tiền không được phép sửa; tuy nhiên UI dùng thẻ `<input type="number">` cho phép người dùng sửa đổi &rarr; Ghi nhận lỗi AUT.
6. **Áp dụng coupon:** Mã `BIGBUY` giảm 50.000 VND, tổng thanh toán cập nhật còn 9.950.000 VND.
7. **Thanh toán:** Bấm Xác Nhận Thanh Toán, kiểm tra `/profile` thấy đơn hàng 9.950.000 VND trạng thái `pending`.
8. **Kiểm tra giỏ hàng sau thanh toán (Lỗi FR-08):** Quay lại `/cart` mà không reload trang. Theo FR-08 giỏ hàng phải bị xóa; thực tế sản phẩm vẫn còn nguyên trong giỏ &rarr; Ghi nhận lỗi AUT.
9. **Thử nghiệm bảo mật sửa giá (TC02):** Sửa ô tổng tiền thành 1 VND, hệ thống vẫn chấp nhận thanh toán &rarr; Ghi nhận lỗi bảo mật nghiêm trọng.

## 5. Hướng dẫn thực thi
1. Khởi động Backend EShop tại `eshop-sut/backend` (`node server.js`).
2. Khởi động Frontend Web tại `eshop-sut/frontend-web` (`npm run dev -- --port 5173 --strictPort`).
3. Trong Katalon Studio, mở test case `TC01_E2E_FullCheckoutWorkflow` &rarr; Bấm **Run (Chrome)**.
4. Mở test case `TC02_Security_PriceTampering` &rarr; Bấm **Run (Chrome)**.

## 6. Liên kết Video Demo (YouTube Unlisted)
- Link video demo: `[Điền link YouTube unlisted tại đây]`
