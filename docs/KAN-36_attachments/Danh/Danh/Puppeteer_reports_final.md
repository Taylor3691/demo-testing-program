# BÁO CÁO NGHIÊN CỨU CÔNG CỤ KIỂM THỬ PUPPETEER

# 1. GIỚI THIỆU

Puppeteer là thư viện JavaScript cung cấp API cấp cao để điều khiển Chrome hoặc Firefox thông qua Chrome DevTools Protocol (CDP) hoặc WebDriver BiDi [[3]](#ref-3). Công cụ chạy trình duyệt ở chế độ Headless theo mặc định nhưng cũng có thể chạy Headful để người kiểm thử quan sát trực tiếp. Puppeteer có thể mở trang, tìm phần tử, nhấp chuột, nhập dữ liệu, điều hướng và mô phỏng các tương tác bàn phím, chuột hoặc cảm ứng. Ngoài thao tác UI, công cụ còn quan sát request/response, console, lỗi JavaScript, cookie và trạng thái của trình duyệt. Những khả năng này giúp Puppeteer phù hợp với browser automation, UI testing, kiểm thử tích hợp qua trình duyệt và End-to-End Testing. Puppeteer cũng hỗ trợ chụp screenshot, tạo PDF, thu thập timeline trace và crawl nội dung của ứng dụng web [[3]](#ref-3). Tuy nhiên, Puppeteer là browser automation library chứ không phải test framework hoàn chỉnh; test runner, assertion và reporter thường phải được bổ sung từ bên ngoài [[4]](#ref-4). Vì vậy, giá trị cốt lõi của Puppeteer nằm ở khả năng điều khiển và quan sát browser thật một cách trực tiếp, linh hoạt và có thể lập trình.

Năm 2017, Google đưa Headless Mode vào Chrome 59, tạo điều kiện để Chrome chạy trong môi trường tự động mà không cần giao diện hiển thị [[2]](#ref-2). Trong bối cảnh đó, Puppeteer được phát triển để đơn giản hóa việc sử dụng năng lực tự động hóa của Chrome thông qua API JavaScript cấp cao; dự án hiện do Chrome Browser Automation team duy trì [[4]](#ref-4). Tính đến ngày 29/10/2026, phiên bản mới nhất là Puppeteer 25.16.0, phát hành ngày 22/10/2026 [[5]](#ref-5), hỗ trợ Chrome for Testing 156.0.8078.47 và Firefox 158.0.1 [[6]](#ref-6). Gói `puppeteer` vẫn có lượng tải xuống lớn trên npm, cho thấy công cụ tiếp tục được sử dụng đáng kể trong hệ sinh thái JavaScript [[7]](#ref-7).

# 2. NGUYÊN LÝ HOẠT ĐỘNG

## Ý tưởng chính của kiến trúc Puppeteer

Puppeteer được xây dựng để điều khiển Chrome và Firefox bằng API JavaScript cấp cao, giúp người dùng không phải làm việc trực tiếp với giao thức tự động hóa cấp thấp. Kiến trúc này tối ưu sự đơn giản, tốc độ và tính linh hoạt khi tự động hóa browser. Puppeteer chạy ngoài tiến trình browser và gửi lệnh qua CDP hoặc WebDriver BiDi [[3]](#ref-3)[[4]](#ref-4).

## Luồng hoạt động tổng quan

Test Script cung cấp dữ liệu và kết quả mong đợi, sau đó gọi Puppeteer API. API chuyển lệnh qua Automation Protocol: Chrome dùng CDP mặc định, còn Firefox dùng WebDriver BiDi mặc định. Browser thực thi lệnh trong một BrowserContext có cookie và storage riêng. Test thao tác với Page hoặc Frame để quan sát DOM/UI, điều hướng/network và thông tin console/error/trace. Các dữ liệu thu được tạo thành Actual Result, rồi được assertion trong test hoặc thư viện bên ngoài so sánh với kết quả mong đợi để kết luận PASS hoặc FAIL [[4]](#ref-4).

```mermaid
flowchart LR
    A[Test Script<br/>Data + Expected] --> B[Puppeteer API]
    B --> C{Automation Protocol}
    C -->|Chrome| D[CDP]
    C -->|Firefox| E[WebDriver BiDi]
    D --> F[Browser]
    E --> F
    F --> G[BrowserContext<br/>Cookie + Storage]
    G --> H[Page / Frame]
    H --> I[DOM và UI]
    H --> J[Navigation và Network]
    H --> K[Console / Error / Trace]
    I --> L[Actual Result]
    J --> L
    K --> L
    L --> M[Assertion<br/>PASS / FAIL]
```

*Hình 1. Kiến trúc tổng quan và luồng tương tác giữa các thành phần của Puppeteer.*

Các thành phần trong kiến trúc có những chức năng sau:

- **Test Script:** chứa mã tự động hóa, dữ liệu đầu vào và kết quả mong đợi.
- **Puppeteer API:** cung cấp các lệnh JavaScript cấp cao để khởi chạy browser, mở trang và thực hiện thao tác.
- **Automation Protocol:** chọn giao thức phù hợp để chuyển lệnh từ Puppeteer API đến browser.
- **CDP:** là giao thức mặc định để Puppeteer điều khiển Chrome.
- **WebDriver BiDi:** là giao thức mặc định để Puppeteer điều khiển Firefox [[4]](#ref-4).
- **Browser:** nhận lệnh từ giao thức và thực thi trang web ở chế độ Headless hoặc Headful.
- **BrowserContext:** tạo phiên độc lập, không dùng chung cookie và local storage với context khác [[10]](#ref-10).
- **Page/Frame:** đại diện cho tab, document chính hoặc iframe mà test cần thao tác [[12]](#ref-12).
- **DOM và UI:** cung cấp phần tử và trạng thái giao diện để test đọc hoặc tương tác.
- **Navigation và Network:** cung cấp URL, hoạt động điều hướng, request và response của trang.
- **Console/Error/Trace:** cung cấp log, lỗi và dữ liệu trace để theo dõi hoặc tìm nguyên nhân lỗi [[11]](#ref-11)[[15]](#ref-15).
- **Actual Result:** tập hợp trạng thái và dữ liệu thực tế thu được sau khi browser thực thi.
- **Assertion — PASS/FAIL:** so sánh Actual Result với kết quả mong đợi và kết luận test đạt hay không.

## Ví dụ về thực hiện kiểm thử chức năng đăng nhập

- **Test Script:** khai báo tài khoản, các bước đăng nhập và kết quả mong đợi là trang Dashboard xuất hiện.
- **Puppeteer API:** khởi chạy browser, mở Page, truy cập trang đăng nhập, nhập tài khoản và nhấn nút đăng nhập.
- **Automation Protocol:** chọn giao thức tương ứng với browser được cấu hình.
- **CDP/WebDriver BiDi:** dùng CDP nếu chạy Chrome hoặc WebDriver BiDi nếu chạy Firefox để chuyển lệnh đến browser.
- **Browser:** thực hiện các thao tác đăng nhập trên trang web.
- **BrowserContext:** lưu cookie và storage của phiên đăng nhập, tách biệt với các context khác.
- **Page/Frame:** đại diện cho trang đăng nhập và vùng document mà test đang thao tác.
- **DOM và UI:** phản ánh giá trị trong form, thông báo đăng nhập và nội dung Dashboard.
- **Navigation và Network:** ghi nhận request đăng nhập, response và việc chuyển trang đến Dashboard.
- **Console/Error/Trace:** cung cấp log, lỗi hoặc trace nếu cần phân tích quá trình chạy.
- **Actual Result:** tổng hợp URL, nội dung Dashboard, response và lỗi thực tế thu được.
- **Assertion — PASS/FAIL:** trả về PASS nếu kết quả đúng mong đợi; ngược lại trả về FAIL.

# 3. CHỨC NĂNG

## 3.1. Các chức năng chính

**Tự động hóa giao diện và luồng người dùng.** Puppeteer mô phỏng click, fill, hover, scroll, keyboard và touch trên browser thật. Locator là lớp tương tác được khuyến nghị vì vừa mô tả cách tìm element vừa tự chờ element ở trạng thái phù hợp trước action [[8]](#ref-8). Chức năng này là nền tảng của UI Functional Testing và E2E Testing, vì test có thể đi qua toàn bộ luồng đăng nhập, tìm kiếm, đặt hàng hoặc thanh toán.

**Quan sát và can thiệp network.** Puppeteer có thể theo dõi request/response, kiểm tra method, URL, payload và status. Khi bật request interception, script có thể `continue`, `respond` hoặc `abort` request [[9]](#ref-9). Nhờ vậy, người kiểm thử chủ động tạo response giả, lỗi 500, tài nguyên bị chặn hoặc dữ liệu biên mà không cần chờ hệ thống thật phát sinh lỗi.

**Quản lý browser và trạng thái phiên.** Công cụ khởi chạy hoặc kết nối tới browser, tạo Page, Frame và BrowserContext. Mỗi BrowserContext có cookie và local storage riêng, phù hợp để kiểm thử nhiều người dùng hoặc chạy các tình huống độc lập trong cùng browser process [[10]](#ref-10). Viewport, permission, dialog, popup và tab mới cũng có thể được kiểm soát ở cấp browser.

**Đồng bộ hóa với giao diện động.** Locator tự chờ element hiện diện và đạt precondition cần thiết. Với điều kiện nghiệp vụ, test có thể dùng `waitForResponse`, `waitForFunction`, `waitForNavigation` hoặc chờ trạng thái DOM thay đổi. Cơ chế này giúp tránh delay cố định và giảm race condition, nhưng người viết test vẫn phải xác định đúng tín hiệu hoàn thành của nghiệp vụ.

## 3.2. Các chức năng hỗ trợ

**Debugging và thu thập bằng chứng.** Puppeteer hỗ trợ Headful, `slowMo`, DevTools, console event, page error, screenshot và tracing [[14]](#ref-14) [[15]](#ref-15) [[16]](#ref-16). Các dữ liệu này giúp phân biệt lỗi sản phẩm, lỗi test script và lỗi môi trường thay vì chỉ nhìn thấy một assertion thất bại.

## 3.3. Bảng tổng hợp chức năng

| Tính năng | Mô tả | Lợi ích |
|---|---|---|
| UI automation | Tìm và thao tác element bằng Locator, mouse, keyboard, touch | Mô phỏng hành vi người dùng và kiểm tra chức năng giao diện. |
| E2E flow | Kết hợp UI, navigation, network và browser state | Phát hiện lỗi tích hợp xuyên nhiều lớp của hệ thống. |
| Network interception | Theo dõi, sửa, mock hoặc hủy request [[9]](#ref-9) | Chủ động tái tạo nhánh lỗi và dữ liệu khó chuẩn bị. |
| Session isolation | Tách cookie/storage bằng BrowserContext [[10]](#ref-10) | Giảm test ảnh hưởng lẫn nhau và mô phỏng nhiều người dùng. |
| Auto-wait | Locator chờ element sẵn sàng [[8]](#ref-8) | Giảm flaky test do giao diện tải không đồng bộ. |
| Diagnostics | Console, page error, screenshot, trace | Cung cấp bằng chứng để phân tích nguyên nhân test fail. |
| Chrome Extension testing | Load và kiểm thử extension, popup, service worker [[17]](#ref-17) | Mở rộng kiểm thử ngoài web page thông thường. |
| Screenshot | Xuất hình ảnh | Hỗ trợ report, lưu bằng chứng và browser automation. |

# 4. CÁC THÀNH PHẦN ĐƯỢC KIỂM THỬ

Các thành phần Puppeteer có thể kiểm thử gồm:

- **UI/DOM:** text, thuộc tính, class, trạng thái visible/enabled và cấu trúc DOM.
- **Form và dữ liệu nhập:** input, select, upload file, validation, submit và thông báo lỗi.
- **Điều hướng:** URL, redirect, back/forward, popup, tab mới và luồng nhiều trang.
- **Network:** request, response, payload, status, lỗi mạng và dữ liệu mock.
- **Browser state:** cookie, local storage, permission, viewport, dialog và session.
- **Frame và Shadow DOM:** iframe, web component và element trong open Shadow DOM.
- **Accessibility tree:** dùng `page.accessibility.snapshot()` để lấy cây accessibility và kiểm tra role, accessible name, trạng thái focus cùng quan hệ giữa các node [[13]](#ref-13).
- **Hiệu năng và lỗi:** timeline trace, console error, page error và request thất bại.

**Nhóm mạnh nhất — UI/DOM, form và luồng E2E.** Locator hỗ trợ CSS, text, XPath, ARIA và open Shadow DOM, đồng thời tự chờ precondition trước khi click hoặc fill [[8]](#ref-8). Puppeteer vì vậy phù hợp với giao diện động, form nhiều bước và luồng người dùng cần browser thật. Test có thể kiểm tra đồng thời nút có thao tác được, request có đúng dữ liệu và trang có chuyển tới trạng thái mong đợi hay không.

**Nhóm nổi bật — network và browser state.** Request interception cho phép chủ động mock response hoặc tạo lỗi, trong khi BrowserContext cô lập session [[9]](#ref-9) [[10]](#ref-10). Sự kết hợp này giúp tạo các tình huống khó như người dùng hết phiên, API trả 500, dữ liệu trống hoặc hai tài khoản hoạt động song song. Đây là giá trị vượt ra ngoài việc chỉ “click và đọc text”.

**Accessibility tree và axe-core.** Puppeteer trực tiếp chụp trạng thái hiện tại của accessibility tree dưới dạng các AXNode, qua đó có thể kiểm tra những thuộc tính như role, name, description, value, focus và cấu trúc node [[13]](#ref-13). Khả năng này phù hợp với các assertion accessibility cụ thể nhưng không tự quét toàn bộ quy tắc WCAG. Khi cần kiểm tra tự động rộng hơn, có thể kết hợp gói ngoài `@axe-core/puppeteer`; gói này nhận `Page` hoặc `Frame`, đưa axe-core vào trang và trả về kết quả phân tích [[19]](#ref-19).

# 5. CÁC QUY TRÌNH KIỂM THỬ

## 5.1. UI Functional Testing

- **Mục tiêu:** kiểm tra thao tác người dùng và phản hồi của giao diện trong browser thật.
- **Ví dụ:** nhập thông tin đăng nhập, nhấn nút submit và xác minh thông báo hoặc trang đích.

```mermaid
flowchart LR
    A[Test case + dữ liệu] --> B[Mở Page]
    B --> C[Tìm element bằng Locator]
    C --> D[Auto-wait precondition]
    D --> E[Click / Fill / Hover]
    E --> F[Đọc DOM và trạng thái]
    F --> G{Khớp expected?}
    G -->|Có| H[PASS]
    G -->|Không| I[FAIL + Screenshot]
```

*Hình 2. Quy trình UI Functional Testing bằng Puppeteer.*

| Stage | Dữ liệu nhận vào | Cơ chế/API Puppeteer | Kết quả đầu ra |
|---|---|---|---|
| Test case + dữ liệu | Kịch bản, dữ liệu và expected result | Khai báo trong test script | Kịch bản kiểm thử hoàn chỉnh |
| Mở Page | URL và cấu hình browser | `browser.newPage()`, `page.goto()` | Trang được mở trong browser |
| Tìm element bằng Locator | Selector hoặc điều kiện tìm kiếm | `page.locator()` hoặc `frame.locator()` | Locator đại diện cho element |
| Auto-wait precondition | Locator và action cần thực hiện | Chờ element hiện diện, visible, enabled, trong viewport và ổn định | Element sẵn sàng hoặc timeout |
| Click / Fill / Hover | Locator và dữ liệu thao tác | `.click()`, `.fill()`, `.hover()` | Thao tác được thực hiện |
| Đọc DOM và trạng thái | DOM sau thao tác | Locator, `page.$eval()` hoặc `page.evaluate()` | Actual result |
| Khớp expected? | Actual result và expected result | Assertion trong test script/test runner | Xác định kết quả khớp hay không |
| PASS | Assertion đạt | Test runner tổng hợp | Test đạt |
| FAIL + Screenshot | Assertion lỗi hoặc timeout | `page.screenshot()` và test runner | Test lỗi kèm bằng chứng |

## 5.2. End-to-End Testing

- **Mục tiêu:** kiểm tra một hành trình hoàn chỉnh từ browser đến backend và dịch vụ tích hợp.
- **Ví dụ:** đăng nhập, truy cập Dashboard và xác minh URL, UI cùng request liên quan.

```mermaid
flowchart LR
    A[Tạo BrowserContext] --> B[Truy cập ứng dụng]
    B --> C[Thực hiện luồng người dùng]
    C --> D[UI gửi request]
    D --> E[Backend / bên thứ ba]
    E --> F[Response và UI thay đổi]
    F --> G[Kiểm tra URL + UI + Network]
    G --> H[PASS / FAIL]
```

*Hình 3. Quy trình E2E kiểm tra xuyên suốt từ browser tới backend và tích hợp ngoài.*

| Stage | Dữ liệu nhận vào | Cơ chế/API Puppeteer | Kết quả đầu ra |
|---|---|---|---|
| Tạo BrowserContext | Browser và cấu hình phiên | `browser.createBrowserContext()` | Phiên độc lập về cookie và local storage |
| Truy cập ứng dụng | Context và URL | `context.newPage()`, `page.goto()` | Ứng dụng được mở |
| Thực hiện luồng người dùng | Selector và dữ liệu thao tác | Locator, mouse, keyboard và navigation API | Các bước người dùng được thực hiện |
| UI gửi request | Hành động làm phát sinh request | Theo dõi `request`/`response` event | Request được gửi từ ứng dụng |
| Backend / bên thứ ba | Request từ UI | Hệ thống xử lý nghiệp vụ hoặc tích hợp ngoài | Response được tạo |
| Response và UI thay đổi | Response từ backend | Puppeteer quan sát DOM, URL và network | Trạng thái ứng dụng thực tế |
| Kiểm tra URL + UI + Network | Actual result và expected result | API Page/Locator kết hợp assertion | Kết quả kiểm tra từng tiêu chí |
| PASS / FAIL | Kết quả assertion | Test runner tổng hợp | Trạng thái cuối của E2E test |

## 5.3. Network/Integration Testing qua browser

- **Mục tiêu:** theo dõi hoặc kiểm soát request/response của ứng dụng để kiểm tra các tình huống tích hợp.
- **Ví dụ:** chặn request lấy danh sách sản phẩm, trả lỗi giả lập và xác minh trạng thái lỗi trên UI.

```mermaid
flowchart LR
    A[Bật request interception] --> B[Đăng ký rule]
    B --> C{Request phù hợp?}
    C -->|Không| D[Continue]
    C -->|Có| E[Respond / Abort / Modify]
    D --> F[Ứng dụng xử lý]
    E --> F
    F --> G[Kiểm tra UI + response]
```

*Hình 4. Quy trình kiểm thử tích hợp bằng cách can thiệp request/response.*

| Stage | Dữ liệu nhận vào | Cơ chế/API Puppeteer | Kết quả đầu ra |
|---|---|---|---|
| Bật request interception | Page cần theo dõi network | `page.setRequestInterception(true)` | Mọi request chờ handler xử lý |
| Đăng ký rule | Điều kiện URL, method hoặc resource type | `page.on('request', handler)` | Interception rule sẵn sàng |
| Request phù hợp? | Request và điều kiện rule | Kiểm tra URL/method và trạng thái xử lý | Chọn cách xử lý request |
| Continue | Request không cần can thiệp | `request.continue()` | Request tiếp tục đến server |
| Respond / Abort / Modify | Request cần giả lập hoặc thay đổi | `request.respond()`, `request.abort()` hoặc `request.continue(overrides)` | Request/response được kiểm soát |
| Ứng dụng xử lý | Response thật hoặc giả lập | Browser cập nhật trạng thái ứng dụng | UI hoặc state mới |
| Kiểm tra UI + response | DOM, response và expected result | Page/Locator, network event và assertion | Kết quả integration test |

## 5.4. Accessibility Testing

- **Mục tiêu:** kiểm tra Accessibility Tree và bổ sung quét accessibility bằng axe-core khi cần.
- **Ví dụ:** kiểm tra accessible name của form đăng nhập, sau đó chạy `@axe-core/puppeteer` để tìm violation.

Puppeteer có thể dùng `page.accessibility.snapshot()` để lấy accessibility tree và kiểm tra trực tiếp role, accessible name, focus hoặc trạng thái của node. Đây là dữ liệu do Puppeteer cung cấp nhưng không phải bộ quét WCAG hoàn chỉnh. Gói bổ sung `@axe-core/puppeteer` tích hợp axe-core với `Page` hoặc `Frame`, tự đưa bộ máy phân tích vào trang và trả về các vi phạm phát hiện được. Kết quả tự động vẫn cần được kết hợp với assertion cụ thể và đánh giá thủ công [[13]](#ref-13)[[19]](#ref-19).

```mermaid
flowchart LR
    A[Mở trang] --> B[Chọn element bằng ARIA]
    B --> C[Lấy accessibility snapshot]
    C --> D[Kiểm tra name / role / focus]
    D --> E[Chạy axe-core nếu cần]
    E --> F[Đánh giá vi phạm và kiểm tra thủ công]
```

*Hình 5. Quy trình kiểm thử accessibility với Puppeteer và công cụ bổ sung.*

| Stage | Dữ liệu nhận vào | Cơ chế/API Puppeteer | Kết quả đầu ra |
|---|---|---|---|
| Mở trang | URL và cấu hình browser | `page.goto()` | Giao diện được render |
| Chọn element bằng ARIA | Accessible name, role hoặc selector | ARIA selector/Locator | Element cần kiểm tra |
| Lấy accessibility snapshot | Trạng thái accessibility hiện tại | `page.accessibility.snapshot()` | Accessibility Tree dạng AXNode |
| Kiểm tra name / role / focus | AXNode và expected result | Đọc thuộc tính và assertion trong test | Kết quả kiểm tra cụ thể |
| Chạy axe-core nếu cần | `Page`/`Frame` và phạm vi scan | `@axe-core/puppeteer` phân tích giao diện | Danh sách violation tự động |
| Đánh giá vi phạm và kiểm tra thủ công | Snapshot, violations và giao diện thực tế | Tổng hợp assertion, axe-core và đánh giá thủ công | Kết luận accessibility đầy đủ hơn |

## 5.5. Performance Diagnostics

- **Mục tiêu:** thu thập trace để xác định vấn đề về request, long task hoặc render.
- **Ví dụ:** ghi trace khi mở Dashboard và tìm request hoặc long task làm trang phản hồi chậm.

```mermaid
flowchart LR
    A[Khởi động tracing] --> B[Thực hiện luồng cần đo]
    B --> C[Dừng tracing]
    C --> D[Lưu trace]
    D --> E[Phân tích request / long task / render]
    E --> F[Kết luận điểm nghẽn]
```

*Hình 6. Quy trình thu thập trace để chẩn đoán hiệu năng; đây không phải load testing.*

| Stage | Dữ liệu nhận vào | Cơ chế/API Puppeteer | Kết quả đầu ra |
|---|---|---|---|
| Khởi động tracing | Page và cấu hình trace | `page.tracing.start()` | Phiên ghi trace bắt đầu |
| Thực hiện luồng cần đo | URL và hành động cần phân tích | Navigation và Page/Locator API | Dữ liệu hoạt động được ghi nhận |
| Dừng tracing | Phiên trace đang chạy | `page.tracing.stop()` | Quá trình ghi kết thúc |
| Lưu trace | Dữ liệu trace và đường dẫn file | Tùy chọn `path` của tracing | File trace được tạo |
| Phân tích request / long task / render | File trace | Chrome DevTools hoặc timeline viewer | Dấu hiệu gây chậm được xác định |
| Kết luận điểm nghẽn | Kết quả phân tích | Tổng hợp request, task và render | Nhận định về nguyên nhân hiệu năng |

## 5.6. Chrome Extension Testing

- **Mục tiêu:** kiểm tra UI và hành vi của Chrome Extension trong browser thật.
- **Ví dụ:** mở popup, bật một tùy chọn và xác minh content script hoặc service worker phản hồi đúng.

```mermaid
flowchart LR
    A[Chuẩn bị extension] --> B[Launch với enableExtensions]
    B --> C[Mở popup / options / page]
    C --> D[Tương tác content script hoặc service worker]
    D --> E[Kiểm tra UI và hành vi]
    E --> F[PASS / FAIL]
```

*Hình 7. Quy trình kiểm thử Chrome Extension bằng Puppeteer [[17]](#ref-17).*

| Stage | Dữ liệu nhận vào | Cơ chế/API Puppeteer | Kết quả đầu ra |
|---|---|---|---|
| Chuẩn bị extension | Mã nguồn extension và manifest | Xác định đường dẫn extension | Extension sẵn sàng được load |
| Launch với enableExtensions | Đường dẫn extension và launch options | `puppeteer.launch({ enableExtensions: [...] })` | Browser khởi chạy cùng extension |
| Mở popup / options / page | Extension target hoặc URL | `browser.waitForTarget()`, `target.asPage()` | Trang extension cần kiểm tra |
| Tương tác content script hoặc service worker | Page, worker và dữ liệu thao tác | Locator/Page API hoặc `worker.evaluate()` | Hành vi extension được kích hoạt |
| Kiểm tra UI và hành vi | Trạng thái UI, worker và expected result | Đọc DOM/state và thực hiện assertion | Kết quả kiểm tra extension |
| PASS / FAIL | Kết quả assertion | Test runner tổng hợp | Trạng thái cuối của test |

# 6. REPORTING VÀ DEBUGGING

Puppeteer không có HTML reporter, dashboard hay lịch sử run tích hợp trong core [[4]](#ref-4). Công cụ tạo dữ liệu đầu vào cho báo cáo gồm screenshot, console message, page error, request/response và trace. Test runner như Jest, Mocha hoặc Node test runner chịu trách nhiệm tổ chức test suite, tính PASS/FAIL và xuất JUnit/HTML nếu được cấu hình thêm. Khi debug cục bộ, có thể chạy Headful, bật `slowMo`, mở DevTools hoặc dùng Node debugger [[16]](#ref-16). Khi chạy CI, script nên tự động lưu artifact tại thời điểm lỗi và gắn chúng vào job/report để người đọc không phải tái chạy test mới biết trạng thái màn hình.

![Sơ đồ quyết định PASS/FAIL và thu thập bằng chứng](images/Puppeteer_QuyTrinh_GiaiDoan3.svg)

*Hình 8. Quyết định PASS/FAIL, phân tích lỗi và thu thập bằng chứng sau khi thực thi test.*

| Dữ liệu báo cáo | Cách thu thập | Giá trị khi phân tích |
|---|---|---|
| PASS/FAIL | Assertion library hoặc test runner | Cho biết tiêu chí nào đạt hoặc không đạt. |
| Screenshot | `page.screenshot()` [[14]](#ref-14) | Ghi lại trạng thái màn hình tại thời điểm lỗi. |
| Console/Page error | Page event [[11]](#ref-11) | Phát hiện lỗi JavaScript hoặc thông báo phía client. |
| Network | Request/response event | Xác định endpoint, status hoặc payload gây lỗi. |
| Trace | Tracing API [[15]](#ref-15) | Phân tích trình tự theo thời gian và dấu hiệu hiệu năng. |
| Log test | Test runner/CI | Liên kết bước test, stack trace và môi trường chạy. |

```mermaid
flowchart LR
    A[Chạy test] --> B{Assertion}
    B -->|PASS| C[Ghi kết quả]
    B -->|FAIL| D[Chụp screenshot]
    D --> E[Thu console + network + trace]
    E --> F[Phân loại: product / test / environment]
    C --> G[Test runner / CI report]
    F --> G
```

*Hình 9. Luồng tạo dữ liệu báo cáo và hỗ trợ debugging.*

# 7. AI SUPPORTING

Puppeteer hiện không có Studio AI, AI failure explanation, AI summary hoặc Cloud MCP native trong core; tài liệu chính thức không liệt kê AI như một tính năng tích hợp [[3]](#ref-3) [[4]](#ref-4). Vì vậy, AI chỉ tham gia khi nhóm dự án chủ động kết nối mô hình hoặc dịch vụ bên ngoài với test code và artifact của Puppeteer.

AI bên ngoài có thể đề xuất selector, Page Object, test data và trường hợp biên hoặc tóm tắt console/network log. Puppeteer vẫn chịu trách nhiệm thực thi các thao tác xác định trên browser; kết quả do AI đề xuất cần được kiểm tra về độ ổn định, hallucination và nguy cơ lộ dữ liệu nhạy cảm.

| Công việc | Trước khi dùng AI | Khi kết hợp AI bên ngoài | Giới hạn |
|---|---|---|---|
| Sinh test | Viết kịch bản và code thủ công | Gợi ý test case hoặc skeleton Puppeteer từ requirement | Có thể sinh API/selector không tồn tại; cần review và chạy xác minh. |
| Tìm selector | Đọc DOM và chọn CSS/XPath thủ công | Đề xuất `data-testid`, ARIA hoặc Locator từ HTML | Selector có thể không ổn định khi UI thay đổi. |
| Sinh dữ liệu | Tự liệt kê happy path và boundary case | Mở rộng dữ liệu biên, negative case và tổ hợp đầu vào | Không tự biết ràng buộc nghiệp vụ nếu thiếu context. |
| Phân tích lỗi | Đọc log, screenshot, network và trace riêng lẻ | Tóm tắt artifact và gợi ý nguyên nhân khả dĩ | Có nguy cơ hallucination và lộ dữ liệu nhạy cảm. |
| Browser agent | Viết trước mọi bước điều khiển | AI lập kế hoạch, Puppeteer thực thi action cụ thể | Hành vi khó dự đoán hơn test xác định; cần giới hạn quyền và assertion. |

Sự thay đổi tích cực là AI giảm thời gian khởi tạo test, mở rộng ý tưởng test case và hỗ trợ triage lượng log lớn. Sự thay đổi tiêu cực là test dễ chứa selector yếu, assertion hời hợt hoặc kết luận không có bằng chứng nếu nhóm tin hoàn toàn vào mô hình. AI đạt kỳ vọng tốt nhất ở vai trò trợ lý đề xuất và tóm tắt; quyết định PASS/FAIL vẫn phải dựa trên assertion xác định và dữ liệu thực do Puppeteer thu thập.

# 8. TỔNG KẾT

| Tiêu chí | Đánh giá Puppeteer |
|---|---|
| **Nguyên lý hoạt động** | Test script → Puppeteer API → CDP/WebDriver BiDi → browser → actual result → assertion. |
| **Cài đặt** | Khá đơn giản qua npm; gói `puppeteer` tự tải Chrome for Testing tương thích nhưng dung lượng browser tương đối lớn [[1]](#ref-1). |
| **Cộng đồng và tài liệu** | Dự án do Chrome Browser Automation team duy trì, tài liệu API/guides đầy đủ và gói npm có lượng tải lớn [[4]](#ref-4) [[7]](#ref-7). |
| **Các dạng kiểm thử** | Mạnh ở UI, E2E và integration qua browser; hỗ trợ performance diagnostics, accessibility và extension; Component/API testing không phải core. |
| **Hệ điều hành** | Windows, macOS và các bản Linux đáp ứng yêu cầu của Chrome/Firefox [[18]](#ref-18). |
| **Browser** | Chrome và Firefox [[6]](#ref-6). |
| **Ngôn ngữ lập trình** | JavaScript/TypeScript trên Node.js. |
| **Chi phí** | Core là mã nguồn mở, giấy phép Apache-2.0; chi phí chủ yếu nằm ở hạ tầng CI, bảo trì test và công cụ bổ sung [[7]](#ref-7). |
| **Reporting** | Có artifact/event mạnh nhưng không có reporter hoặc dashboard hoàn chỉnh trong core. |
| **Khả năng tích hợp AI** | Không có AI native; có thể dùng AI ngoài ở bước sinh test, chọn selector, tạo dữ liệu và phân tích artifact. |

**Kết luận:** Puppeteer phù hợp khi dự án JavaScript/TypeScript cần điều khiển Chrome hoặc Firefox ở mức sâu, đặc biệt với UI, network, browser state và các tác vụ automation tùy biến. Điểm mạnh của công cụ là API trực tiếp, khả năng quan sát nhiều lớp và quyền can thiệp network. Điểm hạn chế là phải tự ghép test runner, assertion, reporting và các công cụ chuyên biệt nếu cần Component Testing, API Testing hoặc Accessibility Testing toàn diện. Vì vậy, Puppeteer là nền tảng browser automation mạnh, nhưng chất lượng hệ thống kiểm thử cuối cùng phụ thuộc đáng kể vào kiến trúc test mà nhóm xây dựng xung quanh nó.

# 9. CÀI ĐẶT

## Bước 1: Kiểm tra Node.js và npm

Mở PowerShell hoặc Terminal:

```powershell
node -v
npm -v
```

![Kết quả kiểm tra phiên bản Node.js và npm](images/Puppeteer_step1.png)

*Hình 10. Kiểm tra Node.js và npm trước khi cài đặt Puppeteer.*

Nếu cả hai lệnh hiển thị phiên bản, có thể tiếp tục. Nếu terminal báo không nhận diện lệnh, cần cài Node.js trước. Phiên bản Puppeteer hiện tại yêu cầu Node.js theo phiên bản maintenance LTS được nêu trong tài liệu hệ thống [[18]](#ref-18).

## Bước 2: Đi tới thư mục dự án

```powershell
cd D:\duong-dan\du-an
```

![Di chuyển tới thư mục dự án](images/Puppeteer_step2.png)

*Hình 11. Mở terminal tại thư mục dự án cần cài Puppeteer.*

Nếu dự án chưa có `package.json`, chạy:

```powershell
npm init -y
```

## Bước 3: Cài đặt Puppeteer

```powershell
npm install --save-dev puppeteer
```

Gói `puppeteer` tự động tải Chrome for Testing tương thích. Nếu install script bị package manager chặn, có thể cài browser thủ công [[1]](#ref-1):

```powershell
npx puppeteer browsers install
```

![Cài đặt package Puppeteer bằng npm](images/Puppeteer_step3.png)

*Hình 12. Cài đặt Puppeteer và browser tương thích trong dự án.*

## Bước 4: Kiểm tra package đã được cài đặt

```powershell
npm list puppeteer
```

Kết quả thành công có dạng:

```text
your-project
└── puppeteer@25.x.x
```

![Kết quả kiểm tra package Puppeteer](images/Puppeteer_step4.png)

*Hình 13. Xác nhận Puppeteer đã được npm cài đặt trong dự án.*

# 10. NGUỒN THAM KHẢO

Tất cả nguồn dưới đây được kiểm tra truy cập ngày **29/10/2026**.

<a id="ref-1"></a>
[1] Puppeteer, “Installation.”  
https://pptr.dev/guides/installation

<a id="ref-2"></a>
[2] Chrome for Developers, “New in Chrome 59.”  
https://developer.chrome.com/blog/new-in-chrome-59/

<a id="ref-3"></a>
[3] Puppeteer, “What is Puppeteer?”  
https://pptr.dev/guides/what-is-puppeteer

<a id="ref-4"></a>
[4] Puppeteer, “Frequently Asked Questions.”  
https://pptr.dev/faq

<a id="ref-5"></a>
[5] Puppeteer GitHub, “Release puppeteer v25.16.0.”  
https://github.com/puppeteer/puppeteer/releases/tag/puppeteer-v25.16.0

<a id="ref-6"></a>
[6] Puppeteer, “Supported browsers.”  
https://pptr.dev/chromium-support

<a id="ref-7"></a>
[7] npm, “puppeteer package.”  
https://www.npmjs.com/package/puppeteer

<a id="ref-8"></a>
[8] Puppeteer, “Page interactions.”  
https://pptr.dev/guides/page-interactions

<a id="ref-9"></a>
[9] Puppeteer, “Request Interception.”  
https://pptr.dev/guides/network-interception

<a id="ref-10"></a>
[10] Puppeteer, “Browser management.”  
https://pptr.dev/guides/browser-management

<a id="ref-11"></a>
[11] Puppeteer API, “Page events.”  
https://pptr.dev/api/puppeteer.pageevents

<a id="ref-12"></a>
[12] Puppeteer API, “Frame class.”  
https://pptr.dev/api/puppeteer.frame

<a id="ref-13"></a>
[13] Puppeteer API, “Accessibility.snapshot().”  
https://pptr.dev/api/puppeteer.accessibility.snapshot

<a id="ref-14"></a>
[14] Puppeteer, “Screenshots.”  
https://pptr.dev/guides/screenshots

<a id="ref-15"></a>
[15] Puppeteer API, “TracingOptions.”  
https://pptr.dev/api/puppeteer.tracingoptions

<a id="ref-16"></a>
[16] Puppeteer, “Debugging.”  
https://pptr.dev/guides/debugging

<a id="ref-17"></a>
[17] Puppeteer, “Chrome Extensions.”  
https://pptr.dev/guides/chrome-extensions

<a id="ref-18"></a>
[18] Puppeteer, “System requirements.”  
https://pptr.dev/guides/system-requirements

<a id="ref-19"></a>
[19] Deque Labs, “@axe-core/puppeteer.”  
https://github.com/dequelabs/axe-core-npm/tree/develop/packages/puppeteer
