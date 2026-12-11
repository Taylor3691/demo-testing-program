# Bằng chứng Complex Checkout

Chạy ngày 08/12/2026 trên Backend demo cục bộ bằng chế độ AI của từng công cụ. Mỗi công cụ chạy lại cả hai case sau reset. Cả hai lượt của mỗi công cụ đều có 20 checkpoint Pass, 3 checkpoint Fail do AUT và 0 lỗi script/môi trường.

| Công cụ | Lượt đầu | Lượt chạy lại |
| --- | --- | --- |
| Stagehand | [JSON](stagehand/first-run.json) | [HTML](stagehand/report.html) · [Log](stagehand/run.log) · [JSON](stagehand/summary.json) |
| Midscene | [JSON](midscene/first-run.json) | [HTML](midscene/report.html) · [Log](midscene/run.log) · [JSON](midscene/summary.json) |

Checkpoint Pass ở luồng chính gồm giỏ có 2 dòng và 2 đơn vị với tổng 10.000.000 VND, BIGBUY giảm 50.000 VND, tạo đơn thành công và Profile hiển thị đúng đơn 9.950.000 VND, trạng thái **Chờ xác nhận**. [Giỏ trước thanh toán](stagehand/bigbuy/CP05.png) · [Coupon](midscene/bigbuy/CP09.png) · [Profile](midscene/bigbuy/CP12.png)

## FR-08 · Tổng tiền có thể chỉnh sửa

- **Tái hiện:** Đăng nhập bằng tài khoản seed, thêm AirPods và Keychron mỗi loại một, vào giỏ và bấm **Tiến hành thanh toán**. Kiểm tra khả năng nhập vào ô **Tổng tiền thanh toán (VND)**.
- **Expected:** Tổng 10.000.000 VND do giỏ quyết định, ô tổng khóa chỉnh sửa.
- **Actual:** Ô number cho phép chỉnh sửa. Case `bigbuy` ghi Fail tại CP07 và giữ giá trị 10.000.000 VND để tiếp tục phần coupon. [Stagehand](stagehand/bigbuy/CP07.png) · [Midscene](midscene/bigbuy/CP07.png)

## FR-08 · Giỏ vẫn có hàng sau thanh toán

- **Tái hiện:** Từ Checkout với hai sản phẩm trên, áp dụng BIGBUY rồi bấm **Xác Nhận Thanh Toán**. Sau thông báo thành công, mở Profile qua lời chào và bấm **Giỏ hàng** trên thanh điều hướng, giữ nguyên phiên SPA.
- **Expected:** Giỏ trống, 0 dòng, 0 đơn vị.
- **Actual:** CP13 ghi nhận 2 dòng và 2 đơn vị. `Checkout.jsx` không gọi `clearCart()` sau khi thanh toán. [Stagehand](stagehand/bigbuy/CP13.png) · [Midscene](midscene/bigbuy/CP13.png)

## FR-08 · Backend lưu tổng tiền giả mạo

- **Tái hiện:** Với Backend đã seed và phiên sạch, đăng nhập, thêm hai sản phẩm và vào Checkout. Nhập 1 VND vào ô tổng, bấm **Xác Nhận Thanh Toán**. Mở Profile qua lời chào và đối chiếu với `orderId` của response checkout. Case này không dùng coupon.
- **Expected:** Backend tính lại 10.000.000 VND từ giỏ khi lưu đơn hoặc từ chối yêu cầu và không tạo đơn.
- **Actual:** CP12 ghi 1 VND ở cả API danh sách đơn và dòng tương ứng trên Profile. Backend dùng `total_amount` do client gửi để ghi đơn. [Stagehand](stagehand/edited-total/CP12.png) · [Midscene](midscene/edited-total/CP12.png)
