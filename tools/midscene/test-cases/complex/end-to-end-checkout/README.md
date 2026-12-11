# Midscene · EShop Complex Checkout

Kiểm thử Web từ đăng nhập bằng tài khoản seed tới lưu đơn, đối chiếu Profile và kiểm tra giỏ sau thanh toán. Case riêng kiểm tra bất biến tổng tiền theo FR-08.

Dùng bốn biến model thị giác trong `tools/midscene/.env` theo README Midscene. `PlaywrightAgent.aiTap()` nhận diện nút trên ảnh chụp màn hình. Playwright kiểm tra click trúng nút và dùng chung assertion DOM/API. `recordToReport()` đưa các mốc checkpoint vào HTML report của Midscene.

[Tài liệu Midscene về tích hợp Playwright](https://www.midscenejs.com/integrate-with-playwright)

## Chạy lại

Từ thư mục gốc repo, sau khi [cài dependency và kiểm tra cổng](../../../../shared/end-to-end-checkout/README.md#reset-chế-độ-chạy-và-báo-cáo):

```sh
HEADLESS=false node tools/midscene/test-cases/complex/end-to-end-checkout/tests/checkout.mjs
```

Mặc định chạy hai case ở chế độ AI. Có thể đặt `CHECKOUT_INTERACTION=replay` để chủ động dùng locator tường minh cho bước thêm sản phẩm. Chế độ được ghi trong báo cáo. Runner không tự đổi chế độ hoặc bấm thêm lần nữa sau lỗi. Demo dùng dataset và assertions vì entry point SDK này chạy bằng script.

- [Kịch bản, FR và quy trình reset](../../../../shared/end-to-end-checkout/README.md)
- [Dataset](../../../../shared/end-to-end-checkout/data/checkout.json)
- [Kết quả và bằng chứng](../../../../shared/end-to-end-checkout/evidence/README.md)
- [Video demo YouTube Unlisted · 1080p · 7:52](https://youtu.be/867zyyK11-Q)
- [Nhật ký prompt AI](../../../../../AI_LOG.md)
