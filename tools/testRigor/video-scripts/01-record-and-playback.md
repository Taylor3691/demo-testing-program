# Video 1 — testRigor Record & Playback

**Thời lượng:** 5 phút 30 giây. Đây là một video riêng.  
**Ứng dụng demo (AUT):** EShop SUT, `https://umbrella-dusk-poncho.ngrok-free.dev/`  
**Mục tiêu:** ghi thao tác thật bằng Recorder, lưu test case, chạy lại và đọc kết quả.

## 1. Kết quả cần có sau video

Người xem cần thấy được toàn bộ luồng sau:

1. Mở trang đăng nhập EShop và đăng nhập bằng tài khoản demo.
2. Thêm `iPhone 15 Pro Max` vào giỏ hàng.
3. Mở giỏ hàng và xác nhận đúng sản phẩm đã được thêm.
4. Đăng xuất.
5. Lưu các bước do Recorder ghi lại, chạy playback và xem execution report.

## 2. Chuẩn bị trước khi bấm quay

### Khởi động EShop và tunnel

Mở ba cửa sổ PowerShell tại thư mục gốc `demo-testing-program`.

**Cửa sổ 1 — backend:**

```powershell
cd .\eshop-sut\backend
npm install
node server.js
```

**Cửa sổ 2 — frontend:**

```powershell
cd .\eshop-sut\frontend-web
npm install
npm run dev
```

**Cửa sổ 3 — ngrok:**

```powershell
ngrok http 5173
```

Giữ cả ba cửa sổ mở. Tunnel ngrok phải chuyển tiếp tới **port 5173**. Frontend gọi API qua `/api`, Vite chuyển tiếp request đó đến backend `localhost:3000`; vì vậy trong testRigor chỉ dùng URL frontend công khai. Mở `https://umbrella-dusk-poncho.ngrok-free.dev/login` trong Chrome để xác nhận trang hiện lên và danh sách sản phẩm tải được.

### Chuẩn bị Recorder và trạng thái ứng dụng

- Đăng nhập testRigor, mở hoặc tạo **Desktop Web Test Suite** cho EShop. URL suite: `https://umbrella-dusk-poncho.ngrok-free.dev/`.
- Cài/mở extension **testRigor Recorder** trên Chrome và đăng nhập vào workspace testRigor.
- Tài khoản demo: `test@eshop.com` / `Test1234!`.
- Đăng xuất EShop trước khi quay; đảm bảo bắt đầu tại trang `/login`.
- Mở link frontend trong Chrome trước khi bắt đầu recording. Nếu ngrok hiện cảnh báo, bấm **Visit Site** và chờ EShop tải xong. Làm bước này trước khi nhấn **Start new recording** để recorder không ghi nhận nó như một thao tác của luồng mua sắm.
- Đặt Chrome và testRigor cạnh nhau, phóng to đủ để thấy browser cùng các bước được ghi.
- Nếu URL ngrok đổi, thay URL trong suite và các lệnh `open url` ở test case mẫu. URL mới cũng phải nằm trong `server.allowedHosts` ở `eshop-sut/frontend-web/vite.config.js`.

### Thứ tự thao tác để tập trước

`/login` → nhập email → nhập mật khẩu → **Sign In** → tìm thẻ **iPhone 15 Pro Max** → **Thêm vào giỏ** → **Giỏ hàng** → xác nhận tên sản phẩm → **Thoát**.

## 3. Timeline quay và lời thoại

| Thời gian | Hình ảnh và thao tác | Lời thoại gợi ý |
|---|---|---|
| 0:00–0:30 — Mở đầu | Hiện tiêu đề “testRigor — Record & Playback”, tên EShop SUT và mục tiêu video. | “Xin chào thầy và các bạn. Trong video này mình sẽ demo Record & Playback của testRigor trên EShop. Mình ghi lại một luồng mua sắm ngắn, lưu test case rồi chạy lại để xem công cụ thực hiện các bước như thế nào.” |
| 0:30–1:00 — Giới thiệu trang và luồng | Mở trang login công khai, sau đó chỉ qua màn hình sản phẩm và giỏ hàng. Chưa bấm Record. | “Luồng gồm đăng nhập, thêm iPhone 15 Pro Max vào giỏ, kiểm tra giỏ hàng và đăng xuất. URL này là frontend qua ngrok; request API được frontend chuyển tới backend đang chạy trên máy.” |
| 1:00–3:30 — Ghi thao tác | Bấm **Start new recording**. Thao tác chậm, chờ mỗi trang tải xong, không chuyển tab; thực hiện lần lượt các bước trong luồng. | “Mình bắt đầu ghi. Mình nhập tài khoản demo, đăng nhập, thêm đúng sản phẩm vào giỏ, mở giỏ để kiểm tra rồi đăng xuất. Recorder theo dõi thao tác trên trình duyệt và chuyển chúng thành các bước test.” |
| 3:30–4:15 — Xem và lưu steps | Dừng recording. Cuộn qua các steps vừa tạo; chỉ vào các bước login, add to cart, cart và logout. Lưu với tên `EShop - Record Playback - Cart and Logout`. | “Sau khi dừng ghi, mình đọc lại các bước được tạo. Mình kiểm tra xem Recorder nhận đúng nút và sản phẩm chưa, rồi lưu test case với tên dễ tìm.” |
| 4:15–5:00 — Playback và report | Bấm **Run** hoặc **Add and Run** theo giao diện. Quay quá trình chạy; sau đó mở execution vừa hoàn tất. | “Bây giờ mình chạy lại test. Runner tự mở EShop và thực hiện các bước đã lưu. Trong execution, mình xem bước nào thành công, có bước nào lỗi và nội dung lỗi nếu có.” |
| 5:00–5:30 — Kết luận | Hiện test steps cạnh summary/execution. | “Record & Playback giúp tạo test nhanh từ thao tác thật. Sau khi ghi vẫn cần rà soát steps và chạy lại để xác nhận. Đây là luồng demo hoàn chỉnh từ ghi thao tác đến xem kết quả. Cảm ơn thầy và các bạn.” |

## 4. Thao tác thực hiện trong lúc quay

1. Mở URL suite. Nếu hiện trang ngrok với nút **Visit Site**, bấm nút đó và chờ EShop tải xong; nếu không thấy cảnh báo, tiếp tục luôn. Kiểm tra ứng dụng đang ở `/login`.
2. Mở extension testRigor Recorder, chọn đúng workspace/suite nếu được hỏi, rồi bấm **Start new recording**.
3. Trong Chrome, điền `test@eshop.com` vào **Username** và `Test1234!` vào **Mật khẩu**; bấm **Sign In**. Chờ trang chủ tải xong.
4. Tìm thẻ sản phẩm **iPhone 15 Pro Max**, bấm **Thêm vào giỏ** một lần. Chờ thông báo/thay đổi giỏ hàng hoàn tất.
5. Bấm **Giỏ hàng** trên thanh điều hướng. Xác nhận trang hiển thị `iPhone 15 Pro Max`.
6. Bấm **Thoát** để đăng xuất. Chờ trang đăng nhập hiện ra rồi quay lại Recorder và bấm dừng.
7. Xem các bước Recorder đã tạo. Nếu Recorder không ghi bước chấp nhận cảnh báo (vì mình bấm trước khi recording), thêm thủ công ngay sau `open url` dòng `click "Visit Site" if page contains "Visit Site"`. Như vậy playback trên runner mới cũng vượt qua interstitial nếu nó xuất hiện. Nếu có bước chọn sai phần tử, sửa câu lệnh hoặc ghi lại thao tác trước khi chạy.
8. Lưu test case là `EShop - Record Playback - Cart and Logout`, bấm **Run**/**Add and Run**.
9. Mở lần execution mới nhất. Chỉ status tổng, từng step và screenshot/log nếu có.

## 5. Cách xử lý nếu luồng không chạy như dự kiến

- **Trang không mở được:** kiểm tra backend, frontend và ngrok còn chạy; URL testRigor phải là URL frontend, tunnel phải trỏ tới port `5173`.
- **Test dừng ở trang “Visit Site”:** bảo đảm test steps có bước `click "Visit Site" if page contains "Visit Site"` ngay sau lệnh mở URL. Bước này chỉ chạy khi interstitial xuất hiện.
- **Trang mở nhưng không tải sản phẩm/đăng nhập lỗi:** kiểm tra backend port `3000` và Vite proxy `/api` trong `eshop-sut/frontend-web/vite.config.js`.
- **Không tìm thấy sản phẩm hoặc nút:** tải lại trang, chờ nội dung tải xong, rồi ghi lại thao tác đó.
- **Playback fail:** mở step fail trong execution, so sánh phần tử thực tế trên UI với mô tả step; chỉnh step hoặc ghi lại rồi chạy lại.

## 6. Tài liệu và dữ liệu demo

- [Checklist thao tác Recorder](../test-cases/record-and-playback/eshop-recording-checklist.md).
- [Test steps mẫu dự phòng](../test-cases/record-and-playback/eshop-cart-and-logout.test). Video vẫn cần quay thao tác bằng Recorder.
- Execution, log và evidence được xem trong workspace testRigor; không nằm trong thư mục local của dự án.
