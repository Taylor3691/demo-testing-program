# Stagehand

## 1. Giới thiệu

Stagehand là SDK do Browserbase phát triển để điều khiển trình duyệt bằng lệnh lập trình và ngôn ngữ tự nhiên. Trong kiểm thử web, công cụ có thể tìm trường nhập liệu, thực hiện thao tác và đọc dữ liệu trên trang. Ba API AI chính là `act()`, `observe()` và `extract()`. Người viết có thể dùng AI ở bước nhận diện giao diện, sau đó dùng locator cho thao tác đã xác định. Stagehand v4 điều khiển browser qua Chrome DevTools Protocol (CDP), không cần Playwright làm dependency. Các API trực tiếp giúp chương trình giữ quyền kiểm soát việc điều hướng, nhập dữ liệu và chờ trạng thái. Để dùng Stagehand cho testing, cần bổ sung assertion và cách tổ chức test vì SDK không cung cấp toàn bộ vai trò của test runner. Báo cáo khảo sát công cụ qua luồng áp dụng mã giảm giá, tập trung vào cách phối hợp AI với phép kiểm chứng nghiệp vụ.

Stagehand xuất phát từ nhu cầu kết hợp khả năng hiểu trang của AI với mức kiểm soát của mã tự động hóa. Thiết kế v4 cung cấp các công cụ riêng để chương trình hoặc agent framework bên ngoài điều phối luồng. Dự án có kho mã công khai, tài liệu theo phiên bản, cookbook và khoảng 25,8 nghìn sao GitHub tại thời điểm tra cứu. Số sao phản ánh sự quan tâm của cộng đồng, chưa phải bằng chứng về tỷ lệ phát hiện lỗi hay mức tiết kiệm công bảo trì.

## 2. Nguyên lý

Stagehand v4 tách việc mở trình duyệt khỏi việc tạo đối tượng Stagehand. `localBrowser` mở Chrome cục bộ, còn `browserbase` tạo hoặc kết nối phiên trình duyệt trên dịch vụ Browserbase. `Stagehand.create()` gắn lớp AI vào browser đã có. Đối tượng `page` cung cấp các thao tác trực tiếp như điều hướng, nhập liệu và chụp ảnh. Khi gọi `observe()`, Stagehand phân tích trang để đề xuất các hành động có selector. Lời gọi này trả kết quả cho chương trình lựa chọn, chưa thực thi hành động. `act()` nhận một chỉ dẫn hoặc đối tượng hành động và thực hiện thao tác. Ảnh chụp cấu trúc trang phục vụ thao tác có thể gộp cây accessibility của các frame. `extract()` đọc dữ liệu theo schema; tùy chọn ảnh hỗ trợ trường hợp cần thông tin thị giác. Chương trình có thể lấy selector do AI tìm được rồi dùng `page.locator()` cho bước nhập dữ liệu. Kết quả v4 nằm trong `result.data`, còn thông tin sử dụng và cache nằm ở metadata. Stagehand v4 đã bỏ bộ điều phối `agent()` của v3; người phát triển tự viết luồng hoặc tích hợp agent framework bên ngoài.

![Sơ đồ 1](assets/figure-2-color.png)

*Hình 1. Các lớp điều khiển của Stagehand v4. Nhánh lệnh trực tiếp không cần suy luận AI cho từng thao tác.*

Trong kiến trúc này, việc đọc và thao tác UI vẫn khác với kiểm tra dữ liệu backend. Chẳng hạn, dòng chữ “Đặt hàng thành công” trên trang chỉ là một bằng chứng giao diện. Muốn xác nhận đơn hàng thật sự được lưu với đúng số tiền, bài kiểm thử phải đối chiếu thêm dữ liệu từ API hoặc nguồn kiểm chứng của hệ thống.

## 3. Chức năng

### 3.1. Chức năng thông thường

| Tính năng | Cách hỗ trợ | Mô tả và lợi ích |
| --- | --- | --- |
| Điều hướng | `page.goto()`, `reload()`, `goBack()`, `goForward()` | Đưa browser tới đúng trang và bước trong luồng test. |
| Tương tác trực tiếp | API `page` và `locator` | Nhập liệu, click, chọn giá trị và upload tệp khi đã có mục tiêu rõ. |
| Đồng bộ trạng thái | `waitForSelector()`, `waitForFunction()`, `waitForLoadState()` | Chờ đúng trạng thái thay cho kiểm tra quá sớm. |
| Đọc giá trị | `innerText()`, `inputValue()`, `isVisible()`… | Cung cấp dữ liệu cho assertion xác định. |
| Quản lý phiên/tab | Context, cookie, header, nhiều trang | Chuẩn bị đăng nhập và tách bối cảnh kiểm thử. |
| Bằng chứng | Screenshot, log, metrics; Browserbase replay nếu dùng cloud | Theo dõi diễn biến và chẩn đoán thất bại. |

*Bảng 1. Chức năng thông thường.*

### 3.2. Chức năng đặc biệt

| Tính năng | Cách hoạt động và lợi ích | Giới hạn |
| --- | --- | --- |
| Lệnh tự nhiên | `act()` chuyển chỉ dẫn thành thao tác | Cần chỉ dẫn đủ cụ thể; thành công thao tác chưa đủ kết luận nghiệp vụ đúng. |
| Tách tìm và thực thi | `observe()` trả các Action có selector để chương trình lựa chọn | Người viết cần kiểm tra số lượng và chọn đúng mục tiêu. |
| Trích xuất theo schema | `extract()` trả dữ liệu theo cấu trúc Zod | Đúng kiểu dữ liệu chưa bảo đảm nội dung chính xác. |
| Phối hợp AI và locator | AI nhận diện, mã nguồn tiếp tục bằng lệnh trực tiếp | Locator có thể mất hiệu lực khi trang đổi trạng thái. |
| Replay và self-heal | Tái dùng Action, suy luận lại khi selector không còn giải quyết được theo cấu hình | Có thể che thay đổi UI mà test cần báo; cần lưu log phục hồi. |
| WebMCP | Phát hiện/gọi công cụ do trang đăng ký | Website phải cung cấp công cụ; gọi công cụ không kiểm tra toàn bộ đường tương tác UI. |
| Browser cục bộ/cloud | Cùng luồng mã có thể dùng Chrome local hoặc Browserbase | Cloud bổ sung cấu hình dịch vụ và chi phí tương ứng. |

*Bảng 2. Chức năng đặc biệt.*

Tại Checkout của EShop, `observe()` có thể tìm ô mã giảm giá, còn `fill()` nhập mã vào selector được chọn. Lập trình viên giữ quyền kiểm tra Action trước khi thao tác. Đoạn sau minh họa nhánh AI; nó chưa được thực thi trong lần chạy được báo cáo.

```ts
const { data: candidates } = await stagehand.observe(
  'Find the coupon code input at Checkout',
);
assert.equal(candidates.length, 1, 'Cần xác định duy nhất ô mã giảm giá');
await page.locator(candidates[0].selector).fill('BIGBUY');
const result = await stagehand.act('Click Áp dụng beside the coupon input');
assert.equal(result.data.success, true);
const { data } = await stagehand.extract(
  'Read Thành tiền after the coupon in VND as a number',
  z.object({ total: z.number() }),
);
assert.equal(data.total, 5950000);
```

Schema chỉ quy định `total` là số; assertion phải đối chiếu với 5.950.000 đồng cho BIGBUY. Với SAVE10, kỳ vọng là 5.400.000 đồng nhưng ứng dụng thực tế trả 60.000.000 đồng. `act()` thực hiện thành công bước nhấn nút vẫn có thể đi kèm lỗi nghiệp vụ này.

### 3.3. Nhóm API Stagehand v4 phục vụ kiểm thử web

| Nhóm | API | Chức năng và lợi ích |
| --- | --- | --- |
| Khởi tạo | `localBrowser.launch()/connect()`, `browserbase.launch()/connect()`, `Stagehand.create()` | Tạo browser cục bộ/cloud và lớp AI. |
| AI | `act()`, `observe()`, `extract()` | Thực thi hành động, tìm hành động, đọc dữ liệu theo schema. |
| Vòng đời | `stagehand.close()`, `browser.close()` | Đóng runtime và browser riêng; tránh bỏ sót tài nguyên. |
| Đo lường | `metrics()`, result `metadata`, `logging.onLog` | Theo dõi token, thời gian suy luận, cache và chuỗi sự kiện. |
| Chạy theo lô | `experimentalBatch()` | Gom các thao tác trong service worker để giảm lượt trao đổi SDK; API thử nghiệm. |
| Tab | `context.pages()`, `newPage()`, `activePage()`, `setActivePage()`, `close()` | Quản lý và chọn trang đang thao tác. |
| Phiên | `cookies()`, `addCookies()`, `clearCookies()` | Tạo hoặc xóa trạng thái đăng nhập cho từng test. |
| Cấu hình context | `addInitScript()`, `setExtraHTTPHeaders()`, `getDomainPolicy()`, `setDomainPolicy()` | Chuẩn bị môi trường và kiểm soát miền truy cập. |

*Bảng 3. API AI, quản lý phiên và vòng đời.*

| Nhóm | API `page` / `locator` | Chức năng và lợi ích |
| --- | --- | --- |
| Điều hướng | `goto()`, `reload()`, `goBack()`, `goForward()`, `url()`, `title()`, `close()` | Mở trang và xác nhận bối cảnh điều hướng. |
| Thao tác trang | `click()`, `hover()`, `scroll()`, `dragAndDrop()`, `type()`, `keyPress()` | Điều khiển trực tiếp theo tọa độ hoặc thông tin mục tiêu của API. |
| Chờ | `waitForLoadState()`, `waitForTimeout()`, `waitForFunction()`, `waitForSelector()` | Đồng bộ test; ưu tiên điều kiện cụ thể thay cho chờ cố định. |
| Quan sát trang | `screenshot()`, `pdf()`, `snapshot()`, `evaluate()` | Lấy bằng chứng, cấu trúc trang và dữ liệu JavaScript. |
| Thiết lập và sự kiện | `setViewportSize()`, `addInitScript()`, `setExtraHTTPHeaders()`, `on()` | Kiểm thử kích thước hiển thị, cấu hình trang và đăng ký sự kiện CDP. |
| Tìm và chọn | `locator()`, `first()`, `nth()`, `count()` | Chọn rõ phần tử trong tập kết quả. |
| Thao tác locator | `click()`, `hover()`, `fill()`, `type()`, `selectOption()`, `setInputFiles()`, `scrollTo()`, `sendClickEvent()` | Nhập biểu mẫu, chọn giá trị, tải tệp và thao tác mục tiêu đã biết. |
| Đọc locator | `isChecked()`, `inputValue()`, `isVisible()`, `innerText()`, `innerHtml()`, `textContent()` | Lấy giá trị/trạng thái để assertion xác định. |
| Chẩn đoán locator | `centroid()`, `highlight()` | Xác định tọa độ và đánh dấu mục tiêu để kiểm tra locator. |
| Công cụ trang | `tools()`, `onToolsAdded()`, `onToolsRemoved()`; WebMCP | Phát hiện và theo dõi công cụ do trang cung cấp. |

*Bảng 4. Các nhóm điều khiển trực tiếp của Stagehand v4.*

Các tiện ích bổ sung còn có clipboard, đối tượng response của lần điều hướng, Search và Fetch. Search tìm URL; Fetch lấy nội dung phục vụ agent mà không mở browser. Chúng hỗ trợ chuẩn bị dữ liệu và tác vụ agent, không phải bộ assertion cho HTTP API. Stagehand v4 không cung cấp test runner và không còn `agent()`; cần dùng runner hoặc chương trình kiểm thử riêng để quản lý pass/fail.

### 3.4. Thành phần được kiểm thử

- Biểu mẫu: ô tài khoản, địa chỉ, mã giảm giá và trường bắt buộc.
- Điều hướng: menu, link, modal, tab và chuyển trang.
- Danh sách/bảng: thẻ sản phẩm, bộ lọc, phân trang, dòng đơn hàng.
- Trạng thái UI: loading, thông báo lỗi, toast và nút bị vô hiệu hóa.
- Kết quả nghiệp vụ hiển thị: tổng tiền và mã đơn, cần đối chiếu backend khi kiểm thử toàn luồng.

| Thành phần | Điểm phù hợp với Stagehand | Giới hạn và cách kiểm tra |
| --- | --- | --- |
| Biểu mẫu nhiều bố cục | `observe()` tìm ô theo ý nghĩa; locator điền giá trị | Kiểm tra các trường trùng nhãn và việc chọn nhầm Action. |
| Menu/modal | `act()` nhận chỉ dẫn; lệnh trực tiếp xử lý phần ổn định | Đồng bộ trạng thái mở/đóng trước khi thao tác. |
| Bảng thay cấu trúc | `extract()` đọc dữ liệu theo schema | Đối chiếu dòng bị bỏ sót, phân trang và giá trị số. |
| Trạng thái UI | Đọc visibility/text rồi assertion hoặc dùng extraction | Viết riêng thời gian chờ và điều kiện pass/fail. |
| Canvas và UI ít cấu trúc | Có thao tác tọa độ và tùy chọn ảnh cho extraction | Không mặc định rằng mọi đối tượng trong Canvas đều được AI primitives định vị đúng. |
| Tiền và quyền | Kết hợp DOM/API và assertion xác định | Thành công của `act()` không chứng minh số tiền hay phân quyền đúng. |

*Bảng 5. Thành phần và phạm vi phù hợp theo cơ chế Stagehand; chưa phải kết quả đo độ chính xác.*

Ví dụ, một ô mã giảm giá đổi class nhưng vẫn giữ nhãn có ý nghĩa thì `observe()` có thể tìm lại được selector. Chương trình kiểm tra Action trả về, điền mã rồi xác minh số tiền. Với trang có test ID hoặc label ổn định, Playwright cũng có thể tiếp tục chạy qua thay đổi class. Vì vậy, cần so sánh công duy trì locator trên cùng biến thể UI, thay vì giả định mọi script truyền thống đều dễ hỏng.

## 4. Các quy trình kiểm thử

### 4.1. E2E, hồi quy và demo trên EShop

Demo dùng repo `eshop-sut`, commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`, với React/Vite tại `http://localhost:5173` và backend Express/SQLite tại `http://localhost:3000`. Đặc tả đối chiếu là tài liệu yêu cầu nghiệp vụ EShop, nhất là FR-07, FR-08, FR-09 và FR-10. Luồng đi qua web, API và CSDL cục bộ; EShop không tích hợp cổng thanh toán thật hoặc sandbox bên thứ ba trong demo này.

Mỗi lần chạy tạo một tài khoản test mới để không vướng giới hạn một lần dùng coupon. Người dùng đăng nhập qua UI, thêm một **Tai nghe AirPods Pro 2** giá **6.000.000 đồng** từ trang danh sách, mở giỏ rồi tới Checkout. Với `SAVE10`, FR-09 yêu cầu giảm 10%, tức còn **5.400.000 đồng**. Test ghi lại sai lệch nhưng không tạo đơn với số tiền sai; sau đó đổi sang `BIGBUY`, giảm cố định 50.000 đồng để tiếp tục nhánh checkout có kỳ vọng **5.950.000 đồng**. Cuối luồng, test gọi `GET /api/orders/my-orders` để kiểm tra số tiền, trạng thái đơn và kiểm tra lại giỏ theo FR-08.

![Quy trình demo EShop](assets/eshop-e2e-color.png)

*Hình 2. Luồng demo EShop gồm nhánh kiểm tra SAVE10 và nhánh BIGBUY để đối chiếu đơn hàng qua API. Các nhãn FAIL là lỗi thực tế đã tái hiện, không phải lỗi của công cụ điều khiển browser.*

| Công đoạn | Automation truyền thống | Khi bật AI trong Stagehand |
| --- | --- | --- |
| Chuẩn bị và đăng nhập | Tạo user qua API, nhập form trực tiếp | Giữ lệnh trực tiếp và không đưa thông tin đăng nhập vào prompt |
| Chọn AirPods Pro 2 | Click nút trong thẻ sản phẩm bằng locator | `act()` nhận mô tả nút và tên sản phẩm |
| Nhập SAVE10/BIGBUY | `fill()` theo placeholder Checkout | `observe()` tìm ô; chương trình kiểm tra Action rồi `fill()` |
| Áp dụng mã | Click locator nút | `act()` thực hiện chỉ dẫn nhấn Áp dụng |
| Đọc thành tiền | Đọc DOM thành số | `extract()` trả schema `{ total: number }`, đối chiếu với DOM |
| Xác minh đơn | HTTP client và assertion số tiền/trạng thái | Giữ cùng phép đối chiếu API xác định |
| Kiểm tra sau checkout | Số dòng giỏ phải bằng 0 | Giữ oracle FR-08 để phát hiện giỏ chưa xóa |

*Bảng 6. Vị trí sử dụng AI trong demo Stagehand. Lần chạy được ghi nhận dùng `RUN_AI=0`, nên chưa kiểm chứng độ chính xác của nhánh AI.*

Trong EShop, phần có thể giao cho AI là nhận diện nút của đúng sản phẩm hoặc tìm ô coupon khi bố cục đổi. Phép tính giảm giá và trạng thái CSDL cần oracle xác định. Lỗi SAVE10 minh họa rõ điều này: thông báo “Áp dụng thành công” vẫn xuất hiện dù thành tiền sai. Khả năng hoàn thành thao tác vì vậy cần được đánh giá tách với khả năng phát hiện lỗi; lần chạy này chưa so sánh độ bền khi đổi UI hoặc đo chi phí AI.

### 4.2. Component testing

Stagehand có thể thao tác component đã render trong trang Storybook hoặc một host kiểm thử. SDK không cung cấp cơ chế mount component; framework host đảm nhiệm props, mock dependency và kiểm tra sự kiện. API browser hỗ trợ tương tác, còn test host hoặc runner xác định kết quả.

![Sơ đồ 3](assets/figure-4-color.png)

*Hình 3. Kiểm thử component thông qua môi trường host; Stagehand v4 đảm nhiệm phần tương tác browser.*

### 4.3. API testing và đối chiếu backend

Stagehand tập trung vào browser; `extract()` đọc dữ liệu trang, không phải bộ kiểm thử endpoint HTTP. Cần dùng HTTP client như `fetch` để gửi request và assertion kiểm tra status, schema, dữ liệu nghiệp vụ. Phản hồi của `page.goto()` chỉ phục vụ lần điều hướng tương ứng, không thay thế toàn bộ quy trình API testing.

![Sơ đồ 4](assets/figure-5-color.png)

*Hình 4. API testing qua công cụ tích hợp; các lời gọi HTTP nằm ngoài API AI của Stagehand v4.*

### 4.4. Accessibility testing

Stagehand dùng cây accessibility để hiểu trang trong một số bước thao tác, nhưng điều đó không phải phép kiểm tra WCAG. Cần kết hợp bộ quét như axe, kiểm thử keyboard, focus và screen reader. AI hoặc extraction chỉ hỗ trợ thu thập thông tin, còn vi phạm phải được đối chiếu với tiêu chí cụ thể.

![Sơ đồ 5](assets/figure-6-color.png)

*Hình 5. Quy trình accessibility kết hợp. Kết quả AI là thông tin hỗ trợ để xác minh.*

### 4.5. Kiểm thử trực quan, theo dữ liệu và thăm dò

Stagehand có thể chụp ảnh hoặc trích xuất dữ liệu có tùy chọn ảnh, sau đó chương trình xác minh kết quả. So sánh ảnh theo pixel cần công cụ snapshot và baseline riêng. Runner có thể lặp kịch bản với từng bộ mã giảm giá; SDK không tự quản lý toàn bộ test matrix. Kiểm thử thăm dò cần luồng mã hoặc agent framework bên ngoài, vì v4 không còn `agent()` tích hợp.

![Sơ đồ 6](assets/figure-7-color.png)

*Hình 6. Kiểm thử giao diện trực quan; kiểm tra ngữ nghĩa và so ảnh phục vụ hai loại yêu cầu khác nhau.*

Stagehand v4 không thay thế công cụ kiểm thử tải, quét bảo mật hoặc unit test. Chạy nhiều browser có AI cũng chưa tạo thành phép đo tải backend phù hợp vì thời gian mô hình và thao tác UI làm thay đổi phép đo.

## 5. Reporting

Ở môi trường cục bộ, Stagehand cung cấp screenshot, log có cấu trúc, metadata mỗi lời gọi và `metrics()` tổng hợp sử dụng mô hình. `logging.onLog` giúp ghi lịch sử theo thời gian; v4 không có history accessor trên đối tượng Stagehand. Khi dùng Browserbase, dashboard bổ sung xem phiên trực tiếp, recording/replay và thông tin phiên. Khả năng replay cloud thuộc dịch vụ Browserbase, không xuất hiện tự động chỉ vì chạy Stagehand cục bộ.

![Nhật ký Stagehand chạy EShop](assets/eshop-stagehand-run.png)

*Hình 7. Nhật ký thật của demo Stagehand trên EShop: 5 PASS, 2 FAIL, chưa gọi AI. Ảnh trình bày nguyên văn `demo/eshop-stagehand.log`.*

| Bằng chứng | Trả lời được | Chưa đủ để kết luận |
| --- | --- | --- |
| Screenshot | UI hiển thị gì ở checkpoint | Backend có lưu dữ liệu đúng hay không |
| Log và Action | Công cụ nhận lệnh và thực hiện bước nào | Điều kiện nghiệp vụ sau đó có đúng không |
| Token/thời gian/cache | Chi phí suy luận và mức tái sử dụng | Chất lượng phát hiện lỗi |
| Session replay cloud | Diễn biến tương tác trong browser | Tự động chỉ ra nguyên nhân gốc ở backend |
| Report runner + assertion | Test nào pass/fail theo điều kiện đã viết | Các lỗi ngoài phạm vi assertion |

*Bảng 7. Ý nghĩa của từng loại bằng chứng khi chẩn đoán lỗi.*

Ví dụ, nếu `act()` báo thao tác thành công nhưng số tiền SAVE10 hiển thị 60.000.000 thay vì 5.400.000, cần xem log Action, ảnh sau thao tác và assertion số tiền. Khi chạy trên Browserbase, replay cho biết trình tự tương tác trong phiên; dữ liệu đơn hàng phía máy chủ vẫn phải kiểm tra qua API hoặc log hệ thống. Có thể gắn mã test vào artifact để nối screenshot, log và kết quả runner của cùng lần chạy.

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

| Công đoạn | Automation truyền thống | Khi dùng AI của Stagehand | Tác động và giới hạn |
| --- | --- | --- | --- |
| Tìm mục tiêu | Người viết định nghĩa locator | `observe()` trả Action và selector theo mô tả | Giảm công tìm locator; chương trình phải chọn đúng kết quả. |
| Thực thi thao tác | Click/fill trên mục tiêu đã biết | `act()` diễn giải chỉ dẫn hoặc chạy Action | Dễ viết bước tự nhiên; thành công thao tác chưa phải pass nghiệp vụ. |
| Đọc dữ liệu | Chọn DOM và parse | `extract()` ánh xạ nội dung vào schema | Cấu trúc đầu ra rõ; nội dung vẫn cần đối chiếu. |
| UI thay đổi | Sửa selector khi cần | Self-heal suy luận lại trong điều kiện hỗ trợ | Có thể giảm gián đoạn nhưng che một số thay đổi UI cần báo. |
| Chạy lặp | Lặp lệnh xác định | Replay Action/cache có thể giảm suy luận | Cần theo dõi cache hit và tính phù hợp của Action đã lưu. |
| Kiểm chứng kết quả | Assertion đã lập trình | AI thu thập dữ liệu, assertion xác định so với kỳ vọng | Quy tắc nghiệp vụ vẫn phải được người viết test định nghĩa. |

*Bảng 9. Phần việc AI hỗ trợ và phần việc chương trình kiểm thử giữ lại.*

`observe()` hữu ích khi muốn xem AI đã tìm gì trước khi thực hiện. Chẳng hạn, chương trình yêu cầu tìm ô mã giảm giá, kiểm tra tập Action, rồi dùng selector đã chọn để điền dữ liệu. Các bước ổn định như mở URL và so sánh tổng tiền tiếp tục dùng lệnh trực tiếp. Cách này làm rõ bước nào cần suy luận và bước nào có hành vi xác định.

Replay Action và cache có thể giảm số lần gọi mô hình. Khi self-heal hoạt động, người kiểm thử cần xem lý do: nếu nút “Thanh toán” bắt buộc phải có nhưng AI tìm một đường khác để hoàn tất đơn, test có thể bỏ qua lỗi trải nghiệm.

### 6.2. Agent framework, MCP và WebMCP

Stagehand v4 bỏ `agent()` tích hợp. Người phát triển có thể viết script để gọi từng API hoặc kết nối công cụ với agent framework/coding agent qua tích hợp được tài liệu hỗ trợ. MCP trong trường hợp này là cách cung cấp công cụ cho agent bên ngoài; nó không tự bổ sung test oracle hoặc biến một phiên automation thành bài kiểm thử hoàn chỉnh.

WebMCP là giao diện để website cung cấp công cụ cho chương trình gọi. Nó có thể giúp thực hiện một tác vụ theo cấu trúc, nhưng việc gọi công cụ của trang không xác nhận các nút và biểu mẫu của UI hoạt động đúng. Khả năng xem phiên, log và metrics hỗ trợ phân tích; không nên mô tả thành hệ thống tự tìm nguyên nhân gốc hoặc tự kết luận chất lượng ứng dụng.

### 6.3. Mức độ đáp ứng kỳ vọng

Stagehand cung cấp cách phối hợp AI với mã điều khiển browser, thuận lợi khi cần nhận diện trang có cấu trúc biến đổi. Mức tiết kiệm công sức cần đo trên cùng bộ test và cùng biến thể UI. Một lệnh ngắn vẫn có thể cần suy luận, phát sinh chi phí và trả kết quả không ổn định; số dòng script không phản ánh đầy đủ hiệu quả kiểm thử. Lần chạy EShop xác định đã kiểm tra cả UI và đơn hàng qua API, ghi nhận 5 assertion PASS và 2 FAIL. Chưa gọi mô hình nên chưa kết luận độ chính xác định vị hay chi phí AI thực tế.

## 7. Tổng kết

| Tiêu chí | Stagehand 4.3.0 |
| --- | --- |
| Nguyên lý hoạt động | AI primitives kết hợp API browser trực tiếp qua CDP; chương trình điều phối luồng. |
| Cài đặt | Mức trung bình: Node >=22.18, package, Chrome local hoặc Browserbase, cấu hình mô hình cho nhánh AI. |
| Cộng đồng, tài liệu | Tài liệu theo phiên bản, cookbook, kho mã và tích hợp agent; khoảng 25,8 nghìn sao tại lúc tra cứu. |
| Dạng kiểm thử | Browser automation để xây dựng E2E, smoke, hồi quy; cần runner/assertion riêng và công cụ ngoài cho API/a11y/component. |
| Hệ điều hành | Theo runtime và Chrome local; có lựa chọn browser cloud; minh họa kiểm chứng trên macOS. |
| Ngôn ngữ lập trình | SDK v4 có TypeScript, Python và Go; ví dụ báo cáo dùng TypeScript. |
| Chi phí | Mã nguồn MIT; thêm mô hình và tài nguyên, phí Browserbase nếu dùng cloud/dịch vụ. |
| AI dùng ở bước nào | `observe()` tìm hành động, `act()` diễn giải thao tác, `extract()` đọc dữ liệu. |
| Reporting | Log, screenshot, metadata, metrics; Browserbase bổ sung dashboard/replay cho phiên cloud. |
| Điểm phù hợp | Cần AI hiểu trang nhưng vẫn muốn tách bước nhận diện và thao tác xác định. |
| Giới hạn | Chưa có test runner/oracle đầy đủ; kết quả AI và self-heal cần được kiểm tra. |

*Bảng 10. Tổng hợp đặc điểm Stagehand.*

Với luồng mua hàng, Stagehand phù hợp để thử ở bước nhận diện trường và đọc dữ liệu khi cấu trúc trang thay đổi. Các bước ổn định và phép so sánh số tiền nên có quy tắc xác định. Hiệu quả cần được đánh giá bằng khả năng phát hiện lỗi và công bảo trì trên cùng bộ test đối chứng.

## 8. Cài đặt và chạy demo EShop

### 8.1. Môi trường và dữ liệu

Demo kiểm chứng ngày 29/10/2026 trên Node.js 24.18.0, npm 11.16.0 và Google Chrome ở macOS. Công cụ dùng `@browserbasehq/stagehand 4.3.0` và Zod. Chọn Node >=22.18 để chạy được toàn bộ bộ demo. Repo EShop đặt ở `eshop-sut/`, cạnh `demo/`.

Backend gốc gọi hàm seed khi được import, có lệnh xóa/tạo lại bảng. Vì vậy launcher sao chép mã backend sang `demo/.runtime/eshop-backend/` rồi chạy với SQLite riêng; không mở database gốc. Mỗi test tạo user mới, không thay đổi tài khoản mặc định hay sửa lỗi trong repo. `frontend-web` dùng trực tiếp mã giao diện của EShop. Admin và mobile nằm ngoài phạm vi demo.

![Môi trường demo EShop Stagehand](assets/eshop-setup-stagehand.png)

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
RUN_AI=0 npm run stagehand
```

Script tạo user mới, đăng nhập qua UI, thêm AirPods từ trang danh sách, thử SAVE10 rồi BIGBUY, checkout, đối chiếu đơn qua API và kiểm tra giỏ. Chọn nút thêm ở trang danh sách; luồng không đi qua trang chi tiết sản phẩm. Đặc tả đúng được lấy từ README EShop, không lấy giá trị ứng dụng trả về làm kỳ vọng.

Kết quả đã ghi nhận: **5 assertion PASS, 2 FAIL**, tương ứng lỗi tính SAVE10 và lỗi không xóa giỏ sau checkout. Test thu thập đủ bằng chứng rồi trả exit code **1**; đây là kết quả phát hiện lỗi, không phải cài đặt thất bại. Metrics ở `demo/results/eshop-stagehand-metrics.json`; chế độ không gọi AI không dùng metrics để suy ra chi phí inference.

![EShop SAVE10 thực tế](assets/eshop-stagehand-save10.png)

*Hình 9. EShop áp dụng SAVE10 cho đơn 6.000.000 đồng nhưng hiển thị thành tiền 60.000.000; oracle FR-09 là 5.400.000 đồng.*

![EShop BIGBUY thực tế](assets/eshop-stagehand-bigbuy.png)

*Hình 10. Nhánh BIGBUY hiển thị đúng 5.950.000 đồng; sau checkout, API xác nhận đơn mới ở trạng thái pending với cùng số tiền.*

![Giỏ EShop sau checkout](assets/eshop-stagehand-cart-after.png)

*Hình 11. Quay lại giỏ sau thông báo checkout thành công: sản phẩm vẫn còn, sai yêu cầu xóa giỏ của FR-08.*

### 8.4. Bật nhánh AI

Bộ mã đã có nhánh AI nhưng lần thực nghiệm trên chưa cấu hình/gọi mô hình. Tạo `.env` rồi điền cấu hình của nhà cung cấp. Biến địa chỉ EShop có thể giữ mặc định:

```bash
cp .env.example .env
```

```dotenv
MODEL_NAME=replace-with-provider/model
MODEL_API_KEY=replace-me
ESHOP_WEB_URL=http://localhost:5173
ESHOP_API_URL=http://localhost:3000
```

Chương trình nạp `.env` bằng `dotenv/config` rồi truyền model trực tiếp vào `Stagehand.create()`. Nhánh AI dùng `observe()` tìm ô nhập, `act()` thao tác và `extract()` đọc số tiền. Assertion/API tiếp tục kiểm tra kết quả độc lập.

```bash
RUN_AI=1 npm run stagehand
```

### 8.5. Mã adapter của công cụ

Đoạn adapter dưới minh họa cách chọn nhánh AI hoặc locator trực tiếp. Hàm `runEshopFlow()` tổ chức luồng EShop và dùng cùng oracle cho cả hai công cụ; các bước và kỳ vọng đã được mô tả ở phần thực nghiệm.

```ts
import 'dotenv/config';
import { writeFile } from 'node:fs/promises';
import { localBrowser, Stagehand } from '@browserbasehq/stagehand';
import { z } from 'zod/v4';
import { runEshopFlow, runAI } from './eshop-flow';
const browser = await localBrowser.launch({ headless: true });
let stagehand: Awaited<ReturnType<typeof Stagehand.create>> | undefined;
try {
  if (runAI && (!process.env.MODEL_API_KEY || !process.env.MODEL_NAME)) throw new Error('Cần MODEL_NAME và MODEL_API_KEY');
  stagehand = await Stagehand.create({ browser, ...(runAI ? {
    model: { modelName: process.env.MODEL_NAME as any, apiKey: process.env.MODEL_API_KEY },
  } : {}) });
  const page = await browser.context.activePage();
  await page.setViewportSize(1440, 1000);
  await runEshopFlow({
    name: 'stagehand', page,
    fill: async (selector, value, description) => {
      if (runAI) {
        const { data } = await stagehand!.observe(`Find ${description}`);
        if (data.length !== 1) throw new Error(`Cần một ô nhập, nhận ${data.length}`);
        await page.locator(data[0].selector).fill(value);
      } else await page.locator(selector).fill(value);
    },
    click: async (selector, description) => {
      if (runAI) {
        const result = await stagehand!.act(`Click ${description}`);
        if (!result.data.success) throw new Error(result.data.message);
      } else await page.locator(selector).click();
    },
    checkpoint: async (name, content) => { console.log(`CHECKPOINT ${name}: ${content}`); },
    ...(runAI ? { readTotal: async () => {
      const { data } = await stagehand!.extract('Read Thành tiền after coupon in VND as a number', z.object({ total: z.number() }));
      return data.total;
    } } : {}),
  });
  await writeFile('results/eshop-stagehand-metrics.json', JSON.stringify(await stagehand.metrics(), null, 2));
} finally {
  if (stagehand) await stagehand.close();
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

- Browserbase. Tài liệu Stagehand v4 về API, cài đặt và observability, tra cứu ngày 28/10/2026: <https://docs.stagehand.dev/v4/first-steps/introduction>.
- Browserbase. Kho mã nguồn Stagehand và giấy phép: <https://github.com/browserbase/stagehand>.
- Microsoft. Tài liệu Playwright về locator và các dạng kiểm thử: <https://playwright.dev/docs/intro>.
- EShop. Đặc tả yêu cầu hệ thống, phiên bản 2.0; mã nguồn do nhóm cung cấp, commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`. Thực nghiệm ngày 29/10/2026.
