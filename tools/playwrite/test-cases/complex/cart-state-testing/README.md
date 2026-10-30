# Task 3: Shopping Cart State & Workflow Integrity Testing (Playwrite)

## 1. Mục tiêu kiểm thử
Thực hiện kịch bản kiểm thử nâng cao (Complex Flow) cho **Task 3: Shopping Cart State & Workflow Integrity Testing** trên ứng dụng EShop (`eshop-sut/`).

## 2. Kỹ thuật áp dụng
- Kết hợp: Record & Playback + Checkpoints/Assertions + Data-Driven Testing.
- Đối chiếu đặc tả yêu cầu nghiệp vụ: FR-02, FR-06 - FR-09, FR-23 - FR-24.

## 3. Cấu trúc thư mục
- `tests/`: Chứa kịch bản kiểm thử tự động.
- `data/`: Chứa file dữ liệu đầu vào (CSV, JSON, Data Table).

## 4. Hướng dẫn thực thi
1. Khởi động Backend EShop tại `eshop-sut/backend` (`node server.js`).
2. Khởi động Frontend Web tại `eshop-sut/frontend-web` (`npm run dev -- --port 5173 --strictPort`).
3. Chạy kịch bản kiểm thử tương ứng của playwrite.

## 5. Liên kết Video Demo (YouTube Unlisted)
- Link video demo: `[Điền link YouTube unlisted tại đây]`
