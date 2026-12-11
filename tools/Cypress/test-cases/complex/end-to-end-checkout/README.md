# Cypress Complex Flow: kiểm thử checkout EShop

## Mục tiêu và kỹ thuật

Kịch bản kiểm tra luồng mua hàng liên tục: bắt đầu từ giỏ trống, đăng nhập, thêm hai sản phẩm, đối chiếu giỏ và trang thanh toán, áp dụng mã giảm giá, tạo đơn, xem đơn trong hồ sơ và quay lại giỏ. Kết quả được so với FR-02, FR-07, FR-08 và FR-09 trong [đặc tả EShop](../../../../../eshop-sut/README.md) và [tasks.md](../../../../../tasks.md).

Hai kỹ thuật được kết hợp là **Record & Playback** bằng Cypress Studio và **Checkpoints / Assertions**. Bản Studio ghi lại thao tác; bản checkpoint bổ sung các phép so sánh để xác định bước đúng hoặc sai. Data-Driven Testing không bắt buộc cho kịch bản này vì đề yêu cầu tối thiểu hai kỹ thuật.

## Điều kiện chạy và dữ liệu

- Node.js **24.x** theo yêu cầu đề bài; backend tại `http://localhost:3000`, frontend tại `http://localhost:5173`, Cypress E2E dùng Chrome.
- Tài khoản seed: `test@eshop.com` / `Test1234!`. Dùng browser context sạch cho mỗi case độc lập. Giỏ chỉ lưu trong bộ nhớ của ứng dụng web, nên **không reload** khi kiểm tra giỏ sau thanh toán.
- Mã `BIGBUY` chỉ dùng **một lần cho mỗi tài khoản** trên dữ liệu seed. Chạy hai spec tuần tự và **reset backend bằng thao tác riêng trước mỗi lượt**. Không có lệnh reset database trong file checkpoint. Việc khởi động lại backend demo sẽ xóa và seed lại database; sao lưu dữ liệu nếu cần giữ.
- Không chạy đồng thời các spec cùng dùng backend, tài khoản hoặc coupon. Cypress Open có thể tự chạy lại spec sau khi lưu file và tiêu thụ lượt mã.

| Sản phẩm | Đơn giá | Số lượng | Thành tiền |
| --- | ---: | ---: | ---: |
| Tai nghe AirPods Pro 2 | 6.000.000 VND | 1 | 6.000.000 VND |
| Bàn phím cơ Keychron Q1 | 4.000.000 VND | 1 | 4.000.000 VND |
| **Tổng giỏ** | | | **10.000.000 VND** |
| **BIGBUY** | | | **Giảm 50.000 VND** |
| **Tổng sau giảm** | | | **9.950.000 VND** |

## Các bước và kết quả mong đợi

| Bước | Yêu cầu | Thao tác và kết quả mong đợi |
| --- | --- | --- |
| 1 | FR-02 | Mở giỏ trống, vào `/login`, đăng nhập; phản hồi thành công, chuyển về `/` và header hiện “Chào, Test User”. |
| 2 | FR-07 | Thêm đúng AirPods và Keychron, mỗi món một lần; giỏ có 2 dòng, đúng tên, đơn giá, số lượng, thành tiền từng dòng và tổng 10.000.000 VND. |
| 3 | FR-08 | Vào `/checkout`; danh sách khớp giỏ, tổng trước giảm là 10.000.000 VND và người dùng không nhập sửa trực tiếp ô tổng tiền. Giữ nguyên số tiền đúng để tiếp tục luồng hợp lệ. |
| 4 | FR-09 | Áp dụng `BIGBUY` một lần; API và màn hình hiển thị giảm 50.000 VND, tổng thanh toán 9.950.000 VND. |
| 5 | FR-08 | Xác nhận thanh toán, thấy thông báo thành công; lấy `orderId` từ phản hồi, tìm đúng đơn trong `/profile`, tổng 9.950.000 VND, trạng thái “Chờ xác nhận”. |
| 6 | FR-08 | Bấm về `/cart` qua header, không reload; giỏ phải trống. |

Các checkpoint sai được ghi ngắn gọn theo dạng **“Mong đợi / Thực tế”** và gom lại để bài test Fail ở cuối. Lỗi kết nối, dữ liệu seed hoặc không tìm thấy phần tử có thể dừng test sớm; cần phân biệt với lỗi chức năng của EShop.

## Cách chạy lại

Các lệnh dưới đây chạy từ **thư mục gốc repository**. Sau lần cài đầu, không cần chạy lại `npm ci` mỗi lần reset backend.

```powershell
# Terminal 1: backend demo
cd eshop-sut/backend
npm ci
node server.js
```

```powershell
# Terminal 2: frontend
cd eshop-sut/frontend-web
npm ci
npm run dev -- --port 5173 --strictPort
```

```powershell
# Terminal 3: Cypress
cd tools/Cypress/setup
npm ci
npx cypress open --config-file cypress.config.js --e2e --browser chrome
```

Trên trang **Specs**, chọn **một** spec. Để quay Record & Playback, chọn `checkout-record.cy.js`. Trước lượt checkpoint, dừng backend bằng `Ctrl+C` rồi chạy lại `node server.js` trong terminal backend; sau đó chọn `checkout-checkpoints.cy.js`. Không chạy hai spec liên tiếp trên cùng lượt `BIGBUY`.

Để tạo video artifact và kết quả terminal, sau khi reset backend, từ `tools/Cypress/setup` chạy riêng một spec:

```powershell
npx cypress run --config-file cypress.config.js --spec ../test-cases/complex/end-to-end-checkout/tests/checkout-checkpoints.cy.js --browser chrome
```

`cypress open` phù hợp để quay màn hình có thuyết minh; video artifact của Cypress chỉ được tạo bởi `cypress run`. Cấu hình đặt ảnh ở [`../../screenshots/`](../../screenshots/) và video ở `../../videos/`. Vì `trashAssetsBeforeRuns: true`, hãy sao lưu bằng chứng cần giữ **trước** lần `cypress run` tiếp theo.

## Bằng chứng và báo cáo lỗi

Các ảnh hiện có là bằng chứng từ lượt chạy trước. Khi nộp, đối chiếu lại với **log và ảnh của lượt quay cuối**; không dùng số bài test Fail làm số lỗi ứng dụng.

| Yêu cầu | Điều mong đợi | Điều đã thấy ở bản demo | Bằng chứng hiện có |
| --- | --- | --- | --- |
| FR-07, giỏ trước checkout | Hai món, tổng 10.000.000 VND | Hai món và tổng 10.000.000 VND | [Ảnh giỏ](../../screenshots/checkout-01-cart.png) |
| FR-08, ô tổng tiền | Hệ thống tính 10.000.000 VND; người dùng không sửa trực tiếp | Ô tổng tiền vẫn cho nhập sửa. Luồng hợp lệ chưa gửi số giả mạo. | [Ảnh checkout](../../screenshots/checkout-02-total-input.png) và checkpoint FR-08 |
| FR-09, coupon | Giảm 50.000 VND, còn 9.950.000 VND | Màn hình hiển thị số tiền sau giảm | [Ảnh coupon](../../screenshots/checkout-03-coupon.png) |
| FR-08, đơn trong hồ sơ | Đơn vừa tạo có tổng 9.950.000 VND, trạng thái Chờ xác nhận | Ảnh lượt trước cho thấy đơn với tổng và trạng thái này; mã đơn cần đọc theo lượt chạy | [Ảnh đơn](../../screenshots/checkout-04-order.png) |
| FR-08, giỏ sau thanh toán | Giỏ trống khi quay lại bằng điều hướng trong app | Giỏ vẫn còn AirPods và Keychron, tổng 10.000.000 VND | [Ảnh giỏ sau thanh toán](../../screenshots/checkout-05-cart-after-payment.png) |

**Báo lỗi FR-08 — ô tổng tiền có thể sửa:** Bắt đầu từ giỏ có hai món, mở checkout và quan sát ô tổng. Mong đợi: tổng do hệ thống tính và ô không cho nhập sửa. Thực tế: ô vẫn cho sửa. Đây là lỗi của giao diện; case riêng sửa tổng thành `1` mới kiểm tra được backend có lưu giá giả mạo hay không.

**Báo lỗi FR-08 — giỏ chưa trống:** Hoàn tất thanh toán hợp lệ, bấm `Giỏ hàng` trên header mà không reload. Mong đợi: giỏ trống. Thực tế: hai món vẫn còn với tổng 10.000.000 VND. Ghi kèm ảnh, log và mã đơn của đúng lần chạy khi nộp báo cáo.

## Link video demo 
 https://youtu.be/bQv6WbT12aU


 # Puppeteer Complex Flow: kiểm thử checkout EShop

Về mặt kỹ thuật, Puppeteer đóng vai trò là một thư viện điều khiển trình duyệt thuần túy thay vì một framework kiểm thử đóng gói hoàn chỉnh như Cypress hay Playwright. Do đó, công cụ này không hỗ trợ giao diện ghi thao tác trực tiếp mà phải thông qua Chrome DevTools Recorder để xuất mã nguồn, sau đó lập trình viên tự viết thêm các bước xác minh (Checkpoint) nghiệp vụ. Tương tự, đối với Data-Driven Testing, Puppeteer cũng không tự động đọc dữ liệu từ file Excel hay CSV để chạy lặp kịch bản.
Tóm lại, để triển khai Data-Driven Testing và Checkpoint trên Puppeteer, người dùng bắt buộc phải lập trình thủ công và kết hợp với các thư viện bên ngoài (như Jest, Mocha, xlsx). Trong phạm vi tìm hiểu các tính năng gốc của công cụ ở bài báo cáo này, nhóm em xin phép lược bỏ phần video demo cho hai tính năng mở rộng kể trên.

