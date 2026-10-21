# Kiểm thử theo dữ liệu

- `product-search.csv`: hai dòng dữ liệu tìm kiếm mẫu.
- `../setup/data.json`: cùng bộ dữ liệu ở dạng JSON, được test đọc trực tiếp.
- `product-search.data-driven.spec.js`: tạo một test cho mỗi cặp từ khóa/tên sản phẩm mong đợi.

Chạy từ `tools/playwright`: `npm test -- test-cases/data-driven/product-search.data-driven.spec.js`. Cả hai dòng kiểm tra cùng luồng tìm kiếm trên UI.
