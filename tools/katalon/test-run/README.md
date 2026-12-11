# Hướng dẫn Chạy Test (Katalon Studio & KRE)

Thư mục này chứa cấu hình Test Suite và script hỗ trợ chạy kiểm thử tự động với **Katalon Studio** và **Katalon Runtime Engine (KRE)**.

## 1. Danh sách Test Suites
- `BasicTestSuite.ts`: Gom nhóm các bài kiểm thử cơ bản (Task 1: Basic Test Pass, Record & Playback, Data-Driven).
- `ComplexTestSuite.ts`: Gom nhóm các bài kiểm thử luồng phức tạp EShop (Task 2: E2E Checkout, Validation & Lockout, Cart State Integrity).

## 2. Cách thực thi

### Cách 1: Chạy trực tiếp qua giao diện Katalon Studio IDE (GUI)
1. Mở Katalon Studio, chọn `Open Project` &rarr; duyệt tới file `tools/katalon/setup/katalon-project.prj`.
2. Trong panel **Test Explorer**, mở thư mục `Test Suites` hoặc `test-cases`.
3. Nhấp đúp vào Test Suite (`BasicTestSuite` hoặc `ComplexTestSuite`) hoặc Test Case đơn lẻ.
4. Chọn trình duyệt `Chrome` từ menu thả xuống bên cạnh nút **Run** và bấm chạy.

### Cách 2: Chạy dòng lệnh qua Katalon Runtime Engine (KRE)
Sử dụng script PowerShell `run-kre.ps1`:
```powershell
# Chạy Test Suite cơ bản (Task 1)
./run-kre.ps1 -TestSuite "BasicTestSuite" -Browser "Chrome"

# Chạy Test Suite phức tạp (Task 2)
./run-kre.ps1 -TestSuite "ComplexTestSuite" -Browser "Chrome"
```
Kết quả báo cáo HTML/PDF/JUnit XML sẽ được tự động xuất vào thư mục `tools/katalon/test-summary/reports/`.

