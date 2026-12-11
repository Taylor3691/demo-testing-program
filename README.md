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
| **AI-Native & Autonomous Agents** | **Stagehand** | TypeScript / Playwright + LLM | [`tools/stagehand/`](#stagehand--data-driven-testing--assertions) |
| | **Midscene.js** | TypeScript / Multimodal Vision AI | [`tools/midscene/`](#midscene--record--playback--assertions) |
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

Các công cụ kiểm thử trong thư mục `tools/` dùng cấu trúc mô-đun bên dưới. Hướng dẫn Midscene và Stagehand được [gộp ở mục 7 của README này](#7-hướng-dẫn-chạy-midscene-và-stagehand).

```text
tools/<tên_công_cụ>/
├── README.md                      # Hướng dẫn riêng của công cụ, nếu có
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

### Bảng video demo Cài đặt & Luồng cơ bản (Task 1):

| STT | Công cụ | Video Cài đặt | Record & Playback | Checkpoints / Assertions | Data-Driven Testing | AI Testing |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| 1 | **Cypress** | [Xem Video](https://youtu.be/aCL3zg8R6J8) | [Xem Video](https://youtu.be/fn-iB0vuXGU) | [Xem Video](https://youtu.be/0mTKGd4Rts4) | [Xem Video](https://youtu.be/ZN7fuhALpY0) | [Xem Thư mục](tools/Cypress/test-cases/ai-testing/) |
| 2 | **Puppeteer** | [Xem Video](https://youtu.be/mUjdHkKioJo) | [Xem Video](https://youtu.be/r6htZGw4x-U) | [Xem Video](https://youtu.be/VUT93LGoQ9g) | [Xem Video](https://youtu.be/9MM-k5MO8OA) | [Xem Thư mục](tools/Puppeteer/test-cases/ai-testing/) |
| 3 | **Playwright** | [Xem Video](https://www.youtube.com/watch?v=oaj5BZe5qu4) | [Xem Video](https://youtu.be/u15L_yxzcv8) | [Xem Video](https://youtu.be/EjBuXzOAlBI) | [Xem Video](https://youtu.be/yXdRM9kgGsU) | [Xem Thư mục](tools/playwright/test-cases/ai-testing/) |
| 4 | **testRigor** | [Xem Video](https://www.youtube.com/watch?v=fIPrAvGE5W4) | [Xem Video](https://youtu.be/_msyN7INYHQ) | [Xem Video](https://youtu.be/5sYYpmk_lOk) | [Xem Video](https://youtu.be/wi1Q09FtmWw) | [Xem Thư mục](tools/testRigor/test-cases/ai-testing/) |
| 5 | **Stagehand & Midscene** | [Xem Drive](https://drive.google.com/drive/folders/1OjPYxmbgwrKisg2cICAzGDrg87CqtuD3) | — | — | — | [Xem Tổng hợp](https://drive.google.com/file/d/1UO2fVv46yyMcF_2L_o_Xpe_WoRuMuJ01/view?usp=sharing) |
| 6 | **Selenium** | [Xem Video](https://www.youtube.com/watch?v=nB9v7bolzTw) | [Xem Video](https://youtu.be/0GxGxQp4OrY) | [Xem Video](https://youtu.be/Fvep0A5g69U) | [Xem Video](https://youtu.be/GKmPMkZSmpM) | [Xem Thư mục](tools/selenium/test-cases/) |
| 7 | **Browser Use** | [Xem Video](https://www.youtube.com/watch?v=5zfyfkAiPEw) | — | [Xem Video](https://youtu.be/pb858hoK9Q8) | [Xem Video](https://youtu.be/YqiCXjU28Lw) | [Xem Thư mục](tools/browser-use/agent-workspace/) |
| 8 | **Katalon Studio** | [Xem Drive](https://drive.google.com/file/d/1PsRV1bQdVUgYXbsY1yZrZ87T8rtX5wLd/view?usp=drive_link) | [Kịch bản](tools/katalon/test-cases/record-and-playback/) | [Kịch bản](tools/katalon/test-cases/basic-test/) | [Kịch bản](tools/katalon/test-cases/data-driven/) | [Kịch bản](tools/katalon/test-cases/ai-testing/) |
| 9 | **mabl** | [Xem Drive](https://drive.google.com/file/d/1w9i9ilsgG1OfQyT46kkrn1WOMIb2sHuu/view?usp=drive_link) | [Kịch bản](tools/mabl/test-cases/record-and-playback/) | [Kịch bản](tools/mabl/test-cases/basic-test/) | [Kịch bản](tools/mabl/test-cases/data-driven/) | [Kịch bản](tools/mabl/test-cases/ai-testing/) |

---

## 6. Hướng dẫn Đóng Góp & Nhân Bản Thực Nghiệm (Reproduction)

1. **Clone repository:**
   ```bash
   git clone https://github.com/Taylor3691/demo-testing-program.git
   cd demo-testing-program
   ```
2. **Khởi chạy ứng dụng EShop:** Làm theo hướng dẫn ở Mục 2.
3. **Thực thi bài test của từng công cụ:**
   - Xem [hướng dẫn Midscene và Stagehand ở mục 7](#7-hướng-dẫn-chạy-midscene-và-stagehand). Các công cụ khác có hướng dẫn trong thư mục tương ứng ở `tools/`.
   - Đối với công cụ dòng lệnh (Cypress, Playwright, Puppeteer, Selenium, mabl CLI, KRE): Mở thư mục `tools/<tool_name>/test-run` và chạy các script được chuẩn bị sẵn.
4. **Đối chiếu kết quả và báo cáo:** Tham khảo bảng đối chiếu lý thuyết, phân tích kiến trúc và ma trận so sánh chi tiết tại file [`report.md`](report.md).

---

## 7. Hướng dẫn chạy Midscene và Stagehand

Mã nguồn kiểm thử TodoMVC và EShop Web với Midscene và Stagehand. Complex Checkout giữ trạng thái từ đăng nhập đến thanh toán, đối chiếu đơn trong Profile và kiểm tra giỏ sau khi thanh toán.

| Công cụ | Kỹ thuật dùng trong Complex Checkout | Kịch bản và video |
| --- | --- | --- |
| Midscene | Record & Playback + Assertions | [YAML phát lại](tools/midscene/test-cases/complex/end-to-end-checkout/recorded-checkout.yaml) · [Kịch bản quay](tools/midscene/test-cases/complex/end-to-end-checkout/VIDEO-DEMO-SCRIPT.md) · [Video demo](https://youtu.be/867zyyK11-Q) |
| Stagehand | Data-Driven Testing + Assertions | [Runner TypeScript](tools/stagehand/test-cases/complex/end-to-end-checkout/tests/checkout.ts) · [Kịch bản quay](tools/stagehand/test-cases/complex/end-to-end-checkout/VIDEO-DEMO-SCRIPT.md) · [Video demo](https://youtu.be/dW0bNU0pFtU) |

[Nhật ký sử dụng AI](AI_LOG.md) · [Dataset checkout](tools/shared/end-to-end-checkout/data/checkout.json) · [Bằng chứng kiểm thử](#bằng-chứng-và-tái-hiện-fr-08)

### Cài đặt

Dùng Node.js 24, pnpm và Google Chrome. Giải nén gói nộp ở thư mục gốc của repo, nơi `tools/` nằm cạnh `eshop-sut/`. Cài dependency của hai công cụ và hai phần EShop dùng cho demo:

```sh
pnpm --dir tools/midscene install --frozen-lockfile
pnpm --dir tools/stagehand install --frozen-lockfile
npm --prefix eshop-sut/backend ci
npm --prefix eshop-sut/frontend-web ci
```

Nếu chưa có `.env`, sao chép mẫu và điền bốn biến `MIDSCENE_MODEL_*` cho Midscene, `DEEPSEEK_API_KEY` cho Stagehand.

```sh
cp tools/midscene/.env.example tools/midscene/.env
cp tools/stagehand/.env.example tools/stagehand/.env
```

Kiểm tra kết nối model Midscene bằng `pnpm --dir tools/midscene exec midscene-test model verify`. Stagehand dùng `deepseek-flash` qua Responses API. Có thể đặt `CHROME_PATH` tới file thực thi Chrome nếu Stagehand chưa tìm thấy trình duyệt.

### Chạy Complex Checkout

#### Midscene · Record & Playback + Assertions

Khởi động EShop demo từ thư mục gốc. Dùng URL terminal báo để ghi thao tác bằng Chrome extension. Khi phát lại, trường `web.url` trong YAML phải trùng địa chỉ đó.

```sh
CHECKOUT_API_PORT=3001 CHECKOUT_WEB_PORT=5175 \
  node tools/midscene/test-cases/complex/end-to-end-checkout/tests/extension-demo.mjs
```

Sau lượt Record, bấm **Enter** ở terminal đang chạy EShop để seed lại. Khi terminal báo đã seed, chạy Playback từ một terminal khác. Ví dụ với Google Chrome trên macOS:

```sh
PUPPETEER_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  pnpm --dir tools/midscene exec midscene ./test-cases/complex/end-to-end-checkout/recorded-checkout.yaml --headed
```

YAML kiểm tra giỏ, BIGBUY, thanh toán, đơn đã lưu và trạng thái giỏ sau thanh toán. Mở report HTML theo đường dẫn CLI in ra. Gõ `q` rồi Enter ở terminal EShop để dừng môi trường demo.

Bản SDK dùng chung hai case và các assertion DOM/API với Stagehand. `PlaywrightAgent.aiTap()` xác định nút sản phẩm, còn `recordToReport()` đưa checkpoint vào HTML report của Midscene.

```sh
HEADLESS=false CHECKOUT_API_PORT=3003 CHECKOUT_WEB_PORT=5177 \
  node tools/midscene/test-cases/complex/end-to-end-checkout/tests/checkout.mjs
```

#### Stagehand · Data-Driven Testing + Assertions

```sh
HEADLESS=false CHECKOUT_API_PORT=3002 CHECKOUT_WEB_PORT=5176 \
  node tools/stagehand/test-cases/complex/end-to-end-checkout/tests/checkout.ts
```

Runner đọc dataset JSON, dùng `observe()` để tìm nút theo tên sản phẩm rồi thực thi một click bằng `act()`. Playwright kiểm tra UI và response. Hai case chạy tuần tự theo thứ tự `bigbuy`, `edited-total`. Truyền tên case ở cuối lệnh để chạy riêng. Stagehand và Midscene SDK mặc định dùng `CHECKOUT_INTERACTION=ai`. Chế độ `replay` dùng locator cho bước thêm sản phẩm và được ghi rõ trong report.

#### Reset, checkpoint và báo cáo

Runner SDK tự seed SQLite trên Backend demo cho từng case và mở profile trình duyệt mới. Dùng hai cổng còn trống nếu khởi chạy thêm môi trường demo. Khi kiểm tra giỏ sau thanh toán, bấm liên kết **Giỏ hàng** trên thanh điều hướng để giữ phiên React. Reload làm mất trạng thái giỏ, còn reset trình duyệt không khôi phục lượt coupon. Chạy tuần tự nếu các lượt dùng chung Backend hoặc coupon.

| Case và checkpoint | FR | Kỳ vọng |
| --- | --- | --- |
| Cả hai · CP01–CP04 | FR-07, FR-02 | Phiên mới có giỏ trống. Đăng nhập qua **Username**, **Mật khẩu** và **Sign In**. Về trang chủ, thấy **Chào, Test User** và nút **Thoát**. |
| Cả hai · CP05 | FR-07 | Một AirPods Pro 2 giá 6.000.000 VND và một Keychron Q1 giá 4.000.000 VND. Giỏ có hai dòng, hai đơn vị và tổng 10.000.000 VND. |
| Cả hai · CP06 | FR-08 | Trang **Xác Nhận Đơn Hàng** có dữ liệu sản phẩm và tổng tiền khớp với giỏ. |
| `bigbuy` · CP07 | FR-08 | Ô tổng khóa sửa. Assertion mềm ghi Fail nếu ô sửa được và giữ giá trị gốc để chạy tiếp. |
| `bigbuy` · CP08–CP09 | FR-09 | BIGBUY giảm 50.000 VND và tổng còn 9.950.000 VND. |
| `bigbuy` · CP10–CP12 | FR-08, FR-10 | Có thông báo **Thanh toán thành công!**. Sau khi lấy `orderId` từ response checkout, đối chiếu đúng đơn trên Profile và qua API. Đơn có tổng 9.950.000 VND, trạng thái **Chờ xác nhận** (`pending`). |
| `bigbuy` · CP13 | FR-08 | Sau thanh toán, quay lại giỏ trong cùng phiên và thấy 0 dòng, 0 đơn vị. |
| `edited-total` · CP07, CP10–CP12 | FR-08 | Nếu UI cho phép, nhập 1 VND rồi thanh toán với case không dùng coupon. Backend phải tính lại và lưu 10.000.000 VND hoặc từ chối yêu cầu và không tạo đơn. |

Mở `report.html` tại đường dẫn runner in ra. `summary.json` chứa expected, actual, mã FR và ảnh. `run.log` ghi tiến trình và mã đơn. `backend.log` ghi các lần seed. Runner SDK trả mã `0` khi tất cả Pass, `1` khi phát hiện lỗi ứng dụng và `2` khi gặp lỗi môi trường, model hoặc script.

#### Bằng chứng và tái hiện FR-08

Lượt chạy AI của mỗi bản SDK ghi **20 Pass, 3 Fail do lỗi ứng dụng**. Playback YAML của Midscene ghi **7 assertion Pass, 1 Fail** ở phép kiểm giỏ sau thanh toán.

| Công cụ | Lượt đầu | Lượt chạy lại |
| --- | --- | --- |
| Stagehand | [JSON](tools/shared/end-to-end-checkout/evidence/stagehand/first-run.json) | [HTML](tools/shared/end-to-end-checkout/evidence/stagehand/report.html) · [Log](tools/shared/end-to-end-checkout/evidence/stagehand/run.log) · [JSON](tools/shared/end-to-end-checkout/evidence/stagehand/summary.json) |
| Midscene SDK | [JSON](tools/shared/end-to-end-checkout/evidence/midscene/first-run.json) | [HTML](tools/shared/end-to-end-checkout/evidence/midscene/report.html) · [Log](tools/shared/end-to-end-checkout/evidence/midscene/run.log) · [JSON](tools/shared/end-to-end-checkout/evidence/midscene/summary.json) |

| Lỗi FR-08 | Bước tái hiện | Expected | Actual |
| --- | --- | --- | --- |
| Tổng tiền sửa được · `bigbuy` CP07 | Thêm hai sản phẩm như dataset, vào Checkout và kiểm tra ô **Tổng tiền thanh toán (VND)**. | Ô tổng 10.000.000 VND khóa sửa. | Ô nhập số cho phép sửa. [Ảnh CP07](tools/shared/end-to-end-checkout/evidence/stagehand/bigbuy/CP07.png) |
| Giỏ vẫn còn hàng · `bigbuy` CP13 | Dùng BIGBUY, thanh toán, sau đó mở giỏ qua thanh điều hướng trong cùng phiên. | Giỏ trống, 0 dòng và 0 đơn vị. | Giỏ còn 2 dòng và 2 đơn vị. [Ảnh CP13](tools/shared/end-to-end-checkout/evidence/stagehand/bigbuy/CP13.png) |
| Backend lưu tổng nhập tay · `edited-total` CP12 | Với dữ liệu sạch, thêm hai sản phẩm, vào Checkout, nhập 1 VND và thanh toán. Mở Profile và đối chiếu đơn với `orderId` trả về. | Lưu 10.000.000 VND tính từ giỏ hoặc từ chối tạo đơn. | Profile và API đơn hàng đều trả 1 VND. [Ảnh CP12](tools/shared/end-to-end-checkout/evidence/stagehand/edited-total/CP12.png) |

### Basic Flow và TodoMVC

Các test EShop cơ bản dùng Web tại `http://localhost:5173`. Chạy Backend và Frontend Web demo trước khi chạy các lệnh EShop. TodoMVC dùng website công khai và chỉ cần cấu hình model cùng trình duyệt.

#### Midscene cơ bản

| Lệnh từ thư mục gốc | Kiểm thử |
| --- | --- |
| `pnpm --dir tools/midscene exec midscene-test cases/todo.yaml` | Seed ba công việc, xóa một mục, đánh dấu hoàn thành và kiểm tra DOM cùng `aiAssert`. |
| `pnpm --dir tools/midscene exec midscene cases/eshop-login.yaml --headed` | Đăng nhập, thêm ba sản phẩm và kiểm tra giỏ 103.000.000 VND. |
| `pnpm --dir tools/midscene exec midscene cases/eshop-assertions-fail.yaml --headed` | Minh họa assertion sai có chủ ý với tổng 999.000.000 VND. |
| `node tools/midscene/scripts/login-data-driven.mjs` | Đăng nhập theo bốn bộ dữ liệu và đối chiếu trạng thái UI. |

Midscene lưu report HTML tại `tools/midscene/midscene_run/report/`. Nếu thay đổi Node tự định nghĩa, chạy `pnpm --dir tools/midscene run nodes` để cập nhật tài liệu Node. [Kịch bản quay Basic Flow Midscene](tools/midscene/VIDEO-DEMO-SCRIPT.md)

#### Stagehand cơ bản

| Lệnh từ thư mục gốc | Kiểm thử |
| --- | --- |
| `node tools/stagehand/index.ts` | Tạo, sửa, đánh dấu hoàn thành, lọc và xóa công việc TodoMVC. Dùng `extract()` và schema Zod để đối chiếu kết quả. |
| `node tools/stagehand/eshop.ts flow` | Thao tác đăng nhập, thêm ba sản phẩm, mở giỏ và đăng xuất. |
| `node tools/stagehand/eshop.ts pass` | Cùng luồng với assertion đối chiếu ba sản phẩm và tổng 103.000.000 VND. |
| `node tools/stagehand/eshop.ts fail` | Minh họa assertion sai có chủ ý với tổng 999.000.000 VND. |
| `node tools/stagehand/eshop.ts data` | Đăng nhập theo bốn bộ dữ liệu, gồm các trường hợp ứng dụng phải từ chối. |

`eshop.ts` tạo `report.html`, `summary.json` và ảnh trong `tools/stagehand/stagehand_run/`. [Kịch bản quay Basic Flow Stagehand](tools/stagehand/VIDEO-DEMO-SCRIPT.md)
