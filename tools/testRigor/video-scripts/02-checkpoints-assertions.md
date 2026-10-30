# Video 2 — testRigor: Checkpoints & Assertions

**Thời lượng:** 5 phút 30 giây. Đây là một video riêng.  
**Ứng dụng demo (AUT):** EShop SUT, `https://umbrella-dusk-poncho.ngrok-free.dev/`  
**Mục tiêu:** cho thấy testRigor kiểm tra trạng thái và nội dung trên trang, sau đó nhận ra một expected message cố ý sai.

## 1. Nội dung cần chứng minh

Video có ba minh họa liên tiếp:

1. Trước khi gửi form: nút **Sign In** được bật, ô **Username** hiển thị và error message chưa xuất hiện.
2. Đăng nhập đúng: ứng dụng chuyển về trang chủ, title có `frontend-web`, trang chào `Test User`.
3. Đăng nhập sai: thông báo `Đăng nhập thất bại. Vui lòng kiểm tra lại.` xuất hiện và URL vẫn là trang login. Sau đó đổi expected thành `Expected message not present`, chạy riêng test password sai để tạo một kết quả fail có chủ ý, đọc report và khôi phục câu ban đầu.

## 2. Chuẩn bị trước khi quay

### Khởi chạy ứng dụng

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

Giữ cả ba tiến trình chạy. URL testRigor dùng là `https://umbrella-dusk-poncho.ngrok-free.dev/`; tunnel trỏ đến frontend port `5173`. Frontend dùng `/api` và Vite proxy chuyển tiếp request tới backend `localhost:3000`. Mở `https://umbrella-dusk-poncho.ngrok-free.dev/login` trên Chrome để kiểm tra ứng dụng trước khi quay.

### Chuẩn bị suite và hai test case

- Mở workspace testRigor và Desktop Web Test Suite của EShop. Đặt URL suite thành `https://umbrella-dusk-poncho.ngrok-free.dev/`.
- Mở hai file tham khảo trong editor hoặc chuẩn bị nội dung tương ứng trong testRigor:
  - [Login thành công](../test-cases/checkpoints-assertions/eshop-login-success.test)
  - [Password sai](../test-cases/checkpoints-assertions/eshop-invalid-password.test)
- Tài khoản hợp lệ: `test@eshop.com` / `Test1234!`.
- Test password sai dùng `admin@eshop.com` / `WrongPass456!` để tránh nhập sai vào tài khoản demo chính.
- Đặt cửa sổ Chrome và testRigor cạnh nhau, zoom 125–150%, đóng tab không cần thiết.
- **Chú ý thao tác fail có chủ ý:** chỉ sửa nội dung expected của test password sai, chạy riêng test đó, rồi khôi phục chính xác câu báo lỗi ban đầu trước khi kết thúc video.
- Ngrok Free có thể hiện trang **Visit Site** khi runner mở URL lần đầu. Hai test case mẫu đã có bước có điều kiện để bấm nút này khi cần; nếu trang cảnh báo không xuất hiện, bước sẽ được bỏ qua.

## 3. Timeline quay và lời thoại

| Thời gian | Hình ảnh và thao tác | Lời thoại gợi ý |
|---|---|---|
| 0:00–0:30 — Mở đầu | Slide “testRigor — Checkpoints & Assertions”, EShop SUT và mục tiêu. | “Xin chào thầy và các bạn. Video này trình bày Checkpoints và Assertions trên EShop. Mình sẽ kiểm tra trạng thái form, kết quả đăng nhập đúng, kết quả password sai và xem report khi một expected bị đặt sai.” |
| 0:30–1:00 — Giới thiệu test case | Hiện test editor và trang login. Chỉ ba kiểm tra ban đầu trong test success. | “Một test tốt cần xác nhận ứng dụng đang ở trạng thái mong đợi, không chỉ bấm nút. Trước khi đăng nhập, mình kiểm tra nút Sign In, ô Username và việc chưa có thông báo lỗi.” |
| 1:00–2:10 — Assertion đăng nhập đúng | Bấm Run cho test success; quay browser runner và các kiểm tra sau đăng nhập. | “Mình chạy test với tài khoản đúng. Sau khi bấm Sign In, các checkpoint kiểm tra URL trang chủ, title và lời chào Test User. Mỗi checkpoint đối chiếu kết quả quan sát được với expected.” |
| 2:10–3:25 — Assertion password sai | Mở test invalid password, chạy nó một lần. Chỉ thông báo lỗi và URL `/login`. | “Tiếp theo mình chạy ca password sai. Kết quả cần có là thông báo đăng nhập thất bại hiển thị và người dùng vẫn ở trang login. Như vậy test kiểm tra cả nội dung thông báo lẫn điều hướng.” |
| 3:25–4:40 — Tạo fail có chủ ý | Sửa expected message thành `Expected message not present`; chỉ bước vừa sửa, chạy riêng test invalid password, mở execution details. | “Để thấy assertion bắt được sai khác, mình tạm đổi expected message thành câu không có trên giao diện và chỉ chạy test password sai. Ứng dụng vẫn hiện thông báo thật, nên checkpoint so khớp nội dung sẽ fail. Mình mở execution để xem expected, actual và evidence.” |
| 4:40–5:30 — Khôi phục và kết luận | Khôi phục message thật trong editor. Hiện lại test case và execution summary. | “Report giúp xác định đúng checkpoint không khớp thay vì chỉ cho biết test đã lỗi. Mình khôi phục expected ban đầu để test case ở trạng thái chuẩn. Checkpoints biến kết quả giao diện thành điều kiện có thể kiểm tra lại. Cảm ơn thầy và các bạn.” |

## 4. Các bước bấm và nội dung cần quan sát

### A. Chạy login thành công

1. Mở `eshop-login-success.test`.
2. Chỉ vào bước `click "Visit Site" if page contains "Visit Site"`. Giải thích rằng testRigor chỉ bấm tiếp khi interstitial của ngrok hiện ra; nếu không, bước này được bỏ qua.
3. Giải thích ba checkpoint đầu:
   - `check that button "Sign In" is enabled`: xác nhận nút đăng nhập đang dùng được.
   - `check that element "Username" is visible`: xác nhận ô username có trên form.
   - `check that element "error message" is invisible`: xác nhận form chưa có lỗi trước khi submit.
4. Giải thích các dòng nhập username/mật khẩu và bấm **Sign In**.
5. Bấm **Run**. Khi hoàn tất, mở execution mới nhất và quan sát URL `/`, title chứa `frontend-web`, cùng text `Chào, Test User`.

### B. Chạy login password sai

1. Mở `eshop-invalid-password.test`.
2. Xác nhận test dùng `admin@eshop.com` và `WrongPass456!`.
3. Bấm **Run** một lần với expected chuẩn.
4. Quan sát thông báo đỏ `Đăng nhập thất bại. Vui lòng kiểm tra lại.` và URL vẫn kết thúc bằng `/login`.

### C. Chạy assertion fail có chủ ý

1. Trong test password sai, chỉ thay chuỗi expected trong dòng check nội dung thành `Expected message not present`. Không đổi email, password, URL hoặc các bước khác.
2. Lưu thay đổi. Chọn đúng test password sai và bấm **Run** cho riêng test đó; không chạy cả suite.
3. Trong execution mới nhất, mở step kiểm tra nội dung. Chỉ expected sai, actual trên giao diện là thông báo đăng nhập thất bại, status của validation và screenshot/log nếu có.
4. Quay lại editor, khôi phục chính xác chuỗi `Đăng nhập thất bại. Vui lòng kiểm tra lại.` và lưu.

## 5. Bảng đối chiếu expected và actual

| Trường hợp | Expected trong test | Kết quả cần nhìn thấy |
|---|---|---|
| Trước submit | Sign In enabled; Username visible; error message invisible. | Form login hiện đầy đủ và không có thông báo lỗi. |
| Đăng nhập đúng | URL là `https://umbrella-dusk-poncho.ngrok-free.dev/`; title chứa `frontend-web`; page chứa `Chào, Test User`. | Chuyển về trang chủ và hiện lời chào người dùng. |
| Password sai | Error message visible; page chứa `Đăng nhập thất bại. Vui lòng kiểm tra lại.`; URL vẫn là `https://umbrella-dusk-poncho.ngrok-free.dev/login`. | Form vẫn ở trang login và có thông báo lỗi. |
| Assertion sai có chủ ý | Expected tạm là `Expected message not present`. | Validation nội dung không khớp; execution ghi nhận checkpoint fail. |

## 6. Cách đọc execution report

1. Mở execution vừa chạy, không đọc nhầm kết quả của lần chạy trước.
2. Mở rộng từng validation/checkpoint để xem trạng thái cụ thể. Một số loại validation có thể được hiển thị riêng với trạng thái tổng của test.
3. Với lần fail có chủ ý, đối chiếu expected text đã sửa với actual message trên trang.
4. Chỉ screenshot, log hoặc video nếu chúng được hiển thị trong execution. Nếu muốn có video execution, bật tùy chọn ghi video của suite trước khi quay.

## 7. Tài liệu liên quan và khôi phục

- [Test đăng nhập thành công](../test-cases/checkpoints-assertions/eshop-login-success.test).
- [Test password sai](../test-cases/checkpoints-assertions/eshop-invalid-password.test).
- Trước khi kết thúc, xác nhận chuỗi expected trong test password sai đã được khôi phục thành `Đăng nhập thất bại. Vui lòng kiểm tra lại.`.
- Nếu ứng dụng không truy cập được, kiểm tra backend, frontend và tunnel; ngrok phải trỏ tới port `5173`, còn backend chạy tại `3000`.
