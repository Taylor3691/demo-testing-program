# Playwright — bộ kịch bản quay video

Mỗi file dưới đây là **một video riêng** dài 5:30, theo timeline của yêu cầu seminar. Các test dùng EShop SUT chạy tại local.

1. [Record & Playback](01-record-and-playback.md)
2. [Checkpoints & Assertions](02-checkpoints-assertions.md)
3. [Data-Driven Testing](03-data-driven-testing.md)

Test mẫu nằm trong `../tests/`; CSV nằm trong `../test-cases/data-driven/`. Chạy tại thư mục `tools/playwright`, ví dụ `npx playwright test tests/eshop-checkpoints.spec.js --project=chromium --headed`.
