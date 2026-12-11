# Hướng dẫn Chạy Test (mabl CLI & Desktop App)

Thư mục này chứa script và cấu hình thực thi kiểm thử với **mabl**.

## 1. Cấu trúc
- `mabl-suite.json`: Cấu hình danh mục toàn bộ bài test cơ bản và phức tạp.
- `run-local.ps1`: Script PowerShell thực thi bài test cục bộ qua mabl CLI.

## 2. Các phương thức thực thi

### Chạy cục bộ qua mabl CLI
```powershell
# Chạy bài test cơ bản
./run-local.ps1 -TestId "tc-mabl-verify-pass"

# Chạy bài test phức tạp E2E Checkout
./run-local.ps1 -TestId "tc-mabl-complex-e2e-checkout"
```

### Chạy qua mabl Desktop App / Trainer GUI
1. Mở mabl Desktop App.
2. Chọn bài test tương ứng trong danh sách `Tests`.
3. Bấm nút **Run test** &rarr; chọn môi trường `env-local-sut` &rarr; chọn trình duyệt Chrome.

