# mabl - AI-Native Test Automation Repository

Thư mục này chứa mã nguồn kịch bản, dữ liệu kiểm thử và cấu hình thực thi của công cụ **mabl** cho dự án `demo-testing-program`, bao gồm cả **Task 1 (Luồng chức năng cơ bản)** và **Task 2 (Luồng kiểm thử phức tạp trên ứng dụng EShop)**.

---

## 1. Cấu trúc thư mục chuẩn hóa

```text
tools/mabl/
├── README.md                                  # Tài liệu hướng dẫn tổng quan và link video demo
├── setup/                                     # Cấu hình môi trường và mabl CLI
│   ├── README.md
│   ├── mabl-config.json                       # Định danh workspace, app_id và thiết lập CLI
│   ├── environments.json                      # Cấu hình biến môi trường kết nối EShop AUT
│   └── setup-mabl-cli.ps1                     # Script kiểm tra môi trường Node.js và mabl CLI
├── test-cases/                                # Danh mục kịch bản kiểm thử
│   ├── basic-test/                            # Task 1: Checkpoints & Assertions (Pass / Fail)
│   │   ├── README.md
│   │   ├── tc-verify-login-cart-pass.json
│   │   ├── tc-verify-login-cart-fail.json
│   │   └── assert-cart-total.js               # mabl Custom JavaScript Step
│   ├── record-and-playback/                   # Task 1: mabl Trainer Flow
│   │   ├── README.md
│   │   └── tc-mabl-trainer-record-playback.json
│   ├── data-driven/                           # Task 1: Data-Driven Testing
│   │   ├── README.md
│   │   ├── login-datatable.csv                # DataTable 4 bộ dữ liệu người dùng
│   │   └── tc-datadriven-login.json
│   ├── ai-testing/                            # Task 1: AI Testing (GenAI & Auto-healing)
│   │   ├── README.md
│   │   └── tc-genai-test-creation.json
│   └── complex/                               # Task 2: Kiểm thử luồng phức tạp (Complex Flows)
│       ├── end-to-end-checkout/               # Task 1 (Complex): Chu trình mua hàng 9 bước
│       │   ├── README.md
│       │   ├── data/
│       │   │   └── checkout-data.json
│       │   └── tests/
│       │       ├── tc-e2e-checkout.json
│       │       └── validate-order-api.js
│       ├── validation-testing/                # Task 2 (Complex): Negative & Account Lockout
│       │   ├── README.md
│       │   ├── data/
│       │   │   ├── login-validation.csv
│       │   │   └── coupon-validation.csv
│       │   └── tests/
│       │       └── tc-validation-testing.json
│       └── cart-state-testing/                # Task 3 (Complex): Tính toàn vẹn giỏ hàng
│           ├── README.md
│           ├── data/
│           │   └── cart-operations.csv
│           └── tests/
│               └── tc-cart-state-integrity.json
├── test-run/                                  # Test Suite và script chạy qua mabl CLI
│   ├── README.md
│   ├── mabl-suite.json
│   └── run-local.ps1
└── test-summary/                              # Báo cáo thực thi và nhật ký Auto-healing
    └── README.md
```

---

## 2. Hướng dẫn thiết lập và thực thi

### 2.1 Chuẩn bị môi trường
1. Cài đặt **Node.js** và công cụ **mabl CLI**:
   ```powershell
   npm install -g @mablhq/mabl-cli
   ```
2. Khởi động hệ thống **EShop**:
   ```powershell
   # Terminal 1: Backend API (port 3000)
   cd eshop-sut/backend
   npm ci
   node server.js

   # Terminal 2: Frontend Web (port 5173)
   cd eshop-sut/frontend-web
   npm ci
   npm run dev -- --port 5173 --strictPort
   ```
3. Chạy script kiểm tra môi trường:
   ```powershell
   cd tools/mabl/setup
   ./setup-mabl-cli.ps1
   ```

### 2.2 Thực thi kiểm thử
- **Qua mabl Desktop App / Trainer GUI:** Mở Desktop App &rarr; chọn Workspace &rarr; chọn bài test và bấm **Run**.
- **Qua mabl CLI:**
  ```powershell
  cd tools/mabl/test-run
  ./run-local.ps1 -TestId "tc-mabl-verify-pass"
  ./run-local.ps1 -TestId "tc-mabl-complex-e2e-checkout"
  ```

---

## 3. Danh sách Video Demo (YouTube Unlisted / Drive)

| Phân loại | Tên kịch bản Video | Trạng thái / Link Video |
| :--- | :--- | :--- |
| **Phần I: Cài đặt** | Demo Cài đặt & Khởi tạo dự án (3 - 5 phút) | [Xem trên Google Drive](https://drive.google.com/file/d/1w9i9ilsgG1OfQyT46kkrn1WOMIb2sHuu/view?usp=drive_link) |
| **Phần II: Cơ bản** | Demo Record & Playback (mabl Trainer) | `[Điền link YouTube unlisted tại đây]` |
| | Demo Checkpoints & Assertions (Pass/Fail) | `[Điền link YouTube unlisted tại đây]` |
| | Demo Data-Driven Testing (DataTable) | `[Điền link YouTube unlisted tại đây]` |
| | Demo AI Assistant (GenAI & Auto-healing) | `[Điền link YouTube unlisted tại đây]` |
| **Phần III: Phức tạp** | Task 1: End-to-End Checkout Testing | `[Điền link YouTube unlisted tại đây]` |
| | Task 2: Negative Validation & Lockout | `[Điền link YouTube unlisted tại đây]` |
| | Task 3: Cart State & Integrity Testing | `[Điền link YouTube unlisted tại đây]` |

