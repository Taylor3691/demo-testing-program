# Record & Playback (Katalon Studio Web Recorder)

Thư mục này chứa kịch bản kiểm thử được tạo tự động thông qua tính năng **Web Recorder** của **Katalon Studio**.

## 1. Mục tiêu kịch bản
- Minh họa khả năng ghi lại thao tác người dùng (Record) trong thời gian thực và sinh mã Groovy tương ứng.
- Phát lại (Playback) toàn bộ luồng nghiệp vụ trên trình duyệt mà không cần can thiệp bàn phím/chuột.
- Đánh giá ưu điểm và nhược điểm của phương pháp Record & Playback trong thực tế.

## 2. Quy trình ghi thao tác với Katalon Web Recorder
1. Bấm nút **Record Web** trên thanh công cụ Katalon Studio.
2. Nhập URL: `http://localhost:5173` và chọn trình duyệt `Chrome`.
3. Thao tác trên trình duyệt mở ra:
   - Bấm liên kết `Đăng nhập`
   - Điền email `test@eshop.com` và mật khẩu `Test1234!`
   - Bấm `Sign In`
   - Bấm `Thêm vào giỏ`
   - Mở `Giỏ hàng`
   - Bấm `Thoát`
4. Dừng ghi (Stop), lưu các Test Object vào **Object Repository** và lưu kịch bản vào `test-cases/record-and-playback/TC_RecordAndPlayback_Cart`.

## 3. Đánh giá kỹ thuật
- **Ưu điểm:** Cực kỳ nhanh chóng, thân thiện cho người mới bắt đầu làm quen với tự động hóa kiểm thử, tự động nhận diện element và sinh mã hoàn chỉnh.
- **Nhược điểm:** Các bộ định vị (selectors) tự sinh có thể phụ thuộc vào cấu trúc DOM tạm thời, dễ bị gãy (flaky) khi giao diện AUT cập nhật; cần tinh chỉnh lại selector hoặc áp dụng Smart XPath / Self-Healing.

## 4. Hướng dẫn chạy lại kịch bản
1. Mở Katalon Studio & mở dự án.
2. Chọn test case `TC_RecordAndPlayback_Cart` &rarr; Nhấp **Run (Chrome)**.
3. Quan sát trình duyệt tự động lặp lại toàn bộ các bước.

## 5. Liên kết Video Demo (YouTube Unlisted)
- Link video demo Record & Playback: `[Điền link YouTube unlisted tại đây]`

