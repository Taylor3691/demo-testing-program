# TC-REG-010: Từ chối mật khẩu thiếu chữ số

## Requirement ID
FR-01

## Module / Test type / Technique
Đăng ký / Functional / Equivalence Partitioning

## Preconditions
- Trang Đăng ký đã mở.
- Email test chưa tồn tại.

## Test data
| Họ Tên | Nguyễn Văn An |
| Email | an.nguyen10@example.com |
| Mật khẩu | Abcdefg@ |

## Test steps
1. Nhập Mật khẩu không có chữ số.
2. Nhập các trường khác hợp lệ.
3. Gửi form.

## Expected result
Đăng ký không thành công.

## Status / Related Bugs
Not Run / None
