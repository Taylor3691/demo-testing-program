# DEMO-TESTING-PROGRAM
### Kho Thực Nghiệm & Seminar So Sánh 10 Công Cụ Kiểm Thử Tự Động Phần Mềm
> **Môn học:** Kiểm thử Phần mềm & Đảm bảo Chất lượng (FIT@HCMUS)  
> **Ứng dụng kiểm thử (AUT):** Hệ thống Thương mại Điện tử EShop ([`eshop-sut/`](eshop-sut/README.md))  
> **Báo cáo tổng hợp chi tiết:** [`report.md`](report.md) | **Tổng hợp liên kết video demo:** [`links.txt`](links.txt)

---

## 1. Giới thiệu Dự án

Kho lưu trữ này chứa toàn bộ mã nguồn kịch bản kiểm thử, dữ liệu test, cấu hình môi trường và tài liệu hướng dẫn thực thi cho **10 công cụ kiểm thử phần mềm tự động hàng đầu**. Toàn bộ các bài thực nghiệm được thiết kế và thực thi đồng nhất trên cùng một ứng dụng thương mại điện tử thực tế mang tên **EShop**, nhằm đánh giá khách quan về hiệu năng, độ ổn định, khả năng phát hiện khiếm khuyết phần mềm và mức độ hỗ trợ của Trí tuệ Nhân tạo (AI).

### Danh mục 10 công cụ kiểm thử được khảo sát:

| Nhóm công cụ | Tên công cụ | Ngôn ngữ / Nền tảng | Đường dẫn thư mục |
| :--- | :--- | :--- | :--- |
| **Developer-centric & Web Frameworks** | **Cypress** | JavaScript / TypeScript | [`tools/Cypress/`](tools/Cypress/README.md) |
| | **Puppeteer** | Node.js (CDP / BiDi) | [`tools/Puppeteer/`](tools/Puppeteer/README.md) |
| | **Playwright** | JavaScript / Python / C# | [`tools/playwright/`](tools/playwright/README.md) |
| | **Selenium WebDriver** | Python / Pytest / Selenium IDE | [`tools/selenium/`](tools/selenium/README.md) |
| **All-in-One & Low-Code Platforms** | **Katalon Studio** | Groovy / Java / Web Recorder | [`tools/katalon/`](tools/katalon/README.md) |
| | **mabl** | Low-Code / SaaS / mabl Trainer | [`tools/mabl/`](tools/mabl/README.md) |
| | **testRigor** | Plain English No-Code / Generative AI | [`tools/testRigor/`](tools/testRigor/README.md) |
| **AI-Native & Autonomous Agents** | **Stagehand** | TypeScript / Playwright + LLM | [`tools/stagehand/`](tools/stagehand/README.md) |
| | **Midscene.js** | TypeScript / Multimodal Vision AI | [`tools/midscene/`](tools/midscene/README.md) |
| | **Browser Use** | Python / Autonomous Browser Agent | [`tools/browser-use/`](tools/browser-use/README.md) |

---

## 2. Ứng dụng Kiểm Thử (Application Under Test - SUT)

Hệ thống **EShop** trong thư mục [`eshop-sut/`](eshop-sut/README.md) mô phỏng một sàn mua sắm trực tuyến hoàn chỉnh được xây dựng trên nền tảng React (Frontend) và Node.js/Express + SQLite (Backend). Ứng dụng **cố ý chứa các lỗi nghiệp vụ và bảo mật (Seeded Bugs)** đối chiếu với đặc tả SRS (FR-02, FR-06–FR-09, FR-23–FR-24) để đánh giá năng lực phát hiện lỗi của từng công cụ.

### Khởi chạy môi trường SUT:

Mở 2 cửa sổ terminal riêng biệt từ thư mục gốc của repository:

```powershell
# Terminal 1: Khởi động Backend API (Port 3000)
cd eshop-sut/backend
npm ci
node server.js
```

```powershell
# Terminal 2: Khởi động Frontend Web (Port 5173)
cd eshop-sut/frontend-web
npm ci
npm run dev -- --port 5173 --strictPort
```

* **Frontend Web URL:** `http://localhost:5173`
* **Backend API URL:** `http://localhost:3000`
* **Tài khoản người dùng mặc định (Seed Data):** `test@eshop.com` / `Test1234!`
* **Tài khoản Quản trị viên (Admin):** `admin@eshop.com` / `Admin123!`

---

## 3. Cấu trúc Thư mục Chuẩn hóa

Mỗi công cụ kiểm thử trong thư mục `tools/` được tổ chức đồng bộ theo cấu trúc mô-đun chuẩn hóa sau:

```text
tools/<tên_công_cụ>/
├── README.md                      # Tài liệu hướng dẫn công cụ, cách cài đặt và link video demo
├── setup/                         # Cấu hình dự án, dependencies, profile và script kiểm tra môi trường
├── test-cases/                    # Toàn bộ mã kịch bản kiểm thử chia theo 2 nhóm bài tập
│   ├── basic-test/                # Task 1: Checkpoints & Assertions (Trường hợp Pass và Fail)
│   ├── record-and-playback/       # Task 1: Kịch bản ghi nhận thao tác và phát lại
│   ├── data-driven/               # Task 1: Kiểm thử điều khiển bằng dữ liệu ngoài (CSV / JSON)
│   ├── ai-testing/                # Task 1: Tính năng AI hỗ trợ (Prompt-to-Code, Auto-healing)
│   └── complex/                   # Task 2: Kiểm thử luồng phức tạp End-to-End trên EShop
│       ├── end-to-end-checkout/   # Task 2.1: Quy trình mua hàng hoàn chỉnh 9 bước & kiểm tra sửa giá
│       ├── validation-testing/    # Task 2.2: Dữ liệu không hợp lệ, khóa tài khoản & mã giảm giá
│       └── cart-state-testing/    # Task 2.3: Tính toàn vẹn giỏ hàng & xác minh khiếm khuyết giao diện
├── test-run/                      # Script thực thi tự động (CLI, runner script, test suite)
└── test-summary/                  # Báo cáo kết quả kiểm thử, execution logs và ảnh chụp bằng chứng lỗi
```

---

## 4. Chi tiết Kịch bản Thực nghiệm

### 🔹 Task 1: Demo các Luồng Chức Năng Cơ Bản (Core Testing Flows)
Toàn bộ các công cụ cùng thực hiện một luồng nghiệp vụ chuẩn gồm 4 bước liên hoàn:
$$\text{Đăng nhập (/login)} \longrightarrow \text{Thêm vào giỏ} \longrightarrow \text{Mở giỏ hàng kiềm tra} \longrightarrow \text{Đăng xuất}$$

1. **Record & Playback:** Ghi thao tác tương tác chuột/bàn phím trong thời gian thực, sinh mã tự động và chạy lại không cần can thiệp.
2. **Checkpoints & Assertions:**
   - **Test Pass:** Kiểm tra URL, tiêu đề, hiển thị lời chào người dùng và sản phẩm trong giỏ hàng.
   - **Test Fail (Cố tình bắt sai):** Kiểm tra URL sai (`/inventory.html`) để minh họa cách công cụ ghi log, đánh dấu trạng thái lỗi và chụp ảnh màn hình bằng chứng.
3. **Data-Driven Testing:** Nạp dữ liệu từ file ngoài (CSV/JSON) với 4 bộ test case (Hợp lệ, Sai mật khẩu, Trống email, Tài khoản không tồn tại).
4. **AI Testing / Assistant:** Trải nghiệm sinh mã từ ngôn ngữ tự nhiên, tự động sửa đổi locator khi DOM thay đổi hoặc tác nhân tự hành (Agent).

---

### 🔹 Task 2: Demo Luồng Kiểm Thử Phức Tạp (Complex Flow / End-to-End Testing)
Kịch bản đánh giá quy trình nghiệp vụ chuyên sâu, kết hợp đa kỹ thuật và phân tích lỗi cài cắm trong SUT:

1. **Task 1: End-to-End Checkout Testing (Quy trình mua hàng hoàn chỉnh):**
   - Chu trình 9 bước từ đăng nhập, thêm nhiều sản phẩm (*AirPods Pro 2* và *Keychron Q1*), xác minh giỏ hàng 10.000.000 VND.
   - Áp dụng mã giảm giá `BIGBUY` giảm 50.000 VND còn 9.950.000 VND và xác nhận đơn hàng thành công tại `/profile`.
   - **Phát hiện lỗi AUT FR-08:** Thẻ input cho phép người dùng tự sửa tổng tiền; giỏ hàng không tự động xóa sau thanh toán nếu không tải lại trang.
   - **Test bảo mật sửa giá (Price Tampering):** Sửa giá đơn hàng thành `1 VND`, backend tin tưởng dữ liệu client và vẫn lưu đơn giá 1 VND &rarr; Lỗ hổng toàn vẹn dữ liệu nghiêm trọng.
2. **Task 2: Data-Driven Negative Testing & Validation:**
   - Đăng nhập tiêu cực với bộ dữ liệu L01 – L04.
   - **Khóa tài khoản theo FR-02:** Kiểm thử tài khoản bị khóa sau 3 lần sai liên tiếp trong 30 giây &rarr; Phát hiện lỗi AUT: Backend tăng bộ đếm 2 đơn vị mỗi lần sai (bị khóa ngay từ lần thứ 2) và thời gian khóa kéo dài tới 180 giây thay vì 30 giây.
   - **Xác thực Coupon theo FR-09:** Thử nghiệm mã `BIGBUY`, `EXPIRED`, `NOTFOUND` và `SAVE10` &rarr; Phát hiện lỗi backend tính sai công thức khiến giá vọt lên 60.000.000 VND.
3. **Task 3: Shopping Cart State & Workflow Integrity:**
   - Thao tác giỏ hàng S01 – S04: Thêm nhiều món, xóa món đơn lẻ, làm rỗng giỏ hàng.
   - **Lỗi AUT S04:** Thêm cùng 1 sản phẩm 2 lần liên tiếp tạo ra 2 dòng riêng biệt thay vì cộng dồn số lượng.
   - **Các khiếm khuyết khác:** Lỗi bỏ qua lần nhấp đầu tiên tại trang chi tiết sản phẩm; thiếu badge số lượng trên navbar (FR-23); thiếu dialog xác nhận khi bấm xóa (FR-24); reload F5 làm mất sạch giỏ hàng do chỉ lưu trong React memory.

---

## 5. Tổng Hợp Liên Kết Video Demo

*Toàn bộ video demo được ghi hình ở độ phân giải 1080p, giao diện nền sáng (Light Theme), font chữ to rõ (zoom 125% - 150%) và có thuyết minh tiếng Việt rõ ràng.*

### Bảng video demo Cài đặt, Luồng cơ bản & Luồng phức tạp (E2E Checkout):

| STT | Công cụ | Video Cài đặt | Record & Playback | Checkpoints / Assertions | Data-Driven Testing | Complex Flow (E2E Checkout) |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| 1 | **Cypress** | [Xem Video](https://youtu.be/aCL3zg8R6J8) | [Xem Video](https://youtu.be/fn-iB0vuXGU) | [Xem Video](https://youtu.be/0mTKGd4Rts4) | [Xem Video](https://youtu.be/ZN7fuhALpY0) | [Xem Video](https://youtu.be/bQv6WbT12aU) |
| 2 | **Puppeteer** | [Xem Video](https://youtu.be/mUjdHkKioJo) | [Xem Video](https://youtu.be/r6htZGw4x-U) | [Xem Video](https://youtu.be/VUT93LGoQ9g) | [Xem Video](https://youtu.be/9MM-k5MO8OA) | *(Lược bỏ)* |
| 3 | **Playwright** | [Xem Video](https://www.youtube.com/watch?v=oaj5BZe5qu4) | [Xem Video](https://youtu.be/u15L_yxzcv8) | [Xem Video](https://youtu.be/EjBuXzOAlBI) | [Xem Video](https://youtu.be/yXdRM9kgGsU) | [Xem Video](https://www.youtube.com/watch?v=jdxNrnfDeXY) |
| 4 | **testRigor** | [Xem Video](https://www.youtube.com/watch?v=fIPrAvGE5W4) | [Xem Video](https://youtu.be/_msyN7INYHQ) | [Xem Video](https://youtu.be/5sYYpmk_lOk) | [Xem Video](https://youtu.be/wi1Q09FtmWw) | *(Đang cập nhật)* |
| 5 | **Stagehand** | [Xem Drive](https://drive.google.com/drive/folders/1OjPYxmbgwrKisg2cICAzGDrg87CqtuD3) | — | — | [Xem Tổng hợp](https://drive.google.com/file/d/1UO2fVv46yyMcF_2L_o_Xpe_WoRuMuJ01/view?usp=sharing) | [Xem Video](https://youtu.be/dW0bNU0pFtU) |
| 6 | **Midscene** | [Xem Drive](https://drive.google.com/drive/folders/1OjPYxmbgwrKisg2cICAzGDrg87CqtuD3) | — | — | [Xem Tổng hợp](https://drive.google.com/file/d/1UO2fVv46yyMcF_2L_o_Xpe_WoRuMuJ01/view?usp=sharing) | [Xem Video](https://youtu.be/867zyyK11-Q) |
| 7 | **Selenium** | [Xem Video](https://www.youtube.com/watch?v=nB9v7bolzTw) | [Xem Video](https://youtu.be/0GxGxQp4OrY) | [Xem Video](https://youtu.be/Fvep0A5g69U) | [Xem Video](https://youtu.be/GKmPMkZSmpM) | [Xem Video](https://youtu.be/KLzQP9TXjIo) |
| 8 | **Browser Use** | [Xem Video](https://www.youtube.com/watch?v=5zfyfkAiPEw) | — | [Xem Video](https://youtu.be/pb858hoK9Q8) | [Xem Video](https://youtu.be/YqiCXjU28Lw) | [Xem Video](https://youtu.be/80DbCZ3ZG94) |
| 9 | **Katalon Studio** | [Xem Drive](https://drive.google.com/file/d/1PsRV1bQdVUgYXbsY1yZrZ87T8rtX5wLd/view?usp=drive_link) | [Kịch bản](tools/katalon/test-cases/record-and-playback/) | [Kịch bản](tools/katalon/test-cases/basic-test/) | [Kịch bản](tools/katalon/test-cases/data-driven/) | [Kịch bản](tools/katalon/test-cases/complex/end-to-end-checkout/) |
| 10 | **mabl** | [Xem Drive](https://drive.google.com/file/d/1w9i9ilsgG1OfQyT46kkrn1WOMIb2sHuu/view?usp=drive_link) | [Kịch bản](tools/mabl/test-cases/record-and-playback/) | [Kịch bản](tools/mabl/test-cases/basic-test/) | [Kịch bản](tools/mabl/test-cases/data-driven/) | [Kịch bản](tools/mabl/test-cases/complex/end-to-end-checkout/) |

---

## 6. Hướng dẫn Đóng Góp & Nhân Bản Thực Nghiệm (Reproduction)

1. **Clone repository:**
   ```bash
   git clone https://github.com/Taylor3691/demo-testing-program.git
   cd demo-testing-program
   ```
2. **Khởi chạy ứng dụng EShop:** Làm theo hướng dẫn ở Mục 2.
3. **Thực thi bài test của từng công cụ:**
   - Xem hướng dẫn chi tiết trong file `README.md` nằm tại thư mục của từng công cụ tương ứng trong `tools/`.
   - Đối với công cụ dòng lệnh (Cypress, Playwright, Puppeteer, Selenium, mabl CLI, KRE): Mở thư mục `tools/<tool_name>/test-run` và chạy các script được chuẩn bị sẵn.
4. **Đối chiếu kết quả và báo cáo:** Tham khảo bảng đối chiếu lý thuyết, phân tích kiến trúc và ma trận so sánh chi tiết tại file [`report.md`](report.md).
