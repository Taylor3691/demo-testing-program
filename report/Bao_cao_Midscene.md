# Midscene.js

## 1. Giới thiệu

Midscene.js là công cụ mã nguồn mở đưa AI thị giác vào tự động hóa và kiểm thử giao diện web. Người kiểm thử mô tả thao tác và kết quả mong đợi bằng ngôn ngữ tự nhiên, sau đó agent quan sát màn hình để thực hiện. Công cụ hỗ trợ các bước như tìm sản phẩm, nhập biểu mẫu và kiểm tra thông báo trên trang. SDK có thể tích hợp vào Playwright hoặc Puppeteer để kết hợp thao tác AI với mã kiểm thử hiện có. Midscene Test cung cấp thêm cách tổ chức test bằng YAML, lifecycle hook và báo cáo thực thi. Với web testing, điểm đáng khảo sát là khả năng nhận diện nội dung đang hiển thị khi khó duy trì locator DOM. Người viết vẫn cần xác định dữ liệu đầu vào và điều kiện pass/fail, đặc biệt với số tiền hoặc quyền truy cập. Báo cáo dùng luồng áp dụng mã giảm giá trên repo EShop để phân tích phần việc AI hỗ trợ và các bước cần kiểm chứng chính xác.

Ý tưởng của Midscene là dùng ảnh chụp màn hình làm đầu vào chung cho việc hiểu và thao tác giao diện. Cách tiếp cận này hướng đến kiểm tra những gì người dùng nhìn thấy, kể cả nội dung không có phần tử DOM riêng như hình vẽ trên Canvas. Dự án có mã nguồn công khai, tài liệu, ví dụ và khoảng 15,4 nghìn sao GitHub tại thời điểm tra cứu. Mức quan tâm đó cho thấy cộng đồng đang theo dõi dự án; độ tin cậy trong kiểm thử phải được đánh giá trên test case cụ thể.

## 2. Nguyên lý

Midscene hướng đến việc thao tác và kiểm tra giao diện theo những gì người dùng nhìn thấy. Kịch bản truyền vào agent có thể là một mục tiêu nhiều bước hoặc một thao tác cụ thể. Với `aiAct()`, agent chụp giao diện hiện tại rồi gửi yêu cầu cùng thông tin hình ảnh đến mô hình. Mô hình phân tích trạng thái và lập kế hoạch cho bước tiếp theo. Bộ định vị xác định vị trí mục tiêu trên ảnh. Adapter của nền tảng chuyển kết quả đó thành thao tác chuột, bàn phím hoặc cảm ứng. Trên web, adapter có thể làm việc với trang Playwright hoặc Puppeteer. Sau hành động, agent quan sát lại giao diện để quyết định tiếp tục hay dừng. Các API tức thời như `aiTap()` chỉ cần tìm mục tiêu cho một hành động đã biết, nên không lập cả chuỗi bước như `aiAct()`. Nhóm insight đọc trạng thái giao diện để trích xuất dữ liệu hoặc kiểm tra điều kiện. Đầu vào mặc định của nhóm này là ảnh; một số lời gọi có thể bổ sung DOM khi cần đọc thuộc tính không hiện trên màn hình. Báo cáo thực thi lưu ảnh và thông tin tác vụ để người kiểm thử xem lại.

![Sơ đồ 1](assets/figure-1-color.png)

*Hình 1. Luồng tương tác của Midscene trong bài kiểm thử web; sơ đồ tổng hợp từ tài liệu chính thức.*

Một assertion AI đánh giá điều kiện trên giao diện vẫn cần kết quả mong đợi rõ ràng. Ví dụ, việc nhấn đúng nút “Đặt hàng” chưa chứng minh hệ thống đã lưu đúng số tiền; bài kiểm thử cần đối chiếu thêm dữ liệu đơn hàng qua API nếu kiểm tra cả backend.

## 3. Chức năng

### 3.1. Chức năng thông thường

| Tính năng | Cách hỗ trợ | Mô tả và lợi ích |
| --- | --- | --- |
| Điều hướng | Dùng trang Playwright/Puppeteer hoặc runtime web | Đưa browser đến trang và trạng thái bắt đầu test. |
| Thao tác UI | Click, nhập liệu, rê chuột, cuộn, bàn phím | Mô phỏng thao tác trên menu, biểu mẫu và danh sách. |
| Đọc dữ liệu | Nhóm insight; kết hợp đọc DOM từ nền tảng | Lấy trạng thái và giá trị thực tế để kiểm tra. |
| Chờ điều kiện | `aiWaitFor()` và cơ chế chờ của nền tảng | Tránh kiểm tra trước khi giao diện cập nhật xong. |
| Quản lý phiên | Tận dụng browser/context của nền tảng | Chuẩn bị đăng nhập, nhiều trang và dữ liệu riêng cho test. |
| Tổ chức test | Midscene Test hoặc tích hợp Playwright Test/Vitest | Quản lý vòng đời, chạy test và tổng hợp kết quả. |
| Báo cáo | HTML report và checkpoint tùy chỉnh | Xem lại ảnh, tác vụ và vị trí thất bại. |

*Bảng 1. Chức năng thông thường.*

### 3.2. Chức năng đặc biệt

| Tính năng | Cách hoạt động và lợi ích | Giới hạn |
| --- | --- | --- |
| Định vị bằng hình ảnh | Tìm mục tiêu theo nội dung, biểu tượng và bố cục trên ảnh | Phụ thuộc mô hình, độ rõ của ảnh và khả năng phân biệt mục tiêu. |
| Lập kế hoạch nhiều bước | `aiAct()` quan sát rồi chọn bước tiếp theo theo mục tiêu | Có thể chọn sai đường đi; cần giới hạn phạm vi và assertion. |
| Assertion ngôn ngữ tự nhiên | `aiAssert()` kiểm tra điều kiện thị giác khó biểu đạt bằng DOM | Kết luận AI có thể sai; không thay thế đối chiếu số liệu chính xác. |
| Quan sát trạng thái thoáng qua | `startObserving()` ghi chuỗi ảnh để truy vấn sau thao tác | Có thể bỏ lỡ trạng thái ngắn hơn nhịp ghi. |
| Cache kế hoạch/định vị | Tái sử dụng kết quả phù hợp, suy luận lại khi cần | Cache XPath không áp dụng cho mọi nội dung; không cache kết quả assertion. |
| Custom Node trong Midscene Test | Gom thao tác nghiệp vụ thành bước YAML dùng lại | Logic nghiệp vụ tùy chỉnh vẫn cần được lập trình và kiểm tra. |

*Bảng 2. Chức năng đặc biệt.*

Trong EShop, coupon nằm ở trang Checkout. Mô tả “nút Áp dụng cạnh ô mã giảm giá tại Checkout” giúp Midscene thu hẹp mục tiêu. Với AirPods Pro 2 giá 6.000.000 đồng và BIGBUY giảm 50.000 đồng, assertion phải kiểm tra thành tiền 5.950.000 đồng. Đoạn sau minh họa nhánh AI; nó chưa được thực thi trong lần chạy được báo cáo.

```ts
await agent.aiInput('Ô mã giảm giá tại Checkout', { value: 'BIGBUY' });
await agent.aiTap('Nút Áp dụng bên cạnh ô mã giảm giá');
await agent.aiAssert('Thành tiền sau giảm giá là 5.950.000 đồng');
const raw = await page.locator('main .text-green-700 strong.text-lg').innerText();
assert.equal(Number(raw.replace(/[^0-9-]/g, '')), 5950000);
```

`aiAssert()` kiểm tra điều kiện UI bằng AI, không phải lời gọi kiểm thử HTTP API. Phép so sánh số phía sau giữ oracle chính xác, giúp phát hiện trường hợp thông báo thành công nhưng thành tiền sai như nhánh SAVE10 của EShop.

### 3.3. Nhóm API Midscene phục vụ kiểm thử web

Phạm vi thống kê gồm các API chung của Agent và tiện ích kiểm thử liên quan đến web. Các nhóm API dành riêng cho thiết bị di động không được dùng làm khả năng mặc định của web. Tên alias, API thử nghiệm và điều kiện nền tảng được ghi riêng để tránh nhầm khi triển khai.

| Nhóm | API | Chức năng và lợi ích |
| --- | --- | --- |
| Lập kế hoạch | `aiAct()`; alias `ai()` | Thực hiện mục tiêu có nhiều bước theo trạng thái hiện tại. `aiAction` là alias cũ. |
| Click | `aiTap()`, `aiDoubleClick()`, `aiRightClick()` | Tìm mục tiêu rồi click, double-click hoặc mở menu ngữ cảnh. |
| Con trỏ | `aiHover()`, `aiLongPress()` | Rê chuột để mở menu/tooltip hoặc nhấn giữ nếu adapter hỗ trợ. |
| Nhập liệu | `aiInput()`, `aiClearInput()`, `aiKeyboardPress()` | Nhập, xóa, gõ phím; hỗ trợ kiểm thử biểu mẫu và phím tắt. |
| Di chuyển | `aiScroll()`, `aiPinch()` | Cuộn hoặc thu phóng. Pinch trên web cần Chromium và bật `enableTouchEventsInActionSpace`. |
| Trích xuất | `aiQuery()`, `aiBoolean()`, `aiNumber()`, `aiString()`, `aiAsk()` | Trả dữ liệu cấu trúc, giá trị đơn hoặc câu trả lời về UI. |
| Định vị | `aiLocate()` | Trả thông tin vị trí mục tiêu; hỗ trợ kết hợp với thao tác tùy chỉnh. |
| Kiểm tra | `aiAssert()`, `aiWaitFor()` | Kiểm tra điều kiện hoặc chờ điều kiện bằng mô tả tự nhiên. |

*Bảng 3. API tương tác và phân tích giao diện Midscene.*

| Nhóm | API / cấu hình | Chức năng và lợi ích |
| --- | --- | --- |
| Quan sát liên tục | `startObserving()`, `observer.stop()` | Tạo `UIObservation`; dùng các API insight trên chuỗi khung hình đã ghi. |
| Chạy workflow | `runYaml()`, `runGherkinScenario()` | Chạy mô tả workflow; Gherkin/BDD đang ở trạng thái Beta. |
| Ngữ cảnh AI | `setAIContext()`, `freezePageContext()`, `unfreezePageContext()` | Bổ sung kiến thức ứng dụng hoặc tái sử dụng snapshot cho các truy vấn; cần làm mới sau khi UI đổi. |
| Mã tùy chỉnh | `evaluateJavaScript()` | Chạy biểu thức JavaScript trong trang được điều khiển; API này chỉ có trên Web Agent. |
| Bằng chứng | `recordToReport()`, `reportFile` | Chèn nội dung/ảnh vào report và lấy đường dẫn report. |
| Sử dụng mô hình | `metrics`, callback `onLLMUsage` | Đo sử dụng mô hình, hỗ trợ phân tích độ trễ và chi phí. |
| Cache | `cache`, `flushCache()` | Điều khiển tái sử dụng kế hoạch/định vị và ghi cache. |
| Vòng đời | `destroy()` | Dọn tài nguyên của agent sau test. |
| Hợp nhất report | `ReportMergingTool`, `append()`, `mergeReports()`, `clear()` | Gom báo cáo nhiều agent thành một report. |
| Xử lý report | `splitReportFile()`, `reportFileToMarkdown()`, `mergeReportFiles()` | Xuất dữ liệu/ảnh hoặc hợp nhất report bằng SDK `@midscene/core`. |
| API chưa ổn định | `_unstableLogContent()` | Ghi thêm nội dung chẩn đoán; không nên phụ thuộc như API ổn định. |
| Tích hợp test | `PlaywrightAgent`, `PlaywrightAiFixture()`, `agentForPage()` | Gắn AI vào trang và vòng đời Playwright Test. |

*Bảng 4. API hỗ trợ tổ chức, chẩn đoán và quản lý thực thi Midscene.*

Midscene Test bổ sung cấu hình dự án, lifecycle hook, chạy đồng thời, retry và custom Node cho thao tác nghiệp vụ. Custom Node có thể gom bước “tạo giỏ hàng mẫu” thành một bước YAML dùng lại; phần gọi API tạo dữ liệu vẫn do người phát triển viết. Midscene cũng có Playground để thử prompt, CLI/Skills để agent bên ngoài điều khiển giao diện, và Chrome Bridge để dùng phiên Chrome hiện có.

### 3.4. Thành phần được kiểm thử

- Biểu mẫu: ô tài khoản, địa chỉ, mã giảm giá và trường bắt buộc.
- Điều hướng: menu, link, modal, tab và chuyển trang.
- Danh sách/bảng: thẻ sản phẩm, bộ lọc, phân trang, dòng đơn hàng.
- Trạng thái UI: loading, thông báo lỗi, toast và nút bị vô hiệu hóa.
- Kết quả nghiệp vụ hiển thị: tổng tiền và mã đơn, cần đối chiếu backend khi kiểm thử toàn luồng.

- Nội dung trực quan: icon và vùng Canvas không có phần tử DOM riêng cho từng mục tiêu.

| Thành phần | Điểm phù hợp với Midscene | Giới hạn và cách kiểm tra |
| --- | --- | --- |
| Icon/Canvas | Nhận diện trực tiếp bằng ảnh, giảm nhu cầu viết bộ định vị riêng | Kiểm tra icon giống nhau, ảnh mờ, mục tiêu bị che. |
| Biểu mẫu đổi bố cục | Mô tả trường theo ý nghĩa và vị trí tương đối | Thử trường trùng nhãn; so sánh với locator label/test ID ổn định. |
| Bảng đổi cấu trúc | `aiQuery()` đọc các dòng theo mô tả | Đối chiếu số dòng, phân trang, số tiền và đơn vị. |
| Toast ngắn | Ghi chuỗi khung hình để kiểm tra sau thao tác | Thử các thời lượng toast khác nhau để phát hiện khả năng bỏ lỡ. |
| Tiền và quyền | AI hỗ trợ thao tác; DOM/API kiểm chứng chính xác | Không kết luận backend đúng chỉ từ hình ảnh. |

*Bảng 5. Thành phần và phạm vi phù hợp theo cơ chế Midscene; chưa phải kết quả đo độ chính xác.*

Ví dụ, thẻ sản phẩm đổi class từ `.product-card` sang `.item` có thể làm hỏng script chỉ bám class. Mô tả “thẻ Tai nghe AirPods Pro 2, giá 6.000.000 đồng” cho Midscene cơ hội tìm lại theo ảnh và nội dung còn giữ nguyên. Tuy nhiên, locator theo role, label hoặc `data-testid` của Playwright cũng có thể tiếp tục chạy khi class đổi. Phần giá trị cần đo là công bảo trì tiết kiệm được và số lần AI tìm đúng mục tiêu sau thay đổi.

## 4. Các quy trình kiểm thử

### 4.1. E2E, hồi quy và demo trên EShop

Demo dùng repo `eshop-sut`, commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`, với React/Vite tại `http://localhost:5173` và backend Express/SQLite tại `http://localhost:3000`. Đặc tả đối chiếu là tài liệu yêu cầu nghiệp vụ EShop, nhất là FR-07, FR-08, FR-09 và FR-10. Luồng đi qua web, API và CSDL cục bộ; EShop không tích hợp cổng thanh toán thật hoặc sandbox bên thứ ba trong demo này.

Mỗi lần chạy tạo một tài khoản test mới để không vướng giới hạn một lần dùng coupon. Người dùng đăng nhập qua UI, thêm một **Tai nghe AirPods Pro 2** giá **6.000.000 đồng** từ trang danh sách, mở giỏ rồi tới Checkout. Với `SAVE10`, FR-09 yêu cầu giảm 10%, tức còn **5.400.000 đồng**. Test ghi lại sai lệch nhưng không tạo đơn với số tiền sai; sau đó đổi sang `BIGBUY`, giảm cố định 50.000 đồng để tiếp tục nhánh checkout có kỳ vọng **5.950.000 đồng**. Cuối luồng, test gọi `GET /api/orders/my-orders` để kiểm tra số tiền, trạng thái đơn và kiểm tra lại giỏ theo FR-08.

![Quy trình demo EShop](assets/eshop-e2e-color.png)

*Hình 2. Luồng demo EShop gồm nhánh kiểm tra SAVE10 và nhánh BIGBUY để đối chiếu đơn hàng qua API. Các nhãn FAIL là lỗi thực tế đã tái hiện, không phải lỗi của công cụ điều khiển browser.*

| Công đoạn | Playwright theo script xác định | Khi bật AI trong Midscene |
| --- | --- | --- |
| Chuẩn bị và đăng nhập | Tạo user qua API, điền form và lấy token | Vẫn dùng lệnh trực tiếp; không đưa thông tin đăng nhập vào prompt |
| Chọn AirPods Pro 2 | Locator tìm thẻ sản phẩm rồi click Thêm vào giỏ | `aiTap()` tìm nút theo tên sản phẩm trong mô tả |
| Nhập SAVE10/BIGBUY | `fill()` vào placeholder Checkout | `aiInput()` định vị ô theo mô tả và nhập mã |
| Áp dụng mã | Click nút Áp dụng đã xác định | `aiTap()` chọn nút cạnh ô mã |
| Đọc thành tiền | Đọc DOM và chuẩn hóa thành số | `aiNumber()` đọc số tiền; đối chiếu thêm với DOM |
| Xác minh đơn | Gọi API, so sánh 5950000 và pending | Giữ cùng phép đối chiếu API xác định |
| Kiểm tra sau checkout | Kiểm tra số dòng giỏ bằng 0 | Giữ cùng oracle để phát hiện giỏ chưa bị xóa |

*Bảng 6. Vị trí sử dụng AI trong demo Midscene. Lần chạy được ghi nhận dùng `RUN_AI=0`, nên chưa kiểm chứng độ chính xác của nhánh AI.*

Trong EShop, phần có thể giao cho AI là nhận diện nút của đúng sản phẩm hoặc tìm ô coupon khi bố cục đổi. Phép tính giảm giá và trạng thái CSDL cần oracle xác định. Lỗi SAVE10 minh họa rõ điều này: thông báo “Áp dụng thành công” vẫn xuất hiện dù thành tiền sai. Khả năng hoàn thành thao tác vì vậy cần được đánh giá tách với khả năng phát hiện lỗi; lần chạy này chưa so sánh độ bền khi đổi UI hoặc đo chi phí AI.

### 4.2. Component testing

Midscene có thể thao tác component đã render trên một trang host như Storybook. Việc mount, cấp props, mock dependency và kiểm tra sự kiện thuộc framework host. Tích hợp Midscene với Playwright không tự tạo ra khả năng mount component của Playwright Component Testing.

![Sơ đồ 3](assets/figure-4-color.png)

*Hình 3. Kiểm thử component thông qua môi trường host; Midscene.js đảm nhiệm phần tương tác browser.*

### 4.3. API testing và đối chiếu backend

Midscene tập trung vào GUI; `aiAssert()` kiểm tra UI bằng AI, không phải API gửi request HTTP. Để kiểm thử endpoint, cần HTTP client như `fetch` hoặc Playwright `APIRequestContext`, rồi so sánh status, schema và dữ liệu. API cũng có thể chuẩn bị dữ liệu hoặc đối chiếu đơn sau thao tác UI.

![Sơ đồ 4](assets/figure-5-color.png)

*Hình 4. API testing qua công cụ tích hợp; các lời gọi HTTP nằm ngoài API AI của Midscene.js.*

### 4.4. Accessibility testing

Midscene có thể hỗ trợ kiểm tra điều kiện nhìn thấy như thành phần bị che hoặc thông báo hiển thị không đầy đủ. Để đánh giá khả năng truy cập có hệ thống, cần bộ quét như axe, kiểm thử bàn phím và screen reader theo phạm vi. Nhận xét thị giác bằng AI không đủ để kết luận trang đạt WCAG.

![Sơ đồ 5](assets/figure-6-color.png)

*Hình 5. Quy trình accessibility kết hợp. Kết quả AI là thông tin hỗ trợ để xác minh.*

### 4.5. Kiểm thử trực quan, theo dữ liệu và thăm dò

Midscene kiểm tra trực quan qua điều kiện ngữ nghĩa như “modal hiển thị đầy đủ và không che nút xác nhận”. So sánh theo pixel cần snapshot và baseline riêng. Runner có thể lặp cùng kịch bản cho mã hợp lệ, hết hạn và không tồn tại. `aiAct()` còn có thể hỗ trợ khám phá đường đi UI; phát hiện có giá trị cần chuyển thành test hồi quy với điều kiện rõ ràng.

![Sơ đồ 6](assets/figure-7-color.png)

*Hình 6. Kiểm thử giao diện trực quan; kiểm tra ngữ nghĩa và so ảnh phục vụ hai loại yêu cầu khác nhau.*

Midscene.js không thay thế công cụ kiểm thử tải, quét bảo mật hoặc unit test. Chạy nhiều browser có AI cũng chưa tạo thành phép đo tải backend phù hợp vì thời gian mô hình và thao tác UI làm thay đổi phép đo.

## 5. Reporting

Midscene tạo HTML report của agent trong `midscene_run/report/` theo cấu hình mặc định. Report cho phép xem tác vụ và ảnh để kiểm tra agent đã quan sát/thao tác gì; `recordToReport()` bổ sung checkpoint do người viết chỉ định. Có thể chọn HTML tự chứa hoặc HTML kèm thư mục tài nguyên, hợp nhất nhiều report, và xuất dữ liệu sang JSON/Markdown để xử lý tiếp. Report agent phục vụ phân tích hành động; kết luận toàn bộ test còn phụ thuộc assertion và test runner.

![HTML report Midscene trên EShop](assets/eshop-midscene-report.png)

*Hình 7. HTML report thật của demo EShop tại checkpoint SAVE10; ảnh cho thấy UI báo áp dụng mã thành công nhưng thành tiền sai. Checkpoint được ghi bằng `recordToReport()` trong lần chạy xác định.*

Khi test áp dụng mã thất bại, người kiểm thử mở checkpoint trước và sau thao tác, xem ô nào được nhập, thông báo nào xuất hiện và tổng tiền đổi ra sao. Với lần chạy có AI, cần xem cả các bước định vị/lập kế hoạch liên quan để phân biệt chọn nhầm mục tiêu với lỗi nghiệp vụ. Có thể lưu report agent cùng report Playwright theo mã test trong CI để truy về cùng một lần chạy.

| Nội dung báo cáo | Cách dùng khi phân tích lỗi |
| --- | --- |
| Ảnh và checkpoint | So sánh trước/sau để xem mục tiêu nào bị thao tác sai. |
| Bước định vị/lập kế hoạch | Phân biệt AI chọn sai hành động với ứng dụng xử lý sai. |
| Thời gian và metrics | Theo dõi tác vụ chậm, số lần gọi mô hình và sử dụng tài nguyên. |
| Report runner | Gắn report agent với test case, assertion và trạng thái pass/fail. |
| JSON/Markdown xuất từ report | Phân tích thêm hoặc đính kèm bằng chứng cho lỗi. |

*Bảng 7. Thông tin phục vụ reporting và debugging của Midscene.*

### 5.1. Kết quả demo EShop ngày 29/10/2026

| Assertion theo đặc tả | Kỳ vọng | Thực tế ghi nhận | Kết quả |
| --- | --- | --- | --- |
| FR-07: thêm AirPods từ trang danh sách | Một dòng đúng sản phẩm | Một dòng AirPods Pro 2 | PASS |
| FR-09: SAVE10 trên đơn 6.000.000 | 5.400.000 đồng | 60.000.000 đồng | FAIL |
| FR-09: BIGBUY trên đơn 6.000.000 | 5.950.000 đồng | 5.950.000 đồng | PASS |
| FR-08: checkout tạo đơn của user test | Có đơn qua API | Có đơn | PASS |
| FR-08: số tiền đơn đã lưu | 5.950.000 đồng | 5.950.000 đồng | PASS |
| FR-10: trạng thái đơn mới | pending | pending | PASS |
| FR-08: giỏ được xóa sau checkout | Không còn dòng sản phẩm | Còn một dòng | FAIL |

*Bảng 8. Bảy assertion trên repo EShop: 5 PASS và 2 FAIL. Đây là kết quả của lần chạy xác định, không phải benchmark AI.*

Test tiếp tục ghi bằng chứng sau assertion sai và trả exit code **1** ở cuối. HTML checkpoint có trạng thái hoàn tất chỉ cho biết ảnh đã được ghi; kết luận kiểm thử phải đọc cùng bảng assertion và JSON kết quả. Backend `apply-coupon` đang tính giảm phần trăm bằng `total_amount * (1 - discount_value)` thay vì `total_amount * discount_value / 100`; Checkout không gọi `clearCart()` khi thành công. Đây là nguyên nhân xác định từ mã nguồn cho hai sai lệch đã quan sát. Repo giữ nguyên các lỗi để phục vụ kiểm thử.

## 6. AI Supporting

### 6.1. AI thay đổi công đoạn kiểm thử như thế nào?

| Công đoạn | Automation truyền thống | Khi dùng AI của Midscene | Tác động và giới hạn |
| --- | --- | --- | --- |
| Nhận diện mục tiêu | Người viết chọn locator | Mô hình định vị từ ảnh và mô tả | Giảm công viết bộ định vị; có thể nhận nhầm icon hoặc vùng giống nhau. |
| Chọn bước tiếp theo | Script quy định chuỗi bước | `aiAct()` quan sát và lập kế hoạch lại | Linh hoạt với UI biến động; cần điều kiện dừng và phạm vi rõ. |
| Đọc dữ liệu | Selector và quy tắc parse | Nhóm insight diễn giải nội dung UI | Hữu ích khi cấu trúc đổi; có rủi ro sai số, bỏ sót dòng. |
| Kiểm tra giao diện | Assertion text/thuộc tính/snapshot | `aiAssert()` đánh giá điều kiện thị giác | Biểu đạt được yêu cầu theo cách người dùng thấy; kết luận có thể sai. |
| Trạng thái thoáng qua | Chờ DOM hoặc bắt sự kiện | Ghi chuỗi khung hình rồi truy vấn | Có thể xem lại toast đã mất, nhưng phụ thuộc nhịp ghi. |
| UI thay đổi | Sửa locator khi hợp đồng định vị đổi | Định vị lại bằng ảnh, cache phù hợp được tái dùng | Có thể giảm công sửa; cũng có thể bỏ qua thay đổi đáng lẽ test phải báo. |

*Bảng 9. Phần việc chuyển từ quy tắc tường minh sang suy luận thị giác.*

Ví dụ, thông báo “thành công” có trong DOM nhưng bị modal che. Một assertion chỉ kiểm tra text chưa diễn đạt đủ yêu cầu người dùng phải nhìn thấy thông báo. Midscene có thể bổ sung kiểm tra thị giác về modal và vùng hiển thị. Số tiền vẫn cần phép so sánh chính xác; mô hình đọc đúng thông báo chưa chứng minh phép tính giảm giá đúng.

### 6.2. Playground, Skills và tích hợp AI

Playground giúp thử prompt và xem khả năng tương tác/nhận diện trước khi đưa vào test. Skills và CLI cho phép coding agent bên ngoài điều khiển giao diện bằng Midscene. Custom Node trong Midscene Test giúp đưa thao tác nghiệp vụ do lập trình viên định nghĩa vào YAML. Các chức năng này hỗ trợ viết và thực thi test, không mặc định cung cấp hệ thống tự giải thích nguyên nhân gốc của mọi lỗi.

Midscene hiện đã ngừng cung cấp MCP server; 1.9.8 là phiên bản cuối có MCP. Với phiên bản khảo sát 1.17.2, hướng tích hợp coding agent là Skills/CLI theo tài liệu hiện hành.

### 6.3. Mức độ đáp ứng kỳ vọng

Midscene đã có API thực hiện và kiểm tra UI theo mô tả tự nhiên. Cần chạy cùng bộ test trên UI gốc, UI đổi bố cục và UI cố ý chứa lỗi để xác định lợi ích thực tế. Một lời gọi `aiAct()` có thể gồm nhiều lượt quan sát và suy luận; số dòng code không đại diện cho thời gian hoặc chất lượng phát hiện lỗi. Lần chạy EShop xác định đã kiểm tra cả UI và đơn hàng qua API, ghi nhận 5 assertion PASS và 2 FAIL. Chưa gọi mô hình AI nên chưa kết luận độ chính xác định vị hoặc mức tiết kiệm chi phí AI.

## 7. Tổng kết

| Tiêu chí | Midscene.js 1.17.2 |
| --- | --- |
| Nguyên lý hoạt động | GUI Agent dùng ảnh để định vị, lập kế hoạch, tương tác và kiểm tra UI. |
| Cài đặt | Mức trung bình: package, browser adapter và cấu hình mô hình; có Midscene Test cho YAML. |
| Cộng đồng, tài liệu | Kho mã, tài liệu API, ví dụ tích hợp, cộng đồng GitHub; khoảng 15,4 nghìn sao tại lúc tra cứu. |
| Dạng kiểm thử | E2E, smoke, hồi quy UI, kiểm tra thị giác; component/API/a11y cần môi trường hoặc công cụ tích hợp. |
| Hệ điều hành | Web chạy theo Node/browser adapter trên Windows, macOS, Linux; minh họa kiểm chứng trên macOS. |
| Ngôn ngữ lập trình | SDK JS/TS; YAML cho Midscene Test; Gherkin/BDD Beta. |
| Chi phí | Mã nguồn MIT; thêm tài nguyên chạy và chi phí mô hình tùy lựa chọn. |
| AI dùng ở bước nào | Định vị ảnh, chọn bước qua `aiAct()`, trích xuất và kiểm tra UI bằng insight. |
| Reporting | HTML report có ảnh/tác vụ, checkpoint, hợp nhất và xuất dữ liệu report. |
| Điểm phù hợp | Nội dung thiên về hình ảnh, thiếu locator thuận tiện hoặc cần assertion thị giác. |
| Giới hạn | Có thể định vị/đánh giá sai; cần assertion chính xác cho số liệu và backend. |

*Bảng 10. Tổng hợp đặc điểm Midscene.*

Với luồng mua hàng, nên khảo sát Midscene tại bước tìm nội dung và kiểm tra điều kiện nhìn thấy. Bước tính tiền và xác minh đơn vẫn cần nguồn đối chiếu chính xác. Quyết định áp dụng dựa trên số lỗi phát hiện được, công bảo trì, thời gian và chi phí chạy trên bộ test của dự án.

## 8. Cài đặt và chạy demo EShop

### 8.1. Môi trường và dữ liệu

Demo kiểm chứng ngày 29/10/2026 trên Node.js 24.18.0, npm 11.16.0 và Google Chrome ở macOS. Công cụ dùng `@midscene/web 1.17.2` và Playwright. Chọn Node >=22.18 để chạy được toàn bộ bộ demo. Repo EShop đặt ở `eshop-sut/`, cạnh `demo/`.

Backend gốc gọi hàm seed khi được import, có lệnh xóa/tạo lại bảng. Vì vậy launcher sao chép mã backend sang `demo/.runtime/eshop-backend/` rồi chạy với SQLite riêng; không mở database gốc. Mỗi test tạo user mới, không thay đổi tài khoản mặc định hay sửa lỗi trong repo. `frontend-web` dùng trực tiếp mã giao diện của EShop. Admin và mobile nằm ngoài phạm vi demo.

![Môi trường demo EShop Midscene](assets/eshop-setup-midscene.png)

*Hình 8. Runtime, package, API và repo EShop thực tế dùng trong lần chạy; đường dẫn database là bản riêng của demo.*

### 8.2. Khởi động EShop

Mở terminal trong thư mục `demo/`. Lệnh dưới cài dependency và khởi động web cùng backend. Cần có repo tại `../eshop-sut/`; nếu đặt nơi khác, dùng biến `ESHOP_REPO` để chỉ đường dẫn. Launcher kiểm tra cổng 3000 và 5173, không dừng các tiến trình đang chạy của người dùng.

```bash
cd demo
npm ci
node start-eshop.mjs
```

Giữ terminal này chạy. Địa chỉ frontend là `http://localhost:5173`, API là `http://localhost:3000`. Chỉ dữ liệu trong `.runtime/eshop-backend` được seed lại khi khởi động launcher; repo backend gốc giữ nguyên.

### 8.3. Chạy chế độ xác định và xem kết quả

Mở terminal thứ hai trong `demo/`:

```bash
RUN_AI=0 npm run midscene
```

Script tạo user mới, đăng nhập qua UI, thêm AirPods từ trang danh sách, thử SAVE10 rồi BIGBUY, checkout, đối chiếu đơn qua API và kiểm tra giỏ. Chọn nút thêm ở trang danh sách; luồng không đi qua trang chi tiết sản phẩm. Đặc tả đúng được lấy từ README EShop, không lấy giá trị ứng dụng trả về làm kỳ vọng.

Kết quả đã ghi nhận: **5 assertion PASS, 2 FAIL**, tương ứng lỗi tính SAVE10 và lỗi không xóa giỏ sau checkout. Test thu thập đủ bằng chứng rồi trả exit code **1**; đây là kết quả phát hiện lỗi, không phải cài đặt thất bại. HTML report ở `demo/midscene_run/report/eshop-midscene.html`.

![EShop SAVE10 thực tế](assets/eshop-midscene-save10.png)

*Hình 9. EShop áp dụng SAVE10 cho đơn 6.000.000 đồng nhưng hiển thị thành tiền 60.000.000; oracle FR-09 là 5.400.000 đồng.*

![EShop BIGBUY thực tế](assets/eshop-midscene-bigbuy.png)

*Hình 10. Nhánh BIGBUY hiển thị đúng 5.950.000 đồng; sau checkout, API xác nhận đơn mới ở trạng thái pending với cùng số tiền.*

![Giỏ EShop sau checkout](assets/eshop-midscene-cart-after.png)

*Hình 11. Quay lại giỏ sau thông báo checkout thành công: sản phẩm vẫn còn, sai yêu cầu xóa giỏ của FR-08.*

### 8.4. Bật nhánh AI

Bộ mã đã có nhánh AI nhưng lần thực nghiệm trên chưa cấu hình/gọi mô hình. Tạo `.env` rồi điền cấu hình của nhà cung cấp. Biến địa chỉ EShop có thể giữ mặc định:

```bash
cp .env.example .env
```

```dotenv
MIDSCENE_MODEL_BASE_URL=https://your-provider.example/v1
MIDSCENE_MODEL_API_KEY=replace-me
MIDSCENE_MODEL_NAME=replace-me
MIDSCENE_MODEL_FAMILY=replace-me
ESHOP_WEB_URL=http://localhost:5173
ESHOP_API_URL=http://localhost:3000
```

`MIDSCENE_MODEL_FAMILY` phải khớp mô hình có khả năng định vị UI. Nhánh AI dùng `aiInput()` nhập coupon, `aiTap()` điều khiển và `aiNumber()` đọc số tiền; assertion xác định và API vẫn kiểm tra nghiệp vụ.

```bash
RUN_AI=1 npm run midscene
```

### 8.5. Mã adapter của công cụ

Đoạn adapter dưới minh họa cách chọn nhánh AI hoặc locator trực tiếp. Hàm `runEshopFlow()` tổ chức luồng EShop và dùng cùng oracle cho cả hai công cụ; các bước và kỳ vọng đã được mô tả ở phần thực nghiệm.

```ts
import 'dotenv/config';
import { chromium } from '@playwright/test';
import { PlaywrightAgent } from '@midscene/web/playwright';
import { runEshopFlow, runAI, webUrl } from './eshop-flow';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, locale: 'vi-VN' });
await page.goto(webUrl);
const agent = new PlaywrightAgent(page, { reportFileName: 'eshop-midscene' });
try {
  await runEshopFlow({
    name: 'midscene', page,
    fill: async (selector, value, description) => {
      if (runAI) await agent.aiInput(description, { value });
      else await page.locator(selector).fill(value);
    },
    click: async (selector, description) => {
      if (runAI) await agent.aiTap(description);
      else await page.locator(selector).click();
    },
    checkpoint: (name, content) => agent.recordToReport(name, { content }),
    ...(runAI ? { readTotal: () => agent.aiNumber('Số tiền sau giảm giá tại dòng Thành tiền, đơn vị đồng, chỉ trả số') } : {}),
  });
  console.log(`Midscene report: ${agent.reportFile}`);
} finally {
  await agent.destroy();
  await browser.close();
}
```

Phép kiểm tra tiền dùng kỳ vọng cố định theo đặc tả, chẳng hạn `5400000` cho SAVE10 và `5950000` cho BIGBUY. Sau khi UI thông báo thành công, HTTP client đọc đơn của user test và đối chiếu `total_amount` cùng `status`. Khi có lỗi, JSON ghi `pass: false` và tiến trình trả mã 1 sau khi đã lưu ảnh/report.

### 8.6. Kiểm tra khi chạy lại

| Hiện tượng | Cách kiểm tra |
| --- | --- |
| Cổng 3000 hoặc 5173 bận | Dùng phiên EShop đang có hoặc giải phóng đúng cổng; không chạy script `run_servers.sh` của repo vì script đó dừng mọi tiến trình Node. |
| Repo nằm ở thư mục khác | Đặt `ESHOP_REPO` trước khi chạy launcher. |
| Không tìm thấy Chrome | Cài Chrome; adapter Midscene dùng channel Chrome, Stagehand dùng local launcher. |
| Test trả exit code 1, có JSON 5 PASS/2 FAIL | Đây là lỗi EShop đã tái hiện; đọc expected/actual, không đổi oracle cho khớp lỗi. |
| Không có JSON kết quả | Kiểm tra log lỗi khởi động, render hoặc kết nối trước khi kết luận lỗi nghiệp vụ. |
| Coupon đã hết lượt với user cũ | Script tạo user mới mỗi lần chạy; không dùng lại user có lịch sử coupon. |
| Chưa gọi AI | Kiểm tra `AI execution`; cấu hình mô hình rồi chạy `RUN_AI=1`. |

*Bảng 11. Các bước kiểm tra môi trường và kết quả demo EShop.*

## Tài liệu tham khảo

- Midscene.js. Tài liệu API và hướng dẫn sử dụng, tra cứu ngày 28/10/2026: <https://midscenejs.com/reference/>.
- Midscene.js. Kho mã nguồn và giấy phép: <https://github.com/web-infra-dev/midscene>.
- Microsoft. Tài liệu Playwright về locator, assertion và các dạng kiểm thử: <https://playwright.dev/docs/intro>.
- EShop. Đặc tả yêu cầu hệ thống, phiên bản 2.0; mã nguồn do nhóm cung cấp, commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`. Thực nghiệm ngày 29/10/2026.
