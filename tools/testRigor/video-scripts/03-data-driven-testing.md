# Video 3 — testRigor Data-Driven Testing

**Thời lượng:** 5 phút 30 giây. Đây là một video riêng.  
**Ứng dụng demo (AUT):** EShop SUT, `https://umbrella-dusk-poncho.ngrok-free.dev/`  
**Mục tiêu:** nạp CSV thành Data Set, liên kết Data Set với một test case login và xem kết quả theo từng dòng dữ liệu.

## 1. Kết quả cần có sau video

Người xem sẽ thấy một test login dùng nhiều bộ dữ liệu thay vì phải tạo nhiều test giống nhau. File CSV có năm trường hợp: đăng nhập thành công, password sai, email không tồn tại, password sai cho tài khoản admin và username rỗng. TestRigor chạy test theo từng row và hiển thị kết quả trong execution.

## 2. Chuẩn bị trước khi quay

### Khởi động backend, frontend và ngrok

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

Giữ cả ba tiến trình chạy. Tunnel trỏ vào frontend port `5173`; URL công khai dùng trong testRigor là `https://umbrella-dusk-poncho.ngrok-free.dev/`. Frontend gửi API tới `/api`; Vite proxy chuyển request đến backend `localhost:3000`. Mở URL trên Chrome và kiểm tra login cùng trang chủ trước khi quay.

### Chuẩn bị suite, CSV và test steps

- Mở workspace testRigor và Desktop Web Test Suite EShop, đặt URL là `https://umbrella-dusk-poncho.ngrok-free.dev/`.
- Mở hai file trong thư mục dự án để dùng khi tải lên hoặc nhập steps:
  - [CSV: `eshop-login.csv`](../test-cases/data-driven/eshop-login.csv)
  - [Test steps: `eshop-login-data-driven.test`](../test-cases/data-driven/eshop-login-data-driven.test)
- Tài khoản hợp lệ trong bộ dữ liệu: `test@eshop.com` / `Test1234!`.
- Giữ giao diện testRigor ở một cửa sổ, CSV hoặc trình soạn thảo ở cửa sổ còn lại. Phóng to để nhìn rõ tên cột và trạng thái từng row.
- Mỗi lần test chạy với row password sai sẽ gửi một lần đăng nhập sai. Tránh chạy lặp nhiều lần để không kích hoạt giới hạn thử đăng nhập của EShop.
- Ngrok Free có thể hiện interstitial **Visit Site** với browser runner. Test steps có bước bấm nút theo điều kiện khi cảnh báo xuất hiện, nên không cần tự tạo một row dữ liệu cho trang này.

## 3. Đọc bộ dữ liệu trước khi quay

CSV có header và năm row. Header trở thành tên biến dùng trong test steps:

| `caseName` | Email | Password | Nội dung mong đợi / mục đích |
|---|---|---|---|
| `valid` | `test@eshop.com` | `Test1234!` | Trang sau đăng nhập có `Test User`. |
| `wrong_password` | `test@eshop.com` | `WrongPass123!` | Hiện thông báo đăng nhập thất bại. |
| `unknown_email` | `missing@eshop.com` | `SomePass123!` | Hiện thông báo đăng nhập thất bại. |
| `invalid_admin_password` | `admin@eshop.com` | `WrongPass456!` | Hiện thông báo đăng nhập thất bại. |
| `blank_username` | để trống | `Test1234!` | Kiểm tra username rỗng và vẫn ở trang login. |

`expectedText` chứa nội dung mà test cần tìm cho từng row. Với row `blank_username`, giá trị là `n/a`; nhánh điều kiện trong test steps bỏ qua việc tìm text này và kiểm tra username rỗng.

## 4. Timeline quay và lời thoại

| Thời gian | Hình ảnh và thao tác | Lời thoại gợi ý |
|---|---|---|
| 0:00–0:30 — Mở đầu | Slide “testRigor — Data-Driven Testing”, EShop SUT, mục tiêu video. | “Xin chào thầy và các bạn. Video này demo Data-Driven Testing của testRigor. Mình dùng một test đăng nhập với năm bộ dữ liệu trong CSV và xem kết quả cho từng trường hợp.” |
| 0:30–1:15 — Giải thích CSV | Mở `eshop-login.csv`, chỉ header và lần lượt năm row. | “Bốn cột là caseName, email, password và expectedText. Các dòng kiểm tra đăng nhập đúng, sai password, email không tồn tại và một trường username rỗng. Mỗi dòng tạo một lượt chạy với dữ liệu riêng.” |
| 1:15–2:15 — Tạo Data Set | Trong testRigor mở **Test Data → Data Sets → Add**, nhập tên `eshop-login-cases`; chọn thêm rows và upload CSV. | “Mình tạo một Data Set tên eshop-login-cases, sau đó tải CSV lên. Header được dùng làm tên biến, còn mỗi dòng dữ liệu được lưu thành một row.” |
| 2:15–3:15 — Liên kết với test | Mở test steps, chỉ các `stored value`; liên kết Data Set `eshop-login-cases` với test case. | “Trong test steps, giá trị email và password được lấy từ stored values. expectedText dùng để so sánh nội dung. Mình liên kết Data Set với test case để test được chạy cho các row.” |
| 3:15–4:35 — Chạy bộ dữ liệu | Bấm **Run** cho test case đã gắn dataset. Quay trạng thái chạy; không rời trang runner. | “Mình chạy test một lần. testRigor áp dụng các row của Data Set vào cùng kịch bản. Nhánh blank_username kiểm tra trường bắt buộc, còn các row khác đối chiếu thông báo hoặc nội dung trang với expectedText.” |
| 4:35–5:10 — Đọc kết quả từng row | Mở execution/report, phóng to bảng kết quả. Mở ít nhất row valid và một row lỗi nếu có. | “Trong report mình xem tên row, trạng thái và step bị lỗi. Ví dụ row valid phải tìm được Test User; row sai password phải tìm được thông báo từ chối đăng nhập. Cách này giúp khoanh vùng dữ liệu gây lỗi.” |
| 5:10–5:30 — Kết luận | Hiện CSV cạnh report tổng hợp. | “Data-Driven Testing giúp tái sử dụng một luồng test với nhiều dữ liệu. CSV và expected cần được kiểm tra kỹ để kết quả có ý nghĩa. Cảm ơn thầy và các bạn.” |

## 5. Thao tác từng bước trong giao diện testRigor

### A. Tạo Data Set và nạp CSV

1. Trong workspace, mở **Test Data → Data Sets** rồi chọn **Add** (tên nút có thể hiển thị là **Create Data Set** tùy giao diện).
2. Đặt tên Data Set là `eshop-login-cases`.
3. Chọn thêm dữ liệu/rows, sau đó chọn **Upload CSV**.
4. Chọn file `tools/testRigor/test-cases/data-driven/eshop-login.csv`.
5. Kiểm tra preview có đủ bốn cột `caseName`, `email`, `password`, `expectedText` và năm row. Nếu cột bị dồn vào một ô, kiểm tra dấu phẩy phân tách và tải lại file.
6. Lưu Data Set.

### B. Gắn Data Set vào test case

1. Mở `eshop-login-data-driven.test` trong editor testRigor.
2. Giải thích ý nghĩa các biến: `stored value "email"`, `stored value "password"`, `stored value "expectedText"` và `stored value "caseName"`.
3. Chọn **Link data set** (hoặc mục tương đương trong suite), chọn `eshop-login-cases`, xác nhận liên kết.
4. Trước khi chạy, kiểm tra tên Data Set đang gắn với đúng test case và preview hiển thị năm row.

### C. Chạy và đọc report

1. Chạy riêng test case data-driven một lần bằng **Run**.
2. Mở execution mới nhất. Tìm kết quả nhóm theo row/dataset; mở `valid` để xác nhận `Test User` được tìm thấy.
3. Mở `wrong_password` hoặc `unknown_email`; xác nhận thông báo lỗi được tìm thấy. Nếu có row fail, xem step fail và expected/actual trước khi kết luận đó là lỗi ứng dụng hay lỗi dữ liệu/câu lệnh.
4. Mở `blank_username`; xác nhận nhánh tương ứng kiểm tra input rỗng và URL vẫn kết thúc bằng `/login`.
5. Khi quay màn hình, chỉ rõ row name, trạng thái và một chi tiết evidence trong report; tránh để lộ thông tin tài khoản ngoài dữ liệu demo.

## 6. Nội dung test steps và ý nghĩa

File test steps mẫu thực hiện các thao tác chung:

1. Điền email từ `stored value "email"` vào **Username**.
2. Điền password từ `stored value "password"` vào **Mật khẩu**.
3. Bấm **Sign In**.
4. Nếu `caseName` là `blank_username`, kiểm tra input Username vẫn rỗng và URL vẫn là trang login.
5. Với các row còn lại, kiểm tra trang có text lấy từ `stored value "expectedText"`.

Trước các bước nghiệp vụ, test case mở URL `/login`, sau đó có `click "Visit Site" if page contains "Visit Site"`. Đây là bước xử lý cảnh báo ngrok tùy chọn; nó được bỏ qua khi trang cảnh báo không xuất hiện.

Nhờ dùng biến thay cho giá trị cố định, cùng test steps chạy được với từng bộ dữ liệu trong CSV.

## 7. Nếu có lỗi khi demo

- **Không mở được trang:** kiểm tra ngrok còn chạy và đang forward tới `5173`; kiểm tra frontend và backend còn hoạt động.
- **Request API lỗi:** xem backend port `3000` và `server.proxy` trong `eshop-sut/frontend-web/vite.config.js`.
- **Không thấy Data Set hoặc row:** mở lại Data Sets, xác nhận CSV đã lưu và test case đang liên kết đúng dataset.
- **Row password sai bị fail khác dự kiến:** mở step trong execution để so sánh actual message; không chạy lặp nhiều lần trên cùng tài khoản.
- **URL ngrok đổi:** cập nhật URL suite, URL trong test steps và hostname `server.allowedHosts` trong cấu hình Vite.

## 8. File sử dụng trong video

- CSV: [eshop-login.csv](../test-cases/data-driven/eshop-login.csv).
- Test steps: [eshop-login-data-driven.test](../test-cases/data-driven/eshop-login-data-driven.test).
- Data Set, execution report và evidence được xem trong workspace testRigor.
