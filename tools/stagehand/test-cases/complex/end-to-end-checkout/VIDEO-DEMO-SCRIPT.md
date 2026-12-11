# Kịch bản quay Stagehand · Data-Driven Testing + Assertions

**Thời lượng khoảng 5 phút 30 giây nếu cắt đoạn chờ model.** Quay theo thứ tự **giới thiệu → JSON → code test → chạy thật → report và kết luận**. Đọc các đoạn trích dẫn. Phần **Trên màn hình** là thao tác quay.

## Chuẩn bị trước khi quay

- Mở sẵn ba tab trong editor theo thứ tự [checkout.json](../../../../shared/end-to-end-checkout/data/checkout.json), [checkout.ts](tests/checkout.ts), [checkout.mjs](../../../../shared/end-to-end-checkout/checkout.mjs). Khi giới thiệu JSON, cuộn đến dòng 3 để hiện hai sản phẩm và mã BIGBUY.
- Mở terminal ở **thư mục gốc repo**. Lệnh trong video dùng **3002 cho Backend** và **5176 cho Web**. Runner tự mở môi trường và seed lại trước mỗi case. [Cài dependency và cấu hình model](../../../../../README.md#cài-đặt)
- Mở sẵn [mục FR-08](../../../../../eshop-sut/README.md#fr-08-thanh-toán-checkout) nếu muốn chỉ đặc tả trong phần kết luận. Có thể dùng [report đã xác minh](../../../../shared/end-to-end-checkout/evidence/stagehand/report.html) để tập quay. Nếu dùng report này trong video, gắn nhãn **Lượt chạy đã lưu**.

## 0:00–0:35 · Giới thiệu và chọn kỹ thuật

**Trên màn hình** — bắt đầu ở cây thư mục trong editor. Hiện tiêu đề **Stagehand · Checkout EShop** và tên người thực hiện. Chỉ mở file JSON khi nói xong phần giới thiệu.

> Em chào thầy và các bạn. Em là [Họ tên], nhóm [Nhóm]. Hôm nay em trình bày cách dùng Stagehand để kiểm thử luồng thanh toán trên EShop. Trong bài này, em dùng Stagehand qua SDK. Cách tích hợp này không có nút Record & Playback để ghi trực tiếp thao tác trên trình duyệt. Vì vậy, em viết các bước chạy bằng code và kết hợp hai kỹ thuật là Data-Driven Testing và Assertions.
>
> Em sẽ bắt đầu từ dữ liệu của hai món hàng. Sau đó em mở code cho thầy và các bạn xem test dùng dữ liệu đó thế nào. Cuối cùng em chạy thử và mở báo cáo để đối chiếu kết quả.

## 0:35–1:22 · Mở file JSON và giới thiệu dữ liệu

**Trên màn hình** — mở [checkout.json](../../../../shared/end-to-end-checkout/data/checkout.json#L3). Đưa con trỏ lần lượt tới `products`, `coupon` và `order`. Chỉ `editedTotal` ở cuối trước khi chuyển qua code.

> Đây là file `checkout.json`. Trong phần `products`, mỗi sản phẩm có tên, đơn giá và số lượng. Em chọn một tai nghe AirPods Pro 2 giá sáu triệu đồng và một bàn phím Keychron Q1 giá bốn triệu đồng. Vì số lượng của mỗi món là một, em kỳ vọng giỏ có hai dòng và tổng tạm tính là mười triệu đồng.
>
> Bên dưới là thông tin mã BIGBUY. Mã này giảm năm mươi nghìn, nên số tiền cần thanh toán còn chín triệu chín trăm năm mươi nghìn đồng. Em cũng khai báo đơn vừa tạo phải ở trạng thái Chờ xác nhận để đối chiếu trong Hồ sơ.
>
> Dòng cuối là `editedTotal`, có giá trị một đồng. Case thứ hai dùng lại hai món hàng trên và thử nhập giá trị này vào ô tổng để kiểm tra số tiền thực sự được lưu.

## 1:22–2:30 · Mở code và giải thích test chạy thế nào

### 1:22–1:43 · Đọc JSON vào test

**Trên màn hình** — mở [checkout.mjs](../../../../shared/end-to-end-checkout/checkout.mjs#L8). Tìm `JSON.parse` và chỉ dòng đọc `data/checkout.json`. Kéo con trỏ xuống `lineTotal` và `subtotal`.

> Trong code, đoạn em đang chỉ đọc file JSON rồi lấy ra danh sách sản phẩm và mã giảm giá. Với mỗi món, test lấy đơn giá nhân số lượng để tính thành tiền. Sau đó cộng các dòng để ra tổng giỏ kỳ vọng. Nếu đổi số lượng trong JSON, test sẽ tính lại tổng giỏ từ dữ liệu mới. Đó là phần Data-Driven Testing của kịch bản này.

### 1:43–2:05 · Stagehand tìm nút rồi bấm

**Trên màn hình** — mở [checkout.ts](tests/checkout.ts#L33). Chỉ `observe(description)` rồi kéo xuống [dòng `act(action[0])`](tests/checkout.ts#L48).

> Tiếp theo, ở file `checkout.ts`, em đưa tên sản phẩm vào câu mô tả để Stagehand biết cần tìm nút Thêm vào giỏ trên thẻ nào. Hàm `observe` trả về hành động mà công cụ tìm được. Script kiểm tra đó là đúng một hành động bấm rồi mới chuyển sang `act` để thực thi. Khi chạy thật, các bạn sẽ thấy Chrome tự bấm lần lượt trên hai thẻ sản phẩm.

### 2:05–2:30 · Assertion đối chiếu kỳ vọng và thực tế

**Trên màn hình** — quay lại [CP05 trong checkout.mjs](../../../../shared/end-to-end-checkout/checkout.mjs#L123). Chỉ đối tượng có `rows` và `subtotal` kỳ vọng, rồi đối tượng ngay dưới đọc số dòng, số lượng và tổng từ giao diện.

> Sau khi mở giỏ, test chạy assertion ở CP05. Nhóm giá trị ở trên là kỳ vọng tính từ dataset. Nhóm ở dưới là những gì test đọc được trên giao diện, gồm số dòng, số lượng từng món và tổng tiền. Nếu cả hai khớp thì checkpoint ghi Pass. Nếu có sai lệch, báo cáo giữ cả Expected và Actual để mình biết giá trị nào sai. Cách đối chiếu này cũng được dùng ở bước áp mã và bước xác nhận đơn đã lưu.

## 2:30–3:35 · Chạy test thật

**Trên màn hình** — chuyển sang terminal và chạy hai dòng sau. Sau khi bấm Enter, chuyển qua cửa sổ Chrome do Stagehand mở.

```sh
STAGEHAND_RUN="$(mktemp -d "${TMPDIR:-/tmp}/stagehand-demo.XXXXXX")"
HEADLESS=false CHECKOUT_API_PORT=3002 CHECKOUT_WEB_PORT=5176 CHECKOUT_INTERACTION=ai CHECKOUT_OUTPUT="$STAGEHAND_RUN" node tools/stagehand/test-cases/complex/end-to-end-checkout/tests/checkout.ts
```

**Nói khi Chrome bắt đầu chạy**

> Bây giờ em chạy một lệnh cho cả hai case. Runner khởi động môi trường demo và mở một phiên Chrome mới. Ở case đầu, test tự đăng nhập, thêm hai sản phẩm vào giỏ, rồi áp mã BIGBUY ở trang thanh toán. Sau thông báo thành công, test mở Hồ sơ để tìm đơn vừa tạo và quay lại giỏ trong cùng phiên.
>
> Case thứ hai bắt đầu bằng dữ liệu đã được seed lại. Test vẫn dùng cùng hai món, để trống mã giảm giá và nhập một đồng vào ô tổng. Khi cả hai case chạy xong, em sẽ mở report để xem đơn hàng và giỏ thực sự có trạng thái gì.

**Giữ các cảnh** — đăng nhập → thêm hai món → giỏ có tổng **10.000.000 VND** → áp BIGBUY → Hồ sơ. Với case thứ hai, giữ ngắn cảnh ô tổng có giá trị **1** và đơn trong Hồ sơ. Nếu Chrome chuyển nhanh, dùng nút **Ảnh UI** trong report để chỉ rõ kết quả. Có thể cắt đoạn đợi model khi dựng.

## 3:35–5:00 · Mở report và giải thích kết quả

**Trên màn hình** — khi test kết thúc, chạy `open "$STAGEHAND_RUN/report.html"`. Trong report, dùng **⌘F** tìm checkpoint. Chỉ **Expected** rồi **Actual** trên cùng dòng.

**Khi chỉ `bigbuy` → CP05, CP09 và CP12**

> Em xem các bước Pass trước. CP05 xác nhận hai dòng hàng có tổng đúng mười triệu đồng. Sang CP09, mã BIGBUY giảm đúng năm mươi nghìn và tổng còn chín triệu chín trăm năm mươi nghìn đồng. Ở CP12, test lấy mã đơn từ phản hồi thanh toán để tìm đúng dòng trong Hồ sơ. Cả giao diện và API đều ghi đúng số tiền, và trạng thái của đơn là Chờ xác nhận.

**Khi chỉ `bigbuy` → CP07 và CP13**

> Tiếp theo là hai điểm Fail trong luồng chính. Ở CP07, cột Expected yêu cầu khóa ô tổng. Cột Actual cho thấy ô vẫn cho phép chỉnh sửa. Test ghi lại lỗi và giữ số tiền đúng để kiểm tra tiếp phần coupon và thanh toán. Đến CP13, test quay lại giỏ trong cùng phiên. Đặc tả yêu cầu giỏ phải trống sau khi mua, nhưng bảng giỏ vẫn còn cả hai sản phẩm.

**Khi chỉ `edited-total` → CP12**

> Cuối cùng là case sửa tổng. Trên report, giá trị kỳ vọng ở cả giao diện và API là mười triệu đồng, vì Backend phải tính lại từ hai món trong giỏ nếu chấp nhận tạo đơn. Giá trị thực tế ở cả hai nơi là một đồng. Đây là sai lệch FR-08 về số tiền được lưu.

Nếu report của lượt mới khác kết quả đã xác minh, đọc **Expected** và **Actual** của lượt mới. Nếu gặp `ERROR`, xem `run.log` để xác định lỗi thực thi. Exit `1` báo có assertion Fail và report vẫn được tạo.

## 5:00–5:30 · Kết luận

**Trên màn hình** — dừng ở report, để thấy một dòng Pass và một dòng Fail. Có thể chuyển nhanh sang [đặc tả FR-08](../../../../../eshop-sut/README.md#fr-08-thanh-toán-checkout).

> Qua lượt chạy này, em đã dùng cùng một bộ dữ liệu để kiểm tra hai tình huống thanh toán. Luồng BIGBUY tính đúng số tiền sau giảm và lưu đúng đơn. Khi đi tiếp, các assertion phát hiện ba sai lệch FR-08 ở ô tổng, giỏ sau thanh toán và số tiền lưu trong case sửa tổng.
>
> Khi xem lại report, mình có thể mở ảnh của từng checkpoint và đối chiếu giá trị ngay với yêu cầu của ứng dụng. Nhờ vậy, kết quả của video có thể kiểm tra lại từ chính file dữ liệu và báo cáo. Em cảm ơn thầy và các bạn đã theo dõi.
