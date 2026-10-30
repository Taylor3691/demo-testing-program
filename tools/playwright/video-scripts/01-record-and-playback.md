# Video 1 — Playwright Record & Playback

**Thời lượng:** 5 phút 30 giây, video độc lập. **AUT:** EShop SUT, chạy local tại `http://localhost:5173`.  
**Luồng:** đăng nhập → thêm sản phẩm vào giỏ → mở giỏ → đăng xuất.

## Chuẩn bị

- Mở EShop backend tại `http://localhost:3000` và frontend web tại `http://localhost:5173` (hướng dẫn trong `eshop-sut/setup_guide.md`). Hai terminal cần chạy suốt lúc quay.
- Tài khoản seed: `test@eshop.com` / `Test1234!`. Sản phẩm đầu danh sách: `iPhone 15 Pro Max`.
- Mở `tools/playwright`, dùng VS Code Light/browser sáng, zoom 125–150%, font code 16–18 pt. Xếp browser cạnh Playwright Inspector.
- Nếu cần reset lockout: backend có thể khóa tài khoản sau hai lần nhập sai liên tiếp trong 3 phút. Chỉ chạy `node database.js` nếu chấp nhận reset toàn bộ dữ liệu demo SQLite.

## Timeline quay và lời thoại

| Thời gian | Màn hình/thao tác | Lời thoại |
|---|---|---|
| 0:00–0:30 Intro & mục tiêu | Slide tên Playwright, Record & Playback, EShop SUT. | “Xin chào thầy và các bạn. Video này demo Record & Playback của Playwright trên EShop SUT. Mình sẽ ghi thao tác đăng nhập, thêm sản phẩm, mở giỏ hàng và đăng xuất, sau đó chạy lại luồng tự động.” |
| 0:30–1:00 Giới thiệu kịch bản | Mở EShop `/login`, chỉ hai ô Username/Password và nút Sign In; sau đó lướt trang sản phẩm. | “EShop là ứng dụng web mẫu nhóm chạy trên máy local. Mình dùng tài khoản test@eshop.com và sản phẩm iPhone 15 Pro Max. Kết quả cần thấy là sản phẩm trong giỏ và sau đó phiên người dùng được đăng xuất.” |
| 1:00–4:00 Thao tác chính | Chạy Codegen, điền form, Sign In, thêm sản phẩm, mở giỏ, bấm Thoát. Giữ Inspector thấy code sinh trực tiếp. | “Mình bật Codegen với địa chỉ frontend local. Bây giờ nhập thông tin, bấm Sign In, thêm iPhone vào giỏ, mở Giỏ hàng và bấm Thoát. Inspector cập nhật lệnh Playwright trong lúc mình thao tác; đây là mã vừa sinh từ browser.” |
| 4:00–5:00 Run & report | Lưu test, chạy headed; cho thấy browser replay và report. | “Mình lưu test case rồi chạy lại. Playwright tự nhập thông tin, thêm sản phẩm, mở giỏ và đăng xuất. Report cho biết test Passed hay Failed. Khi test lỗi, report HTML nằm ở playwright-report và ảnh/video/trace được giữ trong test-results.” |
| 5:00–5:30 Kết luận | Slide ưu/nhược điểm. | “Codegen giúp tạo nhanh khung test cho người mới. Mã sinh vẫn cần được rà soát vì selector có thể chưa tối ưu và giao diện thay đổi có thể làm test lỗi. Cảm ơn thầy và các bạn.” |

## Thao tác quay chi tiết

1. Trong terminal `tools/playwright`, chạy:

   ```bash
   npx playwright codegen --target=playwright-test --output=tests/recorded-live.spec.js http://localhost:5173/login
   ```

2. Trên browser Codegen, điền `test@eshop.com`, `Test1234!`, bấm **Sign In**.
3. Ở trang chủ, bấm **Thêm vào giỏ** trên thẻ sản phẩm `iPhone 15 Pro Max`; bấm link **Giỏ hàng**.
4. Xác nhận tên sản phẩm trên trang giỏ; bấm nút **Thoát** trên thanh điều hướng.
5. Dừng Codegen, mở `tests/recorded-live.spec.js` và chỉ ra mã thao tác được sinh trực tiếp.
6. Chạy replay:

   ```bash
   npx playwright test tests/recorded-live.spec.js --project=chromium --headed
   ```

7. Mở report bằng `npx playwright show-report`. File replay mẫu có sẵn tại [`tests/eshop-record-playback.spec.js`](../tests/eshop-record-playback.spec.js).

## Thành phần và giới hạn

- Frontend và backend phải chạy local trước khi khởi động test.
- Codegen sinh mã vào `tests/recorded-live.spec.js` trong lúc quay; mã này có thể cần chỉnh selector nếu UI hiện tại khác.
- Report ở `tools/playwright/playwright-report/`; kết quả, screenshot/video/trace lỗi ở `tools/playwright/test-results/`.
