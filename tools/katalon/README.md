# Katalon Studio - Test Automation Repository

Thư mục này chứa mã nguồn kịch bản, dữ liệu kiểm thử và báo cáo thực thi của công cụ **Katalon Studio** cho dự án `demo-testing-program`, bao gồm cả **Task 1 (Luồng chức năng cơ bản)** và **Task 2 (Luồng kiểm thử phức tạp trên ứng dụng EShop)**.

---

## 1. Cấu trúc thư mục chuẩn hóa

```text
tools/katalon/
├── README.md                                  # Tài liệu hướng dẫn tổng quan và link video demo
├── setup/                                     # Cấu hình môi trường và thông số dự án
│   ├── README.md
│   ├── katalon-project.prj                    # File định danh dự án Katalon Studio
│   ├── setup-env.ps1                          # Script kiểm tra môi trường tiên quyết (Java, AUT)
│   └── Profiles/
│       └── default.glbl                       # GlobalVariables (URL, credentials, timeout)
├── test-cases/                                # Danh mục kịch bản kiểm thử
│   ├── basic-test/                            # Task 1: Checkpoints & Assertions (Pass / Fail)
│   │   ├── README.md
│   │   ├── TC01_VerifyLoginCartPass.groovy
│   │   └── TC02_VerifyLoginCartFail.groovy
│   ├── record-and-playback/                   # Task 1: Web Recorder & Playback
│   │   ├── README.md
│   │   └── TC_RecordAndPlayback_Cart.groovy
│   ├── data-driven/                           # Task 1: Data-Driven Testing
│   │   ├── README.md
│   │   ├── login-dataset.csv
│   │   └── TC_DataDriven_Login.groovy
│   ├── ai-testing/                            # Task 1: AI Assistant (StudioAssist & Self-healing)
│   │   ├── README.md
│   │   └── TC_StudioAssist_GenerateCartTest.groovy
│   └── complex/                               # Task 2: Kiểm thử luồng phức tạp (Complex Flows)
│       ├── end-to-end-checkout/               # Task 1 (Complex): Chu trình mua hàng 9 bước
│       │   ├── README.md
│       │   ├── data/
│       │   │   └── checkout-products.csv
│       │   └── tests/
│       │       ├── TC01_E2E_FullCheckoutWorkflow.groovy
│       │       └── TC02_Security_PriceTampering.groovy
│       ├── validation-testing/                # Task 2 (Complex): Negative & Account Lockout
│       │   ├── README.md
│       │   ├── data/
│       │   │   ├── login-validation.csv
│       │   │   └── coupon-validation.csv
│       │   └── tests/
│       │       ├── TC01_LoginNegativeValidation.groovy
│       │       ├── TC02_AccountLockout_FR02.groovy
│       │       └── TC03_CouponValidation_FR09.groovy
│       └── cart-state-testing/                # Task 3 (Complex): Tính toàn vẹn giỏ hàng
│           ├── README.md
│           ├── data/
│           │   └── cart-operations.csv
│           └── tests/
│               ├── TC01_CartStateIntegrity_FR07.groovy
│               └── TC02_CartDefects_FR23_FR24.groovy
├── test-run/                                  # Test Suites và cấu hình thực thi tự động (KRE)
│   ├── README.md
│   ├── BasicTestSuite.ts
│   ├── ComplexTestSuite.ts
│   └── run-kre.ps1
└── test-summary/                              # Báo cáo thực thi, logs và minh chứng lỗi
    └── README.md
```

---

## 2. Hướng dẫn thiết lập và thực thi

### 2.1 Chuẩn bị môi trường
1. Cài đặt **Katalon Studio** (v9.x/v10.x trở lên) và đảm bảo có Java 17+.
2. Khởi động hai service của hệ thống **EShop**:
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
3. Chạy script kiểm tra điều kiện tiên quyết:
   ```powershell
   cd tools/katalon/setup
   ./setup-env.ps1
   ```

### 2.2 Thực thi kiểm thử
- **Qua giao diện GUI:** Mở Katalon Studio &rarr; `Open Project` &rarr; duyệt tới file `tools/katalon/setup/katalon-project.prj`. Mở bất kỳ test case nào và bấm nút **Run** với trình duyệt **Chrome**.
- **Qua dòng lệnh (KRE):**
  ```powershell
  cd tools/katalon/test-run
  ./run-kre.ps1 -TestSuite "BasicTestSuite" -Browser "Chrome"
  ./run-kre.ps1 -TestSuite "ComplexTestSuite" -Browser "Chrome"
  ```

---

## 3. Danh sách Video Demo (YouTube Unlisted / Drive)

| Phân loại | Tên kịch bản Video | Trạng thái / Link Video |
| :--- | :--- | :--- |
| **Phần I: Cài đặt** | Demo Cài đặt & Khởi tạo dự án (3 - 5 phút) | [Xem trên Google Drive](https://drive.google.com/file/d/1PsRV1bQdVUgYXbsY1yZrZ87T8rtX5wLd/view?usp=drive_link) |
| **Phần II: Cơ bản** | Demo Record & Playback (Web Recorder) | `[Điền link YouTube unlisted tại đây]` |
| | Demo Checkpoints & Assertions (Pass/Fail) | `[Điền link YouTube unlisted tại đây]` |
| | Demo Data-Driven Testing (CSV Data Binding) | `[Điền link YouTube unlisted tại đây]` |
| | Demo AI Assistant (StudioAssist & Self-healing) | `[Điền link YouTube unlisted tại đây]` |
| **Phần III: Phức tạp** | Task 1: End-to-End Checkout Testing | `[Điền link YouTube unlisted tại đây]` |
| | Task 2: Negative Validation & Lockout | `[Điền link YouTube unlisted tại đây]` |
| | Task 3: Cart State & Integrity Testing | `[Điền link YouTube unlisted tại đây]` |
