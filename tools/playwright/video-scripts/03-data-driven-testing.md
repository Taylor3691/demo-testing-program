# Video 3 — Playwright Data-Driven Testing

**Thời lượng:** 5 phút 30 giây, video độc lập về data binding. **AUT:** EShop SUT tại `http://localhost:5173`.

## Chuẩn bị

- Khởi động EShop backend và frontend web.
- Mở CSV [`eshop-login.csv`](../test-cases/data-driven/eshop-login.csv) cùng test [`eshop-data-driven.spec.js`](../tests/eshop-data-driven.spec.js).
- Năm bộ dữ liệu: đăng nhập đúng, sai password, email không tồn tại, password sai cho tài khoản admin, và biên username rỗng. Dữ liệu seeded trong `eshop-sut/backend/database.js`.
- Dùng Light Theme, zoom 125–150%, font 16–18 pt.

## Timeline quay và lời thoại

| Thời gian | Màn hình/thao tác | Lời thoại |
|---|---|---|
| 0:00–0:30 Intro & mục tiêu | Slide “Playwright — Data-Driven Testing”. | “Xin chào thầy và các bạn. Video này trình bày Data-Driven Testing của Playwright trên EShop. Mình sẽ chạy cùng kịch bản login với năm bộ dữ liệu và đọc kết quả từng trường hợp.” |
| 0:30–1:00 Giới thiệu kịch bản & dữ liệu | Mở CSV, phóng to header và các row; mở trang login EShop. | “CSV có các cột caseName, email, password và expectedText. Các row bao gồm thông tin đúng, sai và biên username rỗng. expectedText là nội dung UI cần xác minh; row biên kiểm tra form không gửi khi thiếu username.” |
| 1:00–4:00 Thao tác chính | Chỉ phần đọc CSV và mapping biến; chạy test theo từng row. | “Test đọc mỗi row thành biến. email và password được điền vào hai input; caseName tạo tên test riêng; expectedText được so với lời chào hoặc error message. Với username rỗng, mình kiểm tra input còn trống và URL ở lại login. Toàn bộ luồng viết một lần.” |
| 4:00–5:00 Run & report | Chạy suite, mở HTML report, đọc status theo test row. | “Playwright tạo test độc lập theo từng row. Report hiển thị trường hợp nào Passed hoặc Failed. Nếu có lỗi, mình mở đúng test để xem assertion và screenshot/video/trace đính kèm.” |
| 5:00–5:30 Kết luận | Hiện CSV và report summary. | “Data-driven tăng độ bao phủ mà không lặp lại toàn bộ kịch bản. Cần quản lý CSV và trạng thái đăng nhập của tài khoản demo; EShop có cơ chế khóa tạm sau nhiều lần nhập sai. Cảm ơn thầy và các bạn.” |

## Thao tác quay chi tiết

1. Giải thích mapping: `email` → input Username; `password` → input Password; `expectedText` → UI text cần xác minh; `caseName` → tên từng test.
2. Chỉ vào vòng lặp trong `tests/eshop-data-driven.spec.js` và nhánh xác minh success/error.
3. Chạy:

   ```bash
   npx playwright test tests/eshop-data-driven.spec.js --project=chromium --headed
   ```

4. Mở `npx playwright show-report`, đọc lần lượt kết quả các row. Nếu một row fail, mở test đó để chỉ assertion và artifacts.

## Thành phần đã chuẩn bị

- CSV: [`test-cases/data-driven/eshop-login.csv`](../test-cases/data-driven/eshop-login.csv).
- Test data binding: [`tests/eshop-data-driven.spec.js`](../tests/eshop-data-driven.spec.js).
- Report/artifacts: `playwright-report/` và `test-results/`.
