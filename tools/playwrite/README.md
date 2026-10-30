# Playwright - Test Automation Repository

Thư mục này chứa mã nguồn kịch bản, dữ liệu kiểm thử và báo cáo thực thi của công cụ **Playwright** cho dự án `demo-testing-program`.

---

## 1. Cấu trúc thư mục

```text
tools/playwrite/
├── README.md                      # Tài liệu hướng dẫn và link video demo
├── setup/
│   ├── data.cpp                   # Cấu hình môi trường (playwright.config.ts), biến môi trường (.env), dữ liệu khởi tạo
│   └── keep.cpp
├── test-cases/
│   ├── ai-testing/
│   │   └── keep.cpp               # Kịch bản DEMO tính năng AI (ZeroStep AI, Playwright Test Agents / Copilot)
│   ├── basic-test/
│   │   └── keep.cpp               # Kịch bản DEMO tạo test case cơ bản (E2E Test với locator bền vững)
│   ├── data-driven/
│   │   └── keep.cpp               # Kịch bản DEMO kiểm thử hướng dữ liệu lặp lại với file JSON / CSV
│   └── record-and-playback/
│       └── keep.cpp               # Kịch bản sinh tự động qua Playwright Codegen (`npx playwright codegen`)
├── test-run/
│   └── keep.cpp                   # Lệnh thực thi kịch bản, cấu hình chạy song song đa trình duyệt (Chromium, Firefox, WebKit)
└── test-summary/
    └── keep.cpp                   # Báo cáo kết quả Playwright HTML Report, Trace Viewer file (`trace.zip`), video/screenshot
```

---

## 2. Mô tả chức năng các thư mục

| Thư mục | Chức năng trong quá trình kiểm thử |
| :--- | :--- |
| `setup/` | Lưu trữ cấu hình `playwright.config.ts`, script khởi tạo dữ liệu seed, fixture và cấu hình môi trường test. |
| `test-cases/basic-test/` | Chứa kịch bản luồng cơ bản chuẩn hóa (Đăng nhập &rarr; Thêm giỏ hàng &rarr; Mở giỏ hàng &rarr; Đăng xuất) và Assertion (`expect(locator).toBeVisible()`). |
| `test-cases/record-and-playback/` | Chứa kịch bản được ghi nhận tự động bằng lệnh `codegen` và tinh chỉnh lại. |
| `test-cases/data-driven/` | Chứa kịch bản vòng lặp chạy với nhiều bản ghi dữ liệu (Parameterized tests). |
| `test-cases/ai-testing/` | Chứa kịch bản kết hợp thư viện AI (Playwright AI / Test Agents) hoặc prompt cho Copilot. |
| `test-run/` | Lưu script/lệnh chạy kiểm thử (CLI, headless mode, chế độ UI `npx playwright test --ui`). |
| `test-summary/` | Lưu trữ thư mục `playwright-report/`, file Trace Viewer phục vụ phân tích lỗi. |

---

## 3. Link Video Demo (YouTube Unlisted)

* **Demo Cài đặt & Khởi tạo dự án:** https://www.youtube.com/watch?v=oaj5BZe5qu4
* **Demo Record & Playback (Codegen):** https://youtu.be/u15L_yxzcv8
* **Demo Checkpoints & Assertions:** https://youtu.be/EjBuXzOAlBI
* **Demo Data-Driven Testing:** https://youtu.be/yXdRM9kgGsU

