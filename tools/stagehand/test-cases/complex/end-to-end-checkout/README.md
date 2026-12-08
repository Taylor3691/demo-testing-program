# Stagehand · EShop Complex Checkout

Kiểm thử Web từ đăng nhập bằng tài khoản seed tới lưu đơn, đối chiếu Profile và kiểm tra giỏ sau thanh toán. Case riêng kiểm tra bất biến tổng tiền theo FR-08.

Dùng cấu hình DeepSeek ở `tools/stagehand/.env` theo README Stagehand. Với từng card, `observe()` xác định đúng một hành động click, sau đó `act(action)` thực thi hành động đó. Playwright gắn qua CDP để nhập dữ liệu, kiểm tra DOM và bắt response.

[Tài liệu Stagehand về trình duyệt và replay](https://github.com/browserbase/stagehand/blob/main/packages/docs/v4/configuration/browser.mdx)

## Chạy lại

Từ thư mục gốc repo, sau khi [cài dependency và kiểm tra cổng](../../../../shared/end-to-end-checkout/README.md#reset-chế-độ-chạy-và-báo-cáo):

```sh
HEADLESS=false node tools/stagehand/test-cases/complex/end-to-end-checkout/tests/checkout.ts
```

Mặc định chạy hai case ở chế độ AI. Có thể đặt `CHECKOUT_INTERACTION=replay` để chủ động dùng locator tường minh cho bước thêm sản phẩm. Chế độ được ghi trong báo cáo. Runner không tự đổi chế độ hoặc bấm thêm lần nữa sau lỗi. Demo dùng dataset và assertions vì entry point SDK này chạy bằng script.

- [Kịch bản, FR và quy trình reset](../../../../shared/end-to-end-checkout/README.md)
- [Dataset](../../../../shared/end-to-end-checkout/data/checkout.json)
- [Kết quả và bằng chứng](../../../../shared/end-to-end-checkout/evidence/README.md)
- [Video demo YouTube Unlisted · 1080p · 7:52](https://youtu.be/dW0bNU0pFtU)
- [Nhật ký prompt AI](../../../../../AI_LOG.md)
