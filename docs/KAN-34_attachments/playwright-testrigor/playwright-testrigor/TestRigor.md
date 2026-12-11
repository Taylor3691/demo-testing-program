# BÁO CÁO NGHIÊN CỨU CÔNG CỤ KIỂM THỬ TỰ ĐỘNG: TESTRIGOR

## Giới thiệu

testRigor là một nền tảng kiểm thử tự động không mã (No-Code / Codeless) thế hệ mới hoạt động hoàn toàn trên nền tảng điện toán đám mây (Cloud-native). Công cụ cho phép người dùng viết toàn bộ các kịch bản kiểm thử bằng tiếng Anh tự nhiên thuần túy (Plain English), mô phỏng chính xác hành vi và nhận thức thị giác của người dùng cuối. testRigor hỗ trợ kiểm thử đa nền tảng bao gồm Desktop Web, Mobile Web, ứng dụng Native/Hybrid Mobile (iOS & Android), API cũng như các luồng xử lý đa kênh. Hệ thống ứng dụng trí tuệ nhân tạo thị giác máy tính (AI Computer Vision) kết hợp cùng nhận dạng ký tự quang học (OCR) để tương tác trực tiếp trên màn hình hiển thị mà không phụ thuộc vào mã nguồn HTML bên dưới. Nhờ cơ chế tự động sửa lỗi kịch bản (Self-healing), testRigor giúp các tổ chức giảm thiểu tới 99,5% thời gian và chi phí bảo trì kịch bản kiểm thử định kỳ.

Về nguồn gốc và độ thịnh hành, testRigor tiên phong ứng dụng các công nghệ tiên tiến bao gồm AI Computer Vision, nhận dạng ký tự quang học (OCR) và xử lý ngôn ngữ tự nhiên (NLP) để giải quyết bài toán lớn nhất của ngành kiểm thử: sự đứt gãy liên tục của kịch bản do cấu trúc mã nguồn web thay đổi. Về mức độ thịnh hành, testRigor nằm trong top giải pháp No-Code/AI Testing hàng đầu, thuộc danh sách Inc. 5000 (2025) với tốc độ tăng trưởng doanh thu 3 năm đạt trên 521%. [1] Công cụ hiện được hơn 90.000+ công ty (bao gồm nhiều doanh nghiệp Fortune 500) tin dùng để chuyển đổi đội ngũ QA Manual thành Automation Testers mà không cần lập trình. [2] testRigor cũng là nền tảng tiên phong hỗ trợ kết nối trực tiếp với các AI Coding Agents qua giao thức MCP (Model Context Protocol) và Claude Code Skills [3], đang dần thay thế Selenium/Cypress trong kiểm thử UAT, Regression Testing và các luồng người dùng End-to-End.

---

## Nguyên lý

Nguyên lý hoạt động của testRigor được thiết kế theo tư duy "End-User Emulation" – mô phỏng nhận thức thị giác và tương tác của con người trên ứng dụng thay vì bám vào cấu trúc kỹ thuật của cây DOM HTML. Hệ thống vận hành theo quy trình tuần tự 5 giai đoạn khép kín:

1. **INPUT**: Tiếp nhận kịch bản kiểm thử bằng tiếng Anh tự nhiên (*Plain English Scripts*), cấu hình môi trường trình duyệt trên Cloud (*Browser Config*) và bộ dữ liệu kiểm thử (*Test Data*).
2. **PRE-CONDITIONS**: Khởi tạo máy ảo sạch trên hạ tầng đám mây, thiết lập đường truyền bảo mật (Secure Tunnel) nếu cần kiểm thử môi trường nội bộ (`localhost`), và chuẩn bị trạng thái phiên làm việc (*Session State*).
3. **AI ANALYSIS & EXECUTION**: 
   - Bộ xử lý ngôn ngữ tự nhiên (NLP) diễn giải câu lệnh thành ý định thao tác người dùng.
   - AI Computer Vision & OCR quét toàn bộ ảnh chụp màn hình render của trang web.
   - Thuật toán *Smart Element Matching* tự động khớp câu lệnh tiếng Anh với phần tử hiển thị dựa trên nội dung và vị trí tương quan không gian (ví dụ: "below", "to the right of") rồi thực thi kịch bản trên Web & API.
4. **AUTO-WAITING & SELF-HEALING**: Hệ thống tự động chờ các luồng xử lý ngầm (AJAX, chuyển động CSS, tải API) hoàn tất (*Smart Waiting*). Đồng thời, thuật toán *Self-Healing* tự động phân tích và điều chỉnh bộ định vị khi giao diện HTML hoặc bố cục trang web thay đổi (*Auto Fix Locators*), ngăn ngừa việc bài test bị lỗi vô cớ.
5. **OUTPUT & ARTIFACTS**: Trả về trạng thái Pass/Fail, bằng chứng ảnh chụp màn hình từng bước có highlight vị trí tương tác, video quay lại toàn bộ phiên test và tự động đồng bộ kết quả sang các hệ thống quản lý dự án (*Jira/Slack/TestRail*).

![Sơ đồ nguyên lý hoạt động 5 giai đoạn của testRigor](screenshots/testrigor_architecture.png)  
*Hình 2.1: Sơ đồ chi tiết quy trình xử lý tuần tự tích hợp AI của testRigor*

---

## Chức năng

### 1. Các chức năng chính và chức năng phụ

Các chức năng của testRigor được gom nhóm và phân tích theo các nhóm trọng tâm:
- **Viết kịch bản bằng Ngôn ngữ Tự nhiên (Plain English)**: Mô tả mọi hành vi duyệt web bằng câu lệnh tiếng Anh thông thường (ví dụ: `click "Submit"`, `enter "John" into "Name"`), loại bỏ hoàn toàn các bộ định vị XPath và CSS Selectors phức tạp.
- **AI Tự động Diễn giải & Tự phục hồi (AI Interpretation & Self-Healing)**: AI tự chuyển đổi chỉ dẫn cấp cao thành thao tác UI cụ thể; tính năng Self-Healing tự động thích ứng khi giao diện HTML cập nhật, giúp kịch bản kiểm thử không bị đứt gãy.
- **Kiểm thử Đa nền tảng & Quy mô Cloud (E2E & Massive Parallelism)**: Hỗ trợ kiểm thử các luồng End-to-End phức tạp trên nhiều trình duyệt (Chrome, Firefox, Safari, Edge) và Mobile Web; thực thi song song hàng loạt test case trên hạ tầng Cloud mạnh mẽ.
- **Xác thực Đa kênh & Bảo mật (Multi-Channel & 2FA)**: Hỗ trợ trích xuất tự động mã OTP qua Email, tin nhắn SMS hoặc Google Authenticator; giải mã Captcha và quét mã QR.
- **Tái sử dụng & Kiểm thử Hướng dữ liệu (Reusable Rules & Data-Driven)**: Đóng gói các chuỗi thao tác phổ biến (như Luồng Đăng nhập, Checkout) thành các quy tắc dùng chung; truyền dữ liệu từ tệp CSV/Datasets để kiểm thử đa dạng dữ liệu đầu vào.
- **Báo cáo & Phân quyền (Reporting & Team Management)**: Cung cấp Execution Logs chi tiết, ảnh chụp màn hình từng bước, video quay phiên test và phân quyền quản trị trong nhóm QA.

#### Bảng tổng hợp tính năng, mô tả và lợi ích: [8]

| Nhóm tính năng | Tính năng chi tiết | Mô tả hoạt động | Lợi ích thực tiễn |
| :--- | :--- | :--- | :--- |
| **Cú pháp kịch bản** | Viết test bằng Ngôn ngữ Tự nhiên | Mô tả các hành vi ("click", "enter", "check") bằng tiếng Anh tự nhiên (Plain English). | Loại bỏ hoàn toàn rào cản lập trình, giúp QA Manual và BA có thể viết test ngay lập tức. |
| **Trí tuệ nhân tạo** | AI Diễn giải & Self-Healing Locator | Tự động chuyển chỉ dẫn thành thao tác; tự sửa bộ định vị khi HTML hoặc giao diện đổi. | Giảm tới 99,5% công sức và thời gian bảo trì kịch bản kiểm thử khi phần mềm cập nhật. |
| **Bao phủ nền tảng** | Kiểm thử Web E2E & Cross-Browser | Kiểm thử luồng End-to-End xuyên suốt Chrome, Firefox, Safari, Edge và Mobile Web. | Đảm bảo tính nhất quán của ứng dụng trên mọi trình duyệt và thiết bị của người dùng. |
| **Hiệu năng & CI/CD** | Chạy song song & Tích hợp CI/CD | Chạy đồng thời hàng loạt kịch bản trên Cloud; kết nối Jenkins, GitHub Actions, GitLab CI. | Rút ngắn thời gian Regression Testing khi phát hành phiên bản mới. |
| **Dữ liệu & Tái sử dụng**| Data-Driven & Reusable Rules | Quản lý biến từ CSV/Datasets; đóng gói luồng đăng nhập, thanh toán thành hàm dùng chung. | Kiểm thử đa dạng trường hợp dữ liệu mà không cần nhân bản kịch bản kiểm thử. |
| **Báo cáo & Giám sát** | Báo cáo Trực quan & Phân quyền | Cung cấp Step Screenshots, Video bài test, PDF chụp toàn trang và phân quyền nhóm QA. | Quản lý tiến độ minh bạch, phát hiện và tái hiện lỗi phần mềm một cách tức thì. |

### 2. Các thành phần ứng dụng được kiểm thử

testRigor kiểm thử toàn diện ứng dụng web từ Frontend, Backend đến tính năng nâng cao bằng tiếng Anh tự nhiên:
- **Giao diện & UI (UI Components)**: Nút bấm, ô nhập liệu, dropdown, tab, hiệu ứng chuyển động; định vị thông minh theo chữ/vị trí màn hình (không dùng XPath) và so sánh bố cục trực quan (Visual Testing). [4]
- **Logic phía Client**: Xử lý dữ liệu động (SPA không reload), xác thực form/thông báo lỗi và tương tác với Chrome Extensions. [5]
- **Bảo mật & Xác thực**: Tự động lấy mã 2FA/OTP (Email, SMS, Google Authenticator), xử lý Captcha, mã QR và giả lập GPS. [6]
- **Dữ liệu, Tập tin & AI**: Kiểm tra kéo-thả và đọc nội dung file tải về (PDF, Excel, Word); chạy truy vấn Database, gọi/mock REST API; kiểm thử phản hồi của AI Chatbot/LLM. [7]

**Phân tích điểm nổi trội và tác động của AI:**
- *Điểm nổi trội*: testRigor vượt trội hoàn toàn trong việc xử lý các luồng xác thực hai yếu tố (2FA/OTP qua Email/SMS) và đọc trực tiếp nội dung văn bản bên trong các tệp tin tải về (PDF, Excel) mà không đòi hỏi viết thêm thư viện ngoài như các tool code-based.
- *Thành phần được tác động bởi AI*: Trước đây, việc kiểm thử một phần tử (như nút "Mua ngay" của một sản phẩm nằm trong danh sách) đòi hỏi viết selector XPath phức tạp `//div[@class='card'][.//h3[text()='iPhone']]//button`. Với AI của testRigor, tester chỉ cần viết câu lệnh trực quan `click "Mua ngay" below "iPhone"`. AI Computer Vision sẽ tự động quét màn hình render, xác định tọa độ tương quan và click chính xác hệt như thao tác của người dùng thật.

---

## Các quy trình kiểm thử

Dưới đây là các quy trình kiểm thử chính của testRigor được mô hình hóa bằng sơ đồ Mermaid:

### 1. End-to-End Testing (E2E) bằng Ngôn ngữ Tự nhiên
Kiểm thử toàn bộ luồng người dùng thông qua các chỉ dẫn tiếng Anh tự nhiên được AI diễn dịch.

```mermaid
sequenceDiagram
    autonumber
    actor QA as Kỹ sư QA
    participant Cloud as Nền tảng testRigor Cloud
    participant AI as Bộ xử lý AI Vision và NLP
    participant Browser as Trình duyệt trên Cloud
    participant App as Ứng dụng Web

    QA->>Cloud: Soạn kịch bản bằng tiếng Anh tự nhiên Plain English
    Cloud->>Browser: Khởi tạo phiên trình duyệt trên máy ảo Cloud
    Browser->>App: Mở địa chỉ URL trang web cần kiểm thử
    loop Thực thi từng bước kiểm thử
        Cloud->>AI: Gửi câu lệnh kiểm thử và ảnh chụp màn hình
        AI->>AI: Quét màn hình bằng Computer Vision và khớp phần tử
        AI-->>Browser: Thực hiện tương tác vào tọa độ phần tử
        Browser->>Browser: Tự động chờ trang render ổn định Smart Waiting
        Cloud->>Cloud: Lưu ảnh chụp màn hình từng bước Step Screenshot
    end
    Cloud-->>QA: Trả về kết quả Pass hoặc Fail kèm video phiên test
```

### 2. Multi-channel & Security Testing (Xử lý 2FA / OTP)
Quy trình tự động hóa xác thực hai yếu tố thông qua kênh Email hoặc SMS ngoài đời thực.

```mermaid
sequenceDiagram
    autonumber
    participant Script as Kịch bản testRigor
    participant Web as Giao diện Web Đăng nhập
    participant Mail as Hòm thư Email hoặc SMS ảo

    Script->>Web: Nhập thông tin tài khoản và yêu cầu gửi mã xác thực
    Web->>Mail: Gửi mã OTP xác nhận về hòm thư
    Script->>Mail: Ra lệnh trích xuất mã OTP từ hòm thư
    Mail-->>Script: Trích xuất chuỗi số OTP thành công
    Script->>Web: Tự động điền mã OTP vào ô nhập trên giao diện
    Script->>Web: Bấm nút xác nhận đăng nhập
    Web-->>Script: Chuyển hướng vào màn hình Dashboard thành công
```

### 3. API Testing kết hợp UI
Kiểm thử tích hợp dữ liệu từ API vào quy trình kiểm thử giao diện người dùng.

```mermaid
flowchart LR
    Step1["Kịch bản Plain English"] -->|"Gọi API lấy dữ liệu"| Step2["testRigor gửi HTTP Request"]
    Step2 -->|"Phản hồi JSON Payload"| Step3{"Backend Server"}
    Step3 -->|"Lưu trường dữ liệu vào biến"| Step4["Trích xuất giá trị kiểm thử"]
    Step4 -->|"Điền giá trị vào form giao diện"| Step5["Thực thi kiểm thử Web UI"]
    Step5 --> Step6(["Hoàn tất luồng tích hợp API và UI"])
```

---

## Reporting

testRigor cung cấp hệ thống báo cáo và giám sát thời gian thực trực quan trên Cloud:
- **Real-time Cloud Dashboard**: Hiển thị tiến trình thực thi của toàn bộ các test case theo thời gian thực với mã màu trực quan: màu hổ phách (*amber*) biểu thị đang chạy, màu xanh lá (*green*) biểu thị Pass và màu đỏ (*red*) biểu thị Fail.
- **Ảnh chụp màn hình từng bước (Step-by-step Screenshots)**: Mỗi câu lệnh được thực thi đều đi kèm ảnh chụp màn hình có viền highlight màu sắc chỉ rõ vị trí cụ thể mà AI đã tương tác, giúp việc kiểm tra và nghiệm thu kịch bản cực kỳ minh bạch.
- **Video quay lại phiên kiểm thử**: Toàn bộ quá trình chạy bài test từ đầu đến cuối được ghi hình video chất lượng cao, có thể phát lại trực tiếp trên giao diện web để theo dõi luồng tương tác.
- **Execution Logs chi tiết & Tích hợp**: Ghi lại nhật ký chi tiết từng bước thực thi, hỗ trợ xuất báo cáo PDF toàn bộ trang web và kết nối tự động đẩy thông báo sang Jira, Slack, Microsoft Teams khi phát hiện lỗi.

![Báo cáo thực thi và chi tiết log chạy bài test của testRigor](screenshots/image_12.png)  
*Hình 5.1: Màn hình chi tiết nhật ký thực thi (Execution Log) và bằng chứng kiểm thử trên testRigor*

---

## AI Supporting

Là một nền tảng "AI-Native", testRigor tích hợp trí tuệ nhân tạo vào cốt lõi vận hành của toàn bộ hệ thống:
- **Studio AI sinh kịch bản tự động**: Chỉ cần cung cấp URL trang web và mô tả tổng quan, AI sẽ tự động phân tích cấu trúc ứng dụng và tạo ra các test case mẫu hoàn chỉnh mà không cần con người viết tay.
- **AI Computer Vision & OCR**: Phân tích và tương tác với các phần tử giao diện dựa trên hình ảnh thị giác thay vì bám vào mã nguồn HTML, giúp việc định vị không bị ảnh hưởng bởi thay đổi kỹ thuật bên dưới.
- **Tự động phục hồi kịch bản (Self-Healing)**: Khi ứng dụng thay đổi layout, đổi màu sắc, nhãn nút bấm hoặc cấu trúc thẻ, AI tự động thích ứng và sửa đổi bộ định vị để bài test tiếp tục vượt qua thành công, giảm thiểu tối đa các cảnh báo lỗi giả.
- **Hỗ trợ Cloud MCP (Model Context Protocol)**: testRigor là công cụ tiên phong hỗ trợ chuẩn giao thức MCP, cho phép các AI Coding Agents (như Claude Code, Antigravity) trực tiếp điều khiển, kích hoạt và quản lý các bài test trong quy trình phát triển phần mềm tự trị.

**Đánh giá sự chuyển dịch nhờ AI:**
- *Từ A (Kiểm thử bám vào DOM truyền thống)*: Phụ thuộc vào kỹ sư code, kịch bản liên tục đứt gãy khi dev sửa giao diện, mất 70% thời gian cho việc bảo trì kịch bản cũ.
- *Sang B (Kiểm thử AI-driven bằng ngôn ngữ tự nhiên)*: Kịch bản được viết bằng tiếng Anh tự nhiên, AI tự suy luận và tự sửa chữa, mở rộng kiểm thử cho toàn bộ thành viên trong nhóm dự án.
- *Kỳ vọng và giới hạn*: AI của testRigor đã giải quyết xuất sắc bài toán bảo trì và đơn giản hóa kịch bản, tuy nhiên độ trễ từng bước trên Cloud sẽ cao hơn so với mã nguồn chạy trực tiếp trên máy trạm, và chi phí bản quyền SaaS là yếu tố doanh nghiệp cần cân nhắc.

---

## Tổng kết

### Bảng tổng hợp các tiêu chí kỹ thuật của testRigor

| Tiêu chí | Nội dung chi tiết |
| :--- | :--- |
| **Nguyên lý hoạt động** | Vận hành trên nền tảng Cloud AI Engine; ứng dụng Computer Vision & OCR để phân tích giao diện theo thị giác người dùng; tự động phục hồi kịch bản (Self-healing). |
| **Cài đặt (Độ phức tạp)** | Nền tảng Cloud-SaaS 100%, tạo Test Suite trực tiếp trên trình duyệt web mà không cần cài đặt môi trường máy trạm; cấu hình nhanh chóng trong vài phút. |
| **Cộng đồng & Tài liệu** | Tài liệu chính thức đầy đủ, nhiều video hướng dẫn cú pháp Plain English; cộng đồng mã nguồn mở nhỏ, hỗ trợ kỹ thuật chuyên sâu qua kênh Support doanh nghiệp. |
| **Hỗ trợ dạng kiểm thử** | Rất đa dạng: End-to-End (Web, Mobile Web, Native iOS/Android, Desktop), API, Visual Testing, 2FA/OTP (Email, SMS), Audio Testing, File Testing (PDF/Excel). |
| **Hỗ trợ Hệ điều hành** | Thực thi đa nền tảng (Windows, macOS, Linux, iOS, Android) hoàn toàn trên hạ tầng đám mây; người dùng không cần quản lý máy chủ. |
| **Ngôn ngữ lập trình** | Codeless (Không dùng code): Sử dụng hoàn toàn bằng Tiếng Anh tự nhiên (Plain English), không đòi hỏi kỹ năng lập trình. |
| **Chi phí sử dụng** | Thu phí bản quyền SaaS thương mại; bù lại tối ưu hóa chi phí nhân sự và giảm thiểu chi phí bảo trì kịch bản. |
| **Khả năng tích hợp AI** | AI tích hợp từ cốt lõi: Tự sinh test case từ URL, nhận diện giao diện bằng Computer Vision, Self-healing sửa lỗi kịch bản, kết nối giao thức MCP cho AI Agent. |

### Nhận định tổng kết & Đối tượng phù hợp
- **Cấp độ QA phù hợp**: testRigor là giải pháp lý tưởng cho nhóm **High-level QA / Non-low-level tech** bao gồm **Manual QA Testers**, **Business Analysts (BA)** và **Product Managers (PM)**. Công cụ giúp những người am hiểu sâu sắc về nghiệp vụ có thể trực tiếp xây dựng và vận hành kiểm thử tự động mà không bị rào cản lập trình cản trở.
- **Điểm đột phá của AI**: AI đã làm thay đổi hoàn toàn cục diện từ việc "viết code kịch bản chi tiết từng selector dễ vỡ" sang "kiểm thử dựa trên ý định nghiệp vụ của người dùng", giải phóng tới 99% gánh nặng bảo trì bài test cho doanh nghiệp.

---

## Cài đặt

Quy trình thiết lập và cài đặt một bộ kiểm thử trên nền tảng testRigor: [9]

- **a. Bước 1**: Đăng nhập vào ứng dụng testRigor bằng tài khoản của bạn tại [https://testrigor.com](https://testrigor.com).
- **b. Bước 2**: Cấu hình Test Suite kiểm thử website với các thông tin:
  - **Test Suite Name**: Nhập tên bộ test rõ ràng, dễ hiểu.
  - **Type of testing**: Chọn loại kiểm thử (*Desktop Web Testing*, *Mobile Web Testing*, hoặc *Native and Hybrid Mobile*) tùy theo yêu cầu.
  - **URL to run test on**: Nhập URL trang web cần kiểm thử.
  - **Testing credentials...**: (Tùy chọn) Nhập tài khoản/mật khẩu đăng nhập. testRigor sẽ tự động xử lý luồng đăng nhập qua từ khóa `login` mà không cần viết kịch bản riêng.
  - **OS and Browser**: Chọn hệ điều hành và trình duyệt muốn chạy test.
  - **Number of test cases to generate using AI**: Chọn số lượng test case muốn AI tự động sinh ra dựa trên mô tả ứng dụng (từ 0 đến 200). Chọn giá trị **3**.
- **c. Bước 3**: Bấm **Create Test Suite**.

![Giao diện tạo mới Test Suite trên testRigor](screenshots/image_7.png)  
*Hình 8.1: Giao diện cấu hình tạo mới Test Suite và chỉ định số lượng test case sinh bằng AI*

- **d. Bước 4**: Màn hình tiếp theo sẽ hiển thị 3 test case do AI tạo ra. Bạn có thể chỉnh sửa, tạo lại hoặc xóa các test case này. Bấm **Add and Build**.
- **e. Bước 5**: Tại trang danh sách test cases, các test case do AI khởi tạo sẽ tự động thực thi. Trạng thái hiển thị màu **hổ phách (amber)** kèm thông báo tiến độ và thời gian còn lại dự kiến.

![Các test case đang trong tiến trình chạy với trạng thái màu hổ phách](screenshots/image_8.png)  
*Hình 8.2: Các test case do AI khởi tạo đang được thực thi trên môi trường Cloud*

- **f. Bước 6**: Khi hoàn tất, trạng thái chuyển sang màu **xanh (green)** nếu Pass, hoặc màu **đỏ (red)** nếu Fail. Bạn có thể bấm vào để xem log chi tiết.

![Các test case hoàn thành với trạng thái màu xanh Pass](screenshots/image_9.png)  
*Hình 8.3: Trạng thái bài test chuyển sang màu xanh lá sau khi thực thi thành công*

- **g. Bước 7**: Để tạo test case mới, bấm **Add Custom Test Case** ở góc trên bên trái màn hình.

![Nút chức năng Add Custom Test Case](screenshots/image_10.png)  
*Hình 8.4: Vị trí nút chức năng Add Custom Test Case trên giao diện quản trị*

- **h. Bước 8**: Cửa sổ popup xuất hiện, nhập mô tả (*Description*) và các bước kiểm thử (*Test steps*) bằng ngôn ngữ tự nhiên (Plain English). Sau đó bấm **Add and Run**.

![Cửa sổ nhập liệu kịch bản kiểm thử bằng Plain English](screenshots/image_11.png)  
*Hình 8.5: Cửa sổ popup soạn thảo kịch bản kiểm thử bằng tiếng Anh tự nhiên*

- **i. Bước 9**: Cửa sổ đóng lại, test case vừa tạo sẽ lập tức được thực thi trên giao diện danh sách test cases.

![Kịch bản kiểm thử tùy chỉnh hoàn thành thành công](screenshots/image_13.png)  
*Hình 8.6: Test case tùy chỉnh vừa tạo đã thực thi thành công và hiển thị trên danh sách*
