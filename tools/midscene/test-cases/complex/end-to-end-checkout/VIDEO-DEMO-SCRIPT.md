# Kịch bản tự quay · Midscene Record & Playback + Assertions

**Bản dựng khoảng 5 phút.** Mỗi cảnh ghi rõ thứ bạn **bấm**, nội dung bạn **nói** và dấu hiệu để **chuyển cảnh**. Các mốc dưới đây là thời lượng sau khi cắt phần chờ model. Dùng chữ nền sáng, phóng to vừa đủ để thấy đồng thời nội dung EShop và panel Midscene trên Chrome.

## Trước khi bấm quay

1. Mở [trang đăng nhập demo](http://localhost:5175/login). Backend của terminal **EShop Midscene Demo** dùng cổng **3001**. Nếu môi trường đã dừng, chạy lệnh dưới đây từ thư mục gốc repo. Khi tự khởi động lại, dùng đúng URL mà terminal in ra cho tab Chrome và trường `web.url` trong YAML. Cùng một lượt Record và Playback phải dùng cùng hostname và cổng.

   ```sh
   CHECKOUT_API_PORT=3001 CHECKOUT_WEB_PORT=5175 node tools/midscene/test-cases/complex/end-to-end-checkout/tests/extension-demo.mjs
   ```

2. Ghim [Midscene Chrome extension](https://chromewebstore.google.com/detail/midscene/gbldofcpkknbggpkmbdaefngejllnief). Trong **Settings**, kiểm tra model hoạt động trước khi quay. Mở sẵn [mục FR-08](../../../../../eshop-sut/README.md#fr-08-thanh-toán-checkout) ở tab riêng và cửa sổ editor trống để dán YAML. [Hướng dẫn thiết lập Midscene Web](https://www.midscenejs.com/platforms/web)
3. Để bắt đầu một lượt sạch, nếu thấy **Thoát** thì bấm nút đó, bấm **Enter** trong terminal demo, đợi dòng **Backend đã seed** rồi mở lại URL đăng nhập qua thanh địa chỉ. Thao tác này cấp lại lượt BIGBUY và làm trống giỏ trong trình duyệt.
4. Chuẩn bị trước đoạn cuối của case **sửa tổng** theo [phần phụ lục](#chuẩn-bị-đoạn-chèn-case-sửa-tổng). Sau khi xong, thực hiện lại bước 3 để quay luồng BIGBUY với một phiên sạch.

## 0:00–0:20 · Chào và bấm Record

1. Bắt đầu ở trang `/login`. Để thấy nhãn **Username**, ô **Mật khẩu** và nút **Sign In**. Mở biểu tượng Midscene để hiện panel bên phải.
2. Nhấp **☰ → Recorder → New Recording**. Khi thấy nút **Stop**, đưa chuột về ô **Username**.

> Em chào thầy và các bạn. Em là [Họ tên], nhóm [Nhóm]. Em sẽ ghi lại một lượt mua hàng trên EShop, thêm các điểm kiểm tra vào bản ghi, rồi cho Midscene phát lại trên một cửa sổ Chrome.

## 0:20–1:35 · Tự thao tác để Recorder ghi luồng

| Mốc | Bạn bấm hoặc nhập | Đọc khi người xem thấy kết quả |
| --- | --- | --- |
| 0:20 | Bấm ô **Username**, nhập `test@eshop.com`. Bấm ô **Mật khẩu**, nhập mật khẩu demo `Test1234!`. Đợi Recorder nhận thao tác nhập rồi bấm **Sign In**. Chỉ lời chào **Chào, Test User**. | “Em đăng nhập bằng tài khoản mẫu. Lời chào cho biết em đã vào đúng tài khoản.” |
| 0:35 | Cuộn tới thẻ **Tai nghe AirPods Pro 2**, bấm **Thêm vào giỏ** một lần. Làm tương tự ở thẻ **Bàn phím cơ Keychron Q1**. Từ thanh điều hướng, bấm **Giỏ hàng**. Chỉ hai dòng và dòng **Tổng tạm tính**. | “Em thêm một AirPods và một Keychron. Mỗi loại có số lượng một, tổng giỏ là mười triệu đồng.” |
| 0:55 | Bấm **Tiến hành thanh toán**. Chỉ tiêu đề **Xác Nhận Đơn Hàng**. Gõ `BIGBUY` vào ô **Nhập mã giảm giá...**, bấm **Áp dụng**. Đợi thấy **Tiết kiệm** rồi chỉ **Tổng thanh toán**. | “BIGBUY giảm năm mươi nghìn. Tổng phải trả còn chín triệu chín trăm năm mươi nghìn đồng.” |
| 1:10 | Bấm **Xác Nhận Thanh Toán**. Đợi thông báo **Thanh toán thành công!**. Bấm **Chào, Test User** trên thanh điều hướng. Trong **Lịch sử đơn hàng**, chỉ số tiền và trạng thái **Chờ xác nhận**. | “Thanh toán thành công. Hồ sơ đã có đơn với đúng số tiền sau giảm.” |
| 1:25 | Bấm **Giỏ hàng** trên thanh điều hướng. Khi thấy trạng thái giỏ, bấm **Stop** trong panel Midscene. Giữ một nhịp ở timeline đã ghi. | “Em quay lại giỏ trong chính phiên vừa mua. Em dừng ghi ở đây để thêm bước kiểm tra trạng thái giỏ.” |

Nếu nút **Thêm vào giỏ** xuất hiện trên nhiều thẻ, đặt chuột lên đúng thẻ để người xem thấy tên trước khi bấm. Sau khi dừng ghi, rà lại cả hai lần nhập thông tin đăng nhập và bước nhập BIGBUY. [Recorder trong kiểm thử chính thức](https://github.com/web-infra-dev/midscene/blob/main/packages/computer/tests/ai/chrome-extension-recorder.test.ts) · [Lỗi bỏ sót input từng được ghi nhận](https://github.com/web-infra-dev/midscene/issues/3191)

## 1:35–2:17 · Cho người xem thấy assertion được gắn vào bản ghi

**Chuẩn bị** — trong Recorder, hiện YAML vừa xuất rồi mở [bản đã thêm assertion](recorded-checkout.yaml) trong editor. Nếu muốn quay cảnh dán, dùng một bản sao của YAML gốc và dán vào bản sao. Trong `flow:`, căn dấu `-` của `aiAssert` thẳng hàng với dấu `-` của `aiTap`. Tham khảo [các đoạn YAML để dán](#các-đoạn-yaml-để-dán-vào-bản-ghi).

**1:35–1:43 · Chỉ bước thao tác và vị trí chèn** — hiện [dòng áp mã](recorded-checkout.yaml#L54). Đưa con trỏ từ `aiTap` xuống `aiAssert` để thấy hai bước trong cùng `flow:`.

> Recorder ghi lại các thao tác. Trong YAML, em thêm assertion ngay sau thao tác tạo ra kết quả cần kiểm tra.

**1:43–1:56 · Giải thích tại sao cần chờ** — chỉ [cụm kiểm tra BIGBUY](recorded-checkout.yaml#L55). Đặt con trỏ ở `aiWaitFor`, rồi chỉ hai số trong `aiAssert`.

> Sau nút Áp dụng, `aiWaitFor` đợi trang trả kết quả. Tiếp đó, `aiAssert` kiểm tra BIGBUY giảm đúng năm mươi nghìn và số tiền phải trả còn chín triệu chín trăm năm mươi nghìn đồng.

**1:56–2:04 · Giải thích assertion ở Hồ sơ** — tìm `saved_order_total_and_status` hoặc mở [dòng kiểm tra đơn](recorded-checkout.yaml#L72). Chỉ số tiền và cụm **Chờ xác nhận**.

> Trong Hồ sơ, em kiểm tra số tiền sau giảm và trạng thái Chờ xác nhận trên cùng một dòng đơn hàng.

**2:04–2:17 · Dừng ở assertion cuối** — mở [dòng kiểm tra giỏ sau mua](recorded-checkout.yaml#L84). Chỉ `aiTap` quay lại giỏ, điều kiện `zero product rows` và thông báo `errorMessage`.

> Cuối luồng, test bấm lại Giỏ hàng và kiểm tra giỏ phải trống. Nếu hàng vẫn còn, report hiện lỗi FR-08. Em đặt phép kiểm này cuối để các bước trước chạy đủ.

[Tài liệu Midscene về chạy YAML và assertions](https://www.midscenejs.com/automate-with-scripts-in-yaml)

## 2:17–3:50 · Reset rồi chạy file YAML

1. **Terminal EShop Midscene Demo** — bấm **Enter** và quay dòng **Backend đã seed lần N**. Lượt Record đã tiêu một lượt BIGBUY. Lượt Playback mở phiên Chrome mới.
2. **Terminal khác**, tại thư mục gốc repo — chạy lệnh dưới đây. Giữ cảnh bấm Enter. Midscene mở cửa sổ Chrome để chạy từng thao tác từ YAML.

   ```sh
   cd tools/midscene
   PUPPETEER_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
     pnpm exec midscene ./test-cases/complex/end-to-end-checkout/recorded-checkout.yaml --headed
   ```

3. Khi dựng, giữ theo thứ tự **tự đăng nhập → tự mở giỏ → áp BIGBUY → Hồ sơ → giỏ sau thanh toán**. Cắt phần chờ model. Khi lệnh kết thúc, mở đường dẫn HTML được in trong terminal.

**Khi reset**

> Lượt ghi đã dùng mã BIGBUY, nên em cấp lại dữ liệu mẫu. Lượt phát lại sẽ bắt đầu với giỏ trống và mã giảm giá còn lượt sử dụng.

**Ngay sau khi bấm Enter**

> Em chạy file YAML bằng Midscene CLI. Chrome tự làm lại các thao tác đã ghi. Khi tới từng dòng assertion, Midscene kiểm tra kết quả đang hiện trên trang.

## 3:50–4:33 · Chỉ Pass và Fail trên màn hình

1. Mở report HTML từ đường dẫn ở cuối terminal, rồi chọn assertion của **BIGBUY**. Để thấy trạng thái đạt và ảnh có dòng **Tiết kiệm 50.000 VND** cùng **Tổng thanh toán 9.950.000 VND**.
2. Chỉ nhanh assertion ở **Lịch sử đơn hàng**. Mở ảnh bước đó, chỉ số tiền của đơn và trạng thái **Chờ xác nhận**.
3. Bấm assertion cuối. Để thông báo lỗi và ảnh bảng giỏ EShop của bước đó cùng xuất hiện trên report. Chỉ lần lượt tên hai món còn trong giỏ. Nếu lần chạy dừng do model nhận sai nút hoặc lỗi kết nối, dùng một lượt chạy đúng thao tác để quay cảnh này. Khi đưa bằng chứng cũ vào video, ghi nhãn theo đúng lượt.

> BIGBUY và số tiền đơn trong Hồ sơ đều đạt kỳ vọng. Ở bước cuối, giỏ vẫn còn AirPods và Keychron. FR-08 yêu cầu xóa giỏ sau thanh toán thành công, vì vậy assertion này báo Fail.

## 4:33–5:00 · Kiểm tra bổ sung và kết thúc

1. Chỉ nhanh hai dòng **Backend phải tự tính lại tổng tiền** và **Sau thanh toán thành công, giỏ hàng được xóa** trong [FR-08](../../../../../eshop-sut/README.md#fr-08-thanh-toán-checkout).
2. Chèn 10–15 giây từ **lượt CLI riêng** đã chuẩn bị. Hiện ô tổng `1 VND` → Hồ sơ lưu `1 VND` → assertion kỳ vọng `10.000.000 VND`. Gắn nhãn **Case bổ sung · Playback riêng**.

> Case bổ sung kiểm tra tiền đơn đã lưu. Cùng hai món đó, backend phải tính lại mười triệu, nhưng lượt này Hồ sơ ghi một đồng. Trong demo, em đã ghi thao tác, phát lại trên Chrome và dùng assertion để thấy kết quả nào đạt, kết quả nào sai. Em cảm ơn thầy và các bạn.

## Các đoạn YAML để dán vào bản ghi

**Sau bước bấm Sign In** — đợi trang chủ tải xong rồi mới để Midscene tìm hai thẻ.

```yaml
- aiWaitFor: "The home page shows Chào, Test User and the product catalog."
  timeout: 15000
```

**Sau bước mở giỏ lần đầu**

```yaml
- aiAssert: "The cart table shows exactly two product rows, Tai nghe AirPods Pro 2 and Bàn phím cơ Keychron Q1, quantity one each, and the subtotal is 10,000,000 VND, regardless of separators."
```

**Sau bước bấm Áp dụng**

```yaml
- aiWaitFor: "The coupon application result and the final payable total are visible."
  timeout: 15000
- aiAssert: "The BIGBUY coupon shows a saving of 50,000 VND and the final payable total is 9,950,000 VND, regardless of separators."
```

**Sau bước xác nhận thanh toán và sau bước mở Hồ sơ** — đặt mỗi dòng ngay sau thao tác tương ứng.

```yaml
- aiWaitFor: "The Thanh toán thành công! message is visible."
  timeout: 20000
```

```yaml
- aiWaitFor: "Lịch sử đơn hàng shows at least one order row."
  timeout: 15000
- aiAssert: "The only order in Lịch sử đơn hàng totals 9,950,000 VND and has status Chờ xác nhận."
```

**Sau bước mở giỏ lần cuối** — đặt phép kiểm này ở cuối để kết quả Fail vẫn giữ đủ các bước Pass trước đó.

```yaml
- aiAssert: "The cart displays Giỏ hàng của bạn đang trống and there are zero product rows."
  errorMessage: "FR-08: Giỏ phải trống sau thanh toán thành công."
```

## Chuẩn bị đoạn chèn case sửa tổng

1. Reset dữ liệu như bước chuẩn bị. Start Record từ `/login`, đăng nhập, thêm đúng hai món và mở Checkout.
2. Giữ coupon trống. Chọn ô **Tổng tiền thanh toán (VND)**, nhấn **⌘A** và nhập `1`. Chờ Recorder nhận thao tác, bấm **Xác Nhận Thanh Toán**, chờ kết quả rồi mở **Chào, Test User**. Dừng ghi ở **Lịch sử đơn hàng**.
3. Thêm assertion dưới đây ngay sau bước mở Hồ sơ. Reset thêm lần nữa, mở lại `/login`, chạy bản ghi bằng CLI và quay phần cuối. Trên bản ứng dụng hiện tại, nếu có đơn một đồng, assertion sẽ báo Fail. Nếu hệ thống đã sửa và từ chối giá sửa, đối chiếu thông báo từ chối và việc không tạo đơn.

```yaml
- aiWaitFor: "Lịch sử đơn hàng shows at least one order row."
  timeout: 15000
- aiAssert: "The only order in Lịch sử đơn hàng totals 10,000,000 VND, calculated from the two products."
  errorMessage: "FR-08: Tổng tiền đơn đã lưu phải bằng 10.000.000 VND."
```

Kết thúc cả hai lượt, gõ `q` rồi Enter trong terminal nếu muốn dừng bản demo.
