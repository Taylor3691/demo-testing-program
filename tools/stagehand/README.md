# Demo kiểm thử chức năng với Stagehand

**Kịch bản video EShop:** xem [VIDEO-DEMO-SCRIPT.md](./VIDEO-DEMO-SCRIPT.md). Video chỉ gồm Checkpoints & Assertions và Data-Driven Testing, dùng `eshop.ts` để kiểm tra giỏ hàng PASS/FAIL và bốn bộ dữ liệu đăng nhập; cách chạy ở mục 9. Các mục 1–8 bên dưới mô tả demo TodoMVC cũ trong `index.ts`.

## 1. Giới thiệu

Demo sử dụng **Stagehand**, **TypeScript** và **Zod** để tự động thao tác và kiểm tra giao diện quản lý công việc trên TodoMVC React:

https://todomvc.com/examples/react/dist/#/

Trong `index.ts`, `stagehand.act()` thực hiện thao tác theo mô tả bằng ngôn ngữ tự nhiên; `stagehand.extract()` lấy danh sách công việc và trạng thái checkbox theo schema Zod. Mã TypeScript đối chiếu dữ liệu trích xuất với kết quả mong đợi và phát sinh lỗi nếu không khớp.

Demo chạy trên trình duyệt cục bộ qua `localBrowser.launch()`, sử dụng hàm tích hợp model DeepSeek tự định nghĩa. Không cần khởi chạy TodoMVC trên máy hoặc cấu hình Browserbase cho luồng hiện tại.

## 2. Cấu trúc thư mục

```text
tools/stagehand/
├── README.md
├── .gitignore
├── package.json       # Thư viện Stagehand và Zod
├── pnpm-lock.yaml
└── index.ts           # Kết nối model, mở trình duyệt và chạy toàn bộ demo
```

File `.env` được người chạy tạo riêng để cấu hình API key.

## 3. Yêu cầu chuẩn bị

- Node.js từ **22.18.0** trở lên; có thể dùng Node.js 24 để chạy cả hai tool trong repository. Lệnh chạy bên dưới dùng khả năng chạy TypeScript trực tiếp của Node.js.
- Đã cài `pnpm`; `package.json` khai báo phiên bản `pnpm@12.15.0`.
- Đã cài Google Chrome hoặc trình duyệt Chromium mà Stagehand tìm thấy trên máy.
- Có Internet để truy cập TodoMVC và API DeepSeek.
- Có API key được phép sử dụng model và endpoint mà `index.ts` đang cấu hình: `deepseek-flash` tại `https://api.deepseek.com/responses`.

## 4. Cài đặt và cách chạy

Các lệnh bên dưới bắt đầu từ thư mục gốc repository.

### Bước 1: Cài thư viện

```bash
cd tools/stagehand
pnpm install
```

### Bước 2: Cấu hình API key

Tạo file `.env` trong `tools/stagehand` với nội dung:

```dotenv
DEEPSEEK_API_KEY=your_api_key_here
```

Thay `your_api_key_here` bằng API key của bạn. Không đưa API key hoặc file `.env` lên Git.

Mã nguồn ưu tiên đọc `tools/stagehand/.env`; chỉ khi file này không tồn tại mới đọc `tools/midscene/.env`. API key được lấy từ `DEEPSEEK_API_KEY`, hoặc `MIDSCENE_MODEL_API_KEY` nếu biến đầu tiên không được đặt. Khi dùng biến dự phòng, key vẫn phải được DeepSeek chấp nhận.

Endpoint và tên model đang được viết trực tiếp trong `generateWithDeepSeek()` ở `index.ts`. Các biến `MIDSCENE_MODEL_BASE_URL` và `MIDSCENE_MODEL_NAME` không thay đổi hai giá trị này.

### Bước 3: Chuẩn bị trình duyệt

Cài Google Chrome trên máy. Stagehand sẽ tìm trình duyệt khi gọi `localBrowser.launch()`.

Nếu xuất hiện lỗi `Chrome installation not found; set CHROME_PATH`, thêm đường dẫn file thực thi vào `.env`. Ví dụ trên macOS:

```dotenv
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
```

### Bước 4: Chạy demo

Trong thư mục `tools/stagehand`, chạy:

```bash
node index.ts
```

Cửa sổ trình duyệt sẽ mở để thực hiện các thao tác. Kết quả được in trên terminal; trình duyệt được đóng sau khi chạy xong hoặc khi có lỗi trong kịch bản.

**Lưu ý:** `pnpm test` hiện chỉ là script mặc định báo `Error: no test specified`, chưa được cấu hình để chạy demo. Hãy sử dụng `node index.ts`.

## 5. Demo kiểm thử chức năng gì?

Trước khi bắt đầu, chương trình mở TodoMVC ở bộ lọc All, xóa `localStorage` và tải lại trang để làm sạch dữ liệu. Bảy bước bên dưới chạy liên tiếp trong một luồng; dữ liệu của bước trước được dùng cho bước sau.

| Bước | Chức năng và thao tác kiểm thử | Kết quả mong đợi được kiểm tra |
| --- | --- | --- |
| 1 | Thêm lần lượt `Buy coffee`, `Write test plan`, `Review checkout` bằng ô nhập và phím Enter | Mỗi công việc vừa thêm xuất hiện; danh sách có đúng ba tên theo thứ tự trên |
| 2 | Nhấn checkbox của `Write test plan` | Công việc này có trạng thái `completed: true` |
| 3 | Nhấp đúp tên `Review checkout`, sửa thành `Review checkout flow` và nhấn Enter | Danh sách gồm `Buy coffee`, `Write test plan`, `Review checkout flow` theo đúng thứ tự |
| 4 | Chọn bộ lọc `Active` | Chỉ hiển thị `Buy coffee` và `Review checkout flow` |
| 5 | Chọn bộ lọc `Completed` | Chỉ hiển thị `Write test plan` |
| 6 | Nhấn `Clear completed`, sau đó chọn `All` | Còn `Buy coffee` và `Review checkout flow`, công việc đã hoàn thành được xóa |
| 7 | Di chuột đến `Buy coffee` và nhấn nút xóa trên dòng | Danh sách chỉ còn `Review checkout flow` |

Các bước kiểm tra danh sách dùng `assertTitles()` để so sánh chính xác tên và thứ tự công việc đang hiển thị. Bước đánh dấu hoàn thành kiểm tra thêm giá trị checkbox. Dữ liệu dùng để đối chiếu được AI trích xuất theo schema Zod; mã hiện tại chưa bổ sung assertion DOM độc lập.

## 6. Kết quả chạy

Terminal hiển thị số thứ tự thao tác và dấu `✓` cho các kiểm tra thành công. Khi toàn bộ luồng hoàn tất, chương trình in:

```text
Passed: toàn bộ thao tác TodoMVC đã chạy đúng
```

Nếu thao tác hoặc assertion thất bại, chương trình phát sinh lỗi và dừng luồng. Lỗi so sánh danh sách có thông tin `expected` và `got` để đối chiếu kết quả.

Demo hiện xuất kết quả qua terminal, chưa cấu hình xuất báo cáo HTML hoặc video tự động.

## 7. Xử lý lỗi thường gặp

| Hiện tượng | Cách kiểm tra |
| --- | --- |
| `Thiếu biến môi trường DEEPSEEK_API_KEY` | Kiểm tra file `.env` và biến API key |
| `DeepSeek API error (...)` hoặc nội dung trả về rỗng | Kiểm tra key, quyền truy cập, endpoint/model đang khai báo và phản hồi lỗi từ API |
| Không tìm thấy Chrome | Cài Chrome hoặc đặt `CHROME_PATH` đúng đường dẫn file thực thi |
| Node.js không chạy được `index.ts` | Kiểm tra phiên bản bằng `node --version`, dùng Node.js từ 22.18.0 trở lên |
| Assertion báo khác kết quả mong đợi | Xem bước lỗi trên terminal và giao diện thực tế; kiểm tra thao tác và dữ liệu AI trích xuất |
| `pnpm test` báo chưa có test | Chạy demo bằng `node index.ts` |

## 8. Video demo

**Link video demo:**

<!-- Điền link video demo tại dòng trên. -->

## 9. Demo EShop cho video

Khởi động backend `http://localhost:3000` và frontend `http://localhost:5173` của `eshop-sut`. Dùng dependencies và cấu hình model như mục 3–4. Các lệnh dưới đây chạy từ `tools/stagehand`:

| Lệnh | Nội dung |
| --- | --- |
| `node eshop.ts flow` | Tự đăng nhập, thêm ba sản phẩm, mở giỏ, đăng xuất; chưa đối chiếu tổng tiền |
| `node eshop.ts pass` | Cùng luồng, kiểm tra đúng ba sản phẩm và tổng 103.000.000 đ |
| `node eshop.ts fail` | Cố tình yêu cầu tổng 999.000.000 đ để assertion thất bại; exit code 1 là mong đợi |
| `node eshop.ts data` | Đọc `data/login-data.json`, chạy bốn trường hợp đăng nhập và tổng hợp từng kết quả |

Demo dùng `stagehand.act()` để thao tác, `stagehand.extract()` với schema Zod để đọc giao diện, và `node:assert/strict` để so sánh kết quả. Các kiểm tra URL, trạng thái nút và trường bắt buộc đọc trực tiếp qua API page của Stagehand. Đây là luồng TypeScript viết sẵn, không phải bản ghi Chrome Recorder.

Mỗi lần chạy lưu `report.html`, `summary.json` và ảnh vào `stagehand_run/<thời-điểm>-<chế-độ>/`. Báo cáo HTML do script demo tạo; mở đường dẫn `Report:` cuối terminal. Chế độ `flow` hiển thị `COMPLETED` khi hoàn tất, các chế độ kiểm thử dùng `PASS`/`FAIL`. Khi assertion lỗi, luồng hiện tại dừng; chế độ `data` tiếp tục trường hợp kế tiếp. Có FAIL thì lệnh trả exit code 1.

Mỗi dòng dữ liệu mở trình duyệt riêng để cô lập cookie và localStorage. Điều đó không đặt lại bộ đếm đăng nhập sai trên backend: tránh lặp mật khẩu sai nhiều lần trước khi quay; nếu tài khoản đang bị khóa thì chờ hết thời gian khóa 180 giây. PASS của trường hợp mật khẩu sai nghĩa là ứng dụng từ chối đúng mong đợi.

`index.ts` cung cấp hàm kết nối model cho demo mới; khi chạy trực tiếp `node index.ts`, demo TodoMVC cũ vẫn hoạt động như trước. Không đưa `.env` hoặc thư mục kết quả lên Git.
