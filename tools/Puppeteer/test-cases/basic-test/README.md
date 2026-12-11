# Puppeteer — TC-REG-001

Test script: `TC-REG-001.js`.

## Chạy test

Backend và frontend web phải chạy lần lượt tại `http://localhost:3000` và
`http://localhost:5173`. Từ thư mục này, chạy:

```powershell
npm install
npm test
```

Có thể đặt `HEADLESS=false` để quan sát trình duyệt. Hai biến
`ESHOP_WEB_URL` và `ESHOP_API_URL` chỉ dùng khi môi trường chạy khác URL mặc
định trong đặc tả.

## Phạm vi và các điểm suy diễn

- Dữ liệu và expected result được giữ nguyên từ `TC-REG-001.md`.
- URL lấy từ `eshop-sut/README.md`; testcase chỉ nói trang Đăng ký đã mở.
- Selector theo label và cấu trúc DOM hiện tại vì testcase không quy định
  `id`, `name` hay `data-testid`.
- Cụm từ “kiểm tra tài khoản” được hiện thực bằng cách gọi API đăng nhập với
  đúng email/mật khẩu sau khi đăng ký, rồi kiểm tra token và thông tin user.
- Test không tự xóa/tạo lại dữ liệu. Người chạy phải bảo đảm precondition
  `an.nguyen01@example.com` chưa tồn tại (khởi động lại backend hiện tại sẽ
  khởi tạo lại database).

Với mã nguồn hiện tại, test dự kiến **fail đúng**: regex trong `Register.jsx`
từ chối `Abcdef1@` dù chuỗi này đáp ứng FR-01, nên request đăng ký không được
gửi. Script không thay dữ liệu để né lỗi này.
