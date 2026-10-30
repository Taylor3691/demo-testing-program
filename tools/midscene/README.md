# Demo kiểm thử chức năng với Midscene

## 1. Giới thiệu

Demo sử dụng **Midscene Test Runner**, **Playwright** và **TypeScript** để kiểm thử giao diện quản lý công việc trên TodoMVC React:

https://todomvc.com/examples/react/dist/#/

Kịch bản YAML kết hợp các Node tự định nghĩa để chuẩn bị dữ liệu và kiểm tra DOM với thao tác AI bằng ngôn ngữ tự nhiên. Demo minh họa kiểm thử chức năng tạo công việc, xóa công việc, đánh dấu hoàn thành và kiểm tra trạng thái danh sách trên trình duyệt.

Demo truy cập website công khai, không cần khởi chạy ứng dụng TodoMVC trên máy.

## 2. Cấu trúc thư mục

```text
tools/midscene/
├── README.md
├── .env.example                # Mẫu cấu hình model và chế độ trình duyệt
├── package.json                # Thư viện và lệnh chạy
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── midscene.config.ts          # Khởi tạo trình duyệt, đăng ký Node, cấu hình test
├── midscene-node-spec.web.md   # Tài liệu Node được sinh tự động
├── cases/
│   └── todo.yaml               # Hai test case của demo
├── nodes/
│   └── todo.ts                 # Node chuẩn bị và kiểm tra dữ liệu qua DOM
└── midscene_run/
    └── report/                # Báo cáo được tạo sau khi chạy
```

## 3. Yêu cầu chuẩn bị

- Node.js đáp ứng `^20.19.0 || ^22.12.0 || >=24.0.0` theo `package.json`; có thể dùng Node.js 24 để chạy cả hai tool trong repository.
- Đã cài `pnpm` và Google Chrome. Cấu hình hiện tại sử dụng `channel: 'chrome'`.
- Có Internet để truy cập TodoMVC và dịch vụ model AI.
- Có thông tin kết nối và API key của model tương thích với Midscene.

## 4. Cài đặt và cách chạy

Các lệnh bên dưới bắt đầu từ thư mục gốc repository.

### Bước 1: Cài thư viện

```bash
cd tools/midscene
pnpm install --ignore-workspace
```

Script `postinstall` tự sinh tài liệu `midscene-node-spec.web.md`. Nếu đã tắt lifecycle scripts, chạy thủ công:

```bash
pnpm run nodes
```

### Bước 2: Cấu hình model AI

Sao chép `.env.example` thành `.env`:

```bash
cp .env.example .env
```

Điền thông tin model vào `.env`:

```dotenv
MIDSCENE_MODEL_BASE_URL=
MIDSCENE_MODEL_API_KEY=
MIDSCENE_MODEL_NAME=
MIDSCENE_MODEL_FAMILY=

HEADLESS=false
```

Bốn biến `MIDSCENE_MODEL_*` cần điền theo dịch vụ và model sử dụng. Tham khảo các đường dẫn cấu hình có sẵn trong `.env.example`. Không đưa API key hoặc file `.env` lên Git.

- `HEADLESS=false`: hiển thị cửa sổ trình duyệt, phù hợp để theo dõi và quay video demo.
- `HEADLESS=true`: chạy không hiển thị cửa sổ trình duyệt.

Kiểm tra kết nối và khả năng tương thích của model trước khi chạy test:

```bash
pnpm exec midscene-test model verify
```

Lệnh này không mở trình duyệt và không chạy các test case.

### Bước 3: Chuẩn bị trình duyệt

Cài Google Chrome nếu máy chưa có. Có thể cài bằng Playwright:

```bash
pnpm exec playwright install chrome
```

Chỉ cài Chromium bằng `playwright install chromium` chưa đáp ứng cấu hình `channel: 'chrome'` hiện tại. Nếu muốn dùng Chromium đi kèm Playwright, cần bỏ dòng `channel: 'chrome'` trong `midscene.config.ts` rồi cài Chromium.

### Bước 4: Chạy demo

Trong thư mục `tools/midscene`, chạy:

```bash
pnpm test
```

Hai test case chạy tuần tự (`maxConcurrency: 1`), dừng sau test case lỗi đầu tiên (`bail: 1`), với thời gian tối đa mỗi test case là 600 giây. Trình duyệt được đóng khi kết thúc phiên chạy, kể cả khi có lỗi.

## 5. Demo kiểm thử chức năng gì?

### Chuẩn bị trước mỗi test case

`beforeEach` gọi `todo.setup` để mở TodoMVC ở bộ lọc All, xóa `localStorage`, tải lại trang và xác nhận danh sách rỗng. Sau đó `todo.seed` tạo ba công việc qua ô nhập liệu:

1. `Learn JS today`
2. `Learn Rust tomorrow`
3. `Learn AI the day after tomorrow`

Cả ba công việc đều chưa hoàn thành. Mỗi test case được chuẩn bị lại dữ liệu riêng.

### Các test case

| Test case | Thao tác và nội dung kiểm thử | Kết quả mong đợi |
| --- | --- | --- |
| `Seed TodoMVC with deterministic Nodes` | Kiểm tra dữ liệu sau khi tạo bằng `todo.expectState` | Có đúng ba công việc theo thứ tự đã tạo, tất cả chưa hoàn thành |
| `Manage TodoMVC with AI` | AI di chuột đến công việc Rust, nhấn nút X để xóa; nhấn checkbox công việc AI; kiểm tra bằng `aiAssert` và `todo.expectState` | Còn đúng hai công việc: JS chưa hoàn thành, AI đã hoàn thành; không còn công việc Rust; bộ đếm hiển thị một công việc chưa hoàn thành |

`aiAssert` kiểm tra giao diện bằng AI, bao gồm checkbox, chữ gạch ngang và bộ đếm. `todo.expectState` đọc DOM để đối chiếu chính xác tên, thứ tự và trạng thái hoàn thành của từng công việc.

Sau mỗi test case, `todo.captureState` ghi lại danh sách cùng số lượng tổng, đã hoàn thành và còn lại. Node này ghi nhận trạng thái, không tự đưa ra kết luận pass/fail. Cuối phiên chạy, `recordToReport` thêm ghi chú vào báo cáo.

## 6. Kết quả và báo cáo

Theo dõi trạng thái từng test case trên terminal. Báo cáo được lưu tại:

```text
tools/midscene/midscene_run/report/
```

Mở báo cáo HTML của lần chạy tương ứng để xem các bước và thông tin chẩn đoán. Một lần chạy đạt yêu cầu khi cả hai test case đều pass và các assertion khớp trạng thái mong đợi.

Khi thay đổi đăng ký Node trong `midscene.config.ts`, chạy lại `pnpm run nodes` để cập nhật tài liệu Node.

## 7. Xử lý lỗi thường gặp

| Hiện tượng | Cách kiểm tra |
| --- | --- |
| Không kết nối được model hoặc AI trả lỗi | Kiểm tra bốn biến `MIDSCENE_MODEL_*`, API key, quyền truy cập model và chạy lại `model verify` |
| Không tìm thấy trình duyệt Chrome | Cài Google Chrome phù hợp với `channel: 'chrome'` |
| Không mở được TodoMVC | Kiểm tra Internet và khả năng truy cập URL demo |
| Thao tác AI timeout hoặc assertion sai | Xem báo cáo để xác định bước lỗi, kiểm tra model và giao diện thực tế |

## 8. Video demo

**Link video demo:**

<!-- Điền link video demo tại dòng trên. -->
