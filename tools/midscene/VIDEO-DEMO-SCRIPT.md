# Kịch bản quay video và lời thuyết trình Midscene

## 1. Thông tin video

- Công cụ: Midscene.js, CLI trong project đang dùng phiên bản 1.16.0.
- Website kiểm thử: EShop, frontend `http://localhost:5173`, backend `http://localhost:3000`.
- Người thực hiện: **[Họ tên – MSSV – Nhóm]**.
- Nội dung: Record & Playback; Checkpoints & Assertions; Data-Driven Testing.
- Thời lượng dự kiến: **9–10 phút**; tùy thời gian phản hồi của model AI có thể kéo dài. Nếu rút gọn đoạn chờ khi dựng video, ghi rõ “Đã rút gọn thời gian chờ”.
- Video YouTube: **[Bổ sung sau khi quay]**.
- Bản MP4 trên Google Drive: **[Bổ sung sau khi quay]**.

### Điểm nối với phần video đã quay

Bạn đã quay Record bằng Midscene extension trong Chrome và lưu luồng tại `cases/eshop-login.yaml`. Giữ đoạn quay đó làm **phần 1**, không cần quay lại thao tác ghi.

File YAML hiện tại có các bước thao tác và bốn `aiAssert`. Phần 2 sẽ giải thích ngay các checkpoint trong file này, chạy với expected đúng, sau đó tạo một bản có expected sai để minh họa FAIL. Phần 3 dùng file dữ liệu JSON và runner riêng cho đăng nhập; không lặp lại luồng thêm sản phẩm.

| Thành phần | Trạng thái |
|---|---|
| Record bằng Chrome extension | Đã quay theo thông tin người thực hiện |
| `cases/eshop-login.yaml` | Bản dùng làm cơ sở cho phần 2; có bốn assertions |
| `cases/eshop-assertions-fail.yaml` | Bản minh họa FAIL, chỉ đổi tổng tiền mong đợi |
| `data/login-data.json` | Bốn bộ dữ liệu đăng nhập cho phần 3 |
| `scripts/login-data-driven.mjs` | Runner dùng Midscene SDK và Playwright, đọc từng dòng JSON |

Phần 2 đã chạy thật: bản gốc PASS và bản cố tình sai FAIL đúng assertion giỏ hàng; chi tiết ở cuối mục 6. Runner phần 3 mới được kiểm tra cú pháp, import SDK, khởi tạo Chrome và các phép đọc DOM cơ bản, chưa chạy end-to-end với model. Khi quay lại, đọc kết quả của chính lần chạy đang quay.

## 2. Chuẩn bị trước khi bấm quay

### Giao diện và thiết bị

- Chuyển editor, terminal và trình duyệt sang Light Theme.
- Đặt font editor/terminal khoảng 16–18 pt, zoom 125–150%.
- Quay 1920×1080, tỉ lệ 16:9, tối thiểu 30 fps.
- Kiểm tra mic; tắt thông báo; bố trí cửa sổ để thấy rõ script, trình duyệt và log.
- Không mở `.env` có API key trong video. Chỉ giới thiệu tên biến cấu hình khi cần.
- Dùng tài khoản demo, không dùng tài khoản cá nhân.

### Khởi động EShop

Từ thư mục gốc repository, mở terminal thứ nhất:

```bash
cd eshop-sut/backend
node server.js
```

Mở terminal thứ hai từ thư mục gốc:

```bash
cd eshop-sut/frontend-web
npm run dev -- --host 127.0.0.1
```

Nếu hai server đã chạy thì dùng lại, không khởi động thêm trên cùng cổng.

Terminal dành cho test, bắt đầu từ thư mục gốc:

```bash
cd tools/midscene
pnpm exec midscene cases/eshop-login.yaml --headed
```

Đã cần cài dependencies và cấu hình model trong `.env` trước bước này; xem `README.md` để tái lập môi trường trên máy khác.

### Kiểm tra trước buổi quay

- Mở được EShop và danh sách sản phẩm.
- Tài khoản `test@eshop.com` / `Test1234!` đăng nhập được.
- Cấu hình model trong CLI và Chrome extension hoạt động; hai nơi có thể cần cấu hình riêng.
- Chrome extension có chức năng Recorder; xác nhận trước tên nút của bản đang cài. Lời thoại dùng tên chức năng, không phụ thuộc vị trí nút.
- Trình duyệt dùng để ghi đang đăng xuất, giỏ hàng rỗng.
- Sau khi ghi và trước khi Playback trong cùng trình duyệt, đưa ứng dụng về trạng thái ban đầu. Đăng xuất không có nghĩa là giỏ hàng tự được xóa.
- Tạo thư mục lưu kết quả riêng cho các phần nếu cần giữ cả bằng chứng PASS và FAIL.

## 3. Timeline tổng thể

| Thời gian dự kiến | Nội dung |
|---|---|
| 00:00–00:35 | Giới thiệu người thực hiện, tool và EShop |
| 00:35–03:20 | Phần 1: ghi thao tác, xem script, lưu và chạy lại |
| 03:20–06:15 | Phần 2: assertions, chạy PASS và FAIL, phân tích report |
| 06:15–09:20 | Phần 3: dữ liệu ngoài, binding, chạy từng dòng, xem báo cáo |
| 09:20–10:00 | Nhận xét và kết thúc |

Các mốc là khung dựng video; điều chỉnh theo thời gian chạy thực tế, không đọc trước kết quả khi test chưa kết thúc.

## 4. Mở đầu — 00:00 đến 00:35

**Màn hình:** slide tiêu đề hoặc editor mở tài liệu này, bên cạnh là trang chủ EShop.

**Lời thoại:**

> Xin chào thầy và các bạn. Em là [họ tên], MSSV [MSSV]. Trong video này, em trình bày ba chức năng kiểm thử với Midscene: ghi thao tác và chạy lại, kiểm tra kết quả bằng assertions, và chạy kiểm thử với nhiều bộ dữ liệu ngoài. Website được sử dụng là EShop chạy cục bộ. Các đường dẫn và thông báo trong video sẽ theo EShop, thay cho ví dụ SauceDemo trong đề bài.

## 5. Phần 1 — Record & Playback

### Mục tiêu và luồng demo

Đăng nhập → thêm ba sản phẩm → mở giỏ → đăng xuất. Sau đó xem script được sinh từ thao tác và chạy lại tự động.

| Sản phẩm | Giá demo |
|---|---:|
| iPhone 15 Pro Max | 30.000.000 đ |
| Samsung Galaxy S24 Ultra | 28.000.000 đ |
| MacBook Pro M3 | 45.000.000 đ |
| Tổng | 103.000.000 đ |

### Cảnh 1: Bật ghi thao tác — khoảng 00:35–01:00

**Thao tác:** mở EShop, mở Midscene Chrome extension, vào chức năng Recorder và bắt đầu ghi. Hiển thị khu vực danh sách thao tác/script nếu bản extension hỗ trợ xem đồng thời.

**Lời thoại:**

> Đầu tiên em mở chức năng ghi thao tác của Midscene trong Chrome extension. Khi em thao tác trên trang, công cụ ghi lại các hành động như nhấn nút, nhập dữ liệu và cuộn trang để tạo kịch bản tự động hóa. Em sẽ vừa thao tác vừa chỉ ra các bước được ghi nhận.

### Cảnh 2: Thực hiện luồng — khoảng 01:00–02:00

**Thao tác theo thứ tự:**

1. Bấm **Đăng nhập**.
2. Nhập `test@eshop.com`, mật khẩu `Test1234!`, bấm **Sign In**.
3. Chỉ lời chào **Test User** trên thanh điều hướng.
4. Bấm **Thêm vào giỏ** cho iPhone, Samsung và MacBook, mỗi sản phẩm một lần.
5. Nếu có cuộn trang, cuộn về đầu để thấy thanh điều hướng rồi mở **Giỏ hàng**.
6. Chỉ ba sản phẩm và tổng tiền.
7. Bấm **Thoát**, kết thúc ghi.

**Lời thoại:**

> Em đăng nhập bằng tài khoản thử nghiệm. Sau khi đăng nhập thành công, em thêm lần lượt iPhone, Samsung và MacBook vào giỏ. Em mở giỏ để kiểm tra ba sản phẩm, sau đó đăng xuất bằng nút Thoát. Đây là toàn bộ luồng thao tác cần phát lại.

### Cảnh 3: Xem và lưu script — khoảng 02:00–02:35

**Thao tác:** mở danh sách bước/script vừa ghi; chỉ các hành động click/input; chọn định dạng YAML nếu bản extension hỗ trợ và lưu bản ghi. Nếu cần chuẩn hóa để chạy CLI, giữ bản ghi gốc rồi chỉ rõ các dòng đã sửa.

**Lời thoại:**

> Đây là các bước được công cụ sinh từ thao tác em vừa thực hiện. Các lệnh như aiTap và aiInput mô tả phần tử và dữ liệu cần nhập. Em lưu bản ghi để sử dụng lại. Phần assertion kiểm tra nghiệp vụ sẽ được bổ sung và giải thích ở phần tiếp theo.

**Điểm nối với đoạn đã quay:** bạn đã lưu bản ghi tại `cases/eshop-login.yaml`. Nếu có chỉnh mô tả hoặc thêm assertion sau khi export, nói rõ đó là phần hoàn thiện bản ghi. Từ đây chuyển sang giải thích kiểm tra kết quả, không cần ghi lại thao tác bằng extension.

### Cảnh 4: Playback — khoảng 02:35–03:20

**Thao tác:** chạy bản ghi bằng chức năng Playback/Run trong extension. Hoặc lưu YAML tương thích CLI và chạy lệnh sau với file đã lưu; với bản hoàn thiện hiện có:

```bash
pnpm exec midscene cases/eshop-login.yaml --headed
```

Không can thiệp chuột/bàn phím vào trình duyệt khi đang chạy.

**Lời thoại:**

> Bây giờ em chạy lại kịch bản. Trình duyệt tự đăng nhập, thêm sản phẩm, mở giỏ và đăng xuất mà không cần em thao tác. Terminal hiển thị trạng thái chạy, còn báo cáo giúp xem lại từng bước. Ghi thao tác giúp tạo luồng ban đầu nhanh, nhưng vẫn cần rà soát mô tả phần tử, trạng thái ban đầu và các bước chờ. Midscene dùng AI nên kết quả còn phụ thuộc chất lượng model và khả năng nhận diện giao diện.

## 6. Phần 2 — Checkpoints & Assertions: quay từng bước

**Cách dùng kịch bản:** chỉ đọc phần **Lời đọc khi quay** trong khung trích dẫn. Các mục **Thao tác trên màn hình** là hướng dẫn để bạn làm theo, không đọc vào video. Đến cảnh chạy test, đợi kết quả xuất hiện rồi mới đọc đoạn kết luận.

### Hiểu phần này trước khi quay

Phần 1 chứng minh **tool tự làm lại các thao tác**. Phần 2 cần chứng minh **tool biết kết quả có đúng yêu cầu hay không**.

Lấy đúng giỏ hàng đã quay làm ví dụ:

- Giỏ hàng thực tế có tổng **103 triệu**.
- Bạn yêu cầu tool kiểm tra “tổng phải là **103 triệu**” → điều kiện đúng → **PASS**.
- Bạn giữ nguyên thao tác, đổi yêu cầu thành “tổng phải là **999 triệu**” → điều kiện sai → **FAIL**.

**Checkpoint** nghĩa là điểm cần kiểm tra, ví dụ lúc đã mở giỏ hàng. **Assertion** là câu kiểm tra tại điểm đó, ở đây là dòng `aiAssert` yêu cầu đúng sản phẩm và đúng tổng tiền. Trong video, bạn có thể nói “điểm kiểm tra” và “điều kiện kiểm tra”, không cần đọc nhiều thuật ngữ.

**Bạn chỉ cần quay 5 cảnh bên dưới.** Không cần quay lại Recorder, không cần viết thêm code cho phần 2. Các file PASS và FAIL đã có. Dự trù khoảng 3–4 phút, gồm hai lần chạy tự động; có thể rút gọn đoạn chờ khi dựng.

### Cảnh 1 — Mở câu kiểm tra trong bản đã record

**Thao tác trên màn hình — không đọc:**

1. Mở file `tools/midscene/cases/eshop-login.yaml` trong editor.
2. Dùng chức năng tìm kiếm của editor, tìm `103,000,000`.
3. Phóng to và trỏ chuột vào đúng dòng này, chưa sửa gì:

```yaml
- aiAssert: "The cart page shows iPhone 15 Pro Max, Samsung Galaxy S24 Ultra and MacBook Pro M3 with a total of 103,000,000 đ"
```

**Lời đọc khi quay:**

> Ở phần trước, em đã dùng extension để ghi lại thao tác. Bây giờ em sẽ kiểm tra xem kết quả của các thao tác đó có đúng hay không.
>
> Em chọn thời điểm mở giỏ hàng làm điểm kiểm tra, hay còn gọi là checkpoint. Dòng aiAssert này yêu cầu giỏ phải có iPhone, Samsung và MacBook, với tổng tiền một trăm lẻ ba triệu đồng. Nếu giỏ hàng đúng như câu này thì bước kiểm tra đạt. Nếu không đúng thì bước kiểm tra thất bại.

**Điều cần thấy trong video:** người xem đọc được `aiAssert` và số `103,000,000`.

**Lời đọc khi quay — giới thiệu các điểm kiểm tra còn lại:**

> Ngoài giỏ hàng, file còn kiểm tra form đăng nhập có hiển thị hay không, đăng nhập xong có lời chào Test User hay không, và sau khi đăng xuất có trở lại form đăng nhập hay không. Trong phần này em sẽ tập trung vào tổng tiền giỏ hàng để minh họa kết quả đạt và không đạt.

### Cảnh 2 — Chạy bản đúng

**Thao tác trên màn hình — không đọc:**

1. Giữ backend và frontend EShop đang chạy. Nếu đã chạy rồi thì dùng lại.
2. Mở terminal mới tại thư mục gốc repository, nhập:

```bash
cd tools/midscene
pnpm exec midscene cases/eshop-login.yaml --headed
```

Nếu terminal đã ở `tools/midscene`, chỉ nhập dòng `pnpm exec ...`, không `cd` thêm lần nữa.

3. Một cửa sổ trình duyệt tự mở. Để tool thao tác, không bấm vào trang trong lúc chạy.
4. Quay đoạn tool mở giỏ và thấy tổng **103.000.000 ₫** hoặc **103,000,000 ₫**, tùy định dạng trình duyệt.
5. Đợi terminal hiện `Successful: 1`, `Failed: 0` và `All files executed successfully!`.

**Lời đọc khi quay — trước khi chạy:**

> Trước tiên, em chạy bản yêu cầu tổng tiền là một trăm lẻ ba triệu đồng. Midscene sẽ tự đăng nhập, thêm ba sản phẩm và mở giỏ hàng. Khi đến dòng aiAssert, công cụ sẽ kiểm tra giỏ hàng theo yêu cầu em vừa giới thiệu.

**Lời đọc khi quay — sau khi terminal báo thành công:**

> Terminal đã báo chạy thành công: một file đạt và không có file thất bại. Ba sản phẩm có giá ba mươi triệu, hai mươi tám triệu và bốn mươi lăm triệu, cộng lại là một trăm lẻ ba triệu đồng. Số tiền thực tế khớp với số tiền yêu cầu nên bước kiểm tra này đạt.

Nếu lần quay của bạn xuất hiện lỗi khác, dừng đoạn kết luận này và xem report; không đọc lời thoại PASS khi màn hình đang FAIL.

### Cảnh 3 — Mở báo cáo của lần đúng

**Thao tác trên màn hình — không đọc:**

1. Trong terminal vừa chạy, tìm dòng bắt đầu bằng `report:` hoặc `Report:` và kết thúc bằng `.html`.
2. Mở đúng file đó: trong editor mở thư mục `tools/midscene/midscene_run/report`, tìm tên file terminal vừa in, nhấp phải và chọn **Reveal in Finder**, rồi nhấp đúp file HTML. Bạn cũng có thể gõ `open "đường dẫn HTML"` trong terminal trên macOS.
3. Trong trang báo cáo, ở danh sách **CASE STEPS**, bấm dòng `aiAssert` có câu `The cart page shows ... 103,000,000 đ`.
4. Trỏ vào trạng thái **success** của bước này và ảnh giỏ hàng tại khu vực **Record**. Nếu ảnh nằm dưới vùng nhìn thấy, cuộn xuống.

**Lời đọc khi quay:**

> Em mở báo cáo của lần chạy vừa rồi và chọn dòng aiAssert kiểm tra giỏ hàng. Ở đây bước kiểm tra có trạng thái success, nghĩa là đã đạt. Câu kiểm tra yêu cầu một trăm lẻ ba triệu, và ảnh giỏ hàng cũng hiển thị một trăm lẻ ba triệu. Hai số tiền khớp nhau.

Không cần giải thích các tab model, token hoặc chi phí ở cảnh này.

### Cảnh 4 — Đổi yêu cầu thành sai và chạy lại

**Thao tác trên màn hình — không đọc:**

1. Quay về editor, mở file `tools/midscene/cases/eshop-assertions-fail.yaml`.
2. Tìm `999,000,000` và chỉ đúng dòng:

```yaml
- aiAssert: "The cart page shows iPhone 15 Pro Max, Samsung Galaxy S24 Ultra and MacBook Pro M3 with a total of 999,000,000 đ"
```

Bản FAIL đã được chuẩn bị sẵn, chỉ khác bản gốc ở số tiền này. Nếu muốn quay cảnh sửa số trực tiếp, đổi `999` về `103`, rồi khi quay sửa lại thành `999` và lưu file trước khi chạy. Giữ nguyên bản gốc `eshop-login.yaml`.

**Lời đọc khi quay:**

> Tiếp theo, em dùng một bản sao của file vừa chạy. Bản này chỉ đổi số tiền cần kiểm tra từ một trăm lẻ ba triệu thành chín trăm chín mươi chín triệu. Các bước thêm sản phẩm vẫn giữ nguyên, nên tổng thực tế vẫn phải là một trăm lẻ ba triệu. Em chạy lại để xem Midscene có phát hiện hai số tiền không khớp hay không.

3. Trong cùng terminal đang ở `tools/midscene`, chạy:

```bash
pnpm exec midscene cases/eshop-assertions-fail.yaml --headed
```

4. Để tool chạy tới giỏ hàng, đợi báo FAIL. Bài test sẽ dừng tại câu kiểm tra sai; các bước đăng xuất phía sau không chạy. Cửa sổ trình duyệt có thể tự đóng khi lệnh kết thúc — xem lại ảnh trong report ở cảnh sau.

### Cảnh 5 — Chỉ rõ vì sao FAIL

**Thao tác trên màn hình — không đọc:**

1. Mở file HTML theo dòng `report:` của **lần FAIL vừa chạy**, làm giống cảnh 3.
2. Trong **CASE STEPS**, bấm dòng `aiAssert` chứa `999,000,000 đ`.
3. Chỉ ba chỗ: câu yêu cầu **999 triệu**, trạng thái lỗi của bước, ảnh giỏ hàng có tổng **103 triệu**. Đọc phần lý do lỗi được báo cáo hiển thị.

**Lời đọc khi quay:**

> Lần này bài kiểm tra đã thất bại. Trong báo cáo, em chọn bước aiAssert có số chín trăm chín mươi chín triệu. Phần lý do lỗi cho biết tổng giỏ hàng thực tế là một trăm lẻ ba triệu, không phải chín trăm chín mươi chín triệu như yêu cầu.
>
> Như vậy Midscene đã phát hiện số tiền không khớp. Website vẫn tính đúng tổng tiền; lỗi ở đây là do em cố tình đặt số tiền yêu cầu sai để minh họa cách assertion hoạt động.

**Lời đọc khi quay — kết thúc phần 2:**

> Hai lần chạy đều thực hiện cùng các thao tác mua hàng. Khi yêu cầu tổng một trăm lẻ ba triệu thì kiểm tra đạt. Khi đổi yêu cầu thành chín trăm chín mươi chín triệu thì kiểm tra thất bại. Đó là vai trò của assertion: xác nhận kết quả thực tế có đúng với yêu cầu hay không.

**Lời đọc khi quay — chuyển sang phần 3:**

> Ở phần cuối, em sẽ thử đăng nhập với nhiều bộ dữ liệu. Thay vì viết lại các bước cho từng tài khoản, em lưu dữ liệu vào một file riêng và cho cùng một luồng chạy lần lượt từng trường hợp.

### Kết quả chạy thử để đối chiếu

Kết quả này là bằng chứng chạy thử của người chuẩn bị, không thay cho kết quả lần bạn quay. Report nằm trong thư mục bị Git ignore nên cần giữ trên máy hoặc lưu riêng nếu muốn chuyển sang máy khác.

Đã chạy thật bằng CLI với model cấu hình trong `.env`, ngày **29/10/2026**:

| Bản chạy | Kết quả đo được | Thời gian |
|---|---|---|
| `cases/eshop-login.yaml` | PASS, 24/24 bước thành công | 43,99 giây |
| `cases/eshop-assertions-fail.yaml` | FAIL đúng assertion giỏ hàng, bước 19/24 | 36,36 giây |

Lý do lỗi thực tế: giỏ có đủ ba sản phẩm, tổng hiển thị là `103,000,000 đ`, không khớp yêu cầu `999,000,000 đ`.

Mở report đã chạy thử bằng terminal đang ở `tools/midscene`:

```bash
# Báo cáo bản đúng
open "midscene_run/report/eshop-login-2026-10-29_16-31-49-fe0dbb56.html"

# Báo cáo bản cố tình sai
open "midscene_run/report/eshop-assertions-fail-2026-10-29_16-32-41-d5aa7e3d.html"
```

Log terminal của hai lần thử ở `midscene_run/video-check/part2-pass.log` và `midscene_run/video-check/part2-fail.log`. Khi bạn chạy lại để quay, tên report mới sẽ khác; mở đường dẫn lần mới in trên terminal.

## 7. Phần 3 — Data-Driven Testing

### Chuẩn bị trước khi quay

Phần này đã có hai file hỗ trợ:

```text
data/login-data.json
scripts/login-data-driven.mjs
```

Runner dùng những dependency đã khai báo trong project: `playwright`, `@midscene/web` và `dotenv`. Không cần cài thêm `@playwright/test` cho cách chạy này. Midscene thực hiện thao tác và kiểm tra giao diện bằng AI; Playwright mở trình duyệt, cô lập phiên và đọc URL/thuộc tính DOM; runner Node.js đọc JSON, chạy tuần tự và tổng hợp kết quả.

Trước buổi quay:

1. Khởi động frontend và backend EShop như phần chuẩn bị.
2. Kiểm tra `.env` đã cấu hình model; không mở file chứa key trong video.
3. Cài Google Chrome nếu máy chưa có; runner dùng `channel: 'chrome'`.
4. Xác nhận tài khoản demo đúng và không đang bị khóa; email D04 chưa tồn tại.
5. Chạy thử lệnh bên dưới. Runner mới chưa có bằng chứng chạy end-to-end trong lần soạn này.

Không chạy `pnpm test` để quay EShop: lệnh đó hiện trỏ đến native Midscene Test của demo TodoMVC. Bản ghi EShop dùng CLI `midscene`, còn phần data-driven dùng script Node.js bên dưới.

### Cảnh 1: Mở file dữ liệu — khoảng 06:15–06:55

**Màn hình:** mở `data/login-data.json`.

| ID | Email | Mật khẩu | Expected |
|---|---|---|---|
| D01-valid | test@eshop.com | Test1234! | success |
| D02-wrong-password | test@eshop.com | Wrong123! | error |
| D03-empty-email | Rỗng | Test1234! | required-email |
| D04-unknown-account | unknown-demo@eshop.com | Test1234! | error |

**Lời đọc khi quay:**

> Đây là file dữ liệu đăng nhập. Em chuẩn bị bốn trường hợp: thông tin đúng, mật khẩu sai, bỏ trống Username và tài khoản không tồn tại. Mỗi trường hợp có mã riêng, email, mật khẩu và kết quả cần kiểm tra. Trường expected cho biết em mong ứng dụng xử lý trường hợp đó như thế nào.

### Cảnh 2: Chỉ rõ binding và assertions — khoảng 06:55–07:40

**Màn hình:** mở `scripts/login-data-driven.mjs`. Chỉ vòng lặp `for (const row of rows)`, các lệnh nhập và ba nhánh theo `row.expected`.

```js
if (row.email) await agent.aiInput('Username input field', { value: row.email });
if (row.password) await agent.aiInput('Mật khẩu input field', { value: row.password });
await agent.aiTap('Sign In button');
```

**Lời đọc khi quay:**

> Ở đoạn này, chương trình lấy email của từng trường hợp để nhập vào ô Username, rồi lấy password để nhập vào ô mật khẩu. Nếu email rỗng thì ô Username được để trống. Đây là cách em gắn dữ liệu trong file vào các bước thao tác. Script đọc dữ liệu và chạy lần lượt; Midscene thực hiện các thao tác nhập và bấm nút.

Chỉ các điều kiện kiểm tra:

| Expected | Assertions trong runner |
|---|---|
| success | Chờ URL `/`; AI kiểm tra lời chào Test User và Thoát; DOM xác nhận không còn link Đăng nhập |
| error | Chờ đúng text lỗi; AI kiểm tra lỗi và form còn hiển thị; URL vẫn `/login` |
| required-email | DOM xác nhận `input.validity.valueMissing`; URL vẫn `/login`; AI xác nhận ô Username rỗng và form còn hiển thị |

Ở mỗi dòng, runner còn kiểm tra nút Sign In hiển thị và enabled trước khi nhập.

**Lời đọc khi quay:**

> Với dữ liệu đúng, em kiểm tra ứng dụng về trang chủ và có lời chào Test User. Với mật khẩu sai hoặc tài khoản không tồn tại, em kiểm tra thông báo đăng nhập thất bại. Với Username rỗng, em kiểm tra form bị chặn vì thiếu thông tin bắt buộc. Midscene kiểm tra nội dung giao diện; Playwright kiểm tra thêm địa chỉ trang, nút có bấm được hay không và trường nhập có bị bỏ trống hay không.

**Ghi chú AUT:** form hiện có tiêu đề “Đăng Ký” dù là trang đăng nhập. Lỗi đăng nhập thực tế là “Đăng nhập thất bại. Vui lòng kiểm tra lại.” Các nhãn này lấy từ EShop, không dùng thông báo của SauceDemo.

### Cảnh 3: Chạy cả bốn dòng — khoảng 07:40–08:45

**Thao tác:** tại `tools/midscene`, chạy:

```bash
HEADLESS=false node scripts/login-data-driven.mjs
```

Giữ màn hình trình duyệt và terminal. Runner in một dòng trạng thái sau mỗi test rồi in bảng tổng kết; mỗi dòng dùng context trình duyệt mới. Nếu một test kiểm tra FAIL, runner ghi lỗi rồi tiếp tục các dòng sau; cuối cùng trả exit code 1 nếu có FAIL.

**Lời đọc khi quay:**

> Em chạy một lệnh cho cả bốn trường hợp. Chương trình sẽ lần lượt mở form đăng nhập, nhập dữ liệu và kiểm tra kết quả. Mỗi trường hợp dùng một phiên trình duyệt mới, nên trường hợp sau không bị đăng nhập sẵn từ trường hợp trước. Sau mỗi trường hợp, terminal sẽ in kết quả tương ứng.

**Lưu ý khi chạy lại:** phiên mới không xóa bộ đếm đăng nhập sai trên server. Backend hiện cộng thêm 2 mỗi lần sai và khóa 180 giây khi đạt ngưỡng 3. D01 đăng nhập thành công sẽ đặt lại bộ đếm nếu tài khoản chưa bị khóa. Không lặp riêng D02 nhiều lần ngay trước khi quay D01; nếu tài khoản đang khóa, chờ hết khóa rồi chạy lại. Không thay dữ liệu trong khi runner đang chạy.

### Cảnh 4: Đọc kết quả theo từng dòng — khoảng 08:45–09:20

**Thao tác:** chỉ bảng terminal và thư mục kết quả vừa in. Mở `summary.json` của lần chạy; chỉ `id`, `expected`, `status`, `actualUrl` và `error` nếu có.

```text
midscene_run/data-driven/<thời-điểm-chạy>/
  summary.json
  D01-valid.png
  D02-wrong-password.png
  D03-empty-email.png
  D04-unknown-account.png
```

Ảnh là trạng thái cuối mỗi dòng; nếu chụp ảnh gặp lỗi thì file ảnh có thể không được tạo. Midscene còn sinh report theo agent, với tên có thời điểm chạy và ID; mở đường dẫn HTML do SDK in ra để xem các thao tác AI. `summary.json` là kết quả tổng hợp của runner, không phải Playwright Test HTML report.

**Lời đọc khi quay:**

> Đây là bảng kết quả của từng trường hợp. Em đối chiếu mã trường hợp với dữ liệu đầu vào và kết quả cần kiểm tra. Với mật khẩu sai, ứng dụng phải từ chối đăng nhập; nếu từ chối đúng thì bài kiểm tra vẫn đạt. Với Username rỗng, bài kiểm tra đạt khi form yêu cầu nhập thông tin còn thiếu. Nếu có trường hợp thất bại, em mở thông tin lỗi và ảnh tương ứng để xem bước nào chưa đúng.

Kết quả mong đợi khi AUT và luồng chạy đúng là **4 PASS**. Chỉ nói “4 PASS” nếu bảng kết quả thực tế xác nhận. Nếu có lỗi model, timeout hoặc thao tác nhầm, trình bày đúng và xem report trước khi kết luận lỗi ứng dụng.

## 8. Kết thúc — khoảng 09:20 đến 10:00

**Màn hình:** báo cáo và slide ba ý chính.

**Lời thoại:**

> Qua video, em đã minh họa ba phần: ghi thao tác và phát lại, thêm assertions để phân biệt đúng sai, và chạy một luồng với nhiều bộ dữ liệu. Ưu điểm của Midscene là mô tả tương tác bằng ngôn ngữ tự nhiên và hỗ trợ xem lại quá trình chạy qua báo cáo. Hạn chế là thời gian, chi phí gọi model và độ ổn định nhận diện giao diện. Với điều kiện cần độ chính xác như URL hoặc thuộc tính phần tử, em kết hợp kiểm tra bằng Playwright. Source code, dữ liệu và hướng dẫn chạy được lưu trong repository của nhóm. Em cảm ơn thầy và các bạn đã theo dõi.

## 9. Checklist trước khi nộp

- [x] Đã quay phần Record bằng Chrome extension theo thông tin người thực hiện.
- [ ] Đã có cảnh xem file YAML và Playback trong video.
- [ ] Phần 2 có kiểm tra giỏ hàng, cả PASS và FAIL chủ động; phần 3 bổ sung kiểm tra URL và trạng thái form.
- [ ] Giải thích được expected, actual, bước lỗi và vị trí báo cáo/ảnh chụp.
- [ ] Phần 3 dùng file ngoài ít nhất bốn dòng, chỉ rõ binding và kết quả từng dòng.
- [ ] Đã chạy thử bộ assertions và data-driven thực tế trước buổi quay.
- [ ] Video sáng, chữ đủ lớn, full HD, có thuyết minh hoặc phụ đề chi tiết.
- [ ] YouTube có tiêu đề, mô tả và chapters theo timeline thực tế.
- [ ] MP4 gốc được lưu trên Google Drive nhóm.
- [ ] Source và dữ liệu được commit đúng nhánh/thư mục theo phân công của nhóm.
- [ ] Mỗi phần có README ghi mục tiêu, link video, lệnh tái lập; không commit `.env` chứa key.

### Mẫu chapters YouTube

```text
00:00 Giới thiệu Midscene và EShop
00:35 Record & Playback
03:20 Checkpoints & Assertions
05:10 Cố tình tạo FAIL và phân tích report
06:15 Data-Driven Testing
08:45 Báo cáo từng bộ dữ liệu
09:20 Nhận xét
```

Thay timestamp theo video sau khi dựng.

## 10. Tài liệu tham khảo

- [Midscene Changelog — tính năng ghi thao tác trong Chrome extension](https://midscenejs.com/changelog).
- [Midscene Web — môi trường trình duyệt và extension](https://midscenejs.com/platforms/web).
- [Midscene YAML runner — phân biệt legacy CLI và native test project](https://midscenejs.com/yaml-script-runner).
- [Midscene Test — workflow, biến và giới hạn vòng lặp](https://midscenejs.com/midscene-test/use).

Các thông tin riêng về EShop dựa trên source hiện tại: `src/pages/Login.jsx`, `src/App.jsx`, backend `server.js` và `cases/eshop-login.yaml`.
