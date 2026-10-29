## Chức năng dự kiến kiểm thử là: FR-01: Đăng ký tài khoản
Làm rõ lại yêu cầu của Feature 1: Bỏ trường Xác nhân Mật khẩu

### FR-01: Đăng ký tài khoản

- Người dùng phải cung cấp: **Họ Tên**, **Email**, **Mật khẩu**.
- Email phải có định dạng hợp lệ (`user@domain.com`) và là duy nhất trong hệ thống.
- **Yêu cầu mật khẩu mạnh**: Tối thiểu 8 ký tự, có ít nhất 1 chữ hoa, 1 chữ thường, 1 chữ số và 1 ký tự đặc biệt (`@`, `$`, `!`, `%`, `*`, `?`, `&`).
- Sau khi đăng ký thành công, người dùng được chuyển tới trang Đăng nhập.

## Video demo cài đặt 
Link: https://youtu.be/aCL3zg8R6J8

# Luồng Demo chức năng cơ bản:

Đăng nhập -> Thêm sản phẩm vào giỏ hàng -> Mở giỏ hàng -> Đăng xuất.

## Video Record and playback
Link: https://youtu.be/fn-iB0vuXGU

## Video Checkpoints & Assertions
Link: https://youtu.be/0mTKGd4Rts4

## Video Data-Driven Testing
Link: https://youtu.be/ZN7fuhALpY0

## Hướng dẫn chạy demo các chức năng cơ bản

Bước 1: Truy cập vào đường dẫn sau ..\tools\Cypress\setup

```jsx
cd tools\Cypress\setup
```

Bước 2: Mở Cypress studio

```jsx
npx cypress studio
```
Bước 3: Chọn E2E Testing

Bước 4: Chọn Browser và nhấn chọn "Start E2E Testing in Chrome"

Bước 5: Chọn TestScript tương ứng với từng trường hợp và thực thi