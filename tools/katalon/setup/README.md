# Thiết lập Môi trường Katalon Studio

Thư mục này chứa cấu hình môi trường, thông số dự án và biến toàn cục cho công cụ **Katalon Studio**.

## 1. Thành phần cấu hình

- `katalon-project.prj`: File cấu hình định danh dự án kiểm thử Katalon Studio (phiên bản Web UI Testing).
- `Profiles/default.glbl`: File cấu hình Execution Profile mặc định chứa các `GlobalVariable`:
  - `G_BaseUrl`: `http://localhost:5173` (Frontend Web EShop)
  - `G_ApiUrl`: `http://localhost:3000` (Backend API EShop)
  - `G_DefaultUser`: `test@eshop.com`
  - `G_DefaultPassword`: `Test1234!`
  - `G_Timeout`: `10` giây (Thời gian chờ tối đa cho các phần tử UI)
- `setup-env.ps1`: Script PowerShell kiểm tra điều kiện tiên quyết (Java JDK, Backend API, Frontend Web).

## 2. Hướng dẫn thiết lập

1. Cài đặt **Katalon Studio** (bản 9.x / 10.x trở lên) hoặc **Katalon Runtime Engine (KRE)**.
2. Đảm bảo máy đã cài đặt Java 17+.
3. Mở terminal và chạy script kiểm tra:
   ```powershell
   ./setup-env.ps1
   ```
4. Khởi chạy ứng dụng EShop (Backend tại port 3000, Frontend tại port 5173) trước khi thực thi kiểm thử.

