# Kiểm thử theo dữ liệu

- `product-search.csv`: dataset CSV có cột `searchTerm`, `expectedProduct` và hai dòng sản phẩm.
- `product-search.test`: một luồng tìm kiếm dùng các stored value từ dataset.

Trong workspace testRigor, vào **Test Data → Data Sets**, tạo dataset, chọn **Rows → Add → Upload CSV**, tải `product-search.csv` lên, xác nhận hai cột trở thành biến, rồi liên kết dataset với test case. Mỗi dòng dữ liệu tạo một lượt chạy cho test case. Chạy test case và xem kết quả từng dòng trong workspace.

Tài liệu testRigor: https://support.testrigor.com/support/solutions/articles/154000203957-how-to-do-data-driven-testing-in-testrigor-using-testrigor-ui-
