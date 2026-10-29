# BÁO CÁO NGHIÊN CỨU CÔNG CỤ KIỂM THỬ CYPRESS

# 1. GIỚI THIỆU

Cypress là framework kiểm thử dành cho các ứng dụng web hiện đại, tập trung vào việc giúp developer và QA viết, chạy và debug test ngay trong quá trình phát triển. Công cụ sử dụng JavaScript hoặc TypeScript và cung cấp Cypress App để chạy test cục bộ trong browser thật. Hai testing mode cốt lõi của Cypress App là End-to-End Testing và Component Testing. Bên cạnh đó, cùng hệ sinh thái Cypress còn hỗ trợ kiểm thử HTTP API, network interception và accessibility. Cypress cung cấp hệ thống command chain dễ đọc để truy vấn DOM, thực hiện hành động và assertion trên trạng thái ứng dụng. Automatic Waiting, Retry-ability và Actionability Checks giúp test đồng bộ với giao diện mà không phải phụ thuộc quá nhiều vào thời gian chờ cố định. Open Mode, Command Log, DOM snapshot, screenshot và video hỗ trợ quan sát lại từng bước khi test chạy. Cypress App là công cụ miễn phí, mã nguồn mở; Cypress Cloud bổ sung khả năng ghi nhận kết quả, phân tích, Test Replay và điều phối test trên CI [[1]](#ref-1).

Cypress được Brian Mann khởi tạo vào năm 2014 với mục tiêu làm cho tự động hóa kiểm thử web nhanh, dễ sử dụng và đáng tin cậy hơn [[2]](#ref-2). Dự án vẫn được phát triển tích cực; tại thời điểm khảo sát ngày 28/10/2026, repository chính thức đánh dấu Cypress 16.2.0 là phiên bản mới nhất [[3]](#ref-3). Trang npm ghi nhận khoảng 2,04 triệu lượt tải trong tuần và repository có khoảng 51 nghìn GitHub stars, cho thấy Cypress vẫn có một hệ sinh thái đáng kể [[4]](#ref-4)[[5]](#ref-5). Tuy nhiên, Stack Overflow Developer Survey 2026 ghi nhận tỷ lệ người trả lời đã làm việc chuyên sâu với Cypress là 8,2%, thấp hơn Selenium 12,0% và Playwright 24,9%; đây là chỉ báo xu hướng, không phải số liệu thị phần tuyệt đối [[6]](#ref-6).

# 2. NGUYÊN LÝ HOẠT ĐỘNG

## Ý tưởng chính của kiến trúc Cypress

Cypress được xây dựng để test code làm việc gần với ứng dụng ngay trong browser. Kiến trúc này giúp Cypress quan sát và tương tác trực tiếp với giao diện, đồng thời tối ưu quá trình viết test, chạy test và tìm nguyên nhân lỗi. Các lệnh `cy.*` được xếp vào hàng đợi để chạy theo thứ tự; query và assertion có thể tự thử lại, còn action chỉ được thực hiện khi phần tử sẵn sàng tương tác [[7]](#ref-7)[[8]](#ref-8)[[9]](#ref-9).

## Luồng hoạt động tổng quan

Test Spec cung cấp script, dữ liệu và kết quả mong đợi. Các lệnh `cy.*` được đưa vào Command Queue, sau đó Cypress Runtime thực thi trong browser. Runtime tương tác hai chiều với Application Under Test; ứng dụng tiếp tục trao đổi dữ liệu với Backend/API. Đồng thời, Runtime phối hợp với Cypress Node Process để sử dụng cấu hình, task và file. Trạng thái thực tế được Assertions đối chiếu với kết quả mong đợi để tạo kết quả PASS hoặc FAIL. Trong quá trình chạy, Command Log, screenshot và video có thể được tạo làm bằng chứng. Kết quả và bằng chứng có thể được tổng hợp bởi Reporters hoặc gửi lên Cypress Cloud.

```mermaid
flowchart LR
    SPEC["Test Spec<br/>Script + Data + Expected"] --> QUEUE["Command Queue<br/>Xếp lệnh cy.*"]
    QUEUE --> RUNTIME["Cypress Runtime<br/>Chạy trong Browser"]
    RUNTIME <--> AUT["Application Under Test<br/>DOM + Browser APIs"]
    AUT <--> SERVER["Backend / API"]
    RUNTIME <--> NODE["Cypress Node Process<br/>Config + Tasks + Files"]
    RUNTIME --> ASSERT["Assertions<br/>Actual vs Expected"]
    ASSERT --> RESULT["PASS / FAIL"]
    RUNTIME --> EVIDENCE["Command Log<br/>Screenshot + Video"]
    RESULT --> CLOUD["Reporters / Cypress Cloud"]
    EVIDENCE --> CLOUD
```

*Hình 1. Kiến trúc tổng quan và luồng tương tác giữa các thành phần của Cypress.*

Các thành phần trong kiến trúc có những chức năng sau:

- **Test Spec:** chứa script kiểm thử, dữ liệu đầu vào và kết quả mong đợi.
- **Command Queue:** tiếp nhận các lệnh `cy.*`, sắp xếp và chuyển chúng cho Runtime thực thi theo thứ tự.
- **Cypress Runtime:** chạy trong browser, thực thi command và điều phối việc tương tác với ứng dụng, Node Process, Assertions và dữ liệu hỗ trợ debug.
- **Application Under Test:** ứng dụng web cần kiểm thử; nhận thao tác từ Runtime, cập nhật DOM và sử dụng các Browser API.
- **Backend/API:** nhận request từ ứng dụng, xử lý nghiệp vụ và trả dữ liệu để ứng dụng cập nhật trạng thái.
- **Cypress Node Process:** trao đổi với Runtime để cung cấp cấu hình, xử lý task và làm việc với file bên ngoài browser.
- **Assertions:** so sánh trạng thái thực tế với kết quả mong đợi trong Test Spec.
- **PASS/FAIL:** cho biết test đạt yêu cầu hay không.
- **Command Log, Screenshot và Video:** ghi lại lệnh và bằng chứng của quá trình chạy để hỗ trợ kiểm tra, tìm lỗi.
- **Reporters/Cypress Cloud:** nhận kết quả cùng bằng chứng để tổng hợp, lưu trữ và trình bày báo cáo.

## Ví dụ về thực hiện kiểm thử chức năng đăng nhập

- **Test Spec:** khai báo tài khoản, các lệnh mở trang đăng nhập, nhập thông tin, nhấn nút đăng nhập và kết quả mong đợi là trang Dashboard xuất hiện.
- **Command Queue:** tiếp nhận và xếp các lệnh `cy.*` theo thứ tự.
- **Cypress Runtime:** thực thi lần lượt các lệnh trong browser và thao tác với form đăng nhập.
- **Application Under Test:** nhận thao tác nhập tài khoản, mật khẩu và nhấn nút đăng nhập.
- **Backend/API:** nhận thông tin đăng nhập từ ứng dụng, xử lý và trả kết quả.
- **Cypress Node Process:** cung cấp cấu hình và file cần thiết cho Runtime.
- **Assertions:** so sánh trạng thái thực tế của trang với kết quả mong đợi.
- **PASS/FAIL:** trả về PASS nếu Dashboard xuất hiện đúng yêu cầu; ngược lại trả về FAIL.
- **Command Log, Screenshot và Video:** Command Log ghi lại các lệnh; screenshot và video có thể được tạo làm bằng chứng.
- **Reporters/Cypress Cloud:** tổng hợp kết quả và các bằng chứng thành báo cáo.

# 3. CHỨC NĂNG

## 3.1. Các chức năng chính

Tài liệu Cypress nhóm khả năng kiểm thử thành End-to-End, Component, API và Accessibility [[10]](#ref-10). Các chức năng này dùng chung command chain và assertion nhưng khác nhau về phạm vi, cách khởi tạo và đối tượng được tác động.

### End-to-End Testing

E2E Testing kiểm tra ứng dụng như một hệ thống hoàn chỉnh từ browser, UI, điều hướng đến backend và dịch vụ tích hợp. Loại test này phù hợp với những hành trình quan trọng như đăng nhập, đặt hàng hoặc thanh toán. Giá trị lớn nhất của E2E là xác minh các lớp của hệ thống phối hợp đúng, nhưng đổi lại test thường cần môi trường, dữ liệu và backend ổn định.

```javascript
cy.intercept('POST', '/api/login').as('loginRequest')
cy.visit('/login')
cy.get('[data-cy="email"]').type('tester@example.com')
cy.get('[data-cy="password"]').type('secret123')
cy.get('[data-cy="submit"]').click()
cy.wait('@loginRequest').its('response.statusCode').should('eq', 200)
cy.url().should('include', '/dashboard')
```

### Component Testing

Component Testing mount một component độc lập trong browser thật bằng `cy.mount()`. Test có thể truyền props, mock data hoặc provider để đưa component vào trạng thái mong muốn, sau đó dùng cùng hệ thống query, action và assertion như E2E [[11]](#ref-11). Component test chạy nhanh, dễ cô lập lỗi render hoặc event, nhưng việc component pass không chứng minh toàn bộ ứng dụng tích hợp đúng.

```javascript
cy.mount(<LoginButton disabled />)
cy.contains('button', 'Đăng nhập')
  .should('be.visible')
  .and('be.disabled')
```

### API Testing

API Testing dùng `cy.request()` để gửi HTTP request trực tiếp và assertion trên status code, headers, response body hoặc thời gian phản hồi [[12]](#ref-12). Vì không render UI, API test thường chạy nhanh và xác định lỗi contract rõ hơn E2E. Nó còn hữu ích để tạo dữ liệu hoặc đăng nhập trước khi UI test bắt đầu.

```javascript
cy.request('POST', '/api/users', {
  name: 'An',
  role: 'tester'
}).then((response) => {
  expect(response.status).to.eq(201)
  expect(response.body).to.include({ name: 'An' })
})
```

### Network Interception

`cy.intercept()` theo dõi, chờ, sửa hoặc stub request do ứng dụng tạo ra [[13]](#ref-13). Chức năng này giúp test xác minh request/response và chủ động tạo loading state, empty state, lỗi server hoặc dữ liệu giả. `cy.intercept()` không thay thế `cy.request()` vì request của `cy.request()` được phát từ Node process và không đi qua interception của ứng dụng.

### Accessibility Testing

Accessibility Testing kiểm tra semantic HTML, accessible name, role, focus, thao tác bàn phím, contrast và các vi phạm WCAG. Cypress hỗ trợ assertion trực tiếp, plugin như `cypress-axe` và giải pháp Cypress Accessibility trên Cloud [[14]](#ref-14). Đây là lớp kiểm tra bổ sung cho E2E hoặc Component Testing; scan tự động không thể thay thế hoàn toàn đánh giá thủ công.

## 3.2. Các chức năng hỗ trợ

- **Tìm và tương tác với element:** `cy.get()` và `cy.contains()` truy vấn DOM; các action như `.click()`, `.type()`, `.check()`, `.select()` và `.selectFile()` mô phỏng thao tác người dùng.
- **Đồng bộ hóa tự động:** query và assertion được retry; action chờ element đạt actionability trước khi thực thi.
- **Session và trạng thái browser:** Cypress có command quản lý cookie, storage, viewport và `cy.session()` để chuẩn bị hoặc khôi phục phiên đăng nhập.
- **Chạy CI và song song:** Cypress Cloud Smart Orchestration phân phối spec giữa nhiều CI machine dựa trên thời gian chạy ước tính; đơn vị phân phối là spec file [[15]](#ref-15).
- **Đa nền tảng và đa browser:** Cypress chạy trên Windows, macOS và Linux; hỗ trợ Chrome-family, Firefox, Electron đã deprecated và WebKit ở trạng thái experimental [[16]](#ref-16).
- **Mức độ tự động hóa:** Cypress tự động hóa browser, UI, API, network, assertion, retries, screenshot, video, report và AI-assisted test generation; phạm vi chính vẫn là ứng dụng web chứ không phải mobile native [[17]](#ref-17).
- **Debugging và Reporting:** Command Log, DevTools, screenshot, video, reporter và Cypress Cloud hỗ trợ phân tích kết quả.
- **AI:** `cy.prompt()`, Studio AI, Error Summaries, Test Intent Summaries, UI Coverage Test Generation và Cloud MCP hỗ trợ tạo, hiểu và bảo trì test.

## 3.3. Bảng tổng hợp chức năng

| Tính năng | Mô tả | Lợi ích |
|---|---|---|
| E2E Testing | Kiểm tra luồng hoàn chỉnh từ UI đến backend | Phát hiện lỗi tích hợp trên hành trình thực tế |
| Component Testing | Mount và kiểm tra component riêng trong browser thật | Chạy nhanh, dễ cô lập trạng thái và lỗi |
| API Testing | Gọi REST/GraphQL bằng `cy.request()` | Kiểm tra contract nhanh, chuẩn bị dữ liệu hiệu quả |
| Accessibility | Kiểm tra hành vi accessible và quy tắc WCAG | Phát hiện sớm rào cản sử dụng giao diện |
| Query và Action | Tìm và tương tác trực tiếp với DOM | Test gần với hành vi người dùng, cú pháp dễ đọc |
| Automatic Waiting | Retry query/assertion và kiểm tra actionability | Giảm hard-coded wait và flaky test |
| Network Control | Theo dõi hoặc stub request bằng `cy.intercept()` | Chủ động tạo nhánh lỗi và dữ liệu giả |
| Parallel/CI | Phân phối spec qua Cypress Cloud | Rút ngắn thời gian phản hồi của test suite lớn |
| Debug/Report | Command Log, screenshot, video, reporter, Test Replay | Tìm nguyên nhân lỗi và quản lý kết quả tập trung |
| AI Supporting | Sinh command, gợi ý assertion, giải thích lỗi và tóm tắt test | Giảm công việc thủ công khi viết và bảo trì test |

# 4. CÁC THÀNH PHẦN ĐƯỢC KIỂM THỬ

Các thành phần Cypress có thể kiểm thử gồm:

- **UI/DOM:** nội dung, thuộc tính, trạng thái và cấu trúc giao diện.
- **Form và dữ liệu nhập:** validation, upload, submit và thông báo lỗi.
- **Điều hướng và luồng người dùng:** URL, redirect, đăng nhập, đăng ký và checkout.
- **UI Component:** props, event, state, style và hành vi của component.
- **HTTP API:** status, headers, body, authentication, validation và CRUD.
- **Network request/response:** method, URL, payload, response, lỗi mạng và UI sau response.
- **Trạng thái browser/session:** cookie, storage, viewport và phiên đăng nhập.
- **Accessibility:** semantic role, accessible name, focus, keyboard và contrast.

| Thành phần | Cách Cypress tác động | Có thể kiểm tra | Điểm đáng chú ý |
|---|---|---|---|
| **UI/DOM** | Dùng `cy.get()`, `cy.contains()` và action như `.click()` hoặc `.type()` | Nội dung, thuộc tính, class, visibility, enabled/disabled và cấu trúc DOM | Query/assertion được retry; action chỉ chạy khi element đạt actionability [[8]](#ref-8)[[9]](#ref-9). |
| **Form và dữ liệu nhập** | Dùng `.type()`, `.clear()`, `.check()`, `.select()`, `.selectFile()` và click nút submit | Validation, thông báo lỗi, giá trị input, upload và trạng thái sau submit | Action chạy trong browser và kích hoạt event của ứng dụng. |
| **Điều hướng và luồng người dùng** | Dùng `cy.visit()`, thao tác link/button và kiểm tra URL | URL, redirect, trang đích, đăng nhập và luồng nhiều bước | E2E bao phủ rộng nhưng cần môi trường và dữ liệu đầy đủ hơn Component Testing. |
| **UI Component** | `cy.mount()` component với props/mock data rồi query, action và assertion | Nội dung render, props, event, state, style và hành vi | Component chạy trong browser thật; test pass không đảm bảo tích hợp toàn hệ thống [[11]](#ref-11). |
| **HTTP API** | Gửi request trực tiếp bằng `cy.request()` | Status, headers, body, authentication, validation và CRUD | Không render UI và không đi qua `cy.intercept()` [[12]](#ref-12)[[13]](#ref-13). |
| **Network request/response** | `cy.intercept()` theo dõi, chờ, sửa hoặc stub traffic của ứng dụng | Method, URL, payload, status, response và lỗi mạng | Chủ động tạo nhánh lỗi khó tái hiện; không thay thế `cy.request()`. |
| **Trạng thái browser/session** | Quản lý session, cookie, storage và viewport | Phiên đăng nhập, dữ liệu browser và responsive UI | Cần giữ test độc lập để tránh trạng thái test trước ảnh hưởng test sau [[17]](#ref-17). |
| **Accessibility** | Assertion, plugin hoặc Cypress Accessibility phân tích giao diện | Role, accessible name, focus, keyboard, contrast và WCAG | Scan tự động hữu ích nhưng không thay thế đánh giá thủ công [[14]](#ref-14). |

**Điểm nổi trội:** Cypress đặc biệt mạnh khi kiểm thử UI/DOM và UI Component vì test chạy gần ứng dụng, có quyền quan sát DOM trực tiếp, retry query/assertion và hiển thị Command Log theo từng bước. Form, điều hướng và network cũng được hỗ trợ tốt vì một test có thể đồng thời kiểm tra thao tác, request và thay đổi giao diện. API Testing phù hợp để kiểm tra contract hoặc chuẩn bị trạng thái, nhưng không kiểm tra được việc UI render và người dùng tương tác. Accessibility được hỗ trợ ở nhiều mức, nhưng kết quả scan tự động chỉ là một phần của đánh giá accessibility đầy đủ. Phạm vi web-centric cũng có nghĩa Cypress không thay thế framework mobile-native hoặc công cụ cần điều khiển linh hoạt nhiều cửa sổ ngoài thiết kế của Cypress.

**Thành phần chịu tác động của AI:** trước đây người viết test phải tự tìm selector, viết từng query/action/assertion và sửa lại khi UI đổi. `cy.prompt()` và Studio AI có thể chuyển các thao tác trên UI thành Cypress command và assertion. Error Summaries và Test Intent Summaries không thay đổi ứng dụng được kiểm thử nhưng thay đổi cách con người đọc lỗi và hiểu mục tiêu test. AI hiện chưa hỗ trợ mọi thành phần như API request trong `cy.prompt()`, nên phần API và logic đặc thù vẫn cần code thủ công.

# 5. CÁC QUY TRÌNH KIỂM THỬ

## 5.1. Quy trình End-to-End Testing

- **Mục tiêu:** kiểm tra một luồng người dùng hoàn chỉnh qua UI và các tầng tích hợp của hệ thống.
- **Ví dụ:** đăng nhập bằng tài khoản hợp lệ và xác minh trang Dashboard xuất hiện.

```mermaid
flowchart LR
    A["Input<br/>Script + Data + Expected"] --> B["Open Application<br/>cy.visit()"]
    B --> C["UI Interaction<br/>query -> click / type"]
    C --> D["Application Request<br/>Frontend -> Backend"]
    D --> E["Backend Response"]
    E --> F["UI Update<br/>DOM + URL"]
    F --> G["Assertion<br/>Actual vs Expected"]
    G --> H["Output<br/>PASS / FAIL"]
    C --> I["Support<br/>Command Log + Screenshot + Video"]
    G --> I
```

*Hình 2. Quy trình kiểm thử End-to-End qua UI bằng Cypress.*

| Stage | Dữ liệu nhận vào | Cơ chế/lệnh Cypress | Kết quả đầu ra |
|---|---|---|---|
| Input | Script, data, selector và expected | Khai báo trong spec/fixture | Kịch bản kiểm thử hoàn chỉnh |
| Open Application | URL và cấu hình môi trường | `cy.visit()` | Ứng dụng được mở trong browser |
| UI Interaction | Selector và dữ liệu thao tác | Query, `.click()`, `.type()`, `.select()` | Hành động người dùng được thực hiện |
| Application Request | Hành động làm phát sinh request | Ứng dụng gửi request đến backend | Request được gửi |
| Backend Response | Request từ ứng dụng | Backend xử lý và trả response | Dữ liệu phản hồi được nhận |
| UI Update | Response và trạng thái ứng dụng | Cypress quan sát DOM và URL | Trạng thái UI thực tế |
| Assertion | Actual và expected | `.should()`, `.and()`, `expect()` | Đạt hoặc lỗi/timeout |
| Output | Kết quả command và assertion | Test Runner tổng hợp | PASS hoặc FAIL |
| Support | Command, snapshot và lỗi | Command Log, screenshot, video | Bằng chứng hỗ trợ debug |

## 5.2. Quy trình Component Testing

- **Mục tiêu:** kiểm tra độc lập giao diện, trạng thái và hành vi của một component.
- **Ví dụ:** mount `LoginButton` với prop `disabled` và xác minh bằng `.should('be.disabled')`.

```mermaid
flowchart LR
    A["Input<br/>Component + Props + Expected"] --> B["CT Environment<br/>Dev Server + Browser"]
    B --> C["Mount Component<br/>cy.mount()"]
    C --> D["Render Component<br/>Isolated DOM"]
    D --> E["User Interaction<br/>query -> click / type"]
    E --> F["State / Event Update"]
    F --> G["Assertion<br/>Actual vs Expected"]
    G --> H["Output<br/>PASS / FAIL"]
    D --> I["Support<br/>Command Log + DevTools"]
    G --> I
```

*Hình 3. Quy trình Component Testing bằng Cypress.*

| Stage | Dữ liệu nhận vào | Cơ chế/lệnh Cypress | Kết quả đầu ra |
|---|---|---|---|
| Input | Component, props, mock và expected | Khai báo trong component spec | Kịch bản component cần kiểm tra |
| CT Environment | Framework config và browser | Khởi động CT dev server/bundler | Môi trường Component Testing sẵn sàng |
| Mount Component | Component cùng props/mock | `cy.mount()` | Component được gắn vào test page |
| Render Component | Component đã mount | Cypress render trong browser thật | DOM độc lập của component |
| User Interaction | Selector và dữ liệu thao tác | Query, `.click()`, `.type()` | Tương tác được thực hiện |
| State / Event Update | Hành động trên component | Component cập nhật state hoặc phát event | Trạng thái component mới |
| Assertion | Actual và expected | `.should()`, `.and()`, `expect()` | Đạt hoặc lỗi/timeout |
| Output | Kết quả command và assertion | Test Runner tổng hợp | PASS hoặc FAIL |
| Support | Command, snapshot và lỗi | Command Log, DevTools | Bằng chứng hỗ trợ debug |

## 5.3. Quy trình API Testing

- **Mục tiêu:** kiểm tra endpoint, dữ liệu trả về và logic backend mà không cần thao tác qua UI.
- **Ví dụ:** với endpoint giả định `POST /api/users`, xác minh response có status `201` và dữ liệu người dùng đã tạo.

```mermaid
flowchart LR
    A["Input<br/>Endpoint + Method + Data"] --> B["Request Preparation<br/>Headers + Authentication"]
    B --> C["Request Execution<br/>cy.request() from Node"]
    C --> D["Backend Processing<br/>Route + Service + Database"]
    D --> E["Response<br/>Status + Headers + Body"]
    E --> F["Assertion<br/>Actual vs Expected"]
    F --> G["Output<br/>PASS / FAIL"]
    C --> H["Support<br/>Request + Response"]
    F --> H
```

*Hình 4. Quy trình API Testing bằng Cypress.*

| Stage | Dữ liệu nhận vào | Cơ chế/lệnh Cypress | Kết quả đầu ra |
|---|---|---|---|
| Input | Endpoint, method, headers, body và expected | Khai báo request trong spec | Đặc tả request |
| Request Preparation | Config, authentication và dữ liệu nền | Chuẩn bị headers, token/cookie và body | Request sẵn sàng gửi |
| Request Execution | Request đã cấu hình | `cy.request()` từ Node process | HTTP request được gửi trực tiếp |
| Backend Processing | HTTP request | Route/service xử lý nghiệp vụ và database | Trạng thái backend được cập nhật |
| Response | Kết quả xử lý backend | `cy.request()` yield response | Status, headers, body và duration |
| Assertion | Response và expected | `.its().should()`, `.then()`, `expect()` | Đạt hoặc lỗi |
| Output | Kết quả request và assertion | Test Runner tổng hợp | PASS hoặc FAIL |
| Support | Request, response và lỗi | Command Log | Bằng chứng lỗi contract/backend |

## 5.4. Quy trình Network Interception

- **Mục tiêu:** theo dõi hoặc giả lập request/response do ứng dụng tạo ra để kiểm tra các trạng thái mạng.
- **Ví dụ:** đăng ký `cy.intercept()` để stub lỗi `500` trước khi nhấn nút đăng nhập, sau đó xác minh thông báo lỗi trên UI.

```mermaid
flowchart LR
    A["Intercept Setup<br/>cy.intercept() + Alias"] --> B["Trigger Action<br/>visit / click / submit"]
    B --> C["Application Request"]
    C --> D{"Route Matching?"}
    D -->|Không khớp| E["Pass Through"]
    D -->|Khớp| F["Spy / Stub / Modify"]
    E --> G["Response"]
    F --> G
    G --> H["UI Update"]
    H --> I["Assertion<br/>Request + Response + UI"]
    I --> J["Output<br/>PASS / FAIL"]
    F --> K["Support<br/>Alias + Network Data"]
    I --> K
```

*Hình 5. Quy trình Network Interception bằng Cypress.*

| Stage | Dữ liệu nhận vào | Cơ chế/lệnh Cypress | Kết quả đầu ra |
|---|---|---|---|
| Intercept Setup | Route matcher, alias/stub và expected | `cy.intercept()`, `.as()` | Interception rule được đăng ký trước request |
| Trigger Action | URL, selector hoặc thao tác submit | `cy.visit()`, `.click()`, `.submit()` | Ứng dụng bắt đầu hành động cần kiểm tra |
| Application Request | Hành động từ UI | Ứng dụng tạo request | Request đi vào lớp network interception |
| Route Matching? | Request và route matcher | Cypress so khớp method, URL và điều kiện | Xác định request có khớp rule hay không |
| Pass Through | Request không khớp hoặc không bị stub | Request tiếp tục đến server | Nhận response thật |
| Spy / Stub / Modify | Request khớp rule | Theo dõi, `req.reply()`, `req.continue()` hoặc sửa request/response | Network data hoặc response được kiểm soát |
| Response | Response thật hoặc giả lập | Cypress chuyển response cho ứng dụng | Ứng dụng nhận dữ liệu |
| UI Update | Response và state ứng dụng | Cypress quan sát DOM/UI | Trạng thái UI thực tế |
| Assertion | Request, response, UI và expected | `cy.wait()`, `.its().should()`, `.then()` | Đạt hoặc lỗi/timeout |
| Output | Kết quả interception và assertion | Test Runner tổng hợp | PASS hoặc FAIL |
| Support | Alias, request, response và history | Command Log | Bằng chứng hỗ trợ debug |

## 5.5. Quy trình Accessibility Testing

- **Mục tiêu:** kiểm tra khả năng sử dụng giao diện bằng semantics, bàn phím và các quy tắc accessibility.
- **Ví dụ:** xác minh các ô nhập trên trang đăng nhập có accessible name phù hợp; đây là một kiểm tra cụ thể, không đại diện cho toàn bộ WCAG.

```mermaid
flowchart LR
    A["Input<br/>Page / Component + Rules"] --> B["Render UI<br/>cy.visit() / cy.mount()"]
    B --> C["Scope / Rules<br/>Target + Expected Behavior"]
    C --> D["Accessibility Scan<br/>Assertion / Plugin / Cloud"]
    D --> E["Accessibility Analysis<br/>Semantics + Focus + Keyboard + Contrast"]
    E --> F["Assertion<br/>Behavior / WCAG"]
    F --> G{"Violation Found?"}
    G -->|Không| H["Output<br/>PASS"]
    G -->|Có| I["Output<br/>FAIL + Violation Report"]
    H --> J["Manual Review"]
    I --> J
    D --> K["Support<br/>Rule + Element Location"]
    F --> K
```

*Hình 6. Quy trình Accessibility Testing bằng Cypress.*

| Stage | Dữ liệu nhận vào | Cơ chế/lệnh Cypress | Kết quả đầu ra |
|---|---|---|---|
| Input | Page/component, rules và expected | Khai báo phạm vi kiểm tra trong test | Bộ đầu vào accessibility |
| Render UI | URL hoặc component | `cy.visit()` hoặc `cy.mount()` | Giao diện được render |
| Scope / Rules | Giao diện, target và rules | Xác định vùng và tiêu chí cần kiểm tra | Phạm vi scan rõ ràng |
| Accessibility Scan | DOM đã render và rules | Assertion, plugin như `cy.checkA11y()` hoặc Cloud | Kết quả scan ban đầu |
| Accessibility Analysis | Kết quả scan và trạng thái UI | Phân tích semantics, focus, keyboard và contrast | Danh sách trạng thái hoặc vấn đề |
| Assertion | Actual behavior và expected/WCAG | `.should()`, `expect()` hoặc assertion của plugin | Kết quả kiểm tra từng tiêu chí |
| Violation Found? | Kết quả assertion/scan | Xác định có violation hay không | Chọn nhánh PASS hoặc FAIL |
| Output | Assertions và violations | Runner/Cloud tổng hợp | PASS hoặc FAIL kèm report |
| Manual Review | Kết quả tự động và giao diện thực tế | Kiểm tra thủ công các trường hợp tự động hóa không bao phủ | Kết luận accessibility đầy đủ hơn |
| Support | Rule ID, element và lỗi | Plugin/Cloud report, Command Log | Chi tiết hỗ trợ sửa lỗi |

# 6. REPORTING VÀ DEBUGGING

Cypress cung cấp nhiều lớp thông tin từ lúc chạy test cục bộ đến khi quản lý kết quả trên CI. Trong Open Mode, Command Log hiển thị từng command và cho phép xem lại DOM snapshot tại thời điểm tương ứng [[18]](#ref-18). Browser DevTools, `.debug()`, `cy.pause()` và `debugger` hỗ trợ dừng test và kiểm tra state [[19]](#ref-19). Khi chạy tự động, Cypress có thể chụp screenshot khi lỗi và quay video tùy cấu hình [[20]](#ref-20). Reporter `spec` hiển thị kết quả trong terminal; `junit`, `teamcity`, Mocha reporter và custom reporter có thể xuất dữ liệu cho CI hoặc báo cáo HTML/JSON [[22]](#ref-22). Cypress Cloud tập trung lịch sử run, lỗi và artifacts; Test Replay cho phép xem lại DOM, network, console và lỗi tại thời điểm test chạy [[21]](#ref-21). Nhờ kết hợp log, artifacts và replay, phần reporting không chỉ cho biết test PASS/FAIL mà còn cung cấp dữ liệu để tìm nguyên nhân.

```mermaid
flowchart LR
    RUN["Cypress Test Run"] --> LOG["Command Log / Console"]
    RUN --> ART["Screenshot / Video"]
    RUN --> REP["spec / JUnit / TeamCity / Custom"]
    LOG --> DEBUG["Local Debugging<br/>Open Mode + DevTools"]
    ART --> CLOUD["Cypress Cloud<br/>Runs + Test Replay"]
    REP --> CI["CI Report / Dashboard"]
    CLOUD --> TEAM["Phân tích lỗi<br/>Flake + Lịch sử + Chia sẻ"]
    CI --> TEAM
```

*Hình 7. Luồng thu thập, trực quan hóa và quản lý kết quả kiểm thử của Cypress.*

Ví dụ cấu hình JUnit:

```javascript
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  reporter: 'junit',
  reporterOptions: {
    mochaFile: 'results/test-output-[hash].xml'
  }
})
```

# 7. AI SUPPORTING

Cypress tích hợp AI vào ba giai đoạn chính: tạo test, hiểu test và phân tích lỗi [[23]](#ref-23). `cy.prompt()` chuyển các bước ngôn ngữ tự nhiên thành Cypress command, hiển thị code đã sinh và có thể export thành test thông thường [[24]](#ref-24). Studio AI hỗ trợ đề xuất selector hoặc assertion trong lúc xây dựng test. Error Summaries giải thích nguyên nhân có thể của test failure, còn Test Intent Summaries tóm tắt test đang xác minh điều gì. UI Coverage Test Generation hỗ trợ đề xuất test cho khoảng trống coverage. Cloud MCP cung cấp ngữ cảnh Cypress Cloud cho AI coding agent để phân tích sức khỏe và độ ổn định của test suite.

| Trước khi có AI | Khi dùng AI của Cypress | Tác động và giới hạn |
|---|---|---|
| Tự tìm selector và viết từng command | `cy.prompt()` sinh query/action từ mô tả tự nhiên | Giảm thời gian viết bước UI nhưng vẫn phải review code |
| Tự nghĩ assertion trong quá trình khám phá UI | Studio AI đề xuất assertion | Tăng tốc tạo test; đề xuất có thể chưa phản ánh đầy đủ nghiệp vụ |
| Đọc stack trace và log thủ công | AI Error Summaries tóm tắt failure | Rút ngắn thời gian triage nhưng không thay thế điều tra kỹ thuật |
| Đọc toàn bộ test để hiểu mục tiêu | Test Intent Summaries mô tả ý định | Hỗ trợ onboarding và review test |
| Tự dò vùng UI chưa được test | UI Coverage Test Generation đề xuất test | Hỗ trợ lấp khoảng trống nhưng vẫn cần ưu tiên theo rủi ro |
| Sao chép dữ liệu Cloud cho agent | Cloud MCP đưa ngữ cảnh trực tiếp cho agent | Phân tích thuận tiện hơn nhưng phụ thuộc Cloud và quyền truy cập |

Sự thay đổi quan trọng là cách tiếp cận từ **viết selector và command hoàn toàn thủ công** sang **mô tả ý định rồi kiểm tra code AI sinh ra**. AI tác động mạnh nhất đến UI/DOM, form, component và luồng E2E vì đây là những nơi cần tìm element và tạo assertion. Tuy nhiên, `cy.prompt()` hiện chỉ hỗ trợ E2E trên browser Chromium, tối ưu cho prompt tiếng Anh, yêu cầu Cypress Cloud và chưa hỗ trợ các bước API như `cy.request()` [[25]](#ref-25). Vì vậy, AI đã giảm đáng kể công việc lặp lại nhưng chưa thay thế kiến thức về Cypress, nghiệp vụ và chiến lược kiểm thử.

# 8. TỔNG KẾT

| Tiêu chí | Đánh giá Cypress |
|---|---|
| Nguyên lý hoạt động | Test chạy gần ứng dụng trong browser, phối hợp với Node process; command được xếp hàng, query/assertion có retry và action có actionability checks |
| Cài đặt | Khá đơn giản với npm; cần Node.js, package manager và binary phù hợp |
| Cộng đồng và tài liệu | Tài liệu chính thức chi tiết, repository khoảng 51 nghìn stars và hệ sinh thái plugin đáng kể tại thời điểm khảo sát |
| Các dạng kiểm thử | E2E, Component, API, Accessibility; hỗ trợ network interception và nhiều dạng mở rộng |
| Hệ điều hành | Windows, macOS và Linux; yêu cầu phiên bản cụ thể thay đổi theo release [[26]](#ref-26) |
| Ngôn ngữ lập trình | JavaScript và TypeScript |
| Chi phí | Cypress App miễn phí/mã nguồn mở; Cypress Cloud có gói miễn phí và các khả năng thương mại |
| AI | Dùng khi sinh UI command/assertion, tóm tắt test, giải thích lỗi, tạo test từ coverage và cung cấp Cloud context cho agent |

**Kết luận:** Cypress phù hợp với nhóm JavaScript/TypeScript cần kiểm thử ứng dụng web, đặc biệt khi ưu tiên trải nghiệm viết test, tự đồng bộ và debug trực quan. Công cụ bao phủ tốt E2E, Component, API, network và accessibility trong cùng một hệ sinh thái. Những giới hạn chính là phạm vi tập trung vào web, một số chức năng nâng cao phụ thuộc Cypress Cloud và AI vẫn cần người dùng review. Vì vậy, Cypress đem lại hiệu quả cao khi được dùng đúng phạm vi và kết hợp hợp lý nhiều loại test thay vì chỉ dựa vào E2E.

# 9. CÀI ĐẶT

## Bước 1: Kiểm tra Node.js và npm

Mở PowerShell/Terminal:

```powershell
node -v
npm -v
```

![Kết quả kiểm tra phiên bản Node.js và npm](images/Cypress_step1.png)

*Hình 8. Kiểm tra phiên bản Node.js và npm trước khi cài Cypress.*

Nếu hiện phiên bản, bạn có thể tiếp tục. Nếu báo không nhận diện lệnh, hãy cài Node.js trước.

## Bước 2: Đi tới thư mục dự án

```powershell
cd D:\duong-dan\du-an
```

![Di chuyển đến thư mục dự án](images/Cypress_step2.png)

*Hình 9. Di chuyển terminal đến thư mục dự án cần cài Cypress.*

Nếu dự án chưa có `package.json`:

```powershell
npm init -y
```

## Bước 3: Cài Cypress trong dự án

```powershell
npm install --save-dev cypress
```

![Cài Cypress bằng npm](images/Cypress_step3_1.png)

*Hình 10. Cài Cypress dưới dạng development dependency.*

Sau khi cài, Cypress sẽ xuất hiện trong `devDependencies` của `package.json`.

![Cypress trong devDependencies](images/Cypress_step3_2.png)

*Hình 11. Cypress xuất hiện trong `devDependencies` của dự án.*

## Bước 4: Kiểm tra cài đặt

```powershell
npx cypress version
```

Kết quả thành công thường có dạng:

```text
Cypress package version: 1x.y.y
Cypress binary version: 1x.y.y
Electron version: ...
Bundled Node version: ...
```

Số phiên bản thực tế có thể khác. Cần kiểm tra có cả Cypress package version, Cypress binary version và không xuất hiện lỗi `not installed`.

![Kiểm tra phiên bản Cypress](images/Cypress_step4_1.png)

*Hình 12. Kiểm tra package version và binary version của Cypress.*

Để kiểm tra binary có hoạt động:

```powershell
npx cypress verify
```

Kết quả thành công:

```text
Cypress verification passed.
```

![Xác minh Cypress binary](images/Cypress_step4_2.png)

*Hình 13. Xác minh Cypress binary hoạt động thành công.*

Nếu thấy `Cypress binary version: not installed`, chạy:

```powershell
npx cypress install
npx cypress verify
```

Các bước cài đặt và yêu cầu hệ thống bám theo hướng dẫn chính thức của Cypress [[26]](#ref-26).

# 10. NGUỒN THAM KHẢO

Tất cả nguồn dưới đây được kiểm tra truy cập ngày **28/10/2026**.

<a id="ref-1"></a>
[1] Cypress Documentation, “Why Cypress?”  
https://docs.cypress.io/

<a id="ref-2"></a>
[2] Cypress, “Our story: how Cypress began.”  
https://www.cypress.io/about-us/our-story

<a id="ref-3"></a>
[3] GitHub, “Releases · cypress-io/cypress.”  
https://github.com/cypress-io/cypress/releases

<a id="ref-4"></a>
[4] npm, “cypress.”  
https://www.npmjs.com/package/cypress

<a id="ref-5"></a>
[5] GitHub, “cypress-io/cypress.”  
https://github.com/cypress-io/cypress

<a id="ref-6"></a>
[6] Stack Overflow Developer Survey 2026, “Code Testing tools.”  
https://survey.stackoverflow.co/2026/technology/data/code-test

<a id="ref-7"></a>
[7] Cypress Documentation, “How Cypress works.”  
https://docs.cypress.io/app/core-concepts/introduction-to-cypress

<a id="ref-8"></a>
[8] Cypress Documentation, “Retry-ability.”  
https://docs.cypress.io/app/core-concepts/retry-ability

<a id="ref-9"></a>
[9] Cypress Documentation, “Interacting with elements.”  
https://docs.cypress.io/app/core-concepts/interacting-with-elements

<a id="ref-10"></a>
[10] Cypress Documentation, “Testing Types.”  
https://docs.cypress.io/app/core-concepts/testing-types

<a id="ref-11"></a>
[11] Cypress Documentation, “Get started with component testing.”  
https://docs.cypress.io/app/component-testing/get-started

<a id="ref-12"></a>
[12] Cypress Documentation, “API Testing.”  
https://docs.cypress.io/app/guides/api-testing

<a id="ref-13"></a>
[13] Cypress API Documentation, “cy.intercept().”  
https://docs.cypress.io/api/commands/intercept

<a id="ref-14"></a>
[14] Cypress Documentation, “Accessibility Testing.”  
https://docs.cypress.io/app/guides/accessibility-testing

<a id="ref-15"></a>
[15] Cypress Cloud Documentation, “Parallelization.”  
https://docs.cypress.io/cloud/features/smart-orchestration/parallelization

<a id="ref-16"></a>
[16] Cypress Documentation, “Browser launch options.”  
https://docs.cypress.io/app/references/launching-browsers

<a id="ref-17"></a>
[17] Cypress Documentation, “Frequently asked questions: Cypress App.”  
https://docs.cypress.io/app/faq

<a id="ref-18"></a>
[18] Cypress Documentation, “Open mode.”  
https://docs.cypress.io/app/core-concepts/open-mode

<a id="ref-19"></a>
[19] Cypress Documentation, “Debugging.”  
https://docs.cypress.io/app/guides/debugging

<a id="ref-20"></a>
[20] Cypress Documentation, “Screenshots and Videos.”  
https://docs.cypress.io/app/guides/screenshots-and-videos

<a id="ref-21"></a>
[21] Cypress Cloud Documentation, “Test Replay.”  
https://docs.cypress.io/cloud/features/test-replay

<a id="ref-22"></a>
[22] Cypress Documentation, “Reporters.”  
https://docs.cypress.io/app/tooling/reporters

<a id="ref-23"></a>
[23] Cypress Cloud Documentation, “AI features in Cypress.”  
https://docs.cypress.io/cloud/features/cypress-ai-features

<a id="ref-24"></a>
[24] Cypress Documentation, “Generate tests with cy.prompt.”  
https://docs.cypress.io/app/guides/ai-test-generation

<a id="ref-25"></a>
[25] Cypress API Documentation, “cy.prompt().”  
https://docs.cypress.io/api/commands/prompt

<a id="ref-26"></a>
[26] Cypress Documentation, “Installation.”  
https://docs.cypress.io/app/get-started/install-cypress
