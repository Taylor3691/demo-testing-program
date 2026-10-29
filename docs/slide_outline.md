# KỊCH BẢN & SƯỜN SLIDE SEMINAR: AUTOMATION TESTING FOR WEB APPS
> **Môn học:** Software Testing (Kiểm thử phần mềm) – FIT@HCMUS  
> **Chủ đề:** Automation Testing for Web Applications  
> **Công cụ Demo:** Cypress & Katalon Studio  
> **Hệ thống thực nghiệm (SUT):** eShop Web Application (`eshop-sut`)  
> **Thời lượng trình bày:** 25 – 28 phút  
> **Số lượng slide:** 27 trang  
> **Quy chuẩn hiển thị:** Nền trắng chữ đen, font không chân, cỡ chữ $\ge 20\text{pt}$ (tiêu đề $\ge 32\text{pt}$), kèm link/mã QR video demo Youtube có thuyết minh.

---

## BẢNG PHÂN BỔ THỜI GIAN TỔNG QUAN

| Phần | Nội dung chính | Số lượng slide | Thời gian dự kiến |
| :--- | :--- | :---: | :---: |
| **Phần 1** | Giới thiệu đề tài, Thành viên & Quy trình quản lý nhóm | Slide 1 – 2 | ~ 1.5 phút |
| **Phần 2** | Cơ sở lý thuyết về Automation Testing cho Web Apps | Slide 3 – 6 | ~ 3.5 phút |
| **Phần 3** | Khảo sát thị trường & So sánh đa chiều các công cụ | Slide 7 – 9 | ~ 3.0 phút |
| **Phần 4** | Công cụ 1: **Cypress** (Kiến trúc, Tính năng & 3 Kịch bản Demo) | Slide 10 – 15 | ~ 6.5 phút |
| **Phần 5** | Công cụ 2: **Katalon Studio** (Kiến trúc, Tính năng & 3 Kịch bản Demo) | Slide 16 – 21 | ~ 6.5 phút |
| **Phần 6** | Ứng dụng AI trong Automation Testing (Lý thuyết & Demo) | Slide 22 – 24 | ~ 3.0 phút |
| **Phần 7** | Bài tập thực hành cho lớp, Q&A & Minh chứng đóng góp | Slide 25 – 27 | ~ 2.5 phút |
| **TỔNG CỘNG** | | **27 slides** | **~ 26.5 phút** |

---

## CHI TIẾT NỘI DUNG TỪNG SLIDE (SLIDE-BY-SLIDE SPECIFICATION)

---

### PHẦN 1: MỞ ĐẦU & QUẢN TRỊ DỰ ÁN (Slide 1 – 2)

#### Slide 1: Trang tiêu đề (Title Page)
- **Thời gian dự kiến:** 0:30 (30 giây)
- **Tiêu đề slide:** Seminar: Automation Testing for Web Applications
- **Bố cục & Nội dung chính:**
  - Tên đề tài: **Automation Testing for Web Applications**
  - Môn học: **Software Testing – Khoa Công nghệ Thông tin, Trường ĐH KHTN, ĐHQG-HCM (FIT@HCMUS)**
  - Giảng viên hướng dẫn / Giảng viên thực hành: *[Tên Thầy/Cô]*
  - Danh sách nhóm sinh viên:
    - SV 1: Nguyễn Văn A (MSSV) – Nhóm trưởng, Automation Lead
    - SV 2: Trần Thị B (MSSV) – Test Engineer (Cypress)
    - SV 3: Lê Văn C (MSSV) – Test Engineer (Katalon Studio)
    - SV 4: Phạm Văn D (MSSV) – AI Integration & Documentation
  - Mã QR & Link dẫn tới GitHub Repository của nhóm (`github.com/.../demo-testing-program`).
- **Ghi chú thuyết minh (Speaker Notes):**
  > "Kính chào Thầy/Cô và toàn thể các bạn sinh viên. Hôm nay nhóm chúng em xin phép trình bày bài seminar với chủ đề: 'Automation Testing for Web Applications'. Bài seminar sẽ giúp các bạn từ chưa biết gì có thể nắm vững lý thuyết cốt lõi, so sánh và thực hành trực tiếp trên hai công cụ hàng đầu hiện nay là Cypress và Katalon Studio, đồng thời tiếp cận xu hướng kiểm thử tự động với sự hỗ trợ của AI."

---

#### Slide 2: Quy trình làm việc & Quản trị nhóm (Team Management Process)
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Quy trình làm việc nhóm & Công cụ quản trị
- **Bố cục & Nội dung chính:**
  - **Mô hình phối hợp:** Áp dụng Agile/Scrum rút gọn với chu kỳ Sprint 1 tuần (gồm Planning, Daily stand-up online, Sprint Review).
  - **Hệ thống công cụ quản trị nhóm:**
    - *Jira / Trello:* Bảng quản lý Kanban/Scrum chia thành các cột Backlog, To-do, In Progress, Review, Done (kèm ảnh chụp màn hình minh chứng tiến độ qua từng tuần).
    - *Git & GitHub:* Quản lý mã nguồn kịch bản test; phân chia nhánh tính năng (`feature/cypress`, `feature/katalon`, `docs`); bắt buộc Pull Request và Peer Review trước khi merge vào `main`.
  - **Các mốc tiến độ đạt được:** Tuần 2-3 (Gặp mặt thống nhất đề tài) $\rightarrow$ Tuần 6 (Hoàn thành 90% bài chấm điểm) $\rightarrow$ Tuần seminar (Thuyết trình & Demo).
- **Ghi chú thuyết minh:**
  > "Để thực hiện khối lượng công việc lớn trong nhiều tuần, nhóm đã thiết lập quy trình làm việc chuẩn mực trên Trello và GitHub. Mọi thành viên đều có task cụ thể, tiến độ cập nhật liên tục và minh chứng rõ ràng qua từng commit và pull request."

---

### PHẦN 2: CƠ SỞ LÝ THUYẾT VỀ AUTOMATION TESTING (Slide 3 – 6)

#### Slide 3: Tổng quan Automation Testing & Bài toán ROI
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Tổng quan: Automation Testing là gì? (When & Why?)
- **Bố cục & Nội dung chính:**
  - **Định nghĩa:** Kiểm thử tự động (Automation Testing) là việc sử dụng phần mềm/công cụ chuyên biệt để thực thi các ca kiểm thử theo kịch bản định sẵn mà không cần sự can thiệp thủ công của con người tại thời điểm chạy.
  - **Biểu đồ ROI (Return on Investment):**
    - Manual Testing: Chi phí ban đầu thấp, nhưng chi phí tăng tuyến tính theo số lần lặp lại kịch bản.
    - Automation Testing: Chi phí thiết lập ban đầu cao, nhưng chi phí trên mỗi lần chạy giảm mạnh về 0 sau nhiều chu kỳ hồi quy (Regression Cycles).
  - **Khi nào NÊN tự động hóa:**
    - Regression Testing (kiểm thử hồi quy sau mỗi đợt release).
    - Smoke/Sanity Tests (kiểm tra nhanh độ ổn định của build mới).
    - Data-driven tests lặp lại với hàng ngàn bộ dữ liệu khác nhau.
  - **Khi nào KHÔNG NÊN:** Kịch bản chỉ chạy 1 lần (Ad-hoc), giao diện thay đổi liên tục chưa ổn định, kiểm thử trải nghiệm người dùng (UX/Usability).
- **Ghi chú thuyết minh:**
  > "Automation testing không phải là thay thế 100% kiểm thử thủ công, mà là đòn bẩy giải phóng sức lao động ở các bài kiểm thử lặp đi lặp lại nhiều lần, mang lại phản hồi nhanh chóng (Fast Feedback) cho đội ngũ phát triển."

---

#### Slide 4: Kim tự tháp kiểm thử & Phạm vi Web Automation
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Kim tự tháp kiểm thử (Test Pyramid) & Vị trí của Web Testing
- **Bố cục & Nội dung chính:**
  - Sơ đồ **Test Automation Pyramid** (Mike Cohn):
    1. *Unit Tests (Đáy tháp):* Số lượng nhiều nhất, chạy nhanh nhất, chi phí rẻ nhất.
    2. *Service / Integration / API Tests (Tầng giữa):* Kiểm tra logic tích hợp giữa các module/microservices.
    3. *UI / E2E Tests (Đỉnh tháp):* Giả lập hành vi thực tế của người dùng trên trình duyệt.
  - **Vị trí của Web Automation Testing:** Nằm tại tầng UI & E2E Testing.
  - **Đặc trưng tầng Web UI Test:**
    - Mang lại sự tự tin cao nhất vì kiểm tra trực tiếp giao diện người dùng cuối.
    - Tuy nhiên chạy chậm hơn, tốn tài nguyên hơn và dễ bị ảnh hưởng bởi lỗi chập chờn (Flaky Tests) do mạng, animation hoặc render bất đồng bộ.
- **Ghi chú thuyết minh:**
  > "Theo nguyên tắc Test Pyramid, kiểm thử tầng Web UI nằm ở đỉnh tháp. Dù tốn nhiều tài nguyên hơn Unit test, UI Testing lại phản ánh chính xác nhất trải nghiệm thực tế của khách hàng trên trình duyệt."

---

#### Slide 5: Ba trụ cột kỹ thuật cốt lõi trong Automation Tool
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Ba trụ cột kỹ thuật: Record-Playback, Data-Driven & Checkpoints
- **Bố cục & Nội dung chính:**
  - **1. Record and Playback (Thu và Phát lại):**
    - Trình duyệt lắng nghe các sự kiện người dùng (Click, Type, Scroll), tự động bắt selector và sinh code kịch bản.
    - *Ưu điểm:* Tạo test cực nhanh, thân thiện với người mới.
    - *Nhược điểm:* Code sinh ra thường dài dòng, dễ gãy (brittle) khi UI thay đổi nhỏ.
  - **2. Data-Driven Testing (DDT):**
    - Kỹ thuật tách rời logic kiểm thử khỏi dữ liệu đầu vào.
    - Dữ liệu lưu trong file ngoại vi (CSV, JSON, Excel, Database). Tool tự động lặp qua từng dòng dữ liệu để chạy lại cùng một kịch bản.
  - **3. Checkpoints & Assertions:**
    - Điểm kiểm chứng trạng thái thực tế (Actual) so với trạng thái kỳ vọng (Expected).
    - Bao gồm: Kiểm tra sự tồn tại của phần tử (Visibility), nội dung chữ (Text), trạng thái bật/tắt (State), mã phản hồi HTTP hoặc so sánh dữ liệu bảng.
- **Ghi chú thuyết minh:**
  > "Dù sử dụng bất kỳ công cụ kiểm thử tự động nào, 3 trụ cột kỹ thuật này luôn là nền móng cốt lõi mà mọi Tester cần phải thành thạo."

---

#### Slide 6: Mức độ tự động: Fully Automated vs Semi-Automated
- **Thời gian dự kiến:** 0:30
- **Tiêu đề slide:** Phân loại mức độ tự động hóa: Fully vs Semi-Automated
- **Bố cục & Nội dung chính:**
  - **Fully Automated (Tự động hoàn toàn):**
    - Không cần con người can thiệp: từ khởi động môi trường, seed dữ liệu test, chạy toàn bộ test case, assert, chụp ảnh khi fail, đến xuất báo cáo và tích hợp CI/CD (GitHub Actions / Jenkins).
  - **Semi-Automated (Bán tự động):**
    - Kết hợp giữa máy tính và con người.
    - Áp dụng khi gặp các rào cản kỹ thuật/bảo mật: Nhập mã OTP SMS, giải mã CAPTCHA phức tạp, xác thực sinh trắc học hoặc quét mã QR ngân hàng thanh toán thực tế.
  - **Chiến lược tiếp cận:** Tự động hóa tối đa luồng chính, cô lập các rào cản bằng Mock/Stub để chuyển kịch bản về Fully Automated.
- **Ghi chú thuyết minh:**
  > "Nhóm chúng em định hướng xây dựng các bộ kịch bản đạt mức Fully Automated, đồng thời phân tích rõ cách xử lý các tình huống buộc phải can thiệp bán tự động."

---

### PHẦN 3: TOÀN CẢNH THỊ TRƯỜNG & SO SÁNH ĐA CHIỀU (Slide 7 – 9)

#### Slide 7: Toàn cảnh thị trường các công cụ Web Automation
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Toàn cảnh các công cụ Web Automation hiện nay
- **Bố cục & Nội dung chính:**
  - **Nhóm Code-based Frameworks (Dành cho Developer/SDET):**
    - *Selenium WebDriver:* Tiêu chuẩn công nghiệp lâu đời, đa ngôn ngữ, kiến trúc JSON Wire/W3C.
    - *Cypress:* Công cụ thế hệ mới, chạy trực tiếp trong browser, tối ưu cho SPA (React, Vue, Angular).
    - *Playwright:* Hỗ trợ đa trình duyệt, đa ngôn ngữ, chạy song song cực nhanh do Microsoft phát triển.
  - **Nhóm Low-code / All-in-One Platforms (Dành cho QA/Doanh nghiệp):**
    - *Katalon Studio:* Đóng gói sẵn IDE, tích hợp quản lý test case, object repository, data file và báo cáo.
    - *TestComplete, Tosca:* Giải pháp trả phí doanh nghiệp lớn.
- **Ghi chú thuyết minh:**
  > "Thị trường kiểm thử tự động hiện nay chia thành hai thái cực rõ rệt: Code-based linh hoạt và Low-code tích hợp trọn gói. Hôm nay chúng ta sẽ mổ xẻ 2 đại diện xuất sắc nhất của 2 trường phái này: Cypress và Katalon Studio."

---

#### Slide 8: Bảng so sánh đa chiều giữa các công cụ
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Bảng so sánh đa chiều: Cypress vs Katalon vs Selenium vs Playwright
- **Bố cục & Nội dung chính:**

| Tiêu chí so sánh | Cypress | Katalon Studio | Selenium WebDriver | Playwright |
| :--- | :--- | :--- | :--- | :--- |
| **Kiến trúc (Architecture)** | In-browser execution (Node + Browser) | Wrapper Selenium/Appium | Giao thức W3C WebDriver | Chrome DevTools Protocol + WebSocket |
| **Ngôn ngữ hỗ trợ** | JavaScript / TypeScript | Groovy / Java | Java, Python, C#, JS, Ruby | TS/JS, Python, Java, C# |
| **Khả năng Record/Playback** | Có (Cypress Studio - cơ bản) | Rất mạnh mẽ (Web Recorder) | Cần cài Selenium IDE rời | Có (Playwright Codegen) |
| **Data-Driven Testing (DDT)** | Code fixture (JSON/CSV) | Giao diện kéo thả (Excel, CSV, DB) | Cần thư viện ngoài (TestNG/POI) | Code fixture (JSON/CSV) |
| **Đường cong học tập** | Trung bình (cần biết JS) | Rất thấp (GUI trực quan) | Cao (tự dựng framework) | Trung bình |
| **Quản lý Object (Repository)** | Khai báo qua POM / Code | Object Repository chuyên biệt | Tự viết Page Object Class | Khai báo qua POM / Code |
| **Bản quyền & Chi phí** | Mã nguồn mở (Core miễn phí) | Freemium / Trả phí bản quyền | Hoàn toàn miễn phí (Open Source) | Hoàn toàn miễn phí (Open Source) |

- **Ghi chú thuyết minh:**
  > "Nhìn vào bảng so sánh, nếu đội ngũ ưu tiên tốc độ triển khai không cần viết code nhiều thì Katalon Studio là số một. Ngược lại, nếu muốn can thiệp sâu vào DOM, network và tối ưu tốc độ cho lập trình viên web, Cypress là lựa chọn tối ưu."

---

#### Slide 9: Giới thiệu Hệ thống Web App thực nghiệm (SUT: eShop)
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Hệ thống thực nghiệm: eShop Web Application (`eshop-sut`)
- **Bố cục & Nội dung chính:**
  - Giới thiệu dự án web được kiểm thử: Ứng dụng thương mại điện tử **eShop** (nằm ngay trong source code đồ án của nhóm).
  - Kiến trúc ứng dụng:
    - *Backend:* Node.js / Express API.
    - *Frontend-Web:* Single Page Application (SPA) viết bằng React/Bootstrap.
  - Các module nghiệp vụ chính dùng để demo kiểm thử:
    1. Đăng ký, Đăng nhập và phân quyền người dùng.
    2. Tìm kiếm, lọc và xem chi tiết sản phẩm.
    3. Giỏ hàng (Cart) và Quy trình thanh toán (Checkout flow).
- **Ghi chú thuyết minh:**
  > "Để kết quả demo mang tính thực tế và bám sát yêu cầu môn học, nhóm không dùng các trang mẫu đơn giản trên mạng mà triển khai kiểm thử trực tiếp trên hệ thống eShop cục bộ của nhóm."

---

### PHẦN 4: CÔNG CỤ 1 – CYPRESS (Slide 10 – 15)

#### Slide 10: Tổng quan & Nguyên lý hoạt động của Cypress
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Cypress: Tổng quan & Nguyên lý In-Browser
- **Bố cục & Nội dung chính:**
  - **Khái niệm:** Cypress là công cụ kiểm thử End-to-End thế hệ mới được xây dựng dành riêng cho hệ sinh thái web hiện đại.
  - **Nguyên lý hoạt động (In-Browser Architecture):**
    - Khác với Selenium gửi lệnh từ xa qua HTTP WebDriver, Cypress chạy trực tiếp bên trong cùng vòng lặp sự kiện (Run-loop) của trình duyệt.
    - Nhờ đó, Cypress có quyền truy cập trực tiếp vào đối tượng `window`, `document`, DOM elements và cả Network layer.
  - **Các tính năng nổi bật:**
    - *Time Travel:* Lưu lại ảnh chụp DOM (Snapshot) tại từng bước; hover chuột để xem lại giao diện tại thời điểm lệnh chạy.
    - *Automatic Waiting:* Tự động chờ phần tử render, không cần viết lệnh `sleep()` thủ công.
    - *Network Traffic Control:* Lắng nghe và giả lập (Stub/Mock) các request API dễ dàng với `cy.intercept()`.
- **Ghi chú thuyết minh:**
  > "Nhờ kiến trúc in-browser, Cypress giải quyết triệt để vấn đề 'chờ phần tử bất đồng bộ' - vốn là nguyên nhân gây ra 80% lỗi chập chờn trong các framework cũ."

---

#### Slide 11: Demo Cypress 1 – Cài đặt & Khởi tạo môi trường
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Cypress Demo 1: Cài đặt & Thiết lập Project
- **Bố cục & Nội dung chính:**
  - **Các bước cài đặt cực kỳ tinh gọn:**
    ```bash
    npm install cypress --save-dev
    npx cypress open
    ```
  - **Cấu trúc thư mục chuẩn của Cypress:**
    - `cypress/e2e/`: Chứa các file kịch bản kiểm thử (`.cy.js`).
    - `cypress/fixtures/`: Chứa file dữ liệu tĩnh (JSON, hình ảnh) phục vụ test và mock.
    - `cypress/support/`: Chứa cấu hình toàn cục (`e2e.js`) và các lệnh tự tạo (`commands.js`).
  - Giao diện **Cypress Launchpad** trực quan cho phép chọn trình duyệt (Chrome, Electron, Edge, Firefox).
  - **Minh chứng Video Demo:**
    - Link Youtube: `https://youtu.be/aCL3zg8R6J8` *(đính kèm mã QR)*.
    - Thuyết minh: Cài đặt từ đầu, mở giao diện Launchpad và chạy spec mẫu đầu tiên.
- **Ghi chú thuyết minh:**
  > "Chỉ với 2 dòng lệnh terminal, toàn bộ khung làm việc của Cypress đã sẵn sàng hoạt động mà không cần cài đặt thêm bất kỳ driver trình duyệt nào."

---

#### Slide 12: Demo Cypress 2 – Record-Playback & Assertions cơ bản
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Cypress Demo 2: Record-Playback & Chức năng cơ bản
- **Bố cục & Nội dung chính:**
  - **Kịch bản:** Người dùng đăng nhập vào hệ thống eShop và tìm kiếm sản phẩm.
  - **Tính năng Record & Playback (Cypress Studio):**
    - Bật cờ `experimentalStudio: true` trong `cypress.config.js`.
    - Người dùng thao tác trên trình duyệt, Cypress Studio tự động ghi nhận và sinh mã:
      ```javascript
      cy.get('#username').type('customer_01');
      cy.get('#password').type('Pass@123');
      cy.get('#btn-login').click();
      ```
  - **Thiết lập Checkpoints / Assertions:**
    - Kiểm tra URL: `cy.url().should('include', '/dashboard');`
    - Kiểm tra thông báo chào mừng: `cy.get('.welcome-msg').should('be.visible').and('contain', 'Xin chào customer_01');`
  - **Minh chứng Video Demo:** Link Youtube & Mã QR clip thực tế.
- **Ghi chú thuyết minh:**
  > "Video demo cho thấy thao tác record rất nhanh chóng, sau đó chúng em bổ sung các lệnh checkpoint rõ ràng để đảm bảo hệ thống phản hồi đúng như kỳ vọng."

---

#### Slide 13: Demo Cypress 3 – Luồng E2E phức tạp & Data-Driven Testing
- **Thời gian dự kiến:** 1:30
- **Tiêu đề slide:** Cypress Demo 3: Luồng Checkout E2E & Data-Driven Testing
- **Bố cục & Nội dung chính:**
  - **Kịch bản E2E phức tạp:** Luồng mua hàng hoàn chỉnh từ Đăng nhập $\rightarrow$ Thêm 3 sản phẩm vào giỏ $\rightarrow$ Áp dụng mã giảm giá $\rightarrow$ Nhập thông tin giao hàng $\rightarrow$ Xác nhận thanh toán $\rightarrow$ Kiểm tra trừ kho.
  - **Áp dụng Data-Driven Testing (DDT):**
    - Tách dữ liệu khách hàng và sản phẩm vào file `cypress/fixtures/orders_data.json`.
    - Viết vòng lặp duyệt dữ liệu:
      ```javascript
      cy.fixture('orders_data').then((orders) => {
        orders.forEach((order) => { /* Chạy luồng kiểm thử với từng bộ data */ });
      });
      ```
  - **Checkpoints logic nghiệp vụ:** Kiểm tra công thức: $\text{Tổng thanh toán} = \text{Tạm tính} - \text{Giảm giá} + \text{Phí vận chuyển}$.
  - **Mức độ tự động:** **Fully Automated**, chạy bằng CLI headless mode (`npx cypress run`) xuất file video và screenshot khi có lỗi.
  - **Minh chứng Video Demo:** Link Youtube & Mã QR clip thực tế.
- **Ghi chú thuyết minh:**
  > "Ở kịch bản này, chúng em đã tự động hóa 100% luồng mua hàng phức tạp nhất của trang web eShop, kết hợp nạp nhiều bộ dữ liệu biên từ file JSON để phát hiện lỗi tính sai tiền."

---

#### Slide 14: Điểm yếu & Giới hạn của Cypress (Limitations)
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Hạn chế & Những trường hợp Cypress không xử lý tốt
- **Bố cục & Nội dung chính:**
  - **Không hỗ trợ Native Multi-tab / Multi-window:**
    - Do chạy bên trong trình duyệt, Cypress không thể tự động chuyển sang tab mới nếu người dùng bấm link `target="_blank"` (phải dùng workaround xóa thuộc tính target bằng jQuery).
  - **Giới hạn Cross-Origin Iframe:** Gặp khó khăn khi tương tác với các trang thứ ba có domain khác (ví dụ cổng thanh toán VNPAY/PayPal).
  - **Giới hạn ngôn ngữ:** Chỉ hỗ trợ JavaScript/TypeScript; không phù hợp cho các team kiểm thử dùng Python, C# hay Java.
  - **Tài nguyên khi chạy lớn:** Chạy nhiều browser instance cùng lúc có thể gây ngốn RAM nếu máy cấu hình yếu.
- **Ghi chú thuyết minh:**
  > "Đây là những điểm yếu chí mạng mà bất kỳ Tester nào cũng phải cân nhắc trước khi quyết định chọn Cypress cho dự án của mình."

---

#### Slide 15: Best Practices & Đóng gói Framework với Cypress
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Kinh nghiệm & Best Practices khi sử dụng Cypress
- **Bố cục & Nội dung chính:**
  - Sử dụng định danh chuyên biệt `data-cy` hoặc `data-testid` trên HTML, tuyệt đối tránh dùng class CSS động hoặc đường dẫn XPath tuyệt đối.
  - Tận dụng `cy.intercept()` để mock các API bên ngoài chậm hoặc không ổn định, giúp test chạy nhanh gấp 5 lần.
  - Áp dụng mô hình **Page Object Model (POM)** hoặc **Custom Commands** (`cypress/support/commands.js`) để tái sử dụng mã nguồn và dễ bảo trì.
  - Thiết lập kịch bản chạy tự động trên GitHub Actions mỗi khi có commit mới.
- **Ghi chú thuyết minh:**
  > "Những kinh nghiệm thực chiến này giúp bộ kiểm thử của nhóm luôn ổn định và không bị gián đoạn khi phía lập trình viên thay đổi giao diện."

---

### PHẦN 5: CÔNG CỤ 2 – KATALON STUDIO (Slide 16 – 21)

#### Slide 16: Tổng quan & Triết lý All-in-One của Katalon Studio
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Katalon Studio: Nền tảng Low-Code All-in-One
- **Bố cục & Nội dung chính:**
  - **Khái niệm:** Katalon Studio là giải pháp kiểm thử tự động toàn diện được phát triển bởi Katalon, hỗ trợ kiểm thử Web, API, Mobile và Desktop App trên cùng một giao diện.
  - **Triết lý 3 chế độ làm việc (3 Operating Modes):**
    - *No-Code (Record & Playback):* Bắt sự kiện trực quan cho người mới bắt đầu.
    - *Manual Mode:* Xây dựng kịch bản bằng cách chọn từ khóa (Keywords) trong bảng lệnh kéo thả.
    - *Script Mode:* Lập trình viên viết mã nâng cao bằng Groovy/Java.
  - **Hệ sinh thái tích hợp sẵn:**
    - *Object Repository:* Kho lưu trữ tập trung các phần tử web (tự động lưu Smart XPath, CSS, Attributes).
    - *Test Data:* Hỗ trợ nạp trực tiếp file Excel (`.xlsx`), CSV, cơ sở dữ liệu SQL.
    - *TestOps:* Hệ thống dashboard phân tích báo cáo và xu hướng kiểm thử.
- **Ghi chú thuyết minh:**
  > "Nếu Cypress là một thư viện code thuần thì Katalon Studio là một 'IDE hoàn chỉnh' được tích hợp mọi thứ từ A đến Z, giúp hạ thấp tối đa rào cản kỹ thuật cho người mới."

---

#### Slide 17: Demo Katalon 1 – Cài đặt & Tạo Project đầu tiên
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Katalon Demo 1: Cài đặt & Thiết lập Project Web Testing
- **Bố cục & Nội dung chính:**
  - Tải bộ cài đặt Katalon Studio (Standalone Edition) và đăng ký tài khoản.
  - Tạo mới Project: `File -> New -> Project (Type: Web)`.
  - Khảo sát giao diện cây thư mục: `Test Cases`, `Object Repository`, `Test Suites`, `Data Files`, `Reports`.
  - Cấu hình WebDriver tự động (tính năng Auto-update WebDriver giúp tránh lỗi lệch version trình duyệt Chrome/Edge).
  - **Minh chứng Video Demo:**
    - Link Youtube: `https://youtu.be/...` *(đính kèm mã QR)*.
    - Thuyết minh: Tạo project kết nối tới ứng dụng eShop cục bộ.
- **Ghi chú thuyết minh:**
  > "Điểm cộng lớn của Katalon là tính năng tự động cập nhật ChromeDriver, giúp loại bỏ hoàn toàn lỗi không tương thích phiên bản mà người dùng Selenium thường xuyên gặp phải."

---

#### Slide 18: Demo Katalon 2 – Record & Playback và Checkpoints trực quan
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Katalon Demo 2: Web Recorder & Checkpoints trực quan
- **Bố cục & Nội dung chính:**
  - **Kịch bản:** Đăng ký tài khoản mới và cập nhật thông tin cá nhân trên eShop.
  - Sử dụng công cụ **Web Recorder** tích hợp:
    - Bật trình duyệt, thực hiện các thao tác gõ họ tên, email, mật khẩu, chọn ngày sinh.
    - Katalon tự động lưu các Test Objects vào thư mục `Object Repository/Page_Register`.
  - **Thiết lập Checkpoints:**
    - Thêm lệnh `Verify Element Present` kiểm tra modal thông báo đăng ký thành công.
    - Tạo đối tượng `Checkpoint` riêng biệt để snapshot dữ liệu bảng và so sánh khi chạy lại.
  - Chuyển đổi linh hoạt giữa giao diện **Manual Mode** và **Script Mode** (mã Groovy sinh ra tự động).
  - **Minh chứng Video Demo:** Link Youtube & Mã QR clip thực tế.
- **Ghi chú thuyết minh:**
  > "Nhờ tính năng Web Recorder và Object Repository cực kỳ mạnh mẽ, ngay cả bạn sinh viên chưa từng viết code kiểm thử cũng có thể tạo ra test case hoàn chỉnh trong vòng 5 phút."

---

#### Slide 19: Demo Katalon 3 – Data-Driven từ Excel & Test Suite chạy tự động
- **Thời gian dự kiến:** 1:30
- **Tiêu đề slide:** Katalon Demo 3: Data-Driven với Excel & Báo cáo Test Suite
- **Bố cục & Nội dung chính:**
  - **Kỹ thuật Data-Driven Testing (DDT):**
    - Chuẩn bị file Excel `TestUserData.xlsx` chứa 15 bộ dữ liệu kiểm thử (dữ liệu hợp lệ, để trống trường bắt buộc, email sai định dạng, mật khẩu yếu).
    - Tạo đối tượng `Data Files` trong Katalon trỏ tới file Excel.
    - Thực hiện **Data Binding**: Ánh xạ biến nội bộ của Test Case với các cột tương ứng trong Excel.
  - **Đóng gói Test Suite & Thực thi:**
    - Gom nhóm các kịch bản kiểm thử vào `Test Suites/Regression_Suite`.
    - Chạy toàn bộ Test Suite tự động qua nhiều trình duyệt (Chrome, Firefox).
  - **Báo cáo kết quả:** Xuất báo cáo tự động dạng HTML và PDF có biểu đồ tỷ lệ Pass/Fail, thời gian chạy và ảnh chụp màn hình lỗi.
  - Mức độ tự động: **Fully Automated**.
  - **Minh chứng Video Demo:** Link Youtube & Mã QR clip thực tế.
- **Ghi chú thuyết minh:**
  > "Khả năng liên kết dữ liệu Excel trực quan và tự động xuất báo cáo PDF chuyên nghiệp là một trong những ưu điểm vượt trội nhất của Katalon Studio so với các công cụ code thuần."

---

#### Slide 20: Điểm yếu & Hạn chế của Katalon Studio
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Hạn chế & Rào cản khi sử dụng Katalon Studio
- **Bố cục & Nội dung chính:**
  - **Phần mềm nặng & Tốn tài nguyên:** Dung lượng cài đặt lớn, khởi động IDE khá lâu và tiêu thụ nhiều bộ nhớ RAM khi chạy dự án lớn.
  - **Rào cản bản quyền (Licensing):**
    - Phiên bản miễn phí bị giới hạn một số tính năng nâng cao.
    - Muốn tích hợp CI/CD chuyên nghiệp với Katalon Runtime Engine (KRE) hoặc chạy song song không giới hạn thì chi phí bản quyền doanh nghiệp tương đối đắt đỏ.
  - **Khả năng tùy biến sâu:** Phụ thuộc vào hệ sinh thái có sẵn của Katalon; khi gặp các bài toán web quá đặc thù thì việc can thiệp code nền tảng khó khăn hơn Cypress/Playwright.
- **Ghi chú thuyết minh:**
  > "Dù rất tiện lợi cho người mới, chi phí bản quyền và tài nguyên máy tính là bài toán lớn mà các công ty cần cân nhắc khi triển khai quy mô lớn."

---

#### Slide 21: Bảng đối chiếu thực tế: Chọn Cypress hay Katalon?
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Đúc kết: Khi nào chọn Cypress? Khi nào chọn Katalon?
- **Bố cục & Nội dung chính:**

| Tình huống thực tế | Chọn CYPRESS khi: | Chọn KATALON STUDIO khi: |
| :--- | :--- | :--- |
| **Nhân sự thực hiện** | Đội ngũ thành thạo JavaScript/TypeScript, Web Developer kiêm viết test. | Đội ngũ Manual QA muốn chuyển dịch nhanh, không rành code. |
| **Loại ứng dụng** | Web SPA hiện đại (React, Vue, Next.js), cần mock API liên tục. | Hệ thống tích hợp đa kênh: vừa test Web, vừa test Mobile, vừa gọi API. |
| **Mục tiêu chi phí** | Ngân sách mở (Zero-dollar tool budget), hoàn toàn dựa vào Open Source. | Doanh nghiệp sẵn sàng chi trả bản quyền để có sẵn hỗ trợ kỹ thuật và báo cáo. |
| **Tích hợp CI/CD** | Tích hợp sâu vào pipeline phát triển phần mềm, chạy siêu nhẹ trên Docker. | Quản lý tập trung trên Katalon TestOps cho các bên liên quan (Project Manager, Client). |

- **Ghi chú thuyết minh:**
  > "Tóm lại, không có công cụ nào hoàn hảo cho mọi dự án. Việc lựa chọn phụ thuộc hoàn toàn vào cấu trúc nhân sự, ngân sách và mục tiêu kiểm thử của tổ chức."

---

### PHẦN 6: ỨNG DỤNG AI TRONG AUTOMATION TESTING (Slide 22 – 24)

#### Slide 22: Cơ hội & Xu hướng áp dụng AI trong Testing
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** AI trong Automation Testing: Cơ hội & Bước nhảy vọt
- **Bố cục & Nội dung chính:**
  - Thực trạng nỗi đau lớn nhất của Automation Testing: **Chi phí bảo trì mã test (Test Maintenance Cost)** chiếm tới 60-70% thời gian khi UI liên tục thay đổi.
  - **Các lĩnh vực AI đang thay đổi cuộc chơi:**
    1. *Sinh mã tự động (Test Generation):* Sử dụng Large Language Models (LLM) để chuyển từ User Story/SRS thành kịch bản kiểm thử sẵn sàng chạy.
    2. *Tự chữa lành kịch bản (Self-Healing Tests):* AI phát hiện phần tử bị đổi thuộc tính và tự tìm selector thay thế thông minh.
    3. *Visual AI Testing:* Sử dụng Computer Vision để so sánh pixel và bố cục giao diện, phát hiện lỗi vỡ layout mà assertion chữ không bắt được.
- **Ghi chú thuyết minh:**
  > "Ứng dụng AI không còn là trào lưu lý thuyết suông, mà đang trực tiếp giải quyết bài toán nhức nhối nhất của ngành kiểm thử: giảm thiểu tối đa tình trạng vỡ kịch bản kiểm thử khi phần mềm cập nhật."

---

#### Slide 23: Demo AI 1 – Tự động sinh Cypress Scripts từ User Story
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Demo AI 1: Tự sinh mã Cypress từ User Story (Prompt Framework)
- **Bố cục & Nội dung chính:**
  - **Quy trình tổng quát hóa & Tái sử dụng (Reusable Framework):**
    $$\text{User Story / SRS} + \text{DOM Context} \xrightarrow{\text{System Prompt Chuẩn}} \text{LLM Engine} \xrightarrow{\text{Output}} \text{Cypress Test Spec}$$
  - **Thiết kế System Prompt chuẩn mực:** Nhóm đã xây dựng sẵn bộ Prompt định hướng LLM tuân thủ Best Practices của Cypress (dùng `data-cy`, áp dụng assertions kép, tự tạo file fixture JSON).
  - **Thực nghiệm trực tiếp:**
    - Input: User Story: *"Người dùng áp dụng mã voucher giảm giá 20% khi thanh toán đơn hàng trên 500k"*.
    - Output của AI: Tự sinh file `voucher_checkout.cy.js` hoàn chỉnh, có xử lý mock API response và assert số tiền.
    - Kết quả: Đưa thẳng vào Cypress chạy đạt **100% Pass** mà không cần sửa tay.
  - **Minh chứng Video Demo:** Link Youtube & Mã QR clip thực tế.
- **Ghi chú thuyết minh:**
  > "Nhóm đã đóng gói sẵn bộ template prompt này trên GitHub của nhóm để tất cả các bạn trong lớp đều có thể tái sử dụng cho các bài tập khác."

---

#### Slide 24: Demo AI 2 – Tính năng Self-Healing & StudioAssist trên Katalon
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Demo AI 2: Self-Healing Mechanism & StudioAssist trong Katalon
- **Bố cục & Nội dung chính:**
  - **Tính năng Katalon StudioAssist:** Sử dụng trợ lý AI tích hợp sẵn để sinh test step bằng câu lệnh tự nhiên (Prompt-to-Code) và giải thích nguyên nhân khi test bị fail.
  - **Thực nghiệm cơ chế Self-Healing (Tự chữa lành):**
    - Cố tình sửa đổi thuộc tính `id="btn-checkout"` trên trang eShop thành `id="btn-order-submit"`.
    - Các tool truyền thống sẽ báo lỗi `NoSuchElementException` ngay lập tức.
    - **Katalon Self-Healing kích hoạt:** AI tự động phân tích các thuộc tính dự phòng (CSS selector, Text content, Relative XPath, Neighboring elements), xác định chính xác nút bấm và tiếp tục hoàn thành kịch bản.
    - Hiển thị bảng gợi ý cho Tester phê duyệt để tự động cập nhật lại Object Repository.
  - **Minh chứng Video Demo:** Link Youtube & Mã QR clip thực tế.
- **Ghi chú thuyết minh:**
  > "Video demo này chứng minh sức mạnh của AI trong việc cứu sống các kịch bản kiểm thử, giúp toàn bộ hệ thống test hồi quy không bị gián đoạn giữa đêm."

---

### PHẦN 7: BÀI TẬP THỰC HÀNH, TÀI NGUYÊN & MINH CHỨNG (Slide 25 – 27)

#### Slide 25: Bài tập áp dụng (Hands-on Lab) dành cho cả lớp
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Bài tập thực hành dành cho các bạn trong lớp (Hands-on Lab)
- **Bố cục & Nội dung chính:**
  - **Mục tiêu:** Giúp các bạn chưa từng làm kiểm thử tự động có thể tự tay tạo và chạy thành công test case đầu tiên trong 10-15 phút.
  - **Đề bài thực hành:** Tự động hóa kịch bản *"Tìm kiếm sản phẩm 'iPhone' và xác thực kết quả hiển thị"* trên ứng dụng eShop của nhóm.
  - **Hướng dẫn từng bước (Quick Guide):**
    - *Lựa chọn A (Code-based với Cypress):*
      1. Clone repo của nhóm: `git clone ...`
      2. Mở file `cypress/e2e/lab_exercise.cy.js` (đã chuẩn bị sẵn khung `describe` và `it`).
      3. Hoàn thiện các lệnh `cy.get()`, `cy.type()` và `cy.should()` theo gợi ý trong file hướng dẫn.
    - *Lựa chọn B (Low-code với Katalon):*
      1. Tải bản portable Katalon Studio từ link của nhóm.
      2. Mở Web Recorder, record luồng tìm kiếm và bấm nút Add Checkpoint.
  - Mã QR tải file tài liệu hướng dẫn chi tiết từng bước (`lab_exercise_guide.pdf`).
- **Ghi chú thuyết minh:**
  > "Nhóm đã chuẩn bị sẵn starter-code và tài liệu hướng dẫn rất chi tiết, các bạn chỉ cần quét mã QR là có thể bắt đầu làm thử ngay."

---

#### Slide 26: Phân công công việc & Minh chứng thực hiện (Contribution & Evidence)
- **Thời gian dự kiến:** 1:00
- **Tiêu đề slide:** Phân công công việc & Minh chứng thực hiện của nhóm
- **Bố cục & Nội dung chính:**

| Thành viên | Nhiệm vụ chính phụ trách | Sản phẩm bàn giao (Deliverables) | Minh chứng | Đóng góp (%) |
| :--- | :--- | :--- | :--- | :---: |
| **Nguyễn Văn A** | Trưởng nhóm, Thiết lập kiến trúc test, Quản lý tiến độ | Khung repo, SUT eShop setup, Pipeline CI/CD | 45 commits, Jira sprint owner | 100% |
| **Trần Thị B** | Tìm hiểu & Xây dựng kịch bản Cypress | Bộ kịch bản Cypress (Basic, E2E, DDT), Video demo | 32 commits, PR #2, #4 | 100% |
| **Lê Văn C** | Tìm hiểu & Xây dựng kịch bản Katalon | Bộ kịch bản Katalon (Recorder, DDT Excel), Video demo | 28 commits, PR #3, #5 | 100% |
| **Phạm Văn D** | Nghiên cứu ứng dụng AI, Biên soạn tài liệu & Lab | Template Prompt AI, Test Self-healing, Slide & Report | 25 commits, PR #6 | 100% |

- **Cam kết chính chủ:** Toàn bộ slide, video clip demo và mã nguồn kiểm thử đều do 100% các thành viên trong nhóm tự tìm hiểu, thực hiện và ghi hình trực tiếp trên máy cá nhân, không sao chép từ bất kỳ nguồn clip có sẵn nào trên mạng.
- **Ghi chú thuyết minh:**
  > "Nhóm cam kết tinh thần làm việc tập thể nghiêm túc, mọi thành viên đều nỗ lực tối đa và hoàn thành đúng 100% khối lượng công việc được giao."

---

#### Slide 27: Kết luận, Tài liệu tham khảo & Hỏi đáp (Q&A)
- **Thời gian dự kiến:** 0:30 (dành thời gian còn lại cho Thầy/Cô và lớp đặt câu hỏi)
- **Tiêu đề slide:** Kết luận, Tài liệu tham khảo & Q&A
- **Bố cục & Nội dung chính:**
  - **3 Thông điệp chính đọng lại:**
    1. Kiểm thử tự động là kỹ năng bắt buộc để bảo đảm chất lượng trong quy trình phát triển phần mềm hiện đại.
    2. Cypress xuất sắc cho lập trình viên web; Katalon Studio là giải pháp toàn diện cho QA doanh nghiệp.
    3. AI đang tái định hình tương lai của kiểm thử phần mềm thông qua tự sinh mã và tự sửa lỗi.
  - **Tài liệu tham khảo chính thống:**
    - Cypress Documentation: `docs.cypress.io`
    - Katalon Studio Academy: `academy.katalon.com`
    - Sách: *Agile Testing: A Practical Guide for Testers and Agile Teams* (Lisa Crispin).
  - **Mã QR tổng hợp tài nguyên:** Link Google Drive / GitHub chứa Slide, Video clip Full HD, Source code và File báo cáo chi tiết.
  - Lời cảm ơn chân thành đến Thầy/Cô và các bạn sinh viên.
- **Ghi chú thuyết minh:**
  > "Bài trình bày của nhóm chúng em đến đây là kết thúc. Chúng em xin chân thành cảm ơn Thầy/Cô và các bạn đã chú ý lắng nghe. Nhóm rất mong nhận được những câu hỏi và đóng góp quý báu từ Thầy/Cô và cả lớp."

---

# HƯỚNG DẪN KỸ THUẬT CHO BUỔI SEMINAR TRÊN LỚP

1. **Chuẩn bị file trình chiếu:**
   - Xuất file sang cả định dạng **PowerPoint (.pptx)** và **PDF (.pdf)** để dự phòng máy chiếu trường học không tương thích font.
   - Luôn sử dụng nền màu trắng (`#FFFFFF`) và chữ màu đen/xám đậm (`#111827`) để hiển thị sắc nét nhất dưới ánh sáng mạnh của giảng đường.

2. **Chuẩn bị Video Demo:**
   - Toàn bộ video demo đã quay cần được tải sẵn về máy tính cá nhân dưới định dạng MP4 độ phân giải Full HD (1080p), phòng trường hợp mạng internet tại giảng đường bị chập chờn khi mở link Youtube.
   - Thuyết minh trong clip cần rõ ràng, âm lượng vừa phải, không để tiếng ồn môi trường.

3. **Chuẩn bị Live Demo (Dự phòng):**
   - Khởi động sẵn ứng dụng web `eshop-sut` trên máy chủ `localhost`.
   - Mở sẵn cửa sổ Cypress Test Runner và Katalon Studio để sẵn sàng bấm chạy trực tiếp nếu Giảng viên yêu cầu kiểm tra tính chính chủ ngay tại chỗ.

