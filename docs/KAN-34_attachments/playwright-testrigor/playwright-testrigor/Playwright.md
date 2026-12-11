# BÁO CÁO NGHIÊN CỨU CÔNG CỤ KIỂM THỬ TỰ ĐỘNG: PLAYWRIGHT

## Giới thiệu

Playwright là một framework kiểm thử tự động mã nguồn mở hiện đại được phát triển và duy trì bởi Microsoft, chuyên biệt cho việc kiểm thử ứng dụng web từ đầu cuối (End-to-End). Công cụ hỗ trợ điều khiển tất cả các trình duyệt web hiện đại hàng đầu bao gồm Chromium (Google Chrome, Microsoft Edge), Firefox và WebKit (Apple Safari) thông qua một API duy nhất. Playwright cho phép kỹ sư tương tác trực tiếp ở cấp độ giao thức trình duyệt, hỗ trợ đa dạng các ngôn ngữ lập trình phổ biến như TypeScript, JavaScript, Python, C# (.NET) và Java. Framework được tích hợp sẵn các cơ chế tiên tiến như tự động chờ (Auto-waiting), cô lập môi trường thực thi (Browser Contexts) siêu nhanh và khả năng can thiệp tầng mạng sâu. Nhờ hiệu năng vượt bậc và tính ổn định cao, Playwright nhanh chóng trở thành tiêu chuẩn kiểm thử tự động thế hệ mới cho các ứng dụng web phức tạp.

Về nguồn gốc và độ thịnh hành, Playwright chính thức ra mắt vào đầu năm 2020 bởi nhóm kỹ sư nòng cốt từng phát triển Puppeteer tại Google trước khi chuyển sang làm việc tại Microsoft. [1] Dự án ra đời nhằm giải quyết triệt để sự cố "flaky test" (bài test chạy lúc được lúc không) của các công cụ truyền thống như Selenium khi đối mặt với các ứng dụng Single Page Application (SPA) và Progressive Web App (PWA). Tính đến nay, Playwright đã trở thành một trong hai framework kiểm thử web hàng đầu thế giới (cùng với Cypress), đạt hàng triệu lượt tải hàng tuần trên npm, sở hữu cộng đồng đóng góp sôi nổi trên GitHub với các bản cập nhật định kỳ hàng tháng từ Microsoft [5], và đang dần thay thế hoàn toàn Selenium ở các dự án phát triển mới. [6]

---

## Nguyên lý

Nguyên lý cốt lõi của Playwright được xây dựng nhằm mục tiêu tối đa hóa tốc độ thực thi, độ tin cậy và triệt tiêu hoàn toàn sự cố bất đồng bộ (flakiness) trong quá trình kiểm thử ứng dụng web. Thay vì dựa trên kiến trúc HTTP WebDriver trung gian của Selenium, Playwright sử dụng kiến trúc đa quy trình (multi-process architecture) và giao tiếp trực tiếp với tiến trình trình duyệt thông qua một kết nối WebSocket nhị phân duy nhất được duy trì liên tục trong suốt vòng đời của bài test. [11]

Cấu trúc kiến trúc của Playwright bao gồm các thành phần tương tác chặt chẽ với nhau:
1. **Playwright API**: Interface chính mà developers sử dụng để viết test bằng các ngôn ngữ được hỗ trợ.
2. **Browser Launcher**: Thành phần chịu trách nhiệm khởi động và quản lý vòng đời các phiên bản trình duyệt.
3. **Browser Contexts**: Môi trường cô lập tương tự như "incognito profile" trong trình duyệt, cho phép tạo hàng trăm ngữ cảnh kiểm thử độc lập chỉ trong vài mili-giây mà không tốn tài nguyên mở lại tiến trình trình duyệt.
4. **Pages**: Đại diện cho một tab trình duyệt bên trong Context, nơi diễn ra các thao tác tương tác giao diện và kiểm thử.
5. **CDP (Chrome DevTools Protocol)**: Giao thức mà Playwright sử dụng để giao tiếp trực tiếp với trình duyệt Chromium.
6. **WebSocket connections**: Được sử dụng để giao tiếp với Firefox và WebKit thông qua kết nối duy nhất, giúp các lệnh được gửi nhận tức thì hai chiều, giảm tối đa các điểm có thể gây lỗi mạng.

![Kiến trúc đa tiến trình của Playwright](screenshots/playwright_architecture.png)  
*Hình 2.1: Sơ đồ kiến trúc đa tiến trình (Multi-process Architecture) của Playwright*

![Mô hình kết nối WebSocket đơn nhất của Playwright](screenshots/image_5.png)  
*Hình 2.2: Cơ chế truyền thông trực tiếp qua một kết nối WebSocket duy nhất của Playwright*

![Mô hình kết nối HTTP WebDriver của Selenium](screenshots/selenium_http_model.png)  
*Hình 2.3: Mô hình giao tiếp HTTP WebDriver nhiều tầng của Selenium (dùng để đối chiếu kiến trúc)*

> [!NOTE]
> **Đối chiếu kiến trúc giữa Hình 2.2 và Hình 2.3:**  
> Trong khi **Selenium (Hình 2.3)** gửi từng thao tác thông qua các HTTP request riêng lẻ đến WebDriver Server trung gian rồi mới chuyển tiếp đến trình duyệt (tạo độ trễ lớn và dễ lỗi thời gian chờ), **Playwright (Hình 2.2)** duy trì kết nối WebSocket hai chiều liên tục, bắn lệnh trực tiếp xuống nhân trình duyệt và nhận sự kiện DOM đẩy ngược lên ngay tức khắc.

Quy trình hoạt động khi thực thi một bài test:
1. Khởi tạo một phiên bản trình duyệt mới (*browser instance*).
2. Tạo một *browser context* - môi trường cô lập tài nguyên (cookies, cache).
3. Tạo một trang mới (*page*) trong browser context.
4. Thực hiện các hành động test như điều hướng, click, nhập dữ liệu (kết hợp cơ chế Auto-waiting tự động chờ DOM sẵn sàng).
5. Kiểm tra kết quả thông qua các assertion.
6. Đóng page, browser context và browser để giải phóng tài nguyên.

---

## Chức năng

### 1. Các chức năng chính và chức năng phụ

Các chức năng của Playwright được gom nhóm và phân tích theo các nhóm trọng tâm sau:
- **Định vị phần tử linh hoạt (Resilient Locators)**: Định vị phần tử theo đúng trải nghiệm người dùng như `getByRole`, `getByText`, `getByLabel`, `getByTestId`. Đặc biệt, Playwright có khả năng tự động xuyên qua cấu trúc Shadow DOM và iFrames phức tạp mà không cần chuyển đổi context thủ công.
- **Đồng bộ hóa tự động (Auto-waiting)**: Tự động kiểm tra trạng thái phần tử trước khi thực hiện hành động (hiển thị, ổn định tọa độ, sẵn sàng nhận sự kiện), xóa bỏ hoàn toàn nhu cầu sử dụng `sleep()`.
- **Can thiệp tầng mạng (Network Interception & Mocking)**: Cho phép chặn bắt (intercept), sửa đổi HTTP headers/payload, và giả lập dữ liệu phản hồi (mocking API) mà không cần can thiệp mã nguồn backend.
- **Tối ưu hóa thực thi (Parallelism & Sharding)**: Hỗ trợ chạy song song mặc định theo worker và chia nhỏ bộ test (sharding) trên nhiều máy chủ CI/CD khác nhau.
- **Bộ công cụ gỡ lỗi tối tân (Debugging Tools)**: Cung cấp Playwright Inspector (chạy step-by-step), công cụ Codegen tự sinh mã khi người dùng thao tác trên web, và Trace Viewer lưu lại toàn bộ video, DOM snapshot, network log từng mili-giây.

#### Bảng tổng hợp tính năng, mô tả và lợi ích:

| Nhóm tính năng | Tính năng chi tiết | Mô tả hoạt động | Lợi ích thực tiễn |
| :--- | :--- | :--- | :--- |
| **Loại kiểm thử hỗ trợ** | E2E, Component, API, Visual, a11y | Hỗ trợ kiểm thử toàn diện từ giao diện, component độc lập đến REST API và độ tương phản trợ năng. | Bao phủ trọn vẹn các tầng kiểm thử phần mềm chỉ trong một framework duy nhất. |
| **Tìm kiếm & Tương tác Element** | User-facing Locators & Shadow DOM | Định vị theo Role, Label, Text, TestID (`getByRole`, `getByTestId`); tự động xuyên thấu Shadow DOM. | Kịch bản kiểm thử bền vững, không bị gãy khi lập trình viên thay đổi cấu trúc mã HTML bên dưới. |
| **Đồng bộ hóa** | Auto-waiting thông minh | Tự động kiểm tra điều kiện sẵn sàng (visible, stable, enabled) trước mỗi thao tác click, type. | Triệt tiêu hoàn toàn sự cố "flaky test", không bao giờ cần dùng hàm dừng chờ cứng `sleep()`. |
| **Hiệu năng & Quy mô** | Chạy song song & Sharding | Chạy song song đa luồng theo file/worker; chia việc cho nhiều máy CI/CD qua tham số `--shard`. | Rút ngắn thời gian chạy hồi quy (Regression Test) từ nhiều giờ xuống vài phút. |
| **Mạng & Dữ liệu** | Network Intercept & Storage State | Can thiệp, giả lập API response; lưu trữ và tái sử dụng trạng thái đăng nhập (Cookies, LocalStorage). | Kiểm thử giao diện độc lập với backend; đăng nhập một lần cho toàn bộ test suite. |
| **Công cụ hỗ trợ** | Codegen, Inspector, Trace Viewer | Ghi lại thao tác sinh code tự động; debug từng bước; tua lại lịch sử chạy test kèm DOM và network log. | Tăng tốc độ viết kịch bản kiểm thử gấp 3 lần và tìm nguyên nhân lỗi cực kỳ nhanh chóng. |

### 2. Các thành phần ứng dụng được kiểm thử

Playwright có khả năng kiểm thử toàn diện các thành phần:
- **DOM Elements**: Button, Form Inputs, Dropdown, Modals, Shadow DOM, iFrames. [7]
- **Network / API**: Intercept HTTP requests/responses, Mocking API, kiểm tra HTTP Status Code & Payload. [8]
- **Browser Storage**: Cookies, LocalStorage, SessionStorage, IndexedDB. [9]
- **Browser Events & Context**: New Tabs, Popups, Geo-location, Permissions, Console Logs, JavaScript Errors. [10]

**Phân tích điểm nổi trội và tác động của AI:**
- *Điểm nổi trội*: Playwright xử lý Shadow DOM và iFrames hoàn toàn tự động, vượt trội hơn hẳn so với Selenium vốn đòi hỏi chuyển đổi ngữ cảnh phức tạp. Khả năng can thiệp mạng sâu ở tầng protocol giúp giả lập các kịch bản lỗi 500 hoặc mạng chập chờn một cách chuẩn xác.
- *Thành phần được tác động bởi AI*: Trước đây, việc định vị các class động (ví dụ: `div.product-card[data-v-12a] button`) đòi hỏi tester phải inspect mã nguồn và viết query thủ công rất dễ vỡ. Với các tiện ích AI tích hợp hiện nay (như ZeroStep AI hay trợ lý LLM), tester chỉ cần truyền câu lệnh ý định, AI sẽ tự động phân tích cấu trúc DOM và sinh ra bộ định vị bền vững, giúp giảm thiểu đáng kể thời gian bảo trì kịch bản.

---

## Các quy trình kiểm thử

Dưới đây là các quy trình kiểm thử chính của Playwright được mô hình hóa bằng sơ đồ Mermaid:

### 1. End-to-End Testing (E2E)
Kiểm thử toàn bộ luồng tương tác thực tế từ giao diện trình duyệt đến máy chủ backend.

```mermaid
sequenceDiagram
    autonumber
    actor Tester as Kỹ sư QA
    participant PW as Playwright Runner
    participant Browser as Trình duyệt
    participant Backend as Máy chủ Backend

    Tester->>PW: Kích hoạt kịch bản kiểm thử E2E
    PW->>Browser: Khởi tạo Browser Context cô lập
    PW->>Browser: Điều hướng đến trang web mục tiêu
    Browser->>Backend: Gửi yêu cầu HTTP tải tài nguyên
    Backend-->>Browser: Trả về mã nguồn HTML, CSS và JavaScript
    PW->>Browser: Thao tác giao diện và điền dữ liệu
    PW->>Browser: Chờ DOM ổn định qua cơ chế Auto-waiting
    PW->>Browser: Thực hiện kiểm tra kết quả qua Assertions
    PW-->>Tester: Xuất báo cáo HTML kèm Trace và Video
```

### 2. Component Testing
Mount một component độc lập (React/Vue/Svelte) trực tiếp trên môi trường trình duyệt thật để kiểm thử logic và giao diện.

```mermaid
flowchart TD
    A["Bắt đầu kiểm thử Component"] --> B["Mount Component độc lập vào Test Harness"]
    B --> C["Truyền Props và Mock dữ liệu ban đầu"]
    C --> D["Render Component trên Browser Context thật"]
    D --> E["Mô phỏng tương tác: Click, Type, Hover"]
    E --> F{"Trạng thái Component cập nhật đúng?"}
    F -->|"Đúng"| G["Kiểm tra DOM hiển thị và Visual Snapshot"]
    F -->|"Sai"| H["Báo lỗi logic Component"]
    G --> I(["Component đạt chuẩn"])
    H --> J(["Bài test thất bại"])
```

### 3. API Testing
Kiểm thử trực tiếp các endpoint REST API mà không cần mở giao diện trình duyệt.

```mermaid
flowchart LR
    Step1["Kịch bản kiểm thử API"] -->|"Chuẩn bị Headers và Token"| Step2["Khởi tạo APIRequestContext"]
    Step2 -->|"Gửi Request GET, POST, PUT"| Step3{"Backend API Endpoint"}
    Step3 -->|"Phản hồi Payload và Status Code"| Step4["Kiểm tra Assertions"]
    Step4 -->|"Xác thực HTTP Status 200 hoặc 201"| Step5["Kiểm tra JSON Schema và Dữ liệu"]
    Step5 --> Step6(["Hoàn tất kiểm thử API"])
```

---

## Reporting

Playwright sở hữu khả năng báo cáo và chẩn đoán lỗi (debugging) hàng đầu trong các công cụ kiểm thử hiện đại:
- **Tích hợp sẵn đa dạng Reporters**: Hỗ trợ xuất báo cáo định dạng HTML Reporter, List, Dot, JSON, JUnit XML; dễ dàng kết nối với các hệ thống báo cáo bên thứ ba như Allure Report hay Monocart.
- **HTML Reporter trực quan**: Báo cáo HTML tự động tổng hợp danh sách test case (Pass, Fail, Flaky), phân loại theo trình duyệt, hiển thị thời gian chạy và đính kèm trực tiếp ảnh chụp màn hình lúc lỗi cũng như video quay phiên test.
- **Trace Viewer ("Cỗ máy thời gian gỡ lỗi")**: Công cụ độc quyền cho phép tua lại từng mili-giây của bài test, kiểm tra ảnh chụp DOM snapshot trước và sau mỗi hành động, theo dõi biểu đồ mạng (network waterfall), console logs và stack trace mã nguồn, giúp kỹ sư phát hiện nguyên nhân gốc rễ của lỗi cực kỳ nhanh chóng.
- **Playwright Inspector & VS Code Extension**: Hỗ trợ chạy debug từng dòng mã (step-by-step), đặt breakpoint và công cụ "Pick Locator" thử nghiệm bộ định vị trực tiếp trên màn hình trình duyệt.

---

## AI Supporting

Hiện nay Playwright đang tích hợp và mở rộng khả năng hỗ trợ của AI cho các tác vụ:
- **Studio AI / Codegen thông minh**: Công cụ ghi nhận thao tác của Playwright ứng dụng thuật toán suy luận để tự động lựa chọn các bộ định vị mang tính bền vững (ưu tiên role, label và test-id thay vì xpath cứng).
- **Giải thích nguyên nhân lỗi từ Trace Log**: Khi kết hợp với các trợ lý AI lập trình (như GitHub Copilot qua VS Code Extension), hệ thống có khả năng đọc tệp Trace và console log để phân tích nguyên nhân gây lỗi bài test và gợi ý đoạn code khắc phục.
- **Tích hợp thư viện AI bên thứ ba (ZeroStep AI, Playwright-AI)**: Cho phép viết kịch bản kết hợp ngôn ngữ tự nhiên, ví dụ `await ai('Click on the checkout button')`, trong đó mô hình LLM tự phân tích cây DOM để thực thi thao tác.

**Đánh giá sự chuyển dịch nhờ AI:**
- *Từ A (Mô hình thủ công)*: Kỹ sư phải tự viết toàn bộ selector, liên tục bảo trì khi DOM thay đổi, tốn nhiều thời gian đọc log để tìm nguyên nhân test fail.
- *Sang B (Mô hình AI hỗ trợ)*: AI hỗ trợ sinh mã khung, gợi ý locator tối ưu và giải thích nhanh lỗi thực thi.
- *Kỳ vọng và giới hạn*: AI đã giúp giảm đáng kể thời gian viết test ban đầu, tuy nhiên ở cấp độ kiểm thử chuyên sâu cho doanh nghiệp, việc kiểm soát trực tiếp bằng mã nguồn TypeScript/Python vẫn là yếu tố quyết định để đảm bảo tính xác định và ổn định của hệ thống CI/CD.

---

## Tổng kết

### Bảng tổng hợp các tiêu chí kỹ thuật của Playwright

| Tiêu chí | Nội dung chi tiết |
| :--- | :--- |
| **Nguyên lý hoạt động** | Giao tiếp trực tiếp qua kết nối WebSocket nhị phân duy nhất với Browser Process (CDP protocol); cơ chế Auto-waiting thông minh tự lắng nghe DOM; cô lập bằng Browser Contexts siêu nhẹ. |
| **Cài đặt (Độ phức tạp)** | Cài đặt nhanh chóng qua dòng lệnh `npm init playwright@latest`, tích hợp sẵn Test Runner và VS Code Extension; yêu cầu kiến thức lập trình cơ bản để cấu hình file dự án. |
| **Cộng đồng & Tài liệu** | Rất mạnh: Do Microsoft bảo trợ phát triển, tài liệu phong phú và chi tiết; cộng đồng mã nguồn mở lớn trên GitHub; cập nhật phiên bản định kỳ hàng tháng. |
| **Hỗ trợ dạng kiểm thử** | Đa dạng: End-to-End (E2E), Component Testing, API Testing, Visual Regression, Accessibility Testing, Network Interception. |
| **Hỗ trợ Hệ điều hành** | Toàn diện: Chạy mượt mà trên Windows, macOS, Linux; có sẵn Docker Images chính thức từ Microsoft. |
| **Ngôn ngữ lập trình** | Đa ngôn ngữ: TypeScript, JavaScript, Python, C# (.NET), Java. |
| **Chi phí sử dụng** | Miễn phí 100% (Mã nguồn mở Apache 2.0). |
| **Khả năng tích hợp AI** | Tích hợp ở bước sinh mã (Codegen), phân tích log/trace để giải thích lỗi, và mở rộng kịch bản qua thư viện LLM bên thứ ba (ZeroStep). |

### Nhận định tổng kết & Đối tượng phù hợp
- **Cấp độ QA phù hợp**: Playwright là giải pháp hàng đầu dành cho **Software Development Engineers in Test (SDET)**, **Developers**, và **kỹ sư QA có kỹ năng lập trình (Low-level tech)**. Công cụ mang lại sự linh hoạt tuyệt đối, tốc độ thực thi tối đa và khả năng kiểm soát sâu ở mọi tầng ứng dụng.
- **Điểm đột phá của AI**: Sự trợ giúp của AI giúp đội ngũ kỹ thuật giảm tải đáng kể thời gian viết mã kịch bản và gỡ lỗi, nâng cao hiệu suất làm việc mà vẫn giữ vững tính kỷ luật và chặt chẽ của mã nguồn kiểm thử.

---

## Cài đặt

### 1. Cài đặt với Node.js: [13]

- **Bước 1**: Mở terminal (hoặc terminal tích hợp trong VS Code: `Ctrl + ~`).
- **Bước 2**: Tạo một thư mục mới cho dự án và di chuyển vào đó:
  ```bash
  mkdir playwright-demo
  cd playwright-demo
  ```
- **Bước 3**: Khởi tạo dự án Playwright:
  ```bash
  npm init playwright@latest
  ```
- **Bước 4**: Trình cài đặt sẽ hỏi bạn các câu lựa chọn cấu hình:
  - a. *Choose between TypeScript or JavaScript*: Chọn **TypeScript**.
  - b. *Name of your test folder*: Mặc định là **tests** (nhấn Enter).
  - c. *Add a GitHub Actions workflow*: Chọn **true** hoặc **false** tùy nhu cầu.
  - d. *Install Playwright browsers*: Chọn **true** (để cài đặt các trình duyệt cần thiết: Chromium, Firefox, WebKit).

![Minh họa lựa chọn cấu hình khi khởi tạo Playwright](screenshots/image_1.png)  
*Hình 8.1: Giao diện dòng lệnh lựa chọn cấu hình khi khởi tạo dự án Playwright*

- **Bước 5**: Sau khi quá trình hoàn tất, Playwright và các trình duyệt liên quan sẽ được cài đặt. Cấu trúc thư mục cơ bản và file test mẫu (`tests/example.spec.ts`) sẽ tự động được tạo.

![Thông báo cài đặt hoàn tất Playwright](screenshots/image_2.png)  
*Hình 8.2: Màn hình thông báo hoàn tất cài đặt Playwright và các lệnh vận hành cơ bản*

- **Bước 6**: Nếu bạn bỏ qua bước cài đặt trình duyệt ở trên, hoặc muốn cài đặt lại/thêm trình duyệt, bạn có thể chạy:
  ```bash
  npx playwright install
  ```

### 2. Cài đặt với các ngôn ngữ khác:
- **Python: [14]**
  ```bash
  pip install pytest-playwright
  playwright install
  ```
- **.NET / C#: [15]**
  ```bash
  dotnet new nunit -n PlaywrightTests
  cd PlaywrightTests
  dotnet add package Microsoft.Playwright.NUnit
  dotnet build
  pwsh bin/Debug/netX/playwright.ps1 install
  ```
- **Java: [16]**
  Thêm dependency vào file `pom.xml`:
  ```xml
  <dependency>
    <groupId>com.microsoft.playwright</groupId>
    <artifactId>playwright</artifactId>
    <version>1.48.0</version>
  </dependency>
  ```
