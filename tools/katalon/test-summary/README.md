# Báo cáo Tổng hợp Kết quả Kiểm thử (Katalon Studio)

Thư mục này lưu trữ kết quả thực thi kiểm thử, nhật ký (execution logs) và bằng chứng phát hiện lỗi (screenshots) thu được từ công cụ **Katalon Studio**.

## 1. Bảng tổng hợp kết quả thực thi

### A. Luồng chức năng cơ bản (Task 1)
| STT | Kịch bản kiểm thử | File Script | Kết quả | Ghi chú |
| :---: | :--- | :--- | :---: | :--- |
| 1 | Checkpoints & Assertions (Pass) | `TC01_VerifyLoginCartPass.groovy` | **PASSED** | Toàn bộ 5 checkpoint khớp chính xác |
| 2 | Checkpoints & Assertions (Fail) | `TC02_VerifyLoginCartFail.groovy` | **FAILED** | Bắt lỗi mismatch URL `/inventory.html`, chụp ảnh màn hình |
| 3 | Record & Playback | `TC_RecordAndPlayback_Cart.groovy` | **PASSED** | Ghi nhận và phát lại mượt mà trên Chrome |
| 4 | Data-Driven Testing | `TC_DataDriven_Login.groovy` | **PASSED** | Lặp qua 4 bộ dữ liệu (TC01 - TC04) đúng kết quả |
| 5 | AI Testing (StudioAssist) | `TC_StudioAssist_GenerateCartTest.groovy` | **PASSED** | Mã tự sinh từ comment Groovy thực thi thành công |

### B. Luồng kiểm thử phức tạp EShop (Task 2)
| STT | Kịch bản kiểm thử | File Script | Kết quả | Ghi chú & Lỗi AUT phát hiện |
| :---: | :--- | :--- | :---: | :--- |
| 1 | E2E Checkout Testing (9 bước) | `TC01_E2E_FullCheckoutWorkflow.groovy` | **PASSED** | Hoàn tất mua hàng; phát hiện lỗi input sửa giá và giỏ hàng không clear |
| 2 | Security Price Tampering | `TC02_Security_PriceTampering.groovy` | **LỖI AUT** | Backend lưu đơn hàng sửa giá 1 VND (Lỗ hổng FR-08) |
| 3 | Login Negative Validation | `TC01_LoginNegativeValidation.groovy` | **PASSED** | L01 - L04 xử lý đúng theo logic dự kiến |
| 4 | Account Lockout (FR-02) | `TC02_AccountLockout_FR02.groovy` | **LỖI AUT** | Backend khóa sau 2 lần sai (thay vì 3) và khóa 180s (thay vì 30s) |
| 5 | Coupon Validation (FR-09) | `TC03_CouponValidation_FR09.groovy` | **LỖI AUT** | Mã `SAVE10` bị tính sai vọt lên 60.000.000 VND |
| 6 | Cart State Integrity (FR-07) | `TC01_CartStateIntegrity_FR07.groovy` | **LỖI AUT** | Thêm cùng món 2 lần tạo 2 dòng riêng biệt |
| 7 | Cart Defects (FR-23, FR-24) | `TC02_CartDefects_FR23_FR24.groovy` | **LỖI AUT** | Thiếu badge navbar; F5 reload bị mất sạch giỏ hàng |

## 2. Thư mục chứa bằng chứng kiểm thử
- `screenshots/`: Lưu ảnh chụp màn hình khi bài test bị fail hoặc phát hiện lỗi.
- `reports/`: Lưu báo cáo HTML sinh tự động từ Katalon Runtime Engine.

