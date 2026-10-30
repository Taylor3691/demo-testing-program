# Video 2 — Playwright: Checkpoints & Assertions

**Đây là kịch bản cho một video riêng**, không ghép với Record & Playback hay Data-Driven Testing.  
**Thời lượng mục tiêu:** 5 phút 30 giây. **AUT:** EShop SUT chạy tại `http://localhost:5173`.

## Mục tiêu demo

Cho người xem thấy một test phải xác minh kết quả mong đợi (Expected) với kết quả thực tế (Actual). Video sẽ thực hiện hai ca:

1. **Pass:** đăng nhập hợp lệ → về trang chủ `/` → hiện lời chào `Chào, Test User`.
2. **Fail có chủ ý:** đăng nhập sai mật khẩu → trang ở lại `/login` và hiện thông báo lỗi; sau đó sửa Expected thành nội dung sai để thấy Playwright báo lỗi assertion.

Các checkpoint gồm trạng thái nút/input, phần tử lỗi đang ẩn/hiện, URL, title và text trên giao diện.

## Chuẩn bị trước khi quay

### Khởi chạy EShop

Mở hai cửa sổ PowerShell tại thư mục dự án `demo-testing-program`.

**PowerShell 1 — backend:**

```powershell
cd .\eshop-sut\backend
npm install
node server.js
```

**PowerShell 2 — frontend:**

```powershell
cd .\eshop-sut\frontend-web
npm install
npm run dev
```

Giữ hai cửa sổ chạy. Mở `http://localhost:5173/login` và xác nhận trang tải được. Tài khoản hợp lệ là `test@eshop.com` / `Test1234!`.

### Chuẩn bị editor và test

- Mở `tools/playwright` trong VS Code, chọn Light Theme, tăng zoom 125–150% và font code 16–18 pt.
- Mở [`tests/eshop-checkpoints.spec.js`](../tests/eshop-checkpoints.spec.js). File có hai test: đăng nhập đúng và password sai.
- Tài khoản cho ca sai là `admin@eshop.com` với password cố ý sai `WrongPass456!`, để tránh tác động lần sai vào tài khoản `test@eshop.com`.
- Đóng tab không liên quan. Bố trí editor, browser và terminal sao cho chữ và kết quả chạy đọc rõ ở video 1080p.

## Timeline quay và lời thoại

| Thời gian | Hình ảnh và thao tác | Lời thoại gợi ý |
|---|---|---|
| 0:00–0:30 — Intro & mục tiêu | Slide ghi “Playwright — Checkpoints & Assertions”, tên người thực hiện và EShop SUT. | “Xin chào thầy và các bạn. Video này trình bày Checkpoints và Assertions trong Playwright. Mình sẽ kiểm tra kết quả đăng nhập đúng và sai, rồi tạo một assertion fail có chủ ý để xem công cụ báo Expected và Actual như thế nào.” |
| 0:30–1:00 — Giới thiệu kịch bản | Mở trang `/login`; chỉ hai ô nhập và nút **Sign In**. Chuyển nhanh sang file test. | “EShop chạy ở localhost. Với tài khoản đúng, mình kỳ vọng URL về trang chủ, title là frontend-web và lời chào Test User xuất hiện. Với password sai, mình kỳ vọng URL vẫn là /login và có thông báo đăng nhập thất bại.” |
| 1:00–1:40 — Check trạng thái trước khi đăng nhập | Trong editor, chỉ `toBeEnabled`, `toBeVisible`, `toBeHidden`; chạy test Pass ở headed mode. | “Đầu tiên mình xác nhận nút Sign In đang enabled, ô Username nhìn thấy được và thông báo lỗi chưa xuất hiện. Các check này bảo đảm form ở đúng trạng thái trước khi gửi.” |
| 1:40–2:40 — Check sau đăng nhập hợp lệ | Browser tự điền tài khoản, bấm Sign In. Chỉ URL `/`, title `frontend-web`, lời chào `Chào, Test User`. | “Sau khi gửi thông tin đúng, Playwright kiểm tra URL trang chủ, title của tab và lời chào. Nếu thao tác click thành công nhưng trang không chuyển hoặc lời chào không xuất hiện, assertion sẽ phát hiện thay vì chỉ báo luồng đã chạy xong.” |
| 2:40–4:00 — Check password sai | Chạy test thứ hai; cho thấy error box đỏ, nội dung lỗi và URL `/login`. | “Ở ca này, mình dùng email admin và password sai. Expected là thông báo ‘Đăng nhập thất bại. Vui lòng kiểm tra lại.’ phải hiện. Đồng thời URL phải vẫn ở /login. Đây là kiểm tra nội dung giao diện và trạng thái điều hướng.” |
| 4:00–5:00 — Run, Fail và phân tích report | Chạy bản đúng để thấy Pass. Sửa tạm expected text thành câu không có trên trang, chạy lại, mở HTML report và failure details. | “Ở lượt đầu, expected khớp actual nên test Passed. Bây giờ mình cố ý sửa expected text. Playwright báo assertion nào thất bại, nội dung mong đợi là gì và trang thực tế trả về gì. Screenshot, video và trace của lần fail nằm trong test-results; HTML report nằm trong playwright-report.” |
| 5:00–5:30 — Kết luận | Khôi phục expected, chỉ kết quả cuối và slide nhận xét. | “Assertions giúp kiểm tra hành vi theo kết quả mong đợi, gồm text, trạng thái và URL. Ưu điểm là test tự chờ điều kiện trang; expected và selector vẫn cần được cập nhật khi sản phẩm đổi. Mình đã khôi phục test chuẩn. Cảm ơn thầy và các bạn.” |

## Bản đồ Expected và Actual

| Ca kiểm thử | Expected | Actual cần quan sát |
|---|---|---|
| Login hợp lệ | Nút Sign In bật; Username hiện; thông báo lỗi ẩn; sau submit URL là `/`; title `frontend-web`; lời chào có `Chào, Test User`. | Browser trở về trang chủ và header hiển thị người dùng Test User. |
| Password sai | Error box hiện đúng text; URL còn `/login`. | Form login vẫn mở và khung đỏ báo `Đăng nhập thất bại. Vui lòng kiểm tra lại.` |
| Assertion cố ý sai | Tạm đặt Expected thành `Expected message not present`. | Assertion fail vì text mong đợi không có trong trang; report chỉ rõ vị trí lỗi. |

## Các bước thao tác chi tiết

1. Trong `eshop-checkpoints.spec.js`, giải thích các locator input dùng `input` thứ nhất là Username và thứ hai là Password; nút submit hiển thị **Sign In**.
2. Chạy hai test chuẩn trong terminal tại `tools/playwright`:

   ```powershell
   npx playwright test tests/eshop-checkpoints.spec.js --project=chromium --headed
   ```

3. Trên browser, cho người xem thấy ca hợp lệ kết thúc ở `/` và ca password sai vẫn ở `/login` với error box.
4. Mở lại test file, đổi tạm expected message trong test password sai thành `Expected message not present`. Lưu và chạy riêng test đó:

   ```powershell
   npx playwright test tests/eshop-checkpoints.spec.js --project=chromium --headed --grep "incorrect password"
   ```

5. Mở report bằng `npx playwright show-report`. Chọn test fail, chỉ tên assertion, expected/actual và attachments.
6. **Khôi phục ngay** expected message thành `Đăng nhập thất bại. Vui lòng kiểm tra lại.` và lưu file. Không kết thúc video khi test vẫn bị sửa sai.

## File và vị trí kết quả

- Test mẫu: [`tests/eshop-checkpoints.spec.js`](../tests/eshop-checkpoints.spec.js).
- Cấu hình screenshot/video/trace khi fail: [`playwright.config.js`](../playwright.config.js).
- HTML report: `tools/playwright/playwright-report/` (mở bằng `npx playwright show-report`).
- Kết quả và attachments lỗi: `tools/playwright/test-results/`.

**Ghi chú:** EShop title hiện được đặt là `frontend-web` trong `eshop-sut/frontend-web/index.html`; assertion kiểm tra đúng cấu hình hiện tại của SUT.
