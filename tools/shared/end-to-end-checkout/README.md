# EShop Complex Flow · End-to-End Checkout

Kịch bản phối hợp **Data-Driven Testing + Assertions**. Basic Flow kiểm tra các thao tác riêng như đăng nhập hoặc thêm vào giỏ. Complex Flow giữ trạng thái từ đăng nhập tới Profile, dùng coupon có giới hạn lượt, đối chiếu ID đơn qua API và mở lại giỏ trong cùng phiên React. Hai công cụ đọc chung [dataset JSON](data/checkout.json) và dùng chung [checkpoint](checkout.mjs). Dataset lưu tiền VND dưới dạng số nguyên.

## Case và kỳ vọng

| Case | Checkpoint | Yêu cầu | Kỳ vọng |
| --- | --- | --- | --- |
| `bigbuy`, `edited-total` | CP01–CP04 | FR-07, FR-02 | Phiên mới bắt đầu với giỏ trống. Đăng nhập qua **Username**, **Mật khẩu**, **Sign In** trên trang **Đăng Ký**. Về `/` và thấy **Chào, Test User** cùng nút **Thoát**. |
| Cả hai | CP05 | FR-07 | Thêm AirPods và Keychron mỗi loại một lần, kiểm tra hai dòng, tổng hai đơn vị, giá và thành tiền từng dòng lần lượt 6.000.000 và 4.000.000 VND. Tổng 10.000.000 VND. |
| Cả hai | CP06 | FR-08 | Bấm **Tiến hành thanh toán**, tới `/checkout` và thấy **Xác Nhận Đơn Hàng**. Kiểm tra tên, số lượng, thành tiền và tổng tính từ giỏ. |
| `bigbuy` | CP07 | FR-08 | Ô tổng khóa sửa. Assertion mềm giữ giá trị gốc và cho phép chạy tiếp nếu ô có thể sửa. |
| `bigbuy` | CP08–CP09 | FR-09 | Dùng một lượt **BIGBUY** mới, giảm 50.000 VND, tổng 9.950.000 VND. |
| `bigbuy` | CP10–CP12 | FR-08, FR-10 | Xác nhận thông báo **Thanh toán thành công!**, lấy `orderId` từ response `POST /api/checkout`. Mở Profile qua lời chào rồi đối chiếu đúng đơn và số tiền 9.950.000 VND, trạng thái **Chờ xác nhận** / `pending`, qua UI và API danh sách đơn. |
| `bigbuy` | CP13 | FR-08 | Bấm **Giỏ hàng** trên thanh điều hướng trong cùng phiên. Giỏ trống, có 0 dòng và 0 đơn vị. |
| `edited-total` | CP07, CP10–CP12 | FR-08 | Với phiên mới và giỏ trên, thử chỉnh tổng sang 1 VND nếu ô cho phép. Đơn hợp lệ phải lưu 10.000.000 VND. Nếu ứng dụng từ chối yêu cầu và không tạo đơn thì kiểm tra negative Pass. Case này không áp dụng coupon. |

## Reset, chế độ chạy và báo cáo

1. Cài Node.js 24, Chrome, pnpm và dependency của Web + Backend. Chạy `npm ci` từ `eshop-sut/backend` và `eshop-sut/frontend-web` nếu chưa cài. Cài dependency công cụ bằng `pnpm install --frozen-lockfile` tại thư mục tương ứng.
2. Giải phóng cổng 3000 và 5173 nếu đang có dịch vụ dùng chúng. Runner tự khởi động Vite và tạo bản sao Backend trong thư mục tạm. File SQLite của bản sao được seed khi Backend khởi động cho mỗi case. Runner kiểm tra sản phẩm seed trước khi tiếp tục, khóa hai cổng giữa các suite và dừng tiến trình do chính nó khởi động khi kết thúc. Backend gốc của repo không được khởi động bởi runner.
3. Mỗi case mở một browser profile/context mới. Token nằm trong `localStorage`; giỏ nằm trong React memory. Case `bigbuy` giữ nguyên tài khoản, coupon và giỏ qua chuỗi checkout → Profile → giỏ. Reload sẽ làm mất giỏ và làm sai phép kiểm CP13. Không chạy song song các suite này.
4. Từ thư mục gốc repo, chạy entry point trong README của từng công cụ. Mặc định chạy cả hai case tuần tự. Truyền `bigbuy` hoặc `edited-total` để chạy riêng. Chạy lại cùng lệnh để kiểm tra tính lặp lại sau reset tự động. Dùng `HEADLESS=false` để quan sát trình duyệt, `CHECKOUT_RECORD=1` để lưu khung hình CDP trong mỗi case.
5. Mở `report.html` trong thư mục được in trên terminal. `summary.json` lưu expected/actual, FR, trạng thái và ảnh. `run.log` lưu tiến trình và mã đơn. `backend.log` ghi lần seed cho từng case. Midscene còn có HTML report riêng dưới `midscene/report/`.

| Exit code | Ý nghĩa |
| --- | --- |
| 0 | Tất cả checkpoint Pass |
| 1 | Có checkpoint phát hiện sai lệch AUT |
| 2 | Có lỗi môi trường, model hoặc script. Xem `ERROR` và bước cuối trước lỗi |

Các bước chờ dựa vào UI hoặc response cụ thể. Số tiền được đọc và chuẩn hóa về số nguyên trước khi assert. Mỗi nút thêm vào giỏ phải nhận đúng một click do công cụ thực hiện. Sai mục tiêu hoặc sai số click làm case báo `ERROR`. Các assertion dùng dữ liệu định trước. CP07 của luồng BIGBUY là checkpoint mềm để vẫn kiểm tra các giai đoạn sau.

[Bằng chứng và cách tái hiện các lỗi FR-08](evidence/README.md)
