# Kịch bản quay video và lời thuyết trình Stagehand

## 1. Nội dung và cách dùng kịch bản

- Người thực hiện: **[Họ tên – MSSV – Nhóm]**.
- Công cụ trong project: **Stagehand 4.3.0, TypeScript, Zod**, trình duyệt cục bộ.
- Website: **EShop**, frontend `http://localhost:5173`, backend `http://localhost:3000`.
- Thời lượng dự kiến: **10–12 phút**, điều chỉnh theo thời gian trả lời của model.
- Video YouTube: **[Bổ sung sau khi quay]**.
- MP4 Google Drive: **[Bổ sung sau khi quay]**.

**Chỉ đọc những đoạn “Lời đọc khi quay” trong khung trích dẫn.** Các mục “Thao tác trên màn hình” là hướng dẫn để bạn làm theo, không đọc vào video. Đợi kết quả xuất hiện rồi mới đọc lời kết luận.

Video gồm ba phần giống cách tổ chức video Midscene:

| Phần | Cần cho người xem thấy |
|---|---|
| 1. Viết và chạy lại luồng thao tác | Code mô tả thao tác bằng `act()`; trình duyệt tự đăng nhập, thêm hàng, mở giỏ và đăng xuất |
| 2. Checkpoints & Assertions | Đọc giỏ bằng `extract()`, kiểm tra tổng 103 triệu thì PASS; cố tình yêu cầu 999 triệu thì FAIL |
| 3. Data-Driven Testing | Một luồng đăng nhập chạy với bốn bộ dữ liệu JSON; có kết quả riêng từng trường hợp |

**Điểm khác với Midscene:** demo này không có cảnh bật Chrome Recorder hoặc xuất YAML từ thao tác chuột. Luồng Stagehand được viết trong TypeScript và chạy lại bằng lệnh Node.js. Nếu đề bài yêu cầu đúng thao tác Record bằng extension, cần trình bày đây là cách tự động hóa tương ứng của demo Stagehand, không gọi code viết tay là bản ghi sinh tự động.

## 2. Chuẩn bị trước khi quay

### File dùng trong video

```text
tools/stagehand/
  VIDEO-DEMO-SCRIPT.md
  eshop.ts                 # Demo EShop cho cả ba phần
  data/login-data.json     # Bốn bộ dữ liệu đăng nhập
  index.ts                 # Demo TodoMVC cũ và hàm kết nối model được dùng lại
  stagehand_run/           # Báo cáo, JSON và ảnh sau khi chạy; không đưa lên Git
```

`node index.ts` vẫn chạy TodoMVC. **Video EShop dùng `node eshop.ts ...`**, không dùng `pnpm test` vì script đó chưa được cấu hình.

### Khởi động website

Nếu frontend và backend đang chạy thì dùng lại. Nếu chưa chạy, mở hai terminal từ thư mục gốc repository:

**Terminal backend:**

```bash
cd eshop-sut/backend
node server.js
```

**Terminal frontend:**

```bash
cd eshop-sut/frontend-web
npm run dev -- --host 127.0.0.1
```

**Terminal để chạy demo:** mở terminal thứ ba tại thư mục gốc rồi nhập:

```bash
cd tools/stagehand
```

Tất cả lệnh `node eshop.ts ...` và `open ...` bên dưới đều chạy trong terminal này. Nếu đã ở `tools/stagehand`, không `cd` thêm lần nữa.

### Kiểm tra thiết bị và tài khoản

- Node.js 22.18 trở lên, dependencies đã cài, Chrome đã cài.
- Cấu hình model theo `README.md`. Demo dùng hàm DeepSeek hiện có trong project; không hiển thị API key trong video.
- `test@eshop.com` / `Test1234!` đăng nhập được; tên hiển thị là **Test User**.
- `unknown-demo@eshop.com` chưa tồn tại.
- Editor và terminal có chữ đủ lớn, giao diện sáng, tắt thông báo.
- Quay Full HD, có mic hoặc phụ đề. Nếu cắt ngắn thời gian chờ model, ghi rõ trên video.
- Mỗi lần chạy demo mở trình duyệt mới; không cần dọn giỏ trong cửa sổ Chrome cá nhân.

## 3. Mở đầu — khoảng 30 giây

**Thao tác trên màn hình:** mở EShop và file `eshop.ts` cạnh nhau.

**Lời đọc khi quay:**

> Xin chào thầy và các bạn. Em là [họ tên], MSSV [MSSV]. Trong video này, em demo Stagehand trên website EShop. Em sẽ trình bày ba phần: mô tả thao tác bằng ngôn ngữ tự nhiên và chạy lại, kiểm tra kết quả đạt hoặc thất bại, và chạy đăng nhập với nhiều bộ dữ liệu.
>
> Với Stagehand, em viết các bước trong TypeScript. Công cụ dùng AI để thực hiện thao tác và lấy dữ liệu từ trang, còn các câu kiểm tra trong code sẽ đối chiếu kết quả đó với yêu cầu.

## 4. Phần 1 — Viết và chạy lại luồng thao tác

### Cảnh 1 — Chỉ cách mô tả thao tác

**Thao tác trên màn hình:**

1. Mở `tools/stagehand/eshop.ts`.
2. Tìm `stagehand!.act` để chỉ hàm thực hiện thao tác.
3. Tìm `Click the Giỏ hàng` để chỉ một lệnh cụ thể:

```ts
await act("Click the Giỏ hàng link in the top navigation.");
```

Trong demo, `act(...)` là hàm bọc gọi `stagehand.act(...)` và kiểm tra thao tác có thực hiện được hay không.

**Lời đọc khi quay:**

> Đây là cách em mô tả một thao tác cho Stagehand. Câu này yêu cầu bấm vào liên kết Giỏ hàng trên thanh điều hướng. Hàm act sẽ gửi mô tả đó cho Stagehand để tìm phần tử và thực hiện thao tác.
>
> Các bước còn lại cũng được mô tả tương tự: nhập tài khoản, bấm Sign In, thêm từng sản phẩm và đăng xuất. Đây là luồng em viết trong code, không phải file được ghi bằng Chrome Recorder.

### Cảnh 2 — Chạy luồng tự động

**Thao tác trên màn hình:** trong terminal đã ở `tools/stagehand`, chạy:

```bash
node eshop.ts flow
```

Để tool tự thao tác, không bấm vào cửa sổ trình duyệt trong lúc chạy. Quay các đoạn: nhập tài khoản → thấy lời chào → thêm ba sản phẩm → mở giỏ → đăng xuất.

| Sản phẩm | Giá sử dụng trong demo |
|---|---:|
| iPhone 15 Pro Max | 30.000.000 đ |
| Samsung Galaxy S24 Ultra | 28.000.000 đ |
| MacBook Pro M3 | 45.000.000 đ |
| Tổng | 103.000.000 đ |

**Lời đọc khi quay — trước khi chạy:**

> Em chạy luồng thao tác. Trình duyệt sẽ tự đăng nhập bằng tài khoản thử nghiệm, thêm iPhone, Samsung và MacBook vào giỏ, sau đó mở giỏ và đăng xuất. Em không thao tác chuột trong quá trình này.

**Lời đọc khi quay — khi luồng đã hoàn tất:**

> Luồng đã chạy xong. Em có thể chạy lại cùng lệnh để thực hiện lại các bước. Chế độ flow minh họa luồng thao tác và vẫn kiểm tra trạng thái đăng nhập cơ bản. Phần tiếp theo sẽ kiểm tra thêm nội dung và tổng tiền trong giỏ hàng.

Ở chế độ `flow`, bảng cuối ghi **COMPLETED** khi hoàn tất. Không gọi đó là kết quả PASS của kiểm tra tổng tiền vì chế độ này chưa đối chiếu tổng tiền.

## 5. Phần 2 — Checkpoints & Assertions

### Hiểu trước khi quay

Giỏ hàng có tổng thực tế **103 triệu**. Bản `pass` yêu cầu **103 triệu** nên cần đạt. Bản `fail` yêu cầu **999 triệu** nên cần thất bại. Cả hai dùng cùng luồng và cùng ba sản phẩm.

Stagehand `extract()` lấy dữ liệu trên trang theo cấu trúc Zod. Zod kiểm tra cấu trúc dữ liệu trả về; câu `assert.equal(...)` của Node.js mới là chỗ so sánh tổng thực tế với tổng mong đợi. Không nói Zod tự xác nhận nghiệp vụ tính tiền.

### Cảnh 1 — Chỉ chỗ đọc dữ liệu và chỗ kiểm tra

**Thao tác trên màn hình:**

1. Trong `eshop.ts`, tìm `Read all product names`.
2. Chỉ schema có `products` và `total`.
3. Tìm `CHECKPOINT`, chỉ câu so sánh:

```ts
assert.equal(cart.data.total, expectedTotal, ...);
```

Dấu `...` ở ví dụ trên chỉ rút gọn phần thông báo lỗi trong tài liệu, không phải code để dán vào file.

4. Tìm `const expectedTotal` và chỉ hai giá trị `999_000_000`, `103_000_000`.

**Lời đọc khi quay:**

> Khi đã mở giỏ hàng, em dùng extract để đọc tên các sản phẩm và tổng tiền đang hiển thị. Dữ liệu được trả về thành danh sách sản phẩm và một số tiền.
>
> Sau đó em dùng assert để so sánh số tiền đọc được với số tiền yêu cầu. Đây là điểm kiểm tra giỏ hàng. Nếu hai số bằng nhau thì đạt; nếu khác nhau thì bài kiểm tra thất bại.

### Cảnh 2 — Chạy với yêu cầu đúng

**Thao tác trên màn hình:** chạy:

```bash
node eshop.ts pass
```

Đợi terminal hiện:

```text
Expected total: 103000000; Actual total: 103000000
[eshop-pass] CP03 PASS: Three products, total 103000000 VND
```

Bảng cuối cần có `eshop-pass` với trạng thái `PASS`.

**Lời đọc khi quay — trước khi chạy:**

> Em chạy bản yêu cầu tổng tiền một trăm lẻ ba triệu đồng. Công cụ sẽ tự thêm đúng ba sản phẩm và đọc giỏ hàng để kiểm tra.

**Lời đọc khi quay — khi có kết quả PASS:**

> Terminal hiển thị số tiền yêu cầu là một trăm lẻ ba triệu, số tiền thực tế cũng là một trăm lẻ ba triệu. Danh sách sản phẩm cũng khớp, nên kiểm tra giỏ hàng đã đạt. Các bước đăng xuất phía sau tiếp tục được thực hiện.

Nếu lần quay xảy ra lỗi trước đó, xem lỗi trước khi kết luận. Không đọc đoạn PASS khi kết quả thực tế đang FAIL.

### Cảnh 3 — Mở báo cáo PASS

**Thao tác trên màn hình:**

1. Tìm dòng `Report:` cuối terminal.
2. Sao chép đường dẫn HTML đó và mở trên macOS bằng lệnh:

```bash
open "<dán đường dẫn report.html vừa in ở đây>"
```

Thay toàn bộ phần trong dấu `<...>` bằng đường dẫn thật, giữ dấu ngoặc kép.

3. Trong báo cáo, chỉ `eshop-pass — PASS`, phần **Actual** có danh sách ba sản phẩm và `total: 103000000`.
4. Cuộn tới ảnh có tên kết thúc bằng `-cart.png`, chỉ tổng tiền trên ảnh.

**Lời đọc khi quay:**

> Đây là báo cáo của lần chạy vừa rồi. Phần Actual ghi lại dữ liệu Stagehand đọc từ giỏ hàng. Em đối chiếu số tiền này với ảnh giỏ hàng được chụp trước khi kiểm tra. Báo cáo này do script demo tạo để tổng hợp kết quả, không phải giao diện báo cáo có sẵn của Stagehand.

### Cảnh 4 — Cố tình yêu cầu số tiền sai

**Thao tác trên màn hình:**

1. Quay lại code, chỉ dòng:

```ts
const expectedTotal = mode === "fail" ? 999_000_000 : 103_000_000;
```

2. Không cần sửa file. Chạy chế độ `fail` để chọn số tiền sai:

```bash
node eshop.ts fail
```

3. Đợi terminal in `Expected total: 999000000; Actual total: 103000000` và lỗi `Cart total mismatch`.
4. Bảng cuối cần ghi `eshop-fail` với trạng thái `FAIL`. Lệnh trả mã lỗi 1 là hành vi đúng của cảnh cố tình thất bại này.

**Lời đọc khi quay — trước khi chạy:**

> Bây giờ em cố tình đổi yêu cầu thành chín trăm chín mươi chín triệu đồng bằng chế độ fail. Các bước thêm hàng vẫn giữ nguyên, nên giỏ thực tế vẫn phải là một trăm lẻ ba triệu. Em chạy lại để xem câu kiểm tra có phát hiện chênh lệch hay không.

**Lời đọc khi quay — khi có lỗi đúng tổng tiền:**

> Lần này kiểm tra thất bại vì số tiền thực tế không bằng số tiền yêu cầu. Lỗi ghi rõ yêu cầu chín trăm chín mươi chín triệu, nhưng thực tế là một trăm lẻ ba triệu. Đây là yêu cầu sai em cố tình đặt, còn website vẫn tính đúng tổng tiền.

Nếu lỗi là timeout, không nhận diện được phần tử hoặc lỗi API, đó chưa phải cảnh FAIL do tổng tiền cần quay; xử lý và chạy lại.

### Cảnh 5 — Mở báo cáo FAIL và kết luận

**Thao tác trên màn hình:** mở đường dẫn `Report:` của lần FAIL; chỉ lần lượt:

- **Expected:** `Cart total = 999000000 VND`.
- **Actual:** `total: 103000000`.
- **Error:** `Cart total mismatch`.
- Ảnh `eshop-fail-cart.png`: tổng giỏ thực tế 103 triệu.

Các bước đăng xuất sau câu kiểm tra sai không được thực hiện vì luồng đã dừng tại lỗi.

**Lời đọc khi quay:**

> Báo cáo ghi lại yêu cầu, kết quả thực tế, lý do thất bại và ảnh giỏ hàng. Nhờ đó em có thể xác định lỗi nằm tại bước so sánh tổng tiền.
>
> Qua hai lần chạy, yêu cầu đúng thì đạt, yêu cầu sai thì thất bại. Đây là cách em kết hợp Stagehand lấy dữ liệu với assertion trong code để kiểm tra kết quả.

**Lời đọc khi quay — chuyển phần:**

> Tiếp theo, em sẽ dùng cùng một luồng đăng nhập với nhiều bộ dữ liệu từ file ngoài.

## 6. Phần 3 — Data-Driven Testing

### Cảnh 1 — Giới thiệu dữ liệu ngoài

**Thao tác trên màn hình:** mở `tools/stagehand/data/login-data.json`, chỉ bốn trường hợp:

| ID | Đầu vào | Expected |
|---|---|---|
| D01-valid | Email và mật khẩu đúng | `success` |
| D02-wrong-password | Email đúng, mật khẩu sai | `error` |
| D03-empty-email | Username rỗng | `required-email` |
| D04-unknown-account | Email chưa tồn tại | `error` |

**Lời đọc khi quay:**

> Em tách dữ liệu đăng nhập vào file JSON. Có bốn trường hợp: tài khoản đúng, mật khẩu sai, bỏ trống Username và tài khoản không tồn tại. Mỗi trường hợp có mã riêng để tìm trong báo cáo. Trường expected cho biết kết quả em cần kiểm tra ở trường hợp đó.

### Cảnh 2 — Chỉ cách đưa dữ liệu vào luồng

**Thao tác trên màn hình:** trong `eshop.ts`, lần lượt tìm `for (const row of rows)`, `row.email`, `row.password`, `row.expected`.

**Lời đọc khi quay:**

> Chương trình đọc từng phần tử trong file dữ liệu và truyền email, mật khẩu vào các bước nhập của Stagehand. Nếu email rỗng thì ô Username được để trống. Trường expected chọn điều kiện cần kiểm tra: đăng nhập thành công, bị từ chối hoặc thiếu thông tin bắt buộc.
>
> Như vậy em dùng lại cùng một luồng cho cả bốn trường hợp. Việc đọc file và lặp dữ liệu do script thực hiện, còn Stagehand thực hiện thao tác trên trang.

### Cảnh 3 — Chạy một lần cho cả bốn trường hợp

**Thao tác trên màn hình:** chạy:

```bash
node eshop.ts data
```

Quay một đoạn trình duyệt chạy, sau đó chuyển sang terminal. Mỗi trường hợp mở trình duyệt riêng; cửa sổ đóng rồi mở lại giữa các trường hợp là bình thường.

**Lời đọc khi quay — trước khi chạy:**

> Em chạy một lệnh cho cả bốn bộ dữ liệu. Chương trình lần lượt mở trang đăng nhập, điền thông tin và kiểm tra kết quả. Mỗi trường hợp mở trình duyệt mới để tránh dùng lại trạng thái đăng nhập của trường hợp trước.

**Lưu ý chuẩn bị, không đọc:** browser mới không xóa bộ đếm nhập sai trên backend. EShop cộng 2 mỗi lần sai và khóa 180 giây khi đạt ngưỡng 3. D01 đăng nhập đúng sẽ đặt lại bộ đếm nếu chưa bị khóa. Không chạy riêng mật khẩu sai nhiều lần trước khi quay; nếu đang bị khóa, chờ hết 180 giây. Không sửa database hoặc dữ liệu khi test đang chạy.

### Cảnh 4 — Giải thích vì sao cả bốn có thể PASS

**Thao tác trên màn hình:** khi bảng tổng kết xuất hiện, chỉ từng `id`, `expected`, `status`, `actualUrl`.

**Lời đọc khi quay — khi kết quả thực tế là bốn PASS:**

> Cả bốn bài kiểm tra đều đạt. Điều này không có nghĩa cả bốn đều đăng nhập thành công.
>
> Trường hợp đầu dùng tài khoản đúng nên vào được trang chủ. Trường hợp mật khẩu sai và tài khoản không tồn tại phải bị từ chối. Trường hợp Username rỗng phải bị form chặn vì thiếu thông tin. Ứng dụng xử lý đúng mong đợi của từng trường hợp nên cả bốn đều PASS.

Nếu có FAIL, thay đoạn trên bằng việc chỉ đúng dòng thất bại và đọc lỗi của lần chạy; không báo bốn PASS khi kết quả khác.

### Cảnh 5 — Xem kết quả từng trường hợp

**Thao tác trên màn hình:** mở `Report:` của lần `data`. Cuộn qua bốn mục D01–D04, chọn D02 để chỉ lỗi đăng nhập và ảnh cuối. Có thể mở `summary.json` trong cùng thư mục để chỉ dữ liệu tổng hợp.

**Lời đọc khi quay:**

> Báo cáo có mục riêng cho từng mã dữ liệu. Ở trường hợp D02, dữ liệu thực tế là thông báo đăng nhập thất bại và trang vẫn ở địa chỉ login. Đó chính là kết quả cần kiểm tra khi dùng mật khẩu sai. Khi một trường hợp không đạt, em xem phần lỗi và ảnh tương ứng để tìm nguyên nhân.

## 7. Kết thúc — khoảng 30 giây

**Thao tác trên màn hình:** giữ báo cáo data-driven hoặc slide ba phần.

**Lời đọc khi quay:**

> Em đã minh họa cách dùng Stagehand để thực hiện luồng mua hàng, lấy dữ liệu giỏ hàng để kiểm tra PASS và FAIL, rồi chạy đăng nhập với bốn bộ dữ liệu ngoài.
>
> Stagehand giúp mô tả thao tác và trích xuất dữ liệu bằng ngôn ngữ tự nhiên. Em kết hợp assertion trong code để xác nhận kết quả. Hạn chế là cần viết code, cấu hình model và chờ AI xử lý; kết quả trích xuất cũng cần được đối chiếu với giao diện. Em cảm ơn thầy và các bạn đã theo dõi.

## 8. Bằng chứng chạy thử

Không dùng lời thoại PASS nếu kết quả lần quay khác với lần chuẩn bị. Thư mục `stagehand_run/` bị Git ignore; lưu riêng báo cáo và ảnh nếu cần chuyển máy hoặc nộp minh chứng.

Đã chạy thực tế với model cấu hình trong project ngày **29/10/2026**. Kết quả dưới đây là kết quả đo, không phải bảng dự đoán.

| Chế độ | Kết quả thực tế | Thời gian chạy các trường hợp |
|---|---|---|
| `flow` | COMPLETED: mua hàng, mở giỏ và đăng xuất | 19.23 giây |
| `pass` | PASS: đúng ba sản phẩm, tổng 103.000.000 đ | 22.22 giây |
| `fail` | FAIL đúng tổng tiền: yêu cầu 999 triệu, thực tế 103 triệu | 19.37 giây |
| `data` | 4/4 PASS theo expected của từng dòng | 29.47 giây |

Đã kiểm tra TypeScript ở chế độ strict. Các report PASS, FAIL và data-driven mở được trong Chrome; ảnh trong report tải được và đã xem bố cục report FAIL.

Mở report đã chạy thử từ terminal đang ở `tools/stagehand`:

```bash
# flow
open "stagehand_run/2026-10-29T12-57-31-182Z-flow/report.html"
# pass
open "stagehand_run/2026-10-29T12-53-33-048Z-pass/report.html"
# fail
open "stagehand_run/2026-10-29T12-55-39-402Z-fail/report.html"
# data
open "stagehand_run/2026-10-29T12-56-15-870Z-data/report.html"
```

Log terminal tương ứng nằm trong `stagehand_run/video-check/flow.log`, `pass.log`, `fail.log` và `data.log`. Thời gian trên không bao gồm thời gian đọc lời thoại; những lần chạy sau có thể khác.

## 9. Checklist trước khi nộp

- [ ] Phần 1 có code `act()` và cảnh trình duyệt tự thực hiện luồng EShop.
- [ ] Trình bày rõ đây là luồng TypeScript, không gọi là Chrome Recorder.
- [ ] Phần 2 có `extract()`, schema Zod và câu so sánh bằng `assert`.
- [ ] Bản đúng PASS; bản sai FAIL đúng tổng tiền, có báo cáo và ảnh.
- [ ] Phần 3 đọc file JSON, chạy đủ bốn trường hợp và giải thích kết quả từng dòng.
- [ ] Giải thích được PASS là đúng mong đợi, không phải luôn đăng nhập thành công.
- [ ] Không hiển thị `.env` hoặc API key.
- [ ] Video rõ chữ, đủ tiếng hoặc phụ đề; có ghi chú nếu rút gọn thời gian chờ.
- [ ] Bổ sung link YouTube, MP4 và hướng dẫn chạy trong README.

## 10. Tài liệu tham khảo

- [Stagehand v4 — giới thiệu và các API act, extract, observe](https://github.com/browserbase/stagehand/blob/main/packages/docs/v4/first-steps/introduction.mdx).
- [Stagehand — source và tài liệu chính thức](https://github.com/browserbase/stagehand).

Cách gọi API và kết quả của demo trong tài liệu này dựa trên Stagehand **4.3.0** đang cài tại project; trang tài liệu nhánh main có thể thay đổi. Nội dung EShop dựa trên source hiện tại và các lần chạy được liệt kê ở mục 8.
