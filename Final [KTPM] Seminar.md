---
marp: true
theme: default
paginate: true
size: 16:9
title: "Automation Testing for Web Apps - Nhóm 03"
author: "Nhóm 03 - FIT@HCMUS"
---

<!-- Slide 1 -->
# AUTOMATION TESTING FOR WEB APPS

**Trường Đại học Khoa học Tự nhiên — ĐHQG-HCM**  
**Môn học:** Kiểm thử Phần mềm (Software Testing)  
**Trình bày:** Nhóm 03

---

<!-- Slide 2 -->
## Định hướng bài Seminar — Nội dung trình bày

1. **Mở đầu & cách làm việc** — Nhóm thực hiện, quy trình và công cụ quản lý
2. **Nền tảng kiểm thử tự động** — ROI, test pyramid và các kỹ thuật cốt lõi
3. **Công cụ & hệ thống eShop** — Toàn cảnh công cụ và ứng dụng minh họa
4. **Thành phần & chiến lược kiểm thử** — Phạm vi, vai trò AI, lựa chọn công cụ và CI
5. **Cypress & Playwright** — Kiến trúc, demo và kinh nghiệm triển khai
6. **Mở rộng & tổng kết** — AI với testRigor; tài liệu tham khảo

---

<!-- Slide 3 -->
## Vì sao tự động hóa kiểm thử?

> Là việc sử dụng phần mềm / công cụ chuyên biệt để thực thi các ca kiểm thử theo kịch bản định sẵn, không cần con người can thiệp thủ công tại thời điểm chạy.

### So sánh ROI (Return on Investment)

- **Manual Testing:** Chi phí ban đầu thấp, nhưng tăng tuyến tính theo số lần lặp lại kịch bản.
- **Automation Testing:** Có chi phí thiết lập và bảo trì. Chi phí chạy lặp thường thấp hơn (không đồng nghĩa bằng 0).

---

<!-- Slide 4 -->
## Làm rõ khái niệm: Automation mô tả cách chạy, không phải một loại test

| Mục tiêu kiểm thử | Thực hiện thủ công | Thực hiện tự động |
| :--- | :--- | :--- |
| **Chức năng** | Thử luồng đăng nhập và kiểm tra kết quả. | Test login, API, công thức bằng script và assertions. |
| **Phi chức năng** | Đánh giá usability; thử bàn phím, đọc nội dung. | Chạy tải bằng k6; quét a11y hoặc bảo mật. |

> *Một mục tiêu kiểm thử có thể kết hợp cả thao tác thủ công và kịch bản tự động.*

---

<!-- Slide 5 -->
## Khi nào nên tự động hóa?

### Nên tự động hóa khi
- **Regression Testing:** Kiểm thử hồi quy sau mỗi đợt release.
- **Smoke / Sanity Tests:** Kiểm tra nhanh độ ổn định của build mới.
- **Data-driven Tests:** Lặp lại với hàng ngàn bộ dữ liệu khác nhau.

### Không nên tự động hóa khi
- **Kịch bản Ad-hoc:** Kịch bản chỉ chạy một lần.
- **Giao diện chưa ổn định:** UI thay đổi liên tục, test dễ gãy.
- **UX / Usability:** Kiểm thử trải nghiệm người dùng.

---

<!-- Slide 6 -->
## Nền tảng kiểm thử — Test Pyramid: Nhiều test nhỏ, ít luồng E2E

- **UI / E2E** *(Đỉnh tháp)*: Luồng người dùng — ít nhưng quan trọng.
- **API / Tích hợp** *(Giữa tháp)*: Các thành phần kết nối — quyền truy cập, dữ liệu trao đổi.
- **Unit** *(Đáy tháp)*: Quy tắc nghiệp vụ — nhanh, nhiều trường hợp biên.

> *E2E tăng độ tin cậy cho luồng chính, nhưng cần dữ liệu và môi trường ổn định.*

---

<!-- Slide 7 -->
## Ba trụ cột kỹ thuật: Record-Playback, Data-Driven & Checkpoints

### 1. Record & Playback (Thu và Phát lại)
- Trình duyệt lắng nghe sự kiện người dùng (Click, Type, Scroll), tự động bắt selector và sinh code kịch bản.
- **Ưu điểm:** Tạo test cực nhanh, thân thiện với người mới.
- **Nhược điểm:** Code dài dòng, dễ gãy khi UI thay đổi nhỏ.

### 2. Data-Driven Testing (Kiểm thử hướng dữ liệu - DDT)
- Tách rời logic kiểm thử khỏi dữ liệu đầu vào.
- Dữ liệu lưu ở file ngoài: CSV, JSON, Excel, Database.
- Tool tự động lặp qua từng dòng để chạy lại cùng một kịch bản.

### 3. Checkpoints & Assertions (Kiểm chứng kết quả)
- So sánh trạng thái thực tế (Actual) với kỳ vọng (Expected).
- Kiểm tra phần tử hiển thị (Visibility), nội dung chữ (Text), trạng thái bật/tắt (State), mã phản hồi HTTP hoặc so sánh dữ liệu bảng.

---

<!-- Slide 8 -->
## Semi-Automated: Bán tự động

> Máy chạy phần lớn quy trình, con người xử lý tại những điểm máy không tự vượt qua.

### Pipeline chạy test
1. **[NGƯỜI] Khởi chạy thủ công:** Tester bấm chạy kịch bản
2. **[MÁY] Chuẩn bị môi trường:** Khởi động app, seed dữ liệu
3. **[MÁY] Chạy kịch bản:** Thao tác UI và assert
4. **[NGƯỜI] Dừng ở rào cản:** Người thao tác rồi cho chạy tiếp
5. **[NGƯỜI] Đọc kết quả:** Tổng hợp và ghi nhận thủ công

- **Khi nào dùng:** Khi luồng có rào cản mà kịch bản không tự vượt qua được.
- **Hướng đi:** Tự động hóa tối đa luồng chính; cô lập rào cản bằng Mock / Stub để tiến tới Fully Automated.

---

<!-- Slide 9 -->
## Fully Automated: Tự động hoàn toàn

> Từ lúc kích hoạt đến khi có báo cáo, không cần con người can thiệp.

### Pipeline chạy test
1. **[MÁY] CI tự kích hoạt:** Mỗi commit / Pull Request
2. **[MÁY] Chuẩn bị môi trường:** Khởi động app, seed dữ liệu
3. **[MÁY] Chạy kịch bản:** Thao tác UI, assert, chụp ảnh khi fail
4. **[MÁY] Tự vượt rào cản:** Mock / Stub thay bước thủ công
5. **[MÁY] Báo cáo tự động:** Kết quả trên CI/CD, chặn merge khi fail

- **Điều kiện:** Môi trường, dữ liệu và rào cản đều được kiểm soát bằng script.
- **Lợi ích:** Chạy lặp lại mỗi PR, kết quả nhất quán, phản hồi nhanh qua GitHub Actions / Jenkins.

---

<!-- Slide 10 -->
## Toàn cảnh các công cụ Web Automation hiện nay

### Code-based Frameworks *(Dành cho Developer / SDET)*
- **Selenium WebDriver:** Đa ngôn ngữ; dùng chuẩn W3C WebDriver. BiDi hỗ trợ giao tiếp hai chiều.
- **Cypress:** Thế hệ mới, chạy trực tiếp trong browser, tối ưu cho SPA (React, Vue, Angular).
- **Playwright:** Đa trình duyệt, đa ngôn ngữ, chạy song song cực nhanh, do Microsoft phát triển.

### Low-code / All-in-One *(Dành cho QA / Doanh nghiệp)*
- **Katalon Studio:** Đóng gói sẵn IDE, tích hợp quản lý test case, object repository, data file và báo cáo.
- **TestComplete · Tosca:** Giải pháp trả phí dành cho doanh nghiệp lớn.

---

<!-- Slides 11-14 (PDF slides 11-14 highlight từng công cụ) -->
## Thị trường & So sánh: Chọn công cụ theo đội ngũ, hệ sinh thái và bài toán

| Công cụ | Ngôn ngữ | Đường cong học tập | Dùng khi nào |
| :--- | :--- | :--- | :--- |
| **Cypress** | JavaScript / TypeScript | Dễ – Trung bình | Team web JS, muốn viết & xem test chạy trực quan |
| **Katalon** | Low-code (Groovy khi cần) | Dễ nhất | QA ít code, muốn record thao tác rồi chạy lại ngay |
| **Selenium** | Java · Python · C# · JS… | Khó nhất | Hệ thống lớn, nhiều ngôn ngữ, chạy trên nhiều máy (Grid) |
| **Playwright** | JS/TS · Python · Java · C# | Trung bình | Cần test trên Chrome, Firefox, Safari; record bằng Codegen |

> *Không có công cụ tốt nhất — chọn theo đội ngũ và bài toán.*

---

<!-- Slide 15 -->
## Hệ thống thực nghiệm: eShop Web Application (`eshop-sut`)

> Ứng dụng thương mại điện tử eShop — nằm ngay trong source code đồ án của nhóm.

### Kiến trúc ứng dụng
- **Frontend:** React / Bootstrap — Single Page Application (SPA)
- **Backend:** Node.js — Express API

### Các module nghiệp vụ dùng để demo kiểm thử
1. **Authentication:** Đăng nhập đúng / sai, khóa tài khoản, validation
2. **Product Catalog:** Tìm kiếm, xem chi tiết, kiểm tra dữ liệu sản phẩm
3. **Shopping Cart:** Thêm sản phẩm, tăng / giảm số lượng, xóa sản phẩm
4. **Order Management:** Chuyển trạng thái đơn hàng, hủy đơn hàng

---

<!-- Slide 16 -->
## Thành phần kiểm thử: Một thao tác đi qua ba lớp

- **Giao diện (UI):** Báo lỗi khi đăng nhập sai
- **API:** Từ chối truy cập thiếu quyền
- **Logic & dữ liệu:** Tính đúng tổng tiền

> *Đúng trên màn hình. Đúng cả phía sau.*

---

<!-- Slide 17 -->
## Thành phần kiểm thử: Bên cạnh các nhóm cơ bản

- **Hiệu năng:** Đông người vẫn dùng tốt?
- **Bảo mật:** Có lộ đơn của người khác?
- **Tương thích:** Chrome, Firefox, điện thoại?
- **Dễ tiếp cận & dễ dùng (a11y / UX):** Mua hàng chỉ bằng bàn phím?

---

<!-- Slide 18 -->
## Chiến lược kiểm thử: Lỗi nào cần bắt trước?

### Theo mức ảnh hưởng
- **P0:** Vượt quyền · sai tổng tiền
- **P1:** Tìm kiếm · giỏ hàng
- **P2:** Chi tiết hiển thị

### Chọn đúng lớp
- Tính tiền → **Unit**
- Phân quyền → **API**
- Mua hàng → **E2E**

> *Đặt test ở lớp thấp nhất đủ kiểm chứng.*

---

<!-- Slide 19 -->
## Chiến lược kiểm thử: Chọn công cụ theo việc cần kiểm tra

### Lớp kiểm thử cốt lõi
- **Logic:** Vitest
- **API:** Supertest
- **E2E:** Playwright / Cypress

### Bổ sung theo rủi ro
- **axe-core:** Accessibility
- **k6:** Hiệu năng
- **ZAP:** Bảo mật

> *Chọn một bộ E2E chính.*

---

<!-- Slide 20 -->
## Chiến lược kiểm thử: Test gì, vào lúc nào?

- **Mỗi PR:** Unit + API, E2E smoke
- **Hàng đêm:** Hồi quy, Đa trình duyệt + a11y
- **Trước phát hành:** Tải + bảo mật, Khám phá + UX

> *Các kiểm tra bắt buộc phải đạt trước khi phát hành.*

---

<!-- Slide 21 -->
## Chiến lược kiểm thử: Một test tốt cần bốn điều

1. **Dữ liệu riêng:** Seed / reset
2. **Chờ điều kiện:** Không sleep
3. **Đúng nghiệp vụ:** Tổng tiền, quyền
4. **Có bằng chứng:** Trace / log

> *Khi test đỏ, đọc trace để tìm nguyên nhân.*

---

<!-- Slide 22 -->
## Cypress

> Framework kiểm thử End-to-End mã nguồn mở thế hệ mới cho Web hiện đại — chạy trực tiếp bên trong trình duyệt, viết test bằng JavaScript/TypeScript.

- **Năm ra mắt:** 2017
- **Trình duyệt hỗ trợ:** 4+
- **Ngôn ngữ viết test:** JS / TS
- **Giấy phép:** 100% Miễn phí · MIT

---

<!-- Slide 23 -->
## Cypress: Tổng quan và kiến trúc In-Browser

### Khác biệt cốt lõi
- Không dùng WebDriver / HTTP protocol từ xa như Selenium.
- Chạy trực tiếp bên trong trình duyệt, cùng Run-loop với App.
- Toàn quyền truy cập `window`, `document`, DOM & Network Layer.

### Tính năng vượt trội
- **Time Travel:** Chụp DOM snapshot từng bước, hover để xem lại.
- **Auto Waiting:** Tự chờ phần tử render, bỏ hẳn `sleep()` cứng.
- **Network Control:** Nghe, can thiệp & stub API qua `cy.intercept()`.

---

<!-- Slide 24 -->
## Cypress: Cài đặt và thiết lập Project

### Cài đặt (2 bước chính)
```bash
npm install cypress --save-dev
npx cypress open
```
- **Cypress Launchpad:** Chọn chế độ E2E / Component; trình duyệt Chrome, Edge, Firefox.

### Cấu trúc thư mục chuẩn
- `cypress/e2e/` — Chứa các file kịch bản kiểm thử (`.cy.js`)
- `cypress/fixtures/` — Dữ liệu tĩnh (JSON, hình ảnh) phục vụ DDT & Mock data
- `cypress/support/` — Cấu hình toàn cục (`e2e.js`) & Custom Commands (`commands.js`)

---

<!-- Slide 25 -->
## Cypress: Demo Record & Playback

**Kịch bản:** Đăng nhập eShop & thêm sản phẩm vào giỏ hàng  
**Cypress Studio:** Thao tác UI → Tự bắt Selector & sinh code

### Ví dụ mã ghi nhận thao tác GUI
```javascript
cy.get('[data-cy="email"]').type('test@eshop.com');
cy.get('[data-cy="password"]').type('Test1234!');
cy.get('#btn-login').click();
```

### Ví dụ checkpoints
```javascript
cy.get('[data-cy="email"]').should('be.visible');     // Trước login
cy.contains('h2', 'Giỏ Hàng').should('be.visible');   // Tiêu đề Giỏ hàng
```

---

<!-- Slides 26, 28, 30, 32 -->
## Cypress: Hạn chế & trường hợp xử lý không tốt

1. **Không hỗ trợ Multi-tab**
2. **Cross-Origin Iframe**
3. **Rào cản ngôn ngữ**
4. **Tốn tài nguyên phần cứng**

---

<!-- Slide 27 -->
## Hạn chế 01: Không hỗ trợ Multi-tab

- **Tình huống:** Một luồng mở trang ở tab mới (Tab 1: Ứng dụng → Tab 2: Biên nhận #1234). Cypress chỉ điều khiển trực tiếp tab chính.

### Cách xử lý
1. **Mở link ngay trong tab hiện tại:**
   ```javascript
   cy.get('#invoice')
     .invoke('removeAttr', 'target')
     .click();
   ```
2. **Chỉ kiểm tra liên kết:** Kiểm tra thuộc tính `target="_blank"` và URL (`href`).
3. **Kiểm thử đa tab thực tế:** Sử dụng plugin `@cypress/puppeteer`.

---

<!-- Slide 29 -->
## Hạn chế 02: Cross-Origin Iframe

- **Tình huống:** Trang mua hàng (`eshop-sut`, trang chính) nhúng khung thanh toán (`pay.example`, iframe).
- **Vấn đề:** Cypress không tương tác trực tiếp được với iframe khác nguồn (cross-origin).

---

<!-- Slide 31 -->
## Hạn chế 03: Rào cản ngôn ngữ

- **Ngôn ngữ hỗ trợ:** ✓ JavaScript / TypeScript (`login.cy.ts`)
- **Không hỗ trợ trực tiếp:** ✗ Python · Java · C#
- **Ví dụ:** Team viết Python/Java phải học thêm JS mới dùng được Cypress.
- **Cách xử lý:** Cân nhắc Playwright hoặc Selenium (đa ngôn ngữ).

---

<!-- Slide 33 -->
## Hạn chế 04: Tốn tài nguyên phần cứng

- **Tình huống:** Một máy CI chạy đồng thời Cypress + Trình duyệt + Ứng dụng/server trên cùng CPU + RAM.
- **Ví dụ:** Chạy nhiều spec song song trên máy yếu → chậm, dễ treo.

### Cách giảm tải tài nguyên
- Chạy ở chế độ Headless trên CI.
- Hạn chế chạy song song trên máy yếu.
- Phân bổ đủ CPU và RAM cho máy CI.

---

<!-- Slides 34, 37, 40, 43 -->
## Cypress: Kinh nghiệm & Best Practices

1. **Selector bền vững**
2. **Mock API khi test**
3. **Custom Command & POM**
4. **Tích hợp CI/CD**

---

<!-- Slides 35-36 -->
## Best Practice 01: Selector bền vững

### Vấn đề (Đổi giao diện nút Đặt hàng)
- Hôm qua: `class="btn-7"` → Hôm nay: `class="btn-8"`
- `cy.get('.btn-7').click()` → **Test thất bại** vì selector phụ thuộc vào class CSS dễ thay đổi.

### Phương án: Thuộc tính riêng dành cho test
```javascript
cy.get('[data-cy="order-btn"]').click(); // Test thành công
```
> *Tách biệt selector kiểm thử khỏi CSS và giao diện.*

---

<!-- Slides 38-39 -->
## Best Practice 02: Mock API khi test

### Vấn đề
- Test màn hình sản phẩm phụ thuộc `GET /products` lúc nhanh, lúc chậm → Dữ liệu và thời gian phản hồi khó kiểm soát.

### Phương án: Kiểm soát phản hồi cho test giao diện
```javascript
cy.intercept('GET', '/products', { fixture: 'products.json' }).as('products');
```
> *Giữ ít nhất một luồng quan trọng chạy với API thật.*

---

<!-- Slides 41-42 -->
## Best Practice 03: Custom Command & POM

### Vấn đề
- `cart.cy.js`, `order.cy.js`, `profile.cy.js` đều lặp lại 3 dòng code login → Đổi form login phải sửa mọi file.

### Cải thiện: Sửa 1 chỗ, dùng mọi nơi
```javascript
// support/commands.js
Cypress.Commands.add('login', (email, pw) => { /* ... */ });

// Trong các file spec
cy.login('test@eshop.com', 'Test1234!');
```
> *Hoặc áp dụng Page Object Model: `LoginPage.login()`.*

---

<!-- Slides 44-45 -->
## Best Practice 04: Tích hợp CI/CD

### Trước
- Dev sửa code → Tạo Pull Request → Không ai chạy test → Merge vào `main` → **Lỗi lên production ✗**

### Sau
- Tạo Pull Request → **GitHub Actions chạy Cypress** → Pass (✓ Cho merge) / Fail (✗ Chặn merge).
- **Cải thiện:** Lỗi bị chặn trước khi merge.

---

<!-- Slide 46 -->
## Playwright

> Framework kiểm thử End-to-End mã nguồn mở thế hệ mới do Microsoft phát triển — một API duy nhất điều khiển Chromium, Firefox và WebKit.

- **Năm ra mắt:** 2020
- **Engine trình duyệt:** 3 (Chromium, Firefox, WebKit)
- **Ngôn ngữ lập trình:** 5 (TS, JS, Python, C#, Java)
- **Giấy phép:** 100% Miễn phí · Apache 2.0

---

<!-- Slide 47 -->
## Playwright: Kiến trúc điều khiển trình duyệt

- **Playwright:** Driver giao tiếp với các engine; điều khiển và nhận sự kiện theo giao thức của từng engine.
- **VS Selenium:** WebDriver cho lệnh điều khiển; BiDi hỗ trợ sự kiện hai chiều. Tốc độ cần được đo thực tế.
- **Browser Contexts:** Cô lập cookies và trạng thái phiên; có thể tạo nhiều context trong cùng một browser.

---

<!-- Slide 48 -->
## Playwright — Vòng đời một bài test (6 bước)

1. **Khởi chạy Browser:** Khởi tạo một browser instance mới
2. **Tạo Context:** Môi trường cô lập cookies & cache
3. **Mở Page:** Tab mới bên trong browser context
4. **Thao tác UI:** Click, nhập liệu + Auto-waiting chờ DOM
5. **Kiểm tra Assertion:** Xác minh kết quả bằng `expect()`
6. **Dọn dẹp Tài nguyên:** Đóng page, context và browser

```javascript
const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();
await page.goto('https://eshop.example');
await page.getByRole('button', { name: 'Mua ngay' }).click();
await expect(page.getByText('Đặt hàng thành công')).toBeVisible();
await browser.close();
```

---

<!-- Slide 49 -->
## Playwright — 6 tính năng nổi bật

1. **Resilient Locators**
2. **Auto-waiting**
3. **Network Mocking**
4. **Parallel & Sharding**
5. **Debug Tools**
6. **Đa dạng kiểm thử**

---

<!-- Slide 50 -->
## Playwright — Một framework, ba tầng kiểm thử

- **E2E:** Khởi tạo Context cô lập → Điều hướng & thao tác UI → Auto-wait + Assertions → Báo cáo HTML + Trace + Video.
- **Component:** React / Vue / Svelte (thử nghiệm) → Truyền props & mock dữ liệu → Click, type, hover trên browser thật → Kiểm tra DOM & Visual Snapshot.
- **API:** `APIRequestContext` + Token → Gửi GET / POST / PUT → Xác thực status 200 / 201 → Kiểm tra dữ liệu JSON.

---

<!-- Slides 51-52 -->
## Playwright — Reporting & Trace Viewer

### Báo cáo HTML của Playwright
- Tổng số test: đạt / lỗi (`✗`) / chập chờn (`⚠ flaky`) / bỏ qua.
- Chạy trên nhiều trình duyệt / thiết bị; hiển thị thời gian chạy từng test.
- Xem lại video & Trace của test lỗi.

### Bấm vào test lỗi: biết ngay sai ở đâu
- Tự chạy lại (retry), so sánh Kỳ vọng vs Thực tế, chỉ rõ dòng code gây lỗi.
- **Mở Trace Viewer:** Tua lại từng bước thực thi.

---

<!-- Slide 53 -->
## Playwright — Công cụ AI bổ trợ

```javascript
await ai('Click on the checkout button');
```
*(Viết bước test bằng ngôn ngữ tự nhiên với ZeroStep)*

1. **Codegen:** Ghi thao tác, gợi ý locator.
2. **Copilot:** Đọc trace, phân tích lỗi.
3. **ZeroStep:** Thư viện AI của bên thứ ba.

---

<!-- Slide 54 -->
## Playwright — Tổng kết & Cài đặt

- **Nguyên lý:** WebSocket · Auto-wait · Browser Contexts
- **Dạng kiểm thử:** E2E · Component · API · Visual · a11y
- **Hệ điều hành:** Windows · macOS · Linux · Docker
- **Ngôn ngữ:** TypeScript · JS · Python · C# · Java
- **Cộng đồng:** Microsoft bảo trợ, cập nhật hàng tháng (Apache 2.0, miễn phí 100%)
- **Đối tượng phù hợp:** SDET, Developer, QA biết lập trình

### Bắt đầu trong 1 phút
```bash
npm init playwright@latest
npx playwright test
npx playwright show-report
# Python: pip install pytest-playwright
```
> *Tốc độ + Ổn định + Kiểm soát sâu. AI viết nhanh hơn — code vẫn là nền tảng CI/CD.*

---

<!-- Slide 55 -->
## Demo Playwright — Ghi thao tác với Codegen

**Mục tiêu:** Ghi lại luồng mua hàng ngắn trên EShop → Tệp đầu ra `codegen.spec.js`

1. **Đăng nhập:** Mở `/login`, điền form và bấm Sign In.
2. **Thêm hàng:** Bấm Thêm vào giỏ cho 1 sản phẩm.
3. **Kiểm tra giỏ:** Mở Giỏ hàng, kiểm tra tên và số lượng.
4. **Đăng xuất:** Bấm Thoát rồi dừng ghi.

---

<!-- Slide 56 -->
## Demo Playwright — Kiểm thử checkout EShop

1. **Đăng nhập:** Xác nhận vào được trang chủ.
2. **Thêm sản phẩm:** AirPods Pro 2 và Keychron Q1.
3. **Kiểm tra giỏ:** 2 dòng, mỗi món 1 — Tổng `10.000.000 ₫`.
4. **Áp dụng `BIGBUY`:** Mở checkout, giảm `50.000 ₫`.
5. **Thanh toán:** Xác nhận đơn `9.950.000 ₫`.
6. **Đối chiếu đơn:** Tìm mã đơn trong hồ sơ — Trạng thái *Chờ xác nhận*.

### Cú pháp assertion
```javascript
await expect(target).matcher(expected);
await expect(rows).toHaveCount(2);
```

---

<!-- Slide 57 -->
## Demo Playwright — Phát hiện lỗi giỏ hàng sau thanh toán

- **Luồng kiểm tra:** Đơn đã lưu → Mở lại Giỏ hàng → Kiểm tra giỏ trống (theo yêu cầu **FR-08**).
- **Kỳ vọng:** `0` sản phẩm (Giỏ hàng trống).
- **Thực tế:** `2` sản phẩm (Sản phẩm vẫn còn trong giỏ) → `0 ≠ 2`.
- **Kết quả:** HTML report báo **Failed** tại bước kiểm tra giỏ trống.

---

<!-- Slide 58 -->
## AI giúp được đến đâu?

1. **Gợi ý ca test** — Từ yêu cầu
2. **Viết kịch bản** — Code + dữ liệu
3. **Đề xuất sửa** — Từ lỗi và trace

> *Test runner chạy test. Con người duyệt kết quả.*

---

<!-- Slides 59-61 -->
## Test Generation with AI — testRigor

### Từ yêu cầu đến test case
1. **Viết yêu cầu:** Mô tả nghiệp vụ bằng Plain English.
2. **AI sinh test case:** Generative AI chuyển mô tả thành test case và tự xây dựng các bước kiểm thử.
3. **Không cần code:** Không cần lập trình hoặc viết locator phức tạp.

### Minh họa giao diện testRigor *(PDF slides 60–61)*
- Gợi ý tạo test case kiểm thử bằng ngôn ngữ tự nhiên.
- Báo cáo trực quan, linh hoạt thay đổi.

---

<!-- Slide 62 -->
## Element Recognition with AI — testRigor

### Nhận diện phần tử thông minh
- AI xác định thành phần giao diện dựa trên **mô tả ngữ nghĩa, nội dung hiển thị và ngữ cảnh**.
- **Giảm phụ thuộc vào:** `ID`, `CSS Selector`, `XPath`.
- **Luồng xử lý:** Mô tả ngôn ngữ tự nhiên → **testRigor AI** → Phần tử được nhận diện *(ngữ nghĩa · nội dung · ngữ cảnh)*.

---

<!-- Slide 63 -->
## THANK YOU

---

<!-- Slide 64 -->
## Tài liệu tham khảo (Nguồn chính thức)

- **Cypress:** https://docs.cypress.io
- **Playwright:** https://playwright.dev/docs
- **Selenium:** https://www.selenium.dev/documentation
- **Katalon:** https://docs.katalon.com
- **Hiệu năng · k6:** https://grafana.com/docs/k6
- **Bảo mật · OWASP / ZAP:** https://owasp.org · https://www.zaproxy.org/docs
- **AI · testRigor:** https://testrigor.com/docs
- **Unit / API:** https://vitest.dev · https://github.com/forwardemail/supertest

---

<!-- Slide 65 -->
## Thông tin Nhóm 03

**Đề tài:** Automation Testing for Web Applications  
**Môn học:** Software Testing — Khoa Công nghệ Thông tin, Trường Đại học KHTN, ĐHQG-HCM

### Giảng viên hướng dẫn
- ThS. Trần Thị Bích Hạnh
- ThS. Trương Phước Lộc
- ThS. Hồ Tuấn Thanh

### Nhóm sinh viên thực hiện
| STT | Họ và tên | MSSV |
| :---: | :--- | :---: |
| 1 | Võ Tất Toàn | 23120097 |
| 2 | Võ Hoàng Danh | 23120117 |
| 3 | Hoàng Ngọc | 23120146 |
| 4 | Nguyễn Hữu Phúc | 23120157 |
| 5 | Huỳnh Thái Toàn | 23120175 |
