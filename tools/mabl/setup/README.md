# Thiết lập Môi trường mabl Automation

Thư mục này chứa thông tin cấu hình workspace, thiết lập môi trường và script hỗ trợ cho nền tảng kiểm thử **mabl**.

## 1. Thành phần cấu hình

- `mabl-config.json`: Cấu hình định danh Workspace (`ws-eshop-testing-demo`), Application ID và thông số chạy mabl CLI (trình duyệt, chế độ headless, độ phân giải viewport).
- `environments.json`: Khai báo biến môi trường chạy kiểm thử cục bộ (`env-local-sut`), định tuyến tới URL `http://localhost:5173` và `http://localhost:3000`.
- `setup-mabl-cli.ps1`: Script PowerShell kiểm tra và cài đặt **mabl CLI** (`@mablhq/mabl-cli`).

## 2. Các bước thiết lập

1. Đăng ký tài khoản trên nền tảng [mabl.com](https://www.mabl.com) (gói Free Trial) và tạo một Workspace mới.
2. Tải và cài đặt **mabl Desktop App** (đã tích hợp mabl Trainer).
3. Cài đặt mabl CLI cho dòng lệnh:
   ```powershell
   npm install -g @mablhq/mabl-cli
   ```
4. Đăng nhập CLI bằng API Key từ mabl Workspace:
   ```powershell
   mabl auth:login --key <YOUR_MABL_API_KEY>
   ```
5. Chạy script kiểm tra:
   ```powershell
   ./setup-mabl-cli.ps1
   ```

