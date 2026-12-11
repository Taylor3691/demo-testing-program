# TASK: Xây dựng kịch bản & Quay video demo luồng kiểm thử nâng cao (Complex Flow)

## 1. Thông tin tổng quan

**Mục tiêu:**

- Minh họa khả năng sử dụng công cụ kiểm thử tự động để thực hiện các quy trình nghiệp vụ hoàn chỉnh (End-to-End Testing).
- Kết hợp các kỹ thuật đã giới thiệu ở Basic Flow: **Record & Playback, Checkpoints / Assertions và Data-Driven Testing**.
- Thể hiện khả năng kiểm thử nhiều bước liên tiếp, xử lý các trường hợp hợp lệ/không hợp lệ và xác minh trạng thái hệ thống.
- Phân tích kết quả thực thi, log và báo cáo kiểm thử.

**Ứng dụng kiểm thử (AUT):** EShop trong thư mục [`eshop-sut/`](eshop-sut/), giao diện khách hàng tại `http://localhost:5173`, Backend API tại `http://localhost:3000`.

**Yêu cầu chung:** Mỗi kịch bản phải kết hợp ít nhất 2 trong 3 kỹ thuật cơ bản, đồng thời có nhiều bước kiểm tra liên quan đến nhau.

Áp dụng task dưới đây cho từng công cụ của nhóm. Nếu công cụ không hỗ trợ Record, dùng script + Data-Driven Testing + Assertions để vẫn đáp ứng yêu cầu kết hợp kỹ thuật; ghi rõ cách thực hiện trong README của công cụ.

### Chuẩn bị môi trường và dữ liệu

- Đọc [đặc tả nghiệp vụ EShop](eshop-sut/README.md), đặc biệt FR-02 và FR-06–FR-09. Đây là cơ sở xác định expected results. EShop **cố ý chứa lỗi**; assertion đúng đặc tả có thể Fail và cần được báo cáo là lỗi AUT.
- Dùng Node.js 24.x và npm để đáp ứng yêu cầu `engines` của các dependency trong lockfile hiện tại.
- Khởi chạy trong 2 terminal riêng, các đường dẫn tính từ thư mục gốc repo:

  ```powershell
  # Terminal 1: Backend
  cd eshop-sut/backend
  npm ci
  node server.js
  ```

  ```powershell
  # Terminal 2: Frontend Web
  cd eshop-sut/frontend-web
  npm ci
  npm run dev -- --port 5173 --strictPort
  ```

- Dùng tài khoản seed `test@eshop.com` / `Test1234!`. Task này không yêu cầu chạy Admin hoặc Mobile.
- **Reset Backend:** `server.js` import `database.js`, file này xóa và seed lại các bảng mỗi lần Backend khởi động. Chỉ restart trên môi trường demo dành riêng, giữa các lần chạy cần reset; không restart giữa một chuỗi kiểm thử cần giữ trạng thái. Các bộ test dùng chung một Backend phải chạy tuần tự nếu có reset hoặc cùng thay đổi tài khoản/lượt dùng coupon.
- **Reset trình duyệt:** dùng browser context/profile sạch cho mỗi case độc lập (hoặc xóa `localStorage` rồi tải lại trang). Token nằm trong `localStorage`; giỏ hàng chỉ nằm trong React memory, không được lưu vào `localStorage` và mất khi reload. Đăng xuất không tự xóa giỏ hàng. Reset trình duyệt không reset lượt dùng coupon trên Backend.
- Chờ danh sách sản phẩm, trạng thái đăng nhập hoặc phản hồi API hoàn tất trước bước tiếp theo; tránh dùng thời gian chờ cố định để che lỗi chức năng.

**Dữ liệu mẫu sau khi seed:**

| Sản phẩm | Giá (VND) |
| --- | ---: |
| iPhone 15 Pro Max | 30,000,000 |
| Samsung Galaxy S24 Ultra | 28,000,000 |
| MacBook Pro M3 | 45,000,000 |
| Tai nghe AirPods Pro 2 | 6,000,000 |
| Bàn phím cơ Keychron Q1 | 4,000,000 |

Trong dataset, lưu tiền dưới dạng số nguyên, ví dụ `6000000`. Khi assert UI, chuẩn hóa dấu phân cách hàng nghìn và ký hiệu tiền vì cách hiển thị phụ thuộc locale.

**Quy tắc đánh giá:** Negative test là **Pass** khi ứng dụng từ chối dữ liệu đúng yêu cầu. Phân biệt lỗi AUT với lỗi script/locator/môi trường. Không đổi expected cho khớp bug, tự động bấm thêm lần nữa để che bug, hoặc sửa ứng dụng để video đạt toàn bộ Pass. Nếu cần minh họa assertion sai có chủ ý, chạy riêng, ghi rõ là lỗi test được tạo để demo và khôi phục expected đúng sau đó. Với checkpoint lỗi nhưng vẫn có thể tiếp tục, dùng soft assertion hoặc tách case để các bước sau vẫn được kiểm thử và report vẫn ghi Fail.

---

## 2. Phạm vi và kịch bản chi tiết

### Task 1: End-to-End Checkout Testing

**Mục tiêu:** Kiểm thử toàn bộ quy trình mua hàng, từ đăng nhập đến hoàn tất đơn hàng, đồng thời xác minh tính chính xác của thông tin sản phẩm, giỏ hàng và thanh toán.

**Kỹ thuật:** Record & Playback + Assertions (hoặc Data-Driven Testing + Assertions nếu không có Record).

**Kịch bản bắt buộc:**

1. Bắt đầu từ giỏ hàng trống, mở `/login`, nhập email và mật khẩu seed, bấm **Sign In**. Xác minh chuyển về `/` và thanh điều hướng hiển thị người dùng đã đăng nhập. Lưu ý UI hiện gắn nhãn ô email là **Username** và tiêu đề trang đăng nhập là **Đăng Ký**.
2. Tại trang chủ, thêm **Tai nghe AirPods Pro 2** và **Bàn phím cơ Keychron Q1**, mỗi sản phẩm 1 lần, bằng nút **Thêm vào giỏ** trên card.
3. Mở `/cart`, xác minh có 2 dòng, đúng tên, đơn giá, số lượng `1`, thành tiền từng dòng và tổng tiền `10000000` VND. Phân biệt số dòng với tổng số đơn vị sản phẩm.
4. Bấm **Tiến hành thanh toán**, xác minh chuyển đến `/checkout` với tiêu đề **Xác Nhận Đơn Hàng**. EShop không có form First Name/Last Name/Postal Code, trang Checkout Overview riêng hoặc dòng thuế.
5. Tại Checkout, xác minh:
   - Danh sách sản phẩm khớp với giỏ hàng.
   - Tổng tiền bằng `sum(đơn giá × số lượng)`; không cộng thuế/phí chưa được đặc tả.
   - Theo FR-08, tổng tiền không được chỉnh sửa trực tiếp. Kiểm tra này hiện có thể Fail vì UI dùng ô nhập số có thể sửa. Giữ nguyên giá trị đúng để tiếp tục luồng mua hàng; kiểm thử sửa giá nằm ở case riêng bên dưới.
6. Nhập mã **BIGBUY**, bấm **Áp dụng**, xác minh giảm `50000` VND và tổng thanh toán còn `9950000` VND. Dùng lượt coupon chưa sử dụng trên Backend sạch.
7. Bấm **Xác Nhận Thanh Toán**, xác minh thông báo **Thanh toán thành công!**. Mở hồ sơ qua lời chào trên thanh điều hướng (`/profile`), đối chiếu đơn vừa tạo có tổng tiền `9950000` VND và trạng thái **Chờ xác nhận** (`pending`). Không hardcode mã đơn; nếu công cụ hỗ trợ bắt response, lấy `orderId` từ `POST /api/checkout` để đối chiếu chính xác.
8. Quay lại `/cart` bằng điều hướng trong ứng dụng, **không reload**. Theo FR-08, giỏ phải trống sau thanh toán; hiện `Checkout.jsx` chưa gọi `clearCart()`, nên checkpoint này dự kiến phát hiện lỗi.
9. Reset dữ liệu và chạy lại toàn bộ kịch bản bằng công cụ tự động hóa.

**Yêu cầu nâng cao:**

- Sử dụng chức năng Record để tạo kịch bản ban đầu nếu công cụ hỗ trợ; sau đó chỉnh sửa hoặc bổ sung Assertions.
- Bố trí ít nhất 2 checkpoints tại những giai đoạn khác nhau của quy trình.
- Tạo case độc lập kiểm tra FR-08: sửa ô tổng tiền thành `1` nếu UI cho phép, thanh toán, rồi đối chiếu tổng của đơn lưu trong `/profile`. Expected: hệ thống không được lưu tổng giả mạo; Backend phải tự tính tiền từ giỏ. Triển khai hiện tại tin `total_amount` do client gửi nên dự kiến phát hiện lỗi. Không áp dụng coupon trong case này.
- Ưu tiên dùng assertion phát hiện lỗi thực của AUT để minh họa Fail; áp dụng quy tắc đánh giá ở phần chuẩn bị.
- Phân tích log/report để xác định bước kiểm thử thất bại.

**Kết quả mong đợi:** Công cụ thực thi được quy trình mua hàng, xác minh đơn lưu thực tế và tạo báo cáo Pass/Fail, bao gồm bằng chứng cho các sai lệch so với FR-08.

---

## 3. Quy chuẩn video demo

Áp dụng các yêu cầu kỹ thuật tương tự Basic Flow:


| Tiêu chí               | Yêu cầu                                        |
| ---------------------- | ---------------------------------------------- |
| Giao diện              | Light Theme, chữ rõ ràng                       |
| Cỡ chữ                 | Zoom 125%–150%, code 16–18pt                   |
| Độ phân giải           | Tối thiểu 1920×1080, 16:9                      |
| Thuyết minh            | Tiếng Việt, giải thích thao tác và kết quả     |
| Thời lượng khuyến nghị | 6–10 phút/kịch bản                             |
| Nội dung               | Có phần thực thi và phân tích log/report       |
| Nền tảng               | YouTube (Unlisted) |


Video cần thể hiện rõ sự khác biệt giữa Basic Flow và Complex Flow, đặc biệt là cách kết hợp nhiều chức năng kiểm thử trong cùng một kịch bản.

## 4. Khung thời gian video khuyến nghị


| Phân đoạn          | Thời lượng | Nội dung                                          |
| ------------------ | ---------- | ------------------------------------------------- |
| Giới thiệu         | 0:00–0:45  | Giới thiệu tool và mục tiêu complex flow          |
| Phân tích kịch bản | 0:45–1:30  | Giới thiệu nghiệp vụ, test data, expected results |
| Xây dựng test      | 1:30–4:30  | Record, viết assertions, cấu hình data-driven     |
| Thực thi           | 4:30–6:30  | Chạy test, trình bày các trường hợp               |
| Phân tích kết quả  | 6:30–8:00  | Đánh giá Pass/Fail, log và báo cáo                |
| Kết luận           | 8:00–9:00  | Ưu/nhược điểm và nhận xét                         |


## 5. Checklist hoàn thành

- **Video demo:** Upload lên YouTube, có tiêu đề rõ ràng.
- **Source Code:** Commit toàn bộ test scripts, datasets và cấu hình lên GitHub.
- **README.md của kịch bản:** Mô tả mục tiêu, các bước kiểm thử, expected results theo mã FR, cách reset dữ liệu, link video và hướng dẫn chạy lại.
- **Test evidence:** Có log, báo cáo và minh chứng các trường hợp Passed/Failed; mỗi lỗi AUT có steps to reproduce, expected/actual và mã FR liên quan. Tách lỗi AUT khỏi assertion sai có chủ ý hoặc lỗi script/môi trường.
- **Độ phức tạp:** Kịch bản có nhiều bước liên kết và kết hợp tối thiểu 2 kỹ thuật kiểm thử cơ bản.
- **AI-log.md**: Tất cả các prompt AI log nếu sử dụng.

**Cấu trúc thư mục đề xuất:**

```
tools/
  <tool-name>/
    test-cases/
      complex/
        end-to-end-checkout/
          README.md
          tests/
          data/
```

**Lưu ý:** Checkout từ nhánh demo cài đặt công cụ ở task trước. Không commit thông tin nhạy cảm, môi trường ảo, `node_modules/` hoặc các file build/report tạm; giữ lockfile dependency để chạy lại được. Dùng tên thư mục công cụ đang có trong repo (hiện có `tools/katalon/` và `tools/playwrite/`). Sử dụng cùng quy ước đặt tên, cấu trúc project và hướng dẫn chạy của nhóm.

# Demo thuyết trình trên lớp
- Người thực hiện demo: Danh (chốt) và Hữu Phúc (chưa chốt), những người này được hưởng ưu tiên riêng do phải quay trên lớp.
- Thời lượng của một demo: 4 phút-6 phút. Dài hơn thì cứ báo tình trạng lại cho nhóm trưởng
- Nội dung của phần demo sẽ bao gồm tất cả những phần trong khung thời lượng khuyến nghị, LOẠI TRỪ giới thiệu và kết luận, phân tích kịch bản (Phân tích kịch bản sẽ đưa lên slide và 1 thằng đại diện nói).
- Phần phân tích kết quả và log chỉ cần show đúng trạng thái, không cần phân tích log.
- Có thể không cần lồng giọng (đang nói demo lớp), còn sau đó vẫn phải có giọng thật để nộp lại video (có thể lồng tiếng).
- Video phải đảm bảo mạch flow tự nhiên PHÙ HỢP với phần trình bày, tức là trong quá trình trình bày, hình ảnh và phần nói phải match với nhau.
- Phần xây dựng test quay đầy đủ quá trình nó được tạo, chỉ tua nhanh những phần loading phần cứng, mỗi bước tạo nên phải nói tập trung và những gì quan trọng nhất (ví dụ trường này điền gì, trường này có 2 kiểu-nếu muốn in ra báo cáo đầy đủ trên UI thì ấn tick vào-không thì in ra folder thì điền đường dẫn kiểu 2), chú ý nói những thứ cốt lõi tránh xa đà vào việc giới thiệu làm người nghe phân tâm sang thứ khác.
- Phần thực thi chỉ cần cho người thấy màn hình nếu ấn excute thì nó sẽ ntn, khoảng tầm 10s gì đó hoặc ít hơn, chủ yếu thấy màn hình là đủ, còn lại skip quá trình.
