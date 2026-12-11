# Task 3: Shopping Cart State & Workflow Integrity Testing (Katalon Studio)

## 1. Mục tiêu kiểm thử
Thực hiện kịch bản kiểm thử luồng phức tạp (**Complex Flow**) nhằm đánh giá tính toàn vẹn dữ liệu của giỏ hàng khi người dùng liên tục thêm, xóa và tương tác qua lại giữa các trang trên ứng dụng **EShop** (`eshop-sut/`).

## 2. Kỹ thuật áp dụng
- **Data-Driven Testing + Checkpoints/Assertions + Điều hướng liên trang**.
- Đối chiếu đặc tả yêu cầu nghiệp vụ: **FR-07, FR-23, FR-24**.

## 3. Cấu trúc thư mục
```text
tools/katalon/test-cases/complex/cart-state-testing/
├── README.md                              # Tài liệu hướng dẫn và phân tích lỗi
├── data/
│   └── cart-operations.csv                # Tập dữ liệu kịch bản thao tác giỏ hàng (S01 - S04)
└── tests/
    ├── TC01_CartStateIntegrity_FR07.groovy # Kiểm thử chuỗi thao tác giỏ hàng (S01 - S04)
    └── TC02_CartDefects_FR23_FR24.groovy   # Xác minh các khiếm khuyết AUT cài cắm
```

## 4. Tập dữ liệu & Khiếm khuyết phát hiện
### Bảng dữ liệu Thao tác giỏ hàng (S01 - S04)
- **S01:** Thêm AirPods Pro 2 (1) và Keychron Q1 (1) &rarr; Hiển thị 2 dòng, tổng 10.000.000 VND (PASS).
- **S02:** Xóa Keychron Q1 khỏi giỏ &rarr; Còn AirPods Pro 2 (PASS).
- **S03:** Xóa toàn bộ sản phẩm &rarr; Giỏ hàng trống hiển thị thông báo hợp lệ (PASS).
- **S04:** Thêm cùng 1 món 2 lần &rarr; **Lỗi AUT:** Sinh ra 2 dòng riêng biệt thay vì cộng dồn số lượng thành 1 dòng (SL=2) (FAIL).

### Các khiếm khuyết khác được phát hiện
1. **Lỗi click đầu tiên:** Tại `/product/4`, bấm nút *Thêm vào giỏ hàng* lần 1 bị bỏ qua do lỗi state trong `ProductDetail.jsx`.
2. **Thiếu Badge số lượng (FR-23):** Icon giỏ hàng trên navbar không có số đếm.
3. **Thiếu Dialog xác nhận khi xóa (FR-24):** Nút xóa thực thi ngay lập tức mà không có hộp thoại hỏi lại người dùng.
4. **Mất giỏ hàng khi F5:** Dữ liệu giỏ hàng lưu trong React memory, mất sạch khi tải lại trang.

## 5. Hướng dẫn thực thi
1. Khởi động Backend EShop tại `eshop-sut/backend` và Frontend tại `eshop-sut/frontend-web`.
2. Trong Katalon Studio, mở `TC01_CartStateIntegrity_FR07` hoặc `TC02_CartDefects_FR23_FR24`.
3. Bấm **Run (Chrome)** và quan sát log.

## 6. Liên kết Video Demo (YouTube Unlisted)
- Link video demo: `[Điền link YouTube unlisted tại đây]`
