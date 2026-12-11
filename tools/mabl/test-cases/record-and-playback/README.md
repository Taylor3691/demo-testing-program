# Record & Playback (mabl Trainer)

Thư mục này chứa kịch bản kiểm thử được sinh từ công cụ **mabl Trainer** - một extension trình duyệt low-code chuyên dụng của nền tảng **mabl**.

## 1. Mục tiêu kịch bản
- Ghi nhận hành trình người dùng tương tác với trình duyệt trong thời gian thực.
- Thể hiện cách mabl tự động nắm bắt nhiều thuộc tính định vị (Multi-attribute locator: CSS, XPath, Text, Accessibility ID, Tag Name) nhằm phục vụ cơ chế tự sửa lỗi (**Auto-healing**).
- Phát lại (Playback) kịch bản cục bộ hoặc trên cloud.

## 2. Các bước ghi hình bằng mabl Trainer
1. Mở mabl Desktop App &rarr; Nhấp **New Test** &rarr; Chọn **Browser Test**.
2. Nhập URL: `http://localhost:5173` &rarr; Nhấp **Train Test**.
3. Cửa sổ trình duyệt mabl Trainer xuất hiện:
   - Nhấp vào `Đăng nhập`
   - Nhập `test@eshop.com` và `Test1234!`
   - Bấm `Sign In`
   - Bấm `Thêm vào giỏ`
   - Bấm `Giỏ hàng`
   - Bấm `Thoát`
4. Dừng Trainer và lưu bài test vào file `tc-mabl-trainer-record-playback.json`.

## 3. Ưu điểm nổi bật của mabl Trainer
- Không chỉ ghi nhận tọa độ hoặc 1 selector cố định, mabl Trainer lưu hàng chục thuộc tính của từng phần tử.
- Khi giao diện AUT thay đổi class CSS hoặc đổi thẻ HTML, mabl tự động so sánh xác suất để tìm đúng phần tử mà không gây đứt gãy bài test.

## 4. Hướng dẫn chạy lại kịch bản
```powershell
mabl tests run --id tc-mabl-trainer-record --environment-id env-local-sut
```

## 5. Liên kết Video Demo (YouTube Unlisted)
- Link video demo Record & Playback: `[Điền link YouTube unlisted tại đây]`

