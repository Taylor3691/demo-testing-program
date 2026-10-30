# Báo cáo Tổng hợp Kết quả Kiểm thử (mabl)

Thư mục này lưu trữ kết quả thực thi kiểm thử, báo cáo chẩn đoán mabl Diagnostics và thông tin phân tích tính năng Auto-healing của công cụ **mabl**.

## 1. Bảng tổng hợp kết quả thực thi

### A. Luồng chức năng cơ bản (Task 1)
| STT | Kịch bản kiểm thử | Mã Test ID | Kết quả | Ghi chú kỹ thuật |
| :---: | :--- | :--- | :---: | :--- |
| 1 | Checkpoints & Assertions (Pass) | `tc-mabl-verify-pass` | **PASSED** | Toàn bộ các checkpoint URL, element và text đều khớp |
| 2 | Checkpoints & Assertions (Fail) | `tc-mabl-verify-fail` | **FAILED** | Cố tình sai URL `/inventory.html`; mabl tự capture screenshot & DOM |
| 3 | Record & Playback (mabl Trainer) | `tc-mabl-trainer-record` | **PASSED** | Ghi nhận thao tác thời gian thực và phát lại ổn định |
| 4 | Data-Driven Testing (DataTable) | `tc-mabl-datadriven-login` | **PASSED** | Lặp qua 4 dòng dữ liệu TC01 - TC04 |
| 5 | AI Testing (GenAI & Auto-healing) | `tc-mabl-genai-test` | **PASSED** | Tự sinh test từ Prompt và phân tích locator dự phòng |

### B. Luồng kiểm thử phức tạp EShop (Task 2)
| STT | Kịch bản kiểm thử | Mã Test ID | Kết quả | Ghi chú & Lỗi AUT phát hiện |
| :---: | :--- | :--- | :---: | :--- |
| 1 | E2E Checkout Testing (9 bước) | `tc-mabl-complex-e2e-checkout` | **PASSED** | Phát hiện lỗi input sửa giá và giỏ hàng không clear (FR-08) |
| 2 | Negative Validation & Lockout | `tc-mabl-complex-validation` | **LỖI AUT** | Phát hiện lỗi khóa sau 2 lần sai (FR-02) và lỗi tính giá SAVE10 (FR-09) |
| 3 | Cart State & Integrity Testing | `tc-mabl-complex-cart-integrity` | **LỖI AUT** | Phát hiện lỗi tạo 2 dòng (S04), thiếu badge (FR-23), mất giỏ khi F5 |

## 2. Nhật ký Auto-healing & Visual Insights
- Nền tảng mabl liên tục theo dõi sự thay đổi của DOM qua từng lần chạy và hiển thị cảnh báo `Auto-healed` nếu selector có sự dịch chuyển.

