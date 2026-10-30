# EShop login — Data-Driven Testing

- `eshop-login.csv`: năm bộ đăng nhập cho EShop SUT; header là `caseName`, `email`, `password`, `expectedText`. Có row biên username rỗng.
- `eshop-login-data-driven.test`: steps dùng stored values. Liên kết data set với test case trong testRigor trước khi chạy.
- Kịch bản quay: [`../../video-scripts/03-data-driven-testing.md`](../../video-scripts/03-data-driven-testing.md).

Tài khoản seed lấy từ `eshop-sut/backend/database.js`. EShop có thể khóa tài khoản sau nhiều lần đăng nhập sai; tránh chạy lặp nhiều row sai trên cùng user. Với cloud runner, đảm bảo frontend và API đều truy cập được từ runner.
