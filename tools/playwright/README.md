# Demo Playwright cho EShop

## Mục đích

Bộ kiểm thử giao diện trình duyệt tự động bằng Playwright Test. Kịch bản mẫu thêm sản phẩm đầu tiên vào giỏ, mở trang giỏ và xác nhận sản phẩm cùng giá hiển thị. Cấu trúc giữ các nhánh `setup`, `test-cases`, `test-run`, `test-summary` của thư mục tham chiếu `tools/playwrite`.

## Cấu trúc và trách nhiệm

- `setup/data.json`: URL frontend/API tham khảo và mô tả kịch bản.
- `package.json`, `package-lock.json`: phụ thuộc Playwright và lệnh chạy có thể cài lặp lại.
- `playwright.config.js`: thư mục test, URL, trình duyệt và báo cáo.
- `test-cases/basic-test/cart.spec.js`: luồng từ danh sách sản phẩm sang giỏ hàng.
- `test-cases/data-driven/`: CSV và JSON dữ liệu tìm kiếm cùng test chạy một lượt cho mỗi trường hợp.
- `test-cases/record-and-playback/cart.recorded.spec.js`: test replay mẫu; có thể ghi đè bằng Playwright Codegen.
- `test-cases/ai-testing/README.md`: vị trí mở rộng cho kịch bản AI; demo chưa cấu hình tính năng này.
- `test-run/README.md`: vị trí và hướng dẫn đầu ra chạy.
- `test-summary/README.md`: vị trí báo cáo HTML.

Playwright cần cấu hình JavaScript riêng và tệp test mã nguồn, khác các tệp placeholder `.cpp` trong `playwrite`. Báo cáo HTML được tạo tại `test-summary/html-report`; ảnh và trace được lưu khi test thất bại.

## Yêu cầu

Cần Node.js/npm, Chromium của Playwright và EShop SUT đang chạy: backend Node tại `http://localhost:3000`, frontend Vite tại `http://localhost:5173`. Database phải có ít nhất một sản phẩm. Kịch bản không cần tài khoản.

## Cài đặt và chạy

Tại `tools/playwright`, chạy `npm install` rồi `npx playwright install chromium`. Trong terminal riêng, tại `eshop-sut/backend` chạy `npm install` nếu cần rồi `node server.js`. Tại `eshop-sut/frontend-web` chạy `npm install` nếu cần rồi `npm run dev -- --host 127.0.0.1`. Sau đó tại `tools/playwright` chạy `npm test`; dùng `npm run test:headed` để xem trình duyệt và `npm run report` để mở báo cáo.

Có thể đặt `BASE_URL` nếu frontend dùng URL khác. API của SUT hiện được gọi trực tiếp tại `localhost:3000`.

### Demo data-driven

`setup/data.json` chứa hai sản phẩm tìm kiếm mẫu. Chạy `npm test -- test-cases/data-driven/product-search.data-driven.spec.js`; mỗi dữ liệu tạo một test riêng. CSV tương ứng nằm cạnh test trong `test-cases/data-driven/product-search.csv`.

### Demo ghi và phát lại

Sau khi khởi động SUT, chạy `npx playwright codegen --target=playwright-test --output=test-cases/record-and-playback/cart.recorded.spec.js http://localhost:5173`. Trong trình duyệt Codegen, thêm sản phẩm vào giỏ, mở giỏ và thêm assertion bằng toolbar; đóng Codegen để ghi mã vào tệp. Phát lại với `npm test -- test-cases/record-and-playback/cart.recorded.spec.js`. Test replay mẫu đã có sẵn trong tệp này.

Lời thoại quay video chi tiết nằm trong `video-demo-playwright.md`; Git chủ động bỏ qua tệp kịch bản quay này.

Kịch bản video riêng để giới thiệu/cài đặt và tạo project mới nằm trong `video-install-playwright.md` (cũng được Git bỏ qua theo yêu cầu).

## Git và giới hạn

Git bỏ qua `node_modules`, kết quả chạy, báo cáo HTML và `.env`/trạng thái xác thực riêng. Mã test, cấu hình, dữ liệu mẫu và tài liệu vẫn được theo dõi. Đã chạy `npm test` sau khi cài dependency/browser và khởi động SUT: 1 test đạt. Backend seed lại `database.sqlite` khi khởi động; tệp đã được khôi phục sau lần chạy. Cài dependency frontend/backend ghi nhận lần lượt 19 và 5 cảnh báo lỗ hổng từ dependency hiện có; không chạy lệnh tự sửa.

## Demo Video

- [Watch the Playwright setup demo video](https://youtu.be/oaj5BZe5qu4)
- [Watch the Playwright complex flow (E2E Checkout) demo video](https://www.youtube.com/watch?v=jdxNrnfDeXY)
