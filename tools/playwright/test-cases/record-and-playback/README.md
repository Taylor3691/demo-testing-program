# Ghi và phát lại

- `cart.recorded.spec.js`: test replay mẫu có thể chạy ngay.

Đảm bảo SUT đang chạy, sau đó tại `tools/playwright` chạy:

```sh
npx playwright codegen --target=playwright-test --output=test-cases/record-and-playback/cart.recorded.spec.js http://localhost:5173
```

Trong cửa sổ trình duyệt mới, thêm một sản phẩm vào giỏ và mở trang giỏ. Dùng thanh công cụ Codegen để tạo assertion cho tên sản phẩm hoặc bảng giỏ, rồi dừng Codegen. Tệp đích được ghi bằng mã vừa tạo. Phát lại bằng `npm test -- test-cases/record-and-playback/cart.recorded.spec.js`.

Kịch bản ghi hình hướng dẫn bằng tiếng Việt nằm ở `../../video-demo-playwright.md` (được Git bỏ qua theo yêu cầu).
