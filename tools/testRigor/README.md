# Demo testRigor cho EShop

## Mục đích

Minh họa kiểm thử giao diện EShop bằng câu lệnh ngôn ngữ tự nhiên của testRigor. Kịch bản thêm sản phẩm vào giỏ rồi xác nhận nội dung. Cấu trúc giữ các nhánh `setup`, `test-cases`, `test-run`, `test-summary` và nhóm kịch bản theo `tools/playwrite`.

## Cấu trúc và trách nhiệm

- `setup/data.json`: URL SUT và mô tả luồng.
- `setup/testRigor.properties.example`: hướng dẫn đặt URL ứng dụng trong workspace; không chứa bí mật.
- `test-cases/basic-test/add-to-cart.test`: kịch bản thêm sản phẩm vào giỏ.
- `test-cases/data-driven/`: CSV và test parameterized với `searchTerm` và `expectedProduct`.
- `test-cases/record-and-playback/cart-recorder.test`: kịch bản tham chiếu cho thao tác recorder.
- `test-cases/ai-testing/README.md`: vị trí mở rộng cho kiểm thử AI; demo chưa cấu hình phần này.
- `test-run/README.md`, `test-summary/README.md`: vai trò chạy và tổng kết kết quả.

testRigor là nền tảng kiểm thử được quản lý qua dịch vụ của nhà cung cấp, nên bộ demo này không có dự án npm hay cấu hình Playwright. Tệp `.test` là kịch bản để nhập vào test case trên nền tảng. Khả năng chạy phụ thuộc workspace và việc runner truy cập được SUT.

## Điều kiện và quy trình demo

Cần tài khoản/workspace testRigor, quyền tạo test case và runner truy cập được ứng dụng. EShop cần chạy backend tại `http://localhost:3000`, frontend tại `http://localhost:5173` và có ít nhất một sản phẩm. Runner đám mây thường không truy cập được `localhost`; khi đó cần URL có thể truy cập từ runner hoặc tunnel phù hợp.

1. Khởi động backend và frontend theo hướng dẫn trong `tools/playwright/README.md`.
2. Trong testRigor tạo test suite cho ứng dụng web và đặt Application URL tới URL frontend mà runner truy cập được.
3. Tạo test case, sao chép các dòng không phải chú thích trong `test-cases/basic-test/add-to-cart.test` vào phần Steps.
4. Chạy test trong giao diện testRigor và xem trạng thái/chi tiết tại workspace.

Cú pháp `click` và `check that page contains` theo tài liệu ngôn ngữ testRigor: https://testrigor.com/docs/language. Một số chuỗi tiếng Việt của SUT đang lỗi mã hóa; nếu nền tảng không nhận diện được nút theo mô tả, cần dùng nhãn thực tế đang hiển thị hoặc điều chỉnh nội dung bước.

### Demo data-driven

Trong testRigor, mở **Test Data → Data Sets**, tạo dataset, vào **Rows → Add → Upload CSV** và tải `test-cases/data-driven/product-search.csv` lên. Xác nhận hai cột `searchTerm` và `expectedProduct` được nhận thành biến, rồi liên kết dataset với test case có các bước trong `product-search.test`. Chạy test case; testRigor thực thi một lần cho từng dòng. Hướng dẫn quay video nằm trong `video-demo-testRigor.md` (được Git bỏ qua).

### Demo ghi và phát lại

Cài tiện ích testRigor Recorder trên Chrome. Tạo suite Desktop Web với URL SUT runner có thể truy cập, chọn **Start new recording**, thêm sản phẩm vào giỏ, mở trang giỏ rồi dừng ghi. Lưu test case được tạo, chạy/replay và đối chiếu với `test-cases/record-and-playback/cart-recorder.test`. Cần tài khoản/workspace testRigor; runner đám mây không thể mặc định truy cập `localhost`.

Kịch bản video giới thiệu/cài đặt và tạo suite mới nằm trong `video-install-testRigor.md`; Git bỏ qua file kịch bản này theo yêu cầu.

## Git và giới hạn

Git bỏ qua `.env` để không đưa bí mật lên phiên bản, nhưng vẫn giữ kịch bản, cấu hình mẫu và tài liệu. Chưa thực thi testRigor vì môi trường hiện không cung cấp workspace/credentials; kết quả chạy cần được xác nhận trực tiếp trên nền tảng.

## Demo Video

[Watch the testRigor demo video](https://youtu.be/DYEvbOVv4bI)
