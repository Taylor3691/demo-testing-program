# Basic Test: Checkpoints & Assertions (mabl)

Thư mục này chứa định nghĩa kịch bản kiểm thử luồng cơ bản kết hợp kỹ thuật **Checkpoints & Assertions** trên nền tảng **mabl**.

## 1. Mục tiêu kịch bản
- Xác minh chu trình kiểm thử: **Đăng nhập &rarr; Thêm vào giỏ &rarr; Mở giỏ hàng &rarr; Đăng xuất**.
- Thể hiện rõ 2 trường hợp:
  - **Test Pass (`tc-verify-login-cart-pass.json`)**: Mọi bước kiểm tra (URL, tiêu đề, hiển thị lời chào, dòng giỏ hàng) đều PASS hoàn toàn.
  - **Test Fail (`tc-verify-login-cart-fail.json`)**: Cố tình kiểm tra sai Expected URL (`/inventory.html` thay vì `/cart`) để minh họa cách mabl phát hiện lỗi, tự động chụp Screenshot, ghi lại DOM Snapshot và Network Activity.
- `assert-cart-total.js`: Đoạn mã JavaScript tùy biến (mabl Custom Script Step) dùng để xác thực các bảng dữ liệu động.

## 2. Hướng dẫn thực thi

### Chạy bằng mabl Desktop App / Trainer
1. Mở mabl Desktop App &rarr; chọn Workspace của nhóm.
2. Mở test `TC01 - Verify Login, Cart & Logout` &rarr; Bấm **Run test** (chọn môi trường `Local EShop`).
3. Mở test `TC02 - Verify URL Mismatch` &rarr; Bấm **Run test** &rarr; quan sát màn hình Failure Diagnostics.

### Chạy bằng mabl CLI
```powershell
# Chạy bài test pass
mabl tests run --id tc-mabl-verify-pass --environment-id env-local-sut

# Chạy bài test fail
mabl tests run --id tc-mabl-verify-fail --environment-id env-local-sut
```

## 3. Liên kết Video Demo (YouTube Unlisted)
- Link video demo Checkpoints & Assertions: `[Điền link YouTube unlisted tại đây]`

