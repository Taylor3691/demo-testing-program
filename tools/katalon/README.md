# Katalon Studio - Test Automation Repository

Thư mục này chứa mã nguồn kịch bản, dữ liệu kiểm thử và báo cáo thực thi của công cụ **Katalon Studio** cho dự án `demo-testing-program`.

---

## 1. Cấu trúc thư mục

```text
tools/katalon/
├── README.md                      # Tài liệu hướng dẫn và link video demo
├── setup/
│   ├── data.cpp                   # Cấu hình môi trường, thông số trình duyệt, biến toàn cục (GlobalVariables)
│   └── keep.cpp
├── test-cases/
│   ├── ai-testing/
│   │   └── keep.cpp               # Kịch bản DEMO tính năng trợ lý AI (Katalon StudioAssist sinh mã từ comment)
│   ├── basic-test/
│   │   └── keep.cpp               # Kịch bản DEMO tạo test case cơ bản (Manual View / Script View)
│   ├── data-driven/
│   │   └── keep.cpp               # Kịch bản DEMO kiểm thử hướng dữ liệu lặp lại với file Excel / CSV
│   └── record-and-playback/
│       └── keep.cpp               # Kịch bản ghi nhận thao tác trình duyệt qua Web Recorder và phát lại (Playback)
├── test-run/
│   └── keep.cpp                   # Cấu hình Test Suite, môi trường thực thi (Katalon Runtime Engine - KRE / Console Mode)
└── test-summary/
    └── keep.cpp                   # Tổng hợp kết quả kiểm thử, Execution Log, hình ảnh chụp lỗi và báo cáo TestOps
```

---

## 2. Mô tả chức năng các thư mục

| Thư mục | Chức năng trong quá trình kiểm thử |
| :--- | :--- |
| `setup/` | Lưu trữ cấu hình khởi tạo dự án, thông số kết nối WebDriver, cấu hình Execution Profiles và tệp dữ liệu chung. |
| `test-cases/basic-test/` | Chứa kịch bản luồng cơ bản chuẩn hóa (Đăng nhập &rarr; Thêm giỏ hàng &rarr; Mở giỏ hàng &rarr; Đăng xuất) dạng Manual View / Script View. |
| `test-cases/record-and-playback/` | Chứa các Test Object và kịch bản sinh tự động từ công cụ **Web Recorder** của Katalon Studio. |
| `test-cases/data-driven/` | Chứa kịch bản liên kết với **Data Files** (CSV/Excel) để kiểm thử vòng lặp với nhiều bộ dữ liệu người dùng/sản phẩm. |
| `test-cases/ai-testing/` | Chứa kịch bản minh họa tính năng **StudioAssist** (Ask Mode / Agent Mode) sinh mã Groovy từ ngôn ngữ tự nhiên. |
| `test-run/` | Chứa kịch bản gom nhóm Test Suite / Test Suite Collection và lệnh dòng lệnh chạy tự động qua KRE. |
| `test-summary/` | Lưu trữ file xuất báo cáo (HTML, PDF, CSV), file nhật ký thực thi và bằng chứng lỗi. |

---

## 3. Link Video Demo (YouTube Unlisted / Drive)

* **Demo Cài đặt & Khởi tạo dự án (3 - 5 phút):** https://drive.google.com/file/d/1PsRV1bQdVUgYXbsY1yZrZ87T8rtX5wLd/view?usp=drive_link
* **Demo Record & Playback (Web Recorder):** `[Điền link YouTube unlisted tại đây]`
* **Demo Checkpoints & Assertions:** `[Điền link YouTube unlisted tại đây]`
* **Demo Data-Driven Testing (Excel / CSV):** `[Điền link YouTube unlisted tại đây]`
* **Demo AI Assistant (StudioAssist):** `[Điền link YouTube unlisted tại đây]`

