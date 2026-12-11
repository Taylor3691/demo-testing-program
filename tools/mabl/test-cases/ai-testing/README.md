# AI Testing: mabl GenAI & Adaptive Auto-healing

Thư mục này giới thiệu các công nghệ AI cốt lõi làm nên sức mạnh của nền tảng **mabl**:
1. **mabl GenAI Test Creation**: Tạo kịch bản kiểm thử từ câu nhắc ngôn ngữ tự nhiên (Prompt-to-Test).
2. **Adaptive Auto-healing**: Khả năng tự động chữa lành bộ định vị khi giao diện DOM thay đổi.
3. **Visual Change Models**: Tự động phát hiện bất thường về giao diện thị giác.

## 1. Nguyên lý mabl GenAI
Người dùng không cần kéo thả từng bước thủ công:
- Nhập Prompt: `"Go to http://localhost:5173, sign in as test@eshop.com with password Test1234!, add AirPods Pro 2 to cart, verify cart is 6,000,000 VND and logout."`
- Hệ thống GenAI của mabl tự động hiểu ngữ nghĩa, phân tích DOM của ứng dụng AUT và tạo ra một kịch bản low-code hoàn chỉnh tương đương bài test viết bằng tay.

## 2. Cơ chế Adaptive Auto-healing
- Trong các framework truyền thống (Selenium, Cypress), khi thuộc tính `id` hoặc `class` của một nút bấm thay đổi, test script sẽ gãy ngay lập tức.
- Trong mabl, mỗi lần click, mabl thu thập tới hơn 30 thuộc tính (Text, vị trí tọa độ, mối quan hệ cha-con trong DOM, thuộc tính lân cận).
- Khi chạy lại, nếu selector chính bị đổi, thuật toán Machine Learning của mabl sẽ tự động đối chiếu các thuộc tính còn lại, tìm đúng phần tử với độ tin cậy > 90% và gắn cờ (flag) **Auto-healed** kèm đề xuất cập nhật cho người quản trị.

## 3. Liên kết Video Demo (YouTube Unlisted)
- Link video demo AI Testing (mabl GenAI & Auto-healing): `[Điền link YouTube unlisted tại đây]`

