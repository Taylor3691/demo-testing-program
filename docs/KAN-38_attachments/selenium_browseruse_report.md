## Báo cáo Selenium & Browser Use

### I. Giới thiệu tool

#### a. Selenium:

**Selenium** là một bộ công cụ mã nguồn mở phổ biến trong lĩnh vực **kiểm thử tự động ứng dụng web (Web Automation Testing)**. Công cụ cho phép tự động hóa các thao tác trên trình duyệt như nhấp chuột, nhập dữ liệu, điều hướng và kiểm tra kết quả hiển thị. Selenium hỗ trợ nhiều ngôn ngữ lập trình như Java, Python, C# và JavaScript, đồng thời tương thích với các trình duyệt phổ biến như Chrome, Firefox và Edge. Nhờ đó, Selenium giúp giảm thiểu công việc thủ công, tiết kiệm thời gian và nâng cao hiệu quả kiểm thử phần mềm.

Selenium ra đời vào năm **2004**, được phát triển bởi **Jason Huggins tại ThoughtWorks (Mỹ)**, với tên gọi ban đầu là *JavaScriptTestRunner*, nhằm tự động hóa các tác vụ kiểm thử lặp lại trên ứng dụng web. Sau đó, công cụ được phát triển thành dự án mã nguồn mở và ngày càng phổ biến. Đến năm 2026, Selenium vẫn duy trì vị thế trong lĩnh vực kiểm thử tự động. Theo khảo sát *Stack Overflow Developer Survey 2026*, **12% trong số 10.604 người trả lời câu hỏi về công cụ kiểm thử** cho biết đã sử dụng Selenium trong năm qua, cao hơn Cypress (8,2%) nhưng thấp hơn Playwright (24,9%). Bên cạnh đó, dự án Selenium đạt hơn **34.500 stars trên GitHub** tính đến tháng 10/2026, cho thấy sự quan tâm đáng kể từ cộng đồng lập trình viên.





#### b. Browser Use:

**Browser Use** là một công cụ mã nguồn mở trong lĩnh vực **tự động hóa trình duyệt bằng trí tuệ nhân tạo (AI-powered Browser Automation)**. Công cụ kết hợp các mô hình ngôn ngữ lớn (LLM) với khả năng điều khiển trình duyệt, cho phép thực hiện các tác vụ như nhấp chuột, nhập dữ liệu, điều hướng và trích xuất thông tin thông qua yêu cầu bằng ngôn ngữ tự nhiên. Nhờ khả năng phân tích trạng thái trang web và tự quyết định hành động, Browser Use giúp giảm sự phụ thuộc vào các kịch bản lập trình cố định, mở ra hướng tiếp cận linh hoạt cho tự động hóa và kiểm thử ứng dụng web.

Browser Use ra đời vào năm **2024**, được phát triển bởi **Magnus Müller và Gregor Žunič**, với ý tưởng kết hợp AI và công nghệ thu thập dữ liệu web để tạo ra các tác nhân có khả năng tự tương tác với trình duyệt. Dự án nhanh chóng thu hút sự quan tâm của cộng đồng và tiếp tục được phát triển dưới dạng mã nguồn mở. Tính đến tháng 10/2026, Browser Use đã đạt hơn **118.000 stars và 13.000 forks trên GitHub**, cho thấy sức hút đáng kể trong lĩnh vực tự động hóa bằng AI. Bên cạnh thư viện mã nguồn mở, Browser Use còn phát triển dịch vụ Cloud và API, hỗ trợ triển khai các AI Agent trên hạ tầng trình duyệt đám mây.

---

### II. Nguyên lý hoạt động
#### a. Selenium:

Selenium hoạt động dựa trên kiến trúc điều khiển trình duyệt thông qua **WebDriver**, một giao diện lập trình ứng dụng (API) tuân theo tiêu chuẩn **W3C WebDriver**. Kiến trúc hoạt động của Selenium bao gồm các thành phần chính: **Test Script, Selenium WebDriver API, Browser Driver và Web Browser**.

Khi thực thi một kịch bản kiểm thử (Test Script), các câu lệnh được viết bằng ngôn ngữ lập trình như Python, Java hoặc C# sẽ được thư viện Selenium WebDriver chuyển thành các yêu cầu theo giao thức WebDriver. Các yêu cầu này thường được truyền qua HTTP đến **Browser Driver** tương ứng, chẳng hạn như ChromeDriver đối với Chrome hoặc GeckoDriver đối với Firefox. Browser Driver đóng vai trò trung gian, tiếp nhận và chuyển các lệnh điều khiển đến trình duyệt để thực thi.

Sau khi thực hiện lệnh, trình duyệt gửi kết quả hoặc thông tin lỗi ngược lại thông qua Browser Driver và WebDriver API để kịch bản kiểm thử tiếp tục xử lý. Quá trình này diễn ra theo **cơ chế gửi lệnh – thực thi – phản hồi (Command – Execution – Response)**. Dựa trên kết quả nhận được, kịch bản kiểm thử có thể sử dụng các câu lệnh kiểm tra (assertions) để đối chiếu trạng thái thực tế với kết quả mong đợi.

Đặc trưng của Selenium là **cơ chế tự động hóa dựa trên kịch bản được lập trình sẵn (Script-based Automation)**, trong đó trình tự thực hiện và điều kiện kiểm tra được xác định bởi người viết mã kiểm thử. Nhờ vậy, Selenium cho phép kiểm soát chính xác quá trình thực thi, bảo đảm khả năng tái lập và tính nhất quán của các kịch bản kiểm thử.

<figure>
    <img src="selenium_architecture.png"
         alt="Selenium architecture">
    <figcaption style="text-align:center;font-size:90%">
        <i>Ảnh 1: Kiến trúc và nguyên lý hoạt động của Selenium</i>
    </figcaption>
</figure>





#### b. Browser Use:

Browser Use hoạt động dựa trên kiến trúc **AI Agent kết hợp với mô hình ngôn ngữ lớn (Large Language Model – LLM)** nhằm tự động hóa quá trình điều khiển trình duyệt thông qua các yêu cầu bằng ngôn ngữ tự nhiên. Kiến trúc của Browser Use bao gồm các thành phần chính: **User Task, AI Agent, LLM, Browser Session và Browser Automation Layer**.

Khi nhận được yêu cầu từ người dùng (User Task), **AI Agent** đóng vai trò điều phối quá trình thực thi. Trước tiên, Agent thu thập trạng thái hiện tại của trình duyệt thông qua Browser Session, bao gồm thông tin cấu trúc trang web và hình ảnh giao diện khi cần thiết. Dữ liệu này được đưa vào ngữ cảnh của LLM để phân tích, xác định mục tiêu và lựa chọn hành động phù hợp.

Sau khi LLM đưa ra quyết định, AI Agent chuyển hành động được lựa chọn đến lớp tự động hóa trình duyệt (Browser Automation Layer). Lớp này thực thi các thao tác thông qua cơ chế điều khiển trình duyệt, chủ yếu dựa trên **Chrome DevTools Protocol (CDP)**. Kết quả thực thi và trạng thái trình duyệt sau hành động tiếp tục được thu thập để phục vụ bước xử lý tiếp theo.

Toàn bộ quá trình vận hành theo **vòng lặp quan sát – suy luận – hành động (Observe – Reason – Act)**, trong đó Agent liên tục cập nhật trạng thái môi trường, sử dụng LLM để xác định hành động tiếp theo và thực thi cho đến khi hoàn thành tác vụ hoặc đạt điều kiện dừng.

Khác với Selenium, Browser Use áp dụng **cơ chế tự động hóa dựa trên mục tiêu (Goal-driven Automation)** thay vì yêu cầu xác định trước toàn bộ trình tự thao tác. Nhờ khả năng ra quyết định linh hoạt của LLM, Browser Use có thể điều chỉnh phương án thực hiện khi trạng thái hoặc cấu trúc trang web thay đổi. Tuy nhiên, kết quả thực thi có thể không hoàn toàn nhất quán giữa các lần chạy do phụ thuộc vào quá trình suy luận của mô hình AI.

<figure>
    <img src="browser_use_architecture.png"
         alt="Browser Use architecture">
    <figcaption style="text-align:center;font-size:90%;">
        <i>Ảnh 2: Kiến trúc và nguyên lý hoạt động của Browser Use</i>
    </figcaption>
</figure>

### III. Chức năng
#### a. Selenium:

#### 1. Chức năng chính và chức năng hỗ trợ

Chức năng cốt lõi của **Selenium** là **tự động hóa các thao tác trên trình duyệt web**, cho phép mô phỏng hành vi của người dùng như nhấp chuột, nhập dữ liệu, chọn tùy chọn, điều hướng giữa các trang và tương tác với các thành phần giao diện. Thông qua **Selenium WebDriver**, người kiểm thử có thể xây dựng các kịch bản kiểm thử (test scripts) để thực hiện những thao tác này một cách tự động, đồng thời thu thập trạng thái và kết quả từ ứng dụng. Các kết quả sau đó được đối chiếu với giá trị mong đợi bằng **Assertions (câu lệnh xác nhận)** nhằm phát hiện những hành vi không đúng yêu cầu. Đây là nền tảng giúp Selenium hỗ trợ các hình thức kiểm thử như **kiểm thử chức năng (Functional Testing), kiểm thử hồi quy (Regression Testing)** và **kiểm thử đầu cuối (End-to-End Testing)**.

Bên cạnh chức năng chính, Selenium còn cung cấp nhiều khả năng hỗ trợ nhằm nâng cao hiệu quả kiểm thử. **Selenium IDE** cho phép ghi lại và phát lại các thao tác của người dùng (**Record & Playback**), giúp xây dựng kịch bản kiểm thử đơn giản mà không cần viết toàn bộ mã nguồn. **Selenium Grid** hỗ trợ thực thi kiểm thử song song trên nhiều trình duyệt, hệ điều hành hoặc máy tính khác nhau. Ngoài ra, Selenium còn hỗ trợ **cơ chế chờ (Waits)** để đồng bộ thao tác với các trang web tải dữ liệu động, và **Selenium Manager** giúp tự động quản lý trình điều khiển trình duyệt (browser drivers). Khi kết hợp với các framework kiểm thử như pytest, JUnit hoặc TestNG, Selenium còn có thể triển khai **Data-Driven Testing** (kiểm thử với nhiều bộ dữ liệu), quản lý kết quả và tạo báo cáo kiểm thử.

Những chức năng này giúp **giảm thời gian kiểm thử thủ công, tăng khả năng tái sử dụng kịch bản và nâng cao độ tin cậy của quá trình kiểm thử**, đặc biệt đối với các ứng dụng web có nhiều chức năng hoặc thường xuyên được cập nhật.

#### 2. Bảng tổng hợp các tính năng

| Tính năng | Mô tả | Lợi ích |
|---|---|---|
| **Tự động hóa trình duyệt (WebDriver)** | Điều khiển trình duyệt và mô phỏng thao tác người dùng. | Tự động hóa các quy trình kiểm thử, giảm thao tác thủ công. |
| **Record & Playback (Selenium IDE)** | Ghi lại và phát lại các thao tác trên trình duyệt. | Giúp tạo nhanh kịch bản kiểm thử cơ bản, giảm yêu cầu lập trình ban đầu. |
| **Checkpoints / Assertions** | Kiểm tra trạng thái hoặc kết quả thực tế so với kết quả mong đợi. | Phát hiện lỗi và xác định kịch bản kiểm thử thành công hay thất bại. |
| **Data-Driven Testing** | Kết hợp với thư viện/framework để chạy cùng một kịch bản với nhiều bộ dữ liệu đầu vào. | Tăng độ bao phủ kiểm thử và giảm mã nguồn trùng lặp. |
| **Cross-Browser Testing** | Thực hiện kiểm thử trên Chrome, Firefox, Edge và các trình duyệt được hỗ trợ khác. | Đánh giá tính tương thích của ứng dụng trên nhiều trình duyệt. |
| **Parallel Testing (Selenium Grid)** | Phân phối và thực thi các kịch bản kiểm thử đồng thời trên nhiều môi trường. | Rút ngắn tổng thời gian thực thi bộ kiểm thử. |
| **Synchronization (Waits)** | Chờ các điều kiện như phần tử xuất hiện hoặc có thể tương tác. | Hạn chế lỗi do tốc độ tải trang và xử lý bất đồng bộ. |
| **Browser & Element Interaction** | Tương tác với biểu mẫu, cửa sổ, tab, hộp thoại và các phần tử HTML. | Kiểm thử các luồng tương tác người dùng phức tạp. |
| **Driver Management (Selenium Manager)** | Tự động tìm kiếm, tải và quản lý browser drivers phù hợp. | Đơn giản hóa quá trình thiết lập môi trường kiểm thử. |
| **Debugging & Reporting** | Hỗ trợ kiểm tra lỗi và tích hợp framework để tạo báo cáo kết quả. | Thuận tiện trong việc phân tích, theo dõi và khắc phục lỗi. |

#### 3. Các thành phần được tác động và cách Selenium tìm kiếm phần tử

Selenium chủ yếu tương tác với **các thành phần giao diện của ứng dụng web (Web Elements)** thông qua cấu trúc **DOM (Document Object Model)**. DOM biểu diễn trang HTML dưới dạng cấu trúc cây, trong đó mỗi phần tử như nút bấm (`button`), ô nhập liệu (`input`), liên kết (`a`), biểu mẫu (`form`), danh sách lựa chọn (`select`) hay bảng dữ liệu (`table`) được biểu diễn thành các nút (nodes). Selenium sử dụng cấu trúc này để xác định phần tử cần kiểm thử, tương tác với chúng và truy xuất các thuộc tính hoặc trạng thái liên quan.

Để tìm kiếm phần tử, Selenium WebDriver sử dụng các **bộ định vị (Locators)** như **ID, Name, Class Name, CSS Selector và XPath**. Các Locator đóng vai trò xác định vị trí của phần tử trong DOM dựa trên thuộc tính hoặc cấu trúc HTML. Ví dụ, khi kiểm thử chức năng đăng nhập, Selenium có thể sử dụng ID để tìm ô nhập tên đăng nhập, CSS Selector để xác định nút đăng nhập, sau đó thực hiện thao tác nhập dữ liệu và nhấp chuột. Selenium cung cấp các phương thức như `find_element()` để tìm phần tử đầu tiên phù hợp và `find_elements()` để lấy danh sách các phần tử thỏa mãn điều kiện tìm kiếm.

Sau khi xác định được phần tử, Selenium có thể thực hiện các hành động như **click, send_keys, clear** hoặc đọc nội dung, thuộc tính và trạng thái của phần tử. Đối với các trang web động, Selenium sử dụng cơ chế **Explicit Wait** hoặc **Implicit Wait** để chờ phần tử xuất hiện hoặc đạt trạng thái phù hợp trước khi tương tác, hạn chế lỗi do trang chưa tải xong. Ngoài ra, Selenium còn có khả năng chuyển đổi giữa các cửa sổ, tab, iframe và xử lý các hộp thoại trình duyệt, giúp kiểm thử những luồng tương tác phức tạp.

Nhìn chung, **Selenium tập trung kiểm thử ứng dụng web từ góc nhìn người dùng thông qua trình duyệt**. Công cụ không trực tiếp kiểm tra logic nội bộ hay cơ sở dữ liệu của ứng dụng, nhưng có thể đánh giá gián tiếp hoạt động của các thành phần backend thông qua phản hồi và kết quả hiển thị trên giao diện.





#### b. Browser Use

#### 1. Chức năng chính và chức năng hỗ trợ

Chức năng cốt lõi của **Browser Use** là **tự động hóa các tác vụ trên trình duyệt web bằng trí tuệ nhân tạo (AI-powered Browser Automation)**. Khác với các công cụ dựa trên kịch bản lập trình cố định, Browser Use sử dụng **AI Agent kết hợp với mô hình ngôn ngữ lớn (LLM)** để hiểu yêu cầu bằng ngôn ngữ tự nhiên, phân tích trạng thái trang web và tự quyết định các thao tác cần thực hiện. Công cụ có thể tự động nhấp chuột, nhập dữ liệu, điều hướng, tương tác với biểu mẫu và trích xuất thông tin. Thông qua khả năng quan sát và điều chỉnh hành động theo trạng thái thực tế của trang web, Browser Use có thể thực hiện các quy trình nhiều bước mà không cần xác định trước toàn bộ thao tác.

Trong lĩnh vực kiểm thử ứng dụng web, Browser Use có thể hỗ trợ **kiểm thử chức năng (Functional Testing), kiểm thử đầu cuối (End-to-End Testing)** và kiểm thử khám phá (Exploratory Testing) thông qua các yêu cầu bằng ngôn ngữ tự nhiên. Người kiểm thử có thể mô tả một kịch bản, chẳng hạn như đăng nhập, tìm kiếm sản phẩm và thêm vào giỏ hàng, để AI Agent tự thực hiện các bước tương ứng. Công cụ cũng có thể quan sát kết quả và đánh giá việc hoàn thành tác vụ. Tuy nhiên, để kiểm chứng kết quả một cách chính xác và có thể tái lập, người kiểm thử cần xác định rõ **điều kiện thành công (Success Criteria)** và có thể bổ sung các câu lệnh xác nhận (**Assertions**) bằng mã nguồn hoặc công cụ tích hợp.

Bên cạnh chức năng chính, Browser Use cung cấp nhiều khả năng hỗ trợ như **phân tích giao diện bằng DOM và hình ảnh (Vision)**, trích xuất dữ liệu, quản lý tab, xử lý tác vụ nhiều bước và ghi lại lịch sử thực thi. Công cụ còn cho phép mở rộng chức năng thông qua **Custom Tools**, giúp tích hợp các thao tác được lập trình sẵn, lời gọi API hoặc framework kiểm thử khác. Ngoài khả năng chạy trên trình duyệt cục bộ, Browser Use còn cung cấp dịch vụ **Cloud và API** để triển khai AI Agent trên hạ tầng trình duyệt đám mây.

Những chức năng này giúp **giảm công sức xây dựng kịch bản tự động hóa, tăng tính linh hoạt khi tương tác với giao diện web và hỗ trợ khám phá các luồng sử dụng phức tạp**. Tuy nhiên, kết quả thực thi có thể phụ thuộc vào khả năng của mô hình AI, cách mô tả yêu cầu và trạng thái trang web tại thời điểm thực hiện.

#### 2. Bảng tổng hợp các tính năng

| Tính năng | Mô tả | Lợi ích |
|---|---|---|
| **Natural Language Automation** | Tiếp nhận yêu cầu bằng ngôn ngữ tự nhiên và sử dụng AI Agent để thực hiện tác vụ. | Giảm nhu cầu lập trình chi tiết từng bước tương tác. |
| **AI-Driven Browser Interaction** | AI tự lựa chọn hành động như click, nhập dữ liệu, cuộn trang và điều hướng. | Tự động hóa các quy trình nhiều bước một cách linh hoạt. |
| **DOM & Visual Understanding** | Phân tích cấu trúc trang web và hình ảnh giao diện để nhận diện phần tử. | Hỗ trợ tương tác với các giao diện phức tạp hoặc thay đổi động. |
| **Adaptive Execution** | Quan sát kết quả sau mỗi bước và điều chỉnh hành động khi cần thiết. | Tăng khả năng thích ứng khi giao diện hoặc trạng thái trang web thay đổi. |
| **Result Verification** | Sử dụng AI để đánh giá kết quả tác vụ; có thể bổ sung assertions bằng mã nguồn. | Hỗ trợ kiểm tra hành vi ứng dụng theo tiêu chí mong đợi. |
| **Data-Driven Testing** | Kết hợp mã Python để thực hiện cùng một tác vụ với nhiều bộ dữ liệu đầu vào. | Tăng độ bao phủ kiểm thử và tái sử dụng quy trình. |
| **Data Extraction** | Trích xuất văn bản và thông tin từ trang web, có hỗ trợ đầu ra có cấu trúc. | Thu thập và kiểm tra dữ liệu phục vụ kiểm thử. |
| **Execution History & Debugging** | Lưu lịch sử hành động, kết quả, ảnh chụp màn hình và thông tin lỗi. | Hỗ trợ theo dõi quá trình thực thi và phân tích lỗi. |
| **Custom Tools Integration** | Cho phép định nghĩa hành động tùy chỉnh bằng Python hoặc tích hợp công cụ khác. | Mở rộng khả năng tự động hóa và kiểm tra kết quả chính xác hơn. |
| **Cloud Browser & API** | Hỗ trợ chạy tác vụ trên trình duyệt đám mây, triển khai qua API và nhiều phiên độc lập. | Thuận tiện khi mở rộng quy mô tự động hóa và triển khai trên môi trường từ xa. |

*Lưu ý:* Data-Driven Testing và các assertions có tính xác định không phải những chức năng kiểm thử chuyên dụng được tích hợp sẵn theo cách của một testing framework. Chúng cần được triển khai thông qua mã Python, custom tools hoặc các thư viện kiểm thử bổ sung.

#### 3. Các thành phần được tác động và cách Browser Use tìm kiếm phần tử

Tương tự Selenium, Browser Use chủ yếu tương tác với **các thành phần giao diện web (Web Elements)** như nút bấm (`button`), ô nhập liệu (`input`), biểu mẫu (`form`), liên kết (`a`), danh sách lựa chọn (`select`) và các thành phần tương tác khác. Tuy nhiên, thay vì yêu cầu người kiểm thử định nghĩa trước bộ định vị (Locator) cho từng phần tử, Browser Use sử dụng **AI Agent để xác định phần tử phù hợp dựa trên ngữ cảnh và trạng thái hiện tại của trang web**.

Để nhận diện các thành phần, Browser Use thu thập thông tin từ **DOM (Document Object Model)**, dữ liệu về khả năng truy cập của phần tử (Accessibility) và hình ảnh giao diện (**Screenshots**). Công cụ xử lý những thông tin này thành trạng thái trình duyệt (Browser State), bao gồm nội dung trang, cấu trúc phần tử và danh sách các thành phần có thể tương tác. Các phần tử tương tác được gán **chỉ số (Index)**, giúp AI Agent xác định đối tượng cần thao tác mà không nhất thiết phải sử dụng trực tiếp ID, CSS Selector hay XPath trong yêu cầu.

Ví dụ, khi nhận yêu cầu *"Đăng nhập bằng tài khoản được cung cấp và kiểm tra trang chủ có xuất hiện hay không"*, Browser Use sẽ phân tích giao diện để tìm ô nhập tên đăng nhập, mật khẩu và nút đăng nhập. Sau đó, Agent lựa chọn các phần tử phù hợp, thực hiện thao tác nhập dữ liệu và nhấp chuột. Khi trang web thay đổi, công cụ tiếp tục thu thập trạng thái mới để xác định bước tiếp theo và đánh giá kết quả.

Bên cạnh việc nhận diện phần tử bằng AI, Browser Use cũng hỗ trợ **truy cập phần tử thông qua CSS Selector hoặc thực thi JavaScript** khi sử dụng các công cụ tùy chỉnh hoặc thao tác nâng cao. Điều này cho phép kết hợp khả năng tự động hóa linh hoạt của AI với những thao tác có tính xác định cao. Ngoài ra, công cụ có thể xử lý các hoạt động như chuyển đổi tab, cuộn trang, tải tệp lên và tương tác với các thành phần được tải động.

Nhìn chung, **Browser Use tập trung tương tác với ứng dụng web thông qua khả năng quan sát và ra quyết định của AI Agent**. Cách tiếp cận này giúp giảm sự phụ thuộc vào các bộ định vị được thiết lập thủ công, đồng thời hỗ trợ thích ứng với những thay đổi của giao diện. Tuy nhiên, việc lựa chọn phần tử và đánh giá kết quả vẫn có thể xảy ra sai sót, do đó các kịch bản kiểm thử yêu cầu độ chính xác cao cần kết hợp thêm cơ chế xác nhận độc lập.

---

### IV. Quy trình kiểm thử
#### a. Selenium:
#### 1. Functional Testing (Kiểm thử chức năng)

**Mục tiêu:** Xác minh một chức năng của ứng dụng hoạt động đúng theo yêu cầu, ví dụ đăng nhập hoặc tìm kiếm sản phẩm.

```mermaid
flowchart TD
    A([Bắt đầu]) --> B[Chọn chức năng và xác định yêu cầu]
    B --> C[Thiết lập dữ liệu đầu vào và kết quả mong đợi]
    C --> D[Khởi tạo Selenium WebDriver]
    D --> E[Truy cập trang chứa chức năng]
    E --> F[Định vị phần tử và thực hiện thao tác]
    F --> G[Chờ điều kiện cần thiết]
    G --> H[Thu thập kết quả thực tế]
    H --> I{Kết quả đúng mong đợi?}
    I -- Có --> J[Ghi nhận PASS]
    I -- Không --> K[Ghi nhận FAIL và bằng chứng]
    J --> L[Đóng phiên trình duyệt]
    K --> L
    L --> M([Kết thúc])
```

**Ví dụ:** Nhập tài khoản/mật khẩu hợp lệ, nhấn Đăng nhập và kiểm tra trang đích hoặc trạng thái đăng nhập.

#### 2. End-to-End (E2E) Testing (Kiểm thử đầu cuối)

**Mục tiêu:** Kiểm tra một quy trình nghiệp vụ hoàn chỉnh từ góc nhìn người dùng, có thể đi qua nhiều trang và liên quan đến backend, cơ sở dữ liệu thông qua giao diện.

```mermaid
flowchart TD
    A([Bắt đầu]) --> B[Xác định luồng nghiệp vụ đầu cuối]
    B --> C[Chuẩn bị tài khoản, dữ liệu và môi trường kiểm thử]
    C --> D[Khởi tạo Selenium WebDriver]
    D --> E[Thực hiện bước 1 của quy trình]
    E --> F{Kiểm tra điều kiện trung gian}
    F -- Không đạt --> X[Ghi nhận FAIL và bằng chứng]
    F -- Đạt --> G[Thực hiện các bước nghiệp vụ tiếp theo]
    G --> H[Chờ điều hướng hoặc cập nhật trạng thái]
    H --> I[Kiểm tra kết quả cuối cùng trên giao diện]
    I --> J{Toàn bộ luồng đạt yêu cầu?}
    J -- Có --> K[Ghi nhận PASS]
    J -- Không --> X
    K --> L[Đóng phiên và dọn dữ liệu kiểm thử]
    X --> L
    L --> M([Kết thúc])
```

**Ví dụ:** Đăng nhập → Tìm sản phẩm → Thêm vào giỏ → Đặt hàng → Xác minh thông báo xác nhận. Selenium xác minh hành vi từ trình duyệt; để kiểm tra chính xác dữ liệu nội bộ có thể bổ sung API/DB assertions.


#### 3. Regression Testing (Kiểm thử hồi quy)

**Mục tiêu:** Chạy lại bộ kiểm thử sau khi mã nguồn thay đổi để phát hiện chức năng trước đây hoạt động đúng nay bị ảnh hưởng.

```mermaid
flowchart TD
    A([Có thay đổi mã nguồn hoặc bản phát hành mới]) --> B[Chọn bộ test hồi quy]
    B --> C[Chuẩn bị môi trường và dữ liệu kiểm thử]
    C --> D[Chạy bộ test Selenium qua test runner]
    D --> E[Thực thi từng test case hoặc chạy song song]
    E --> F[Thu thập assertions, logs và ảnh lỗi]
    F --> G{Có test case thất bại?}
    G -- Không --> H[Tổng hợp kết quả PASS]
    G -- Có --> I[Phân tích lỗi: bug hay test không ổn định?]
    I --> J[Ghi nhận lỗi hoặc sửa test phù hợp]
    J --> K[Chạy lại các test liên quan]
    K --> L[Tổng hợp kết quả cuối cùng]
    H --> L
    L --> M[Xuất báo cáo qua pytest, JUnit hoặc Allure]
    M --> N([Kết thúc])
```

**Ví dụ:** Sau khi thay đổi chức năng giỏ hàng, chạy lại các test đăng nhập, tìm kiếm, giỏ hàng và đặt hàng để phát hiện lỗi phát sinh.

#### 5. So sánh ngắn

| Loại kiểm thử | Phạm vi | Vai trò của Selenium |
|---|---|---|
| Functional | Một chức năng hoặc yêu cầu cụ thể | Thao tác UI, quan sát kết quả và hỗ trợ assertions |
| E2E | Quy trình nghiệp vụ qua nhiều bước/hệ thống | Mô phỏng hành trình người dùng trong trình duyệt |
| Regression | Tập hợp các test đã có sau thay đổi mã nguồn | Chạy lại các kịch bản bằng test runner và thu thập kết quả |

> **Ghi chú:** Functional, E2E mô tả **phạm vi kiểm thử**, còn Regression mô tả **mục đích chạy lại các bài kiểm thử**. Vì vậy, một test Functional hoặc E2E cũng có thể thuộc bộ Regression.





#### b. Browser Use:
#### 1. Functional Testing – Kiểm thử chức năng

**Mục tiêu:** Xác minh một chức năng cụ thể hoạt động đúng theo yêu cầu (ví dụ: đăng nhập, tìm kiếm, gửi biểu mẫu).

```mermaid
flowchart TD
    A([Bắt đầu]) --> B[Chọn chức năng và xác định kết quả mong đợi]
    B --> C[Mô tả kịch bản kiểm thử bằng ngôn ngữ tự nhiên]
    C --> D[Khởi tạo Browser Use Agent và phiên trình duyệt]
    D --> E[Agent quan sát trạng thái trang web]
    E --> F[LLM phân tích và chọn hành động]
    F --> G[Agent thực thi hành động trên trình duyệt]
    G --> H{Đã đạt mục tiêu hoặc điều kiện dừng?}
    H -- Chưa --> E
    H -- Rồi --> I[Thu thập trạng thái và kết quả thực tế]
    I --> J{Đáp ứng kết quả mong đợi?}
    J -- Có --> K[Ghi nhận PASS]
    J -- Không --> L[Ghi nhận FAIL và bằng chứng]
    K --> M[Đóng phiên và lưu kết quả]
    L --> M
    M --> N([Kết thúc])
```

**Ví dụ:** Yêu cầu Agent đăng nhập bằng tài khoản hợp lệ, sau đó kiểm tra có chuyển đến trang chính và hiển thị trạng thái đăng nhập thành công hay không.

#### 2. End-to-End (E2E) Testing – Kiểm thử đầu cuối

**Mục tiêu:** Kiểm thử một luồng nghiệp vụ hoàn chỉnh qua nhiều trang hoặc chức năng, từ đầu vào đến kết quả cuối cùng.

```mermaid
flowchart TD
    A([Bắt đầu]) --> B[Xác định luồng nghiệp vụ và tiêu chí hoàn thành]
    B --> C[Cung cấp dữ liệu kiểm thử và mục tiêu cho Agent]
    C --> D[Khởi tạo Agent và trình duyệt]
    D --> E[Quan sát trạng thái hiện tại]
    E --> F[LLM lập kế hoạch bước tiếp theo]
    F --> G[Thực thi thao tác của bước nghiệp vụ]
    G --> H[Kiểm tra trạng thái sau thao tác]
    H --> I{Còn bước nghiệp vụ cần thực hiện?}
    I -- Có --> E
    I -- Không --> J[Đối chiếu kết quả đầu cuối với yêu cầu]
    J --> K{Toàn bộ luồng đạt yêu cầu?}
    K -- Có --> L[Ghi nhận PASS]
    K -- Không --> M[Ghi nhận FAIL và bước gặp lỗi]
    L --> N[Lưu lịch sử và kết thúc phiên]
    M --> N
    N --> O([Kết thúc])
```

**Ví dụ:** Truy cập cửa hàng → tìm sản phẩm → thêm vào giỏ → tiến hành đặt hàng trong môi trường kiểm thử → kiểm tra xác nhận đơn hàng.

#### 3. Exploratory Testing – Kiểm thử khám phá

**Mục tiêu:** Khám phá hành vi ứng dụng và phát hiện các vấn đề tiềm ẩn mà không cần định nghĩa sẵn từng bước thao tác.

```mermaid
flowchart TD
    A([Bắt đầu]) --> B[Xác định phạm vi khám phá và giới hạn an toàn]
    B --> C[Giao mục tiêu khám phá cho Browser Use Agent]
    C --> D[Quan sát giao diện và trạng thái hiện tại]
    D --> E[LLM chọn hướng khám phá hoặc trường hợp bất thường]
    E --> F[Thực thi hành động và thu thập phản hồi]
    F --> G{Phát hiện hành vi đáng ngờ?}
    G -- Có --> H[Ghi lại bước tái hiện và bằng chứng]
    G -- Không --> I[Đánh giá độ bao phủ và hướng tiếp theo]
    H --> I
    I --> J{Hết phạm vi, giới hạn hoặc thời gian?}
    J -- Chưa --> D
    J -- Rồi --> K[Tổng hợp các phát hiện]
    K --> L[Xác minh lại các lỗi nghi ngờ]
    L --> M[Lập báo cáo: lỗi xác nhận, quan sát, hạn chế]
    M --> N([Kết thúc])
```

**Ví dụ:** Yêu cầu Agent khám phá trang đăng ký, thử dữ liệu trống, sai định dạng, thao tác quay lại hoặc gửi biểu mẫu nhiều lần, rồi ghi nhận các hành vi bất thường để kiểm tra lại.

## 4. Tổng kết

| Loại kiểm thử | Trọng tâm | Vai trò của Browser Use |
| --- | --- | --- |
| **Functional** | Một chức năng và kết quả mong đợi | Tự lựa chọn thao tác để hoàn thành kịch bản chức năng |
| **E2E** | Luồng nghiệp vụ từ đầu đến cuối | Điều phối chuỗi hành động qua nhiều màn hình/trạng thái |
| **Exploratory** | Khám phá hành vi và vấn đề chưa biết trước | Linh hoạt chọn hướng kiểm tra theo quan sát và phản hồi |

**Đặc điểm chung:** Trong cả ba quy trình, Browser Use vận hành theo vòng lặp **Observe → Reason → Act**. Điểm khác biệt nằm ở **mục tiêu kiểm thử và cách đánh giá kết quả**, chứ không phải một kiến trúc Agent khác nhau cho mỗi loại hình.

---

### V. Reporting
#### a. Selenium:
Selenium hỗ trợ quá trình **theo dõi kết quả kiểm thử và phát hiện lỗi (Debugging)** thông qua việc ghi nhận trạng thái thực thi, thông báo lỗi (Exceptions), nhật ký hoạt động (Logs) và ảnh chụp màn hình (Screenshots) khi xảy ra sự cố. Các thông tin này giúp người kiểm thử xác định nguyên nhân thất bại, chẳng hạn như không tìm thấy phần tử, thao tác không thành công hoặc thời gian chờ vượt quá giới hạn. Mặc dù **Selenium WebDriver không tích hợp sẵn hệ thống tạo báo cáo kiểm thử hoàn chỉnh**, công cụ có thể kết hợp với các framework như **pytest, JUnit hoặc TestNG** và các tiện ích báo cáo như **pytest-html hoặc Allure Report**. Nhờ đó, kết quả kiểm thử có thể được tổng hợp thành báo cáo trực quan, bao gồm số lượng test case thành công (Passed), thất bại (Failed), bị bỏ qua (Skipped), thời gian thực thi và chi tiết lỗi. Điều này giúp người kiểm thử dễ dàng theo dõi chất lượng ứng dụng, phân tích lỗi và đánh giá hiệu quả của quá trình kiểm thử tự động.

Báo cáo kiểm thử Selenium khi kết hợp với các công cụ như **pytest-html** cung cấp cái nhìn tổng quan về kết quả thực thi các kịch bản kiểm thử. Các thông tin quan trọng bao gồm **tổng số test case, số lượng Passed (thành công), Failed (thất bại), Skipped (bỏ qua)** và thời gian thực thi. Ngoài ra, báo cáo còn hiển thị danh sách các test case cùng trạng thái tương ứng và thông tin lỗi như **AssertionError, kết quả mong đợi và kết quả thực tế**. Những thông tin này giúp người kiểm thử nhanh chóng xác định các chức năng gặp lỗi, hỗ trợ quá trình debugging và đánh giá chất lượng ứng dụng.

<figure>
    <img src="selenium_report.png"
         alt="Selenium report">
    <figcaption style="text-align:center;font-size:90%">
        <i>Ảnh 3: Báo cáo minh họa của Selenium</i>
    </figcaption>
</figure>

#### b. Browser Use:
Browser Use hỗ trợ theo dõi kết quả thực thi và phân tích lỗi (Debugging) thông qua việc ghi lại lịch sử hoạt động của AI Agent (Agent History), bao gồm các hành động đã thực hiện, trang web đã truy cập, ảnh chụp màn hình (Screenshots), thông báo lỗi (Errors) và thời gian thực thi. Những thông tin này giúp người kiểm thử quan sát quá trình ra quyết định của AI, xác định bước xảy ra lỗi và phân tích nguyên nhân khi tác vụ không hoàn thành. Sau khi thực thi, Browser Use cung cấp kết quả cuối cùng và trạng thái thành công hoặc thất bại do Agent đánh giá. Tuy nhiên, Browser Use không tích hợp sẵn hệ thống báo cáo kiểm thử chuyên dụng như các testing framework truyền thống. Để tạo báo cáo tổng hợp với các trạng thái Passed, Failed, chi tiết lỗi và thống kê kiểm thử, người dùng cần kết hợp Browser Use với mã Python hoặc các công cụ báo cáo bên ngoài. Nhờ đó, Browser Use hỗ trợ theo dõi và phân tích quá trình tự động hóa, nhưng vẫn cần bổ sung cơ chế xác nhận độc lập để đảm bảo độ chính xác của kết quả kiểm thử.

Báo cáo thực thi của Browser Use cung cấp thông tin tổng quan về quá trình hoạt động của AI Agent, bao gồm **số lượng tác vụ, trạng thái hoàn thành hoặc thất bại và tổng thời gian thực thi**. Ngoài ra, lịch sử thực thi (**Agent History**) cho phép theo dõi các hành động đã thực hiện, kết quả từng bước và các thông báo lỗi. Những thông tin này, kết hợp với ảnh chụp màn hình (Screenshots) và trạng thái trình duyệt, giúp người kiểm thử xác định nguyên nhân thất bại và hỗ trợ quá trình Debugging. Tuy nhiên, kết quả do Agent tự đánh giá vẫn cần được xác minh bằng các tiêu chí kiểm thử cụ thể để đảm bảo độ chính xác.

<figure>
    <img src="browser_use_report.png"
         alt="Browser use report">
    <figcaption style="text-align:center;font-size:90%">
        <i>Ảnh 4: Báo cáo minh họa của Browser Use</i>
    </figcaption>
</figure>

### VII. Tổng kết
| | Nguyên lí | Kiến trúc | Cài đặt | Cộng đồng | Loại hình kiểm thử | Đa nền tảng | Ngôn ngữ | Chi phí | Tích hợp AI | 
| --- | --- | --- | --- | --- | ---| --- | ---| --- | --- |
| Selenium | Script-based |Test script -> WebDriver -> Browser |  Dễ | Lớn mạnh, lâu đời |Functional, Regression, Data-driven | Windows, MacOS, Linux | Python, JS, .Net/C#, Java, Ruby | Free | Không có sẵn nhưng có thể tích hợp| 
| Browser Use | Agent-based |Task -> Agent -> Browser| Vừa | Đang phát triển mạnh |Functional, Exploratory, E2E | Windows, MacOS, Linux | Chủ yếu là ngôn ngữ tự nhiên| Framework free nhưng sử dụng LLM có thể phát sinh chi phí | Tích hợp sẵn | 

**Selenium và Browser Use có thế mạnh riêng trong kiểm thử tự động ứng dụng web.** Selenium nổi bật về tính ổn định, khả năng kiểm soát chính xác, hỗ trợ đa ngôn ngữ và phù hợp với các bài kiểm thử lặp lại như Regression và Data-driven Testing. Ngược lại, Browser Use có lợi thế về **tính linh hoạt và khả năng tích hợp AI**, cho phép thực hiện các tác vụ bằng ngôn ngữ tự nhiên, đặc biệt hữu ích trong Exploratory và End-to-End Testing. Tuy nhiên, Browser Use còn hạn chế về tính nhất quán và có thể phát sinh chi phí LLM. Nhìn chung, **Selenium phù hợp với kiểm thử có cấu trúc, yêu cầu độ tin cậy cao, còn Browser Use phù hợp với các tác vụ linh hoạt, khó xác định trước kịch bản kiểm thử.**


### VII. AI support cho Browser Use
Điểm đổi mới nổi bật của **Browser Use** so với các công cụ kiểm thử truyền thống như Selenium nằm ở việc **tích hợp trí tuệ nhân tạo (AI) trực tiếp vào quá trình điều khiển trình duyệt**. Trong khi Selenium hoạt động theo cơ chế *Script-based*, yêu cầu người kiểm thử xây dựng trước các kịch bản với thao tác, bộ định vị phần tử (Locator) và điều kiện kiểm tra cụ thể, Browser Use áp dụng cơ chế *Agent-based*, cho phép người dùng mô tả mục tiêu kiểm thử bằng ngôn ngữ tự nhiên. Thay vì chỉ thực hiện tuần tự các lệnh được lập trình sẵn, AI Agent có thể tự xác định những hành động cần thiết để hoàn thành mục tiêu.

Về mặt kỹ thuật, Browser Use tích hợp **mô hình ngôn ngữ lớn (LLM) làm thành phần xử lý và ra quyết định trung tâm của AI Agent**. Công cụ kết nối LLM với trình duyệt thông qua một lớp điều khiển, cung cấp cho mô hình thông tin về trạng thái trang web, các phần tử có thể tương tác, nội dung trang và ảnh chụp màn hình khi cần thiết. Dựa trên thông tin này cùng với mục tiêu ban đầu, LLM phân tích tình huống và lựa chọn hành động phù hợp như nhấp chuột, nhập dữ liệu hoặc điều hướng trang. Browser Use sau đó thực thi hành động trên trình duyệt, thu thập kết quả và tiếp tục cung cấp trạng thái mới cho LLM. Quá trình **Quan sát – Phân tích – Hành động (Observe – Reason – Act)** được lặp lại cho đến khi Agent hoàn thành tác vụ hoặc đạt giới hạn thực thi. Nhờ kiến trúc này, Browser Use có thể kết hợp với nhiều mô hình AI khác nhau mà không phụ thuộc hoàn toàn vào một nhà cung cấp LLM cụ thể.

Sự đổi mới quan trọng của cách tiếp cận này là **chuyển từ tự động hóa dựa trên kịch bản cố định sang tự động hóa dựa trên mục tiêu**. Khi giao diện ứng dụng thay đổi hoặc xuất hiện tình huống chưa được dự đoán trước, Agent có thể quan sát lại và điều chỉnh phương án thực hiện thay vì nhất thiết phải sửa đổi test script như trong các kịch bản truyền thống. Điều này giúp giảm công sức xây dựng và bảo trì kịch bản đối với một số tác vụ, đồng thời mở rộng khả năng ứng dụng trong **Exploratory Testing và End-to-End Testing**, nơi các bước thực hiện có thể phức tạp hoặc khó xác định hoàn toàn từ đầu.

Tuy nhiên, khả năng tự ra quyết định của AI cũng tạo ra những thách thức mới. Do phụ thuộc vào LLM, **kết quả thực thi có thể thiếu tính nhất quán và khó tái lập**, ngay cả khi sử dụng cùng một yêu cầu kiểm thử. Ngoài ra, việc liên tục trao đổi dữ liệu với mô hình có thể làm tăng thời gian xử lý, phát sinh chi phí và đặt ra yêu cầu bảo vệ dữ liệu khi sử dụng dịch vụ AI bên ngoài. Đặc biệt, Agent hoàn thành một tác vụ không đồng nghĩa với việc ứng dụng đã đáp ứng chính xác tất cả yêu cầu kiểm thử; những trường hợp cần độ tin cậy cao vẫn nên sử dụng các cơ chế xác minh độc lập như Assertions. Vì vậy, **Browser Use không đơn thuần thay thế Selenium mà mở ra một hướng tiếp cận bổ sung**, trong đó AI đảm nhận việc phân tích và điều phối hành động, còn các công cụ kiểm thử truyền thống tiếp tục có lợi thế về tính xác định, khả năng kiểm soát và độ ổn định.

### VIII. Cài đặt
#### Prerequisite: 
 
Kiểm tra **python** đã được cài đặt: 
```powershell
python --version
```

#### a. Selenium:

#### Cài đặt Selenium

1. Tiến hành cài đặt **Selenium** với lệnh:
```powershell
pip install -U selenium
```

<figure>
    <img src="selenium_installation_2.png"
         alt="Selenium íntstallation">
    <figcaption style="text-align:center;font-size:90%">
        <i>Ảnh 5: Cài đặt Selenium</i>
    </figcaption>
</figure>

2. Kiểm tra **Selenium** đã được cài đặt bằng lệnh:
```powershell
pip list
```

<figure>
    <img src="selenium_installation_3.png"
         alt="Selenium íntstallation check">
    <figcaption style="text-align:center;font-size:90%">
        <i>Ảnh 6: Kiểm tra cài đặt Selenium</i>
    </figcaption>
</figure>
<br>

> Cách cài đặt Selenium là như nhau trên mọi hệ điều hành (Windows, MacOS, Linux).

#### Kiểm tra Selenium

- Tạo file `selenium_test.py`:

```python
from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver = webdriver.Chrome()

driver.get("https://selenium.dev/documentation")
assert "Selenium" in driver.title

elem = driver.find_element(By.ID, "m-documentationwebdriver")
elem.click()
assert "WebDriver" in driver.title

time.sleep(10)

driver.quit()
```

- Chạy thử chương trình:
```powerpowershell
python selenium_test.py
```

<figure>
    <img src="selenium_installation_4.png"
         alt="Selenium verify">
    <figcaption style="text-align:center;font-size:90%">
        <i>Ảnh 7: Kết quả khi chạy script đơn giản với Selenium</i>
    </figcaption>
</figure>

#### b. Browser Use:

#### Cài đặt Browser Use
1. Tiến hành cài đặt môi trường bằng lệnh:
```powershell
pip install uv
uv venv --python 3.12
```

<figure>
    <img src="browser_use_installation_1.png"
         alt="Browser use installation">
    <figcaption style="text-align:center;font-size:90%">
        <i>Ảnh 8: Cài đặt môi trường cho Browser Use</i>
    </figcaption>
</figure>

2. Kích hoạt môi trường với lệnh:
```powershell
# Windows
.venv/Scripts/activate

# MacOS & Linux
source .venv/bin/activate
```

<figure>
    <img src="browser_use_installation_2.png"
         alt="Browser use installation">
    <figcaption style="text-align:center;font-size:90%">
        <i>Ảnh 9: Kích hoạt môi trường cho Browser Use</i>
    </figcaption>
</figure>

3. Cài đặt Browser Use:
```powershell
uv pip install browser-use
uvx browser-use install
```

<figure>
    <img src="browser_use_installation_3.png"
         alt="Browser use installation">
    <figcaption style="text-align:center;font-size:90%">
        <i>Ảnh 10: Cài đặt Browser Use</i>
    </figcaption>
</figure>

#### Chọn LLM để thiết lập Agent:
- Tạo file `.env` và thiết lập API key cho LLM:
```powershell
# Browser Use LLM
BROWSER_USE_API_KEY=YOUR_KEY
```

> Có thể chọn LLM từ các nền tảng khác (nếu được hỗ trợ), khi ấy key của file `.env` sẽ thay đổi tương ứng.
> 
> Google: GOOGLE_API_KEY=   
> Open AI: OPENAI_API_KEY=   
> Anthropic: ANTHROPIC_API_KEY=

<figure>
    <img src="browser_use_installation_4.png"
         alt="Browser use installation">
    <figcaption style="text-align:center;font-size:90%">
        <i>Ảnh 11: Tạo API key cho Browser Use agent</i>
    </figcaption>
</figure>

### Chạy chương trình để kiểm tra Browser Use
- Tạo file `browser_use_test.py`:

```python
from browser_use import Agent, ChatBrowserUse
from dotenv import load_dotenv
import asyncio

load_dotenv()

async def main():
    llm = ChatBrowserUse()
    task = "Find the number 1 post on Show HN"
    agent = Agent(task=task, llm=llm)
    await agent.run()

if __name__ == "__main__":
    asyncio.run(main())
```
> Với external LLM, script sẽ thay đổi, xem thêm tại [đây](https://docs.browser-use.com/open-source/quickstart)

- Chạy thử chương trình:
```powerpowershell
python browser_use_test.py
```

<figure>
    <img src="browser_use_installation_6.png"
         alt="Browser use installation">
    <figcaption style="text-align:center;font-size:90%">
        <i>Ảnh 12: Kết quả khi chạy script đơn giản với Browser Use</i>
    </figcaption>
</figure>

> Ngoài cách sử dụng python framework, Browser Use còn có thể được cài đặt fully hosted cloud hoặc Browser Use CLI. Có thể xem thêm tại [đây](https://github.com/browser-use/browser-use#which-browser-use-do-i-need).

### IX. References

<a id="ref-1"></a>
[1] Selenium Project, “The Selenium Browser Automation Project,” *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/. [Accessed: Oct. 28, 2026].

<a id="ref-2"></a>
[2] Selenium Project, “Selenium History,” *Selenium*. [Online]. Available: https://www.selenium.dev/history/. [Accessed: Oct. 28, 2026].

<a id="ref-3"></a>
[3] Stack Exchange Inc., “Code Testing tools,” *Stack Overflow Developer Survey 2026*, 2026. [Online]. Available: https://survey.stackoverflow.co/2026/technology/data/code-test. [Accessed: Oct. 28, 2026].

<a id="ref-4"></a>
[4] SeleniumHQ, “Selenium: A browser automation framework and ecosystem,” *GitHub*. [Online]. Available: https://github.com/SeleniumHQ/selenium. [Accessed: Oct. 28, 2026].

<a id="ref-5"></a>
[5] Browser Use, “browser-use/browser-use,” *GitHub*. [Online]. Available: https://github.com/browser-use/browser-use. [Accessed: Oct. 28, 2026].

<a id="ref-6"></a>
[6] Y Combinator, “Browser Use,” *Y Combinator*. [Online]. Available: https://www.ycombinator.com/companies/browser-use. [Accessed: Oct. 28, 2026].

<a id="ref-7"></a>
[7] Browser Use, “Quick start,” *Browser Use Documentation*. [Online]. Available: https://docs.browser-use.com/cloud/quickstart. [Accessed: Oct. 28, 2026].

<a id="ref-8"></a>
[8] Selenium Project, "Selenium Overview," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/overview/

<a id="ref-9"></a>
[9] Selenium Project, "Selenium IDE," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/ide/

<a id="ref-10"></a>
[10] Selenium Project, "Grid," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/grid/

<a id="ref-11"></a>
[11] Selenium Project, "Organizing and Executing Selenium Code," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/webdriver/getting_started/using_selenium/

<a id="ref-12"></a>
[12] Selenium Project, "Selenium Manager," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/selenium_manager/

<a id="ref-13"></a>
[13] Selenium Project, "Locator Strategies," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/webdriver/elements/locators/

<a id="ref-14"></a>
[14] Selenium Project, "Waiting Strategies," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/webdriver/waits/

<a id="ref-15"></a>
[15] Browser Use, "Human Quickstart," *Browser Use Documentation*. [Online]. Available: https://docs.browser-use.com/open-source/quickstart

<a id="ref-16"></a>
[16] Browser Use, "Output Format," *Browser Use Documentation*. [Online]. Available: https://docs.browser-use.com/open-source/customize/agent/output-format

<a id="ref-17"></a>
[17] Browser Use, "Available Tools," *Browser Use Documentation*. [Online]. Available: https://docs.browser-use.com/open-source/customize/tools/available

<a id="ref-18"></a>
[18] Browser Use, "Quick Start," *Browser Use Cloud Documentation*. [Online]. Available: https://docs.browser-use.com/cloud/quickstart

<a id="ref-19"></a>
[19] Browser Use, "Agent System Prompt," *GitHub*. [Online]. Available: https://github.com/browser-use/browser-use/blob/main/browser_use/agent/system_prompts/system_prompt.md

<a id="ref-20"></a>
[20] Browser Use, "Add Tools," *Browser Use Documentation*. [Online]. Available: https://docs.browser-use.com/open-source/customize/tools/add