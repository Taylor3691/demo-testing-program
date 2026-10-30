## Chức năng dự kiến kiểm thử là: FR-01: Đăng ký tài khoản
Làm rõ lại yêu cầu của Feature 1: Bỏ trường Xác nhân Mật khẩu

### FR-01: Đăng ký tài khoản

- Người dùng phải cung cấp: **Họ Tên**, **Email**, **Mật khẩu**.
- Email phải có định dạng hợp lệ (`user@domain.com`) và là duy nhất trong hệ thống.
- **Yêu cầu mật khẩu mạnh**: Tối thiểu 8 ký tự, có ít nhất 1 chữ hoa, 1 chữ thường, 1 chữ số và 1 ký tự đặc biệt (`@`, `$`, `!`, `%`, `*`, `?`, `&`).
- Sau khi đăng ký thành công, người dùng được chuyển tới trang Đăng nhập.

## Video demo cài đặt

Link: https://youtu.be/mUjdHkKioJo

# Luồng Demo chức năng cơ bản:

Đăng nhập -> Thêm sản phẩm vào giỏ hàng -> Mở giỏ hàng -> Đăng xuất.

## Video Record and playback
Link: https://youtu.be/r6htZGw4x-U

## Video Checkpoints & Assertions
Link: https://youtu.be/VUT93LGoQ9g

## Video Data-Driven Testing
Link: https://youtu.be/9MM-k5MO8OA

## Hướng dẫn chạy demo các chức năng cơ bản

Bước 1: Truy cập vào đường dẫn sau ..\tools\Puppeteer\setup

```jsx
cd tools\Puppeteer\setup
```

Bước 2: Chạy các lệnh tương ứng với từng loại:

Record & Playback

```jsx
npm run test:record-and-playback
```

Checkpoints & Assertions

```jsx
npm run test:checkpoint:pass
```
```jsx
npm run test:checkpoint:fail
```

Data-Driven Testing

```jsx
npm run test:data-driven
```