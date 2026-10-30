# ĐẠI HỌC QUỐC GIA TP. HỒ CHÍ MINH
### TRƯỜNG ĐẠI HỌC KHOA HỌC TỰ NHIÊN

## **BÁO CÁO TIẾN ĐỘ SEMINAR GIỮA KÌ (31/10/2026)**
**Môn học:** KIỂM THỬ PHẦN MỀM
**Nhóm:** 03
**Chủ đề:** Automation Testing for Web Apps
**Lớp**: CQ-23/31



### **Nhóm thực hiện:**

| MSSV | Họ và tên |
| :--- | :--- |
| **23120097** | Võ Tất Toàn |
| **23120117** | Võ Hoàng Danh |
| **23120146** | Hoàng Ngọc |
| **23120157** | Nguyễn Hữu Phúc |
| **23120175** | Huỳnh Thái Toàn |

*TP. Hồ Chí Minh, Năm 2026*

---

# MỤC LỤC

- [**1. Tổng quan**](#1-tổng-quan)
  - [1.1 Bối cảnh chung](#11-bối-cảnh-chung)
  - [1.2 Động lực và Ý nghĩa đề tài](#12-động-lực-và-ý-nghĩa-đề-tài)
- [**2. Giới thiệu các công cụ kiểm thử**](#2-giới-thiệu-các-công-cụ-kiểm-thử)
  - [2.1 Cypress](#21-cypress)
    - [2.1.1 Giới thiệu](#211-giới-thiệu)
    - [2.1.2 Nguyên lý](#212-nguyên-lý)
    - [2.1.3 Kiến trúc](#213-kiến-trúc)
    - [2.1.4 Cài đặt](#214-cài-đặt)
  - [2.2 Puppeteer](#22-puppeteer)
    - [2.2.1 Giới thiệu](#221-giới-thiệu)
    - [2.2.2 Nguyên lý](#222-nguyên-lý)
    - [2.2.3 Kiến trúc](#223-kiến-trúc)
    - [2.2.4 Cài đặt](#224-cài-đặt)
  - [2.3 Playwright](#23-playwright)
    - [2.3.1 Giới thiệu](#231-giới-thiệu)
    - [2.3.2 Nguyên lý](#232-nguyên-lý)
    - [2.3.3 Kiến trúc](#233-kiến-trúc)
    - [2.3.4 Cài đặt](#234-cài-đặt)
  - [2.4 TestRigor](#24-testrigor)
    - [2.4.1 Giới thiệu](#241-giới-thiệu)
    - [2.4.2 Nguyên lý](#242-nguyên-lý)
    - [2.4.3 Kiến trúc](#243-kiến-trúc)
    - [2.4.4 Cài đặt](#244-cài-đặt)
  - [2.5 Stagehand](#25-stagehand)
    - [2.5.1 Giới thiệu](#251-giới-thiệu)
    - [2.5.2 Nguyên lý](#252-nguyên-lý)
    - [2.5.3 Kiến trúc](#253-kiến-trúc)
    - [2.5.4 Cài đặt](#254-cài-đặt)
  - [2.6 Midscene](#26-midscene)
    - [2.6.1 Giới thiệu](#261-giới-thiệu)
    - [2.6.2 Nguyên lý](#262-nguyên-lý)
    - [2.6.3 Kiến trúc](#263-kiến-trúc)
    - [2.6.4 Cài đặt](#264-cài-đặt)
  - [2.7 Selenium](#27-selenium)
    - [2.7.1 Giới thiệu](#271-giới-thiệu)
    - [2.7.2 Nguyên lý](#272-nguyên-lý)
    - [2.7.3 Kiến trúc](#273-kiến-trúc)
    - [2.7.4 Cài đặt](#274-cài-đặt)
  - [2.8 Browser Use](#28-browser-use)
    - [2.8.1 Giới thiệu](#281-giới-thiệu)
    - [2.8.2 Nguyên lý](#282-nguyên-lý)
    - [2.8.3 Kiến trúc](#283-kiến-trúc)
    - [2.8.4 Cài đặt](#284-cài-đặt)
  - [2.9 Katalon Studio](#29-katalon-studio)
    - [2.9.1 Giới thiệu](#291-giới-thiệu)
    - [2.9.2 Nguyên lý](#292-nguyên-lý)
    - [2.9.3 Kiến trúc](#293-kiến-trúc)
    - [2.9.4 Cài đặt](#294-cài-đặt)
  - [2.10 mabl](#210-mabl)
    - [2.10.1 Giới thiệu](#2101-giới-thiệu)
    - [2.10.2 Nguyên lý](#2102-nguyên-lý)
    - [2.10.3 Kiến trúc](#2103-kiến-trúc)
    - [2.10.4 Cài đặt](#2104-cài-đặt)
- [**3. So sánh**](#3-so-sánh)
  - [3.1 So sánh các chức năng chính](#31-so-sánh-các-chức-năng-chính)
  - [3.2 So sánh số lượng và khả năng kiểm thử các thành phần](#32-so-sánh-số-lượng-và-khả-năng-kiểm-thử-các-thành-phần)
  - [3.3 So sánh khả năng hỗ trợ báo cáo](#33-so-sánh-khả-năng-hỗ-trợ-báo-cáo)
  - [3.4 So sánh các tiêu chí khác](#34-so-sánh-các-tiêu-chí-khác)
  - [3.5 So sánh chi phí và mô hình bản quyền](#35-so-sánh-chi-phí-và-mô-hình-bản-quyền)
- [**4. Các quy trình kiểm thử**](#4-các-quy-trình-kiểm-thử)
  - [4.1 Record and Playback](#41-record-and-playback)
  - [4.2 Checkpoint / Assertions](#42-checkpoint--assertions)
  - [4.3 Data-driven Testing](#43-data-driven-testing)
  - [4.4 Tổng kết và ma trận đánh giá quy trình](#44-tổng-kết-và-ma-trận-đánh-giá-quy-trình)
- [**5. AI supporting**](#5-ai-supporting)
  - [5.1 Cypress](#51-cypress)
  - [5.2 Puppeteer](#52-puppeteer)
  - [5.3 Playwright](#53-playwright)
  - [5.4 TestRigor](#54-testrigor)
  - [5.5 Stagehand](#55-stagehand)
  - [5.6 Midscene](#56-midscene)
  - [5.7 Selenium](#57-selenium)
  - [5.8 Browser Use](#58-browser-use)
  - [5.9 Katalon Studio](#59-katalon-studio)
  - [5.10 mabl](#510-mabl)
  - [5.11 Tổng hợp & nhận xét chung](#511-tổng-hợp--nhận-xét-chung)
- [**6. Video Demo**](#6-video-demo)
  - [6.1 Demo cài đặt](#61-demo-cài-đặt)
  - [6.2 Demo luồng chức năng cơ bản](#62-demo-luồng-chức-năng-cơ-bản)
  - [6.3 Demo luồng phức tạp (Complex Flow)](#63-demo-luồng-phức-tạp-complex-flow)
- [**7. Tài liệu tham khảo**](#7-tài-liệu-tham-khảo)

---

# DANH MỤC HÌNH ẢNH

- **Hình 2.1.1. Kiến trúc tổng quan và luồng tương tác giữa các thành phần của Cypress.**
- **Hình 2.1.2. Kiểm tra phiên bản Node.js và npm trước khi cài Cypress.**
- **Hình 2.1.3. Di chuyển terminal đến thư mục dự án cần cài Cypress.**
- **Hình 2.1.4. Cài Cypress dưới dạng development dependency.**
- **Hình 2.1.5. Cypress xuất hiện trong devDependencies của dự án.**
- **Hình 2.1.6. Kiểm tra package version và binary version của Cypress.**
- **Hình 2.1.7. Xác minh Cypress binary hoạt động thành công.**
- **Hình 2.2.1. Kiến trúc tổng quan và luồng tương tác giữa các thành phần của Puppeteer.**
- **Hình 2.2.2. Kiểm tra Node.js và npm trước khi cài đặt Puppeteer.**
- **Hình 2.2.3. Mở terminal tại thư mục dự án cần cài Puppeteer.**
- **Hình 2.2.4. Cài đặt Puppeteer và browser tương thích trong dự án.**
- **Hình 2.2.5. Xác nhận Puppeteer đã được npm cài đặt trong dự án.**
- **Hình 2.3.1. Sơ đồ kiến trúc đa tiến trình của Playwright.**
- **Hình 2.3.2. Cơ chế truyền thông trực tiếp qua WebSocket của Playwright.**
- **Hình 2.3.3. Mô hình giao tiếp HTTP WebDriver nhiều tầng của Selenium (đối chiếu).**
- **Hình 2.3.4. Giao diện lựa chọn cấu hình khi khởi tạo dự án Playwright.**
- **Hình 2.3.5. Màn hình thông báo hoàn tất cài đặt Playwright.**
- **Hình 2.4.1. Sơ đồ quy trình xử lý tuần tự tích hợp AI của testRigor.**
- **Hình 2.4.2. Giao diện cấu hình tạo mới Test Suite với AI trong testRigor.**
- **Hình 2.4.3. Các test case AI đang được thực thi trên Cloud của testRigor.**
- **Hình 2.4.4. Trạng thái bài test thực thi thành công trong testRigor.**
- **Hình 2.4.5. Nút chức năng Add Custom Test Case trong testRigor.**
- **Hình 2.4.6. Soạn thảo kịch bản kiểm thử bằng tiếng Anh tự nhiên trong testRigor.**
- **Hình 2.4.7. Danh sách test case tùy chỉnh thực thi thành công trong testRigor.**
- **Hình 2.5.1. Các lớp điều khiển của Stagehand v4. Nhánh lệnh trực tiếp không cần suy luận AI cho từng thao tác.**
- **Hình 2.5.2. Runtime, package, API và repo EShop thực tế dùng trong lần chạy; đường dẫn database là bản riêng của demo.**
- **Hình 2.5.3. Nhật ký thật của demo Stagehand trên EShop: 5 PASS, 2 FAIL, chưa gọi AI.**
- **Hình 2.5.4. EShop áp dụng SAVE10 cho đơn 6.000.000 đồng nhưng hiển thị thành tiền 60.000.000; oracle FR-09 là 5.400.000 đồng.**
- **Hình 2.5.5. Nhánh BIGBUY hiển thị đúng 5.950.000 đồng; sau checkout, API xác nhận đơn mới ở trạng thái pending với cùng số tiền.**
- **Hình 2.5.6. Quay lại giỏ sau thông báo checkout thành công: sản phẩm vẫn còn, sai yêu cầu xóa giỏ của FR-08.**
- **Hình 2.6.1. Luồng tương tác của Midscene trong bài kiểm thử web; sơ đồ tổng hợp từ tài liệu chính thức.**
- **Hình 2.6.2. Runtime, package, API và repo EShop thực tế dùng trong lần chạy; đường dẫn database là bản riêng của demo.**
- **Hình 2.6.3. HTML report thật của demo EShop tại checkpoint SAVE10; ảnh cho thấy UI báo áp dụng mã thành công nhưng thành tiền sai.**
- **Hình 2.6.4. EShop áp dụng SAVE10 cho đơn 6.000.000 đồng nhưng hiển thị thành tiền 60.000.000; oracle FR-09 là 5.400.000 đồng.**
- **Hình 2.6.5. Nhánh BIGBUY hiển thị đúng 5.950.000 đồng; sau checkout, API xác nhận đơn mới ở trạng thái pending với cùng số tiền.**
- **Hình 2.6.6. Quay lại giỏ sau thông báo checkout thành công: sản phẩm vẫn còn, sai yêu cầu xóa giỏ của FR-08.**
- **Hình 2.7.1. Kiến trúc và nguyên lý hoạt động của Selenium.**
- **Hình 2.7.2. Cài đặt thư viện Selenium trong môi trường dự án.**
- **Hình 2.7.3. Kiểm tra gói cài đặt Selenium.**
- **Hình 2.7.4. Kết quả thực thi kịch bản kiểm thử với Selenium WebDriver.**
- **Hình 2.8.1. Kiến trúc và nguyên lý hoạt động của Browser Use.**
- **Hình 2.8.2. Cài đặt môi trường ảo cho Browser Use.**
- **Hình 2.8.3. Kích hoạt môi trường thực thi cho Browser Use.**
- **Hình 2.8.4. Cài đặt gói thư viện Browser Use.**
- **Hình 2.8.5. Cấu hình API key cho Browser Use Agent.**
- **Hình 2.8.6. Kết quả thực thi kịch bản tự hành với Browser Use.**
- **Hình 2.9.1. Sơ đồ kiến trúc phân tầng của Katalon Studio.**
- **Hình 2.9.2. Hộp thoại đăng nhập và kích hoạt giấy phép Katalon Studio.**
- **Hình 2.9.3. Cấu hình khởi tạo dự án Web UI Testing mới trong Katalon Studio.**
- **Hình 2.9.4. Công cụ Web Recorder ghi nhận thao tác trên trình duyệt trong Katalon.**
- **Hình 2.9.5. Trình soạn thảo Test Case (Manual View và Script View) trong Katalon.**
- **Hình 2.9.6. Katalon Studio thực thi kiểm thử tự động trên Chrome.**
- **Hình 2.9.7. Công cụ Command Builder sinh lệnh thực thi KRE trong Katalon.**
- **Hình 2.10.1. Sơ đồ kiến trúc tổng quan và luồng tương tác của mabl.**
- **Hình 2.10.2. Giao diện trang chủ Workspace trên nền tảng mabl.**
- **Hình 2.10.3. Tạo mới Browser Test bằng GenAI hoặc mabl Trainer.**
- **Hình 2.10.4. Theo dõi trạng thái thực thi song song trên mabl Cloud.**
- **Hình 5.1. Tác nhân AI của mabl tự động giải thích nguyên nhân lỗi và đề xuất khắc phục.**
- **Hình 5.2. Bốn hướng chuyển dịch chính khi AI được tích hợp vào công cụ kiểm thử web.**
- **Hình 6.1. Khung thời gian khuyến nghị cho video demo luồng kiểm thử nâng cao.**

---

# DANH MỤC BẢNG BIỂU

- **Bảng 2.1. Yêu cầu cấu hình phần cứng và phần mềm của Katalon Studio.**
- **Bảng 3.1. So sánh các nhóm chức năng chính của 10 công cụ kiểm thử.**
- **Bảng 3.2. So sánh khả năng kiểm thử các thành phần và loại ứng dụng.**
- **Bảng 3.3. So sánh khả năng hỗ trợ báo cáo và thu thập bằng chứng.**
- **Bảng 3.4. So sánh thiết lập, ngôn ngữ, môi trường, chi phí và mức độ tích hợp AI.**
- **Bảng 5.1. Tổng quan mức độ tích hợp AI của 10 công cụ theo các nhóm tác vụ.**
- **Bảng 5.2. Sự thay đổi công đoạn kiểm thử khi dùng AI của Cypress.**
- **Bảng 5.3. Sự thay đổi công đoạn kiểm thử khi kết hợp Puppeteer với AI bên ngoài.**
- **Bảng 5.4. Sự thay đổi công đoạn kiểm thử khi dùng AI của Playwright.**
- **Bảng 5.5. Sự thay đổi công đoạn kiểm thử khi dùng AI của testRigor.**
- **Bảng 5.6. Phần việc AI hỗ trợ và phần việc chương trình kiểm thử giữ lại (Stagehand).**
- **Bảng 5.7. Phần việc chuyển từ quy tắc tường minh sang suy luận thị giác (Midscene).**
- **Bảng 5.8. Sự thay đổi công đoạn kiểm thử khi kết hợp Selenium với AI bên ngoài.**
- **Bảng 5.9. Sự thay đổi công đoạn kiểm thử khi chuyển từ Script-based sang Agent-based (Browser Use).**
- **Bảng 5.10. Sự thay đổi công đoạn kiểm thử khi dùng AI của Katalon Studio.**
- **Bảng 5.11. Sự thay đổi công đoạn kiểm thử khi dùng AI của mabl.**
- **Bảng 5.12. Tổng hợp đánh giá tác động của AI và mức độ đáp ứng kỳ vọng của 10 công cụ.**
- **Bảng 6.1. Bảng tổng hợp liên kết video demo cài đặt của các công cụ kiểm thử.**
- **Bảng 6.2. So sánh đặc điểm triển khai luồng cơ bản 4 bước trên 10 công cụ kiểm thử.**
- **Bảng 6.3. Bảng tổng hợp liên kết video demo các luồng chức năng cơ bản.**
- **Bảng 6.4. Bảng dữ liệu sản phẩm mẫu sau khi seed trong ứng dụng EShop.**
- **Bảng 6.5. Tập dữ liệu kiểm thử xác thực đăng nhập.**
- **Bảng 6.6. Tập dữ liệu kiểm thử mã giảm giá tại trang Checkout.**
- **Bảng 6.7. Tập dữ liệu kiểm thử trạng thái và tính nhất quán của giỏ hàng.**
- **Bảng 6.8. Quy chuẩn kỹ thuật sản xuất video demo luồng phức tạp.**
- **Bảng 6.9. Bảng tổng hợp liên kết video demo luồng kiểm thử phức tạp của 10 công cụ kiểm thử.**

---

# 1. Tổng quan

## 1.1 Bối cảnh chung

Trong kỷ nguyên chuyển đổi số và phát triển phần mềm theo mô hình Agile/DevOps, các ứng dụng Web ngày càng trở nên phức tạp với kiến trúc hiện đại (Single Page Application - SPA, Micro-frontends, API-first). Tốc độ phát hành sản phẩm (Time-to-Market) được rút ngắn tối đa thông qua các đường ống tích hợp và triển khai liên tục (CI/CD), đòi hỏi quy trình đảm bảo chất lượng phần mềm (QA/QC) phải diễn ra nhanh chóng, liên tục và chính xác.

Trước áp lực đó, phương pháp **kiểm thử thủ công (Manual Testing)** bộc lộ rõ những giới hạn cố hữu: tốn kém thời gian, chi phí nhân lực tăng tuyến tính theo quy mô dự án, dễ xảy ra sai sót do yếu tố con người và gần như không thể bao phủ toàn diện các bài kiểm thử hồi quy (Regression Testing) lặp lại sau mỗi chu kỳ release. Vì vậy, **kiểm thử tự động (Automation Testing)** đã trở thành giải pháp cốt lõi mang tính tất yếu, giúp rút ngắn vòng lặp phản hồi (Feedback Loop), nâng cao độ bao phủ kiểm thử và giải phóng nguồn lực con người để tập trung vào các bài kiểm thử khám phá (Exploratory Testing) chuyên sâu hơn.

Bên cạnh đó, sự bùng nổ của Trí tuệ nhân tạo (AI) và các mô hình ngôn ngữ lớn (LLM) gần đây đang tạo nên bước ngoặt chuyển dịch mạnh mẽ cho lĩnh vực kiểm thử: từ các framework dựa trên mã lệnh cứng (Code-based / Locator-based) sang các giải pháp kiểm thử thông minh có khả năng tự phục hồi (Self-healing), tương tác bằng ngôn ngữ tự nhiên và kiểm thử tự hành (Autonomous Testing).

## 1.2 Động lực và Ý nghĩa đề tài

Thị trường công cụ kiểm thử tự động hiện nay vô cùng phong phú và phân hóa đa dạng với nhiều triết lý tiếp cận khác nhau:
- **Nhóm framework mã nguồn mở chuyên sâu:** Selenium (chuẩn công nghiệp kỳ cựu), Cypress, Playwright, Puppeteer (kiến trúc chạy gần browser, hỗ trợ xử lý bất đồng bộ và tốc độ cao).
- **Nhóm nền tảng All-in-One và Low-code/No-code:** Katalon Studio, mabl, testRigor (tích hợp môi trường quản lý tập trung, hỗ trợ Record & Playback và kiểm thử bằng ngôn ngữ tự nhiên).
- **Nhóm công cụ AI-Native thế hệ mới:** Stagehand, Midscene, Browser Use (ứng dụng Computer Vision và AI Agents để tự động hóa tương tác người dùng không cần phụ thuộc cây DOM cố định).

Sự phong phú này đặt ra bài toán lớn cho các tổ chức và kỹ sư phần mềm: *Làm thế nào để đánh giá và lựa chọn công cụ kiểm thử phù hợp nhất với kiến trúc ứng dụng, năng lực đội ngũ và ngân sách của dự án?*

Xuất phát từ thực tế đó, đề tài **"Automation Testing for Web Applications"** được thực hiện nhằm các mục tiêu trọng tâm:
1. **Khảo sát và đối sánh toàn diện:** Phân tích nguyên lý, kiến trúc, ưu – nhược điểm của 10 công cụ kiểm thử tiêu biểu đại diện cho các thế hệ công nghệ từ truyền thống đến AI-Native.
2. **Thực nghiệm trên bài toán thực tế:** Xây dựng bộ kịch bản kiểm thử đa tầng (từ luồng cơ bản đến luồng phức tạp End-to-End) trên hệ thống thương mại điện tử **EShop (AUT)** để đánh giá hiệu năng, tính ổn định và khả năng xử lý lỗi thực tế của từng công cụ.
3. **Đánh giá tác động của AI:** Khảo sát và phân tích cụ thể cách AI đang thay đổi diện mạo kiểm thử phần mềm ở các tác vụ sinh kịch bản, giải thích lỗi, tự phục hồi và tương tác tự hành.

Báo cáo này đóng vai trò như một tài liệu tham khảo thực nghiệm cô đọng, cung cấp cái nhìn đa chiều và thực tiễn giúp các kỹ sư kiểm thử, nhà phát triển và nhà quản trị công nghệ đưa ra quyết định lựa chọn giải pháp kiểm thử tự động tối ưu cho dự án của mình.

# 2. Giới thiệu các công cụ kiểm thử

## 2.1 Cypress

### 2.1.1 Giới thiệu

Cypress là framework kiểm thử dành cho các ứng dụng web hiện đại, tập trung vào việc giúp developer và QA viết, chạy và debug test ngay trong quá trình phát triển. Công cụ sử dụng JavaScript hoặc TypeScript và cung cấp Cypress App để chạy test cục bộ trong browser thật. Hai testing mode cốt lõi của Cypress App là End-to-End Testing và Component Testing. Bên cạnh đó, cùng hệ sinh thái Cypress còn hỗ trợ kiểm thử HTTP API, network interception và accessibility. Cypress cung cấp hệ thống command chain dễ đọc để truy vấn DOM, thực hiện hành động và assertion trên trạng thái ứng dụng. Automatic Waiting, Retry-ability và Actionability Checks giúp test đồng bộ với giao diện mà không phải phụ thuộc quá nhiều vào thời gian chờ cố định. Open Mode, Command Log, DOM snapshot, screenshot và video hỗ trợ quan sát lại từng bước khi test chạy. Cypress App là công cụ miễn phí, mã nguồn mở; Cypress Cloud bổ sung khả năng ghi nhận kết quả, phân tích, Test Replay và điều phối test trên CI [[1]](#cy-ref-1).

Cypress được Brian Mann khởi tạo vào năm 2014 với mục tiêu làm cho tự động hóa kiểm thử web nhanh, dễ sử dụng và đáng tin cậy hơn [[2]](#cy-ref-2). Dự án vẫn được phát triển tích cực; tại thời điểm khảo sát ngày 28/10/2026, repository chính thức đánh dấu Cypress 16.2.0 là phiên bản mới nhất [[3]](#cy-ref-3). Trang npm ghi nhận khoảng 2,04 triệu lượt tải trong tuần và repository có khoảng 51 nghìn GitHub stars, cho thấy Cypress vẫn có một hệ sinh thái đáng kể [[4]](#cy-ref-4)[[5]](#cy-ref-5). Tuy nhiên, Stack Overflow Developer Survey 2026 ghi nhận tỷ lệ người trả lời đã làm việc chuyên sâu với Cypress là 8,2%, thấp hơn Selenium 12,0% và Playwright 24,9%; đây là chỉ báo xu hướng, không phải số liệu thị phần tuyệt đối [[6]](#cy-ref-6).

### 2.1.2 Nguyên lý

Cypress được xây dựng để test code làm việc gần với ứng dụng ngay trong browser. Kiến trúc này giúp Cypress quan sát và tương tác trực tiếp với giao diện, đồng thời tối ưu quá trình viết test, chạy test và tìm nguyên nhân lỗi. Các lệnh `cy.*` được xếp vào hàng đợi để chạy theo thứ tự; query và assertion có thể tự thử lại, còn action chỉ được thực hiện khi phần tử sẵn sàng tương tác [[7]](#cy-ref-7)[[8]](#cy-ref-8)[[9]](#cy-ref-9).

### 2.1.3 Kiến trúc

#### Luồng hoạt động tổng quan

Test Spec cung cấp script, dữ liệu và kết quả mong đợi. Các lệnh `cy.*` được đưa vào Command Queue, sau đó Cypress Runtime thực thi trong browser. Runtime tương tác hai chiều với Application Under Test; ứng dụng tiếp tục trao đổi dữ liệu với Backend/API. Đồng thời, Runtime phối hợp với Cypress Node Process để sử dụng cấu hình, task và file. Trạng thái thực tế được Assertions đối chiếu với kết quả mong đợi để tạo kết quả PASS hoặc FAIL. Trong quá trình chạy, Command Log, screenshot và video có thể được tạo làm bằng chứng. Kết quả và bằng chứng có thể được tổng hợp bởi Reporters hoặc gửi lên Cypress Cloud.

```mermaid
flowchart LR
    SPEC["Test Spec<br/>Script + Data + Expected"] --> QUEUE["Command Queue<br/>Xếp lệnh cy.*"]
    QUEUE --> RUNTIME["Cypress Runtime<br/>Chạy trong Browser"]
    RUNTIME <--> AUT["Application Under Test<br/>DOM + Browser APIs"]
    AUT <--> SERVER["Backend / API"]
    RUNTIME <--> NODE["Cypress Node Process<br/>Config + Tasks + Files"]
    RUNTIME --> ASSERT["Assertions<br/>Actual vs Expected"]
    ASSERT --> RESULT["PASS / FAIL"]
    RUNTIME --> EVIDENCE["Command Log<br/>Screenshot + Video"]
    RESULT --> CLOUD["Reporters / Cypress Cloud"]
    EVIDENCE --> CLOUD
```

<p align="center" style="text-align: center; margin: 8px 0 16px 0;">
<em>Hình 2.1.1. Kiến trúc tổng quan và luồng tương tác giữa các thành phần của Cypress.</em>
</p>

Các thành phần trong kiến trúc có những chức năng sau:

**Test Spec:** chứa script kiểm thử, dữ liệu đầu vào và kết quả mong đợi.
**Command Queue:** tiếp nhận các lệnh `cy.*`, sắp xếp và chuyển chúng cho Runtime thực thi theo thứ tự.
**Cypress Runtime:** chạy trong browser, thực thi command và điều phối việc tương tác với ứng dụng, Node Process, Assertions và dữ liệu hỗ trợ debug.
**Application Under Test:** ứng dụng web cần kiểm thử; nhận thao tác từ Runtime, cập nhật DOM và sử dụng các Browser API.
**Backend/API:** nhận request từ ứng dụng, xử lý nghiệp vụ và trả dữ liệu để ứng dụng cập nhật trạng thái.
**Cypress Node Process:** trao đổi với Runtime để cung cấp cấu hình, xử lý task và làm việc với file bên ngoài browser.
**Assertions:** so sánh trạng thái thực tế với kết quả mong đợi trong Test Spec.
**PASS/FAIL:** cho biết test đạt yêu cầu hay không.
**Command Log, Screenshot và Video:** ghi lại lệnh và bằng chứng của quá trình chạy để hỗ trợ kiểm tra, tìm lỗi.
**Reporters/Cypress Cloud:** nhận kết quả cùng bằng chứng để tổng hợp, lưu trữ và trình bày báo cáo.

#### Ví dụ về thực hiện kiểm thử chức năng đăng nhập

**Test Spec:** khai báo tài khoản, các lệnh mở trang đăng nhập, nhập thông tin, nhấn nút đăng nhập và kết quả mong đợi là trang Dashboard xuất hiện.
**Command Queue:** tiếp nhận và xếp các lệnh `cy.*` theo thứ tự.
**Cypress Runtime:** thực thi lần lượt các lệnh trong browser và thao tác với form đăng nhập.
**Application Under Test:** nhận thao tác nhập tài khoản, mật khẩu và nhấn nút đăng nhập.
**Backend/API:** nhận thông tin đăng nhập từ ứng dụng, xử lý và trả kết quả.
**Cypress Node Process:** cung cấp cấu hình và file cần thiết cho Runtime.
**Assertions:** so sánh trạng thái thực tế của trang với kết quả mong đợi.
**PASS/FAIL:** trả về PASS nếu Dashboard xuất hiện đúng yêu cầu; ngược lại trả về FAIL.
**Command Log, Screenshot và Video:** Command Log ghi lại các lệnh; screenshot và video có thể được tạo làm bằng chứng.
**Reporters/Cypress Cloud:** tổng hợp kết quả và các bằng chứng thành báo cáo.

### 2.1.4 Cài đặt

#### Bước 1: Kiểm tra Node.js và npm

Mở PowerShell/Terminal:

```powershell
node -v
npm -v
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/cypress/Cypress_step1.png" alt="Kết quả kiểm tra phiên bản Node.js và npm" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.1.2. Kiểm tra phiên bản Node.js và npm trước khi cài Cypress.</em>
</p>

Nếu hiện phiên bản, bạn có thể tiếp tục. Nếu báo không nhận diện lệnh, hãy cài Node.js trước.

#### Bước 2: Đi tới thư mục dự án

```powershell
cd D:\duong-dan\du-an
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/cypress/Cypress_step2.png" alt="Di chuyển đến thư mục dự án" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.1.3. Di chuyển terminal đến thư mục dự án cần cài Cypress.</em>
</p>

Nếu dự án chưa có `package.json`:

```powershell
npm init -y
```

#### Bước 3: Cài Cypress trong dự án

```powershell
npm install --save-dev cypress
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/cypress/Cypress_step3_1.png" alt="Cài Cypress bằng npm" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.1.4. Cài Cypress dưới dạng development dependency.</em>
</p>

Sau khi cài, Cypress sẽ xuất hiện trong `devDependencies` của `package.json`.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/cypress/Cypress_step3_2.png" alt="Cypress trong devDependencies" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.1.5. Cypress xuất hiện trong devDependencies của dự án.</em>
</p>

#### Bước 4: Kiểm tra cài đặt

```powershell
npx cypress version
```

Kết quả thành công thường có dạng:

```text
Cypress package version: 1x.y.y
Cypress binary version: 1x.y.y
Electron version: ...
Bundled Node version: ...
```

Số phiên bản thực tế có thể khác. Cần kiểm tra có cả Cypress package version, Cypress binary version và không xuất hiện lỗi `not installed`.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/cypress/Cypress_step4_1.png" alt="Kiểm tra phiên bản Cypress" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.1.6. Kiểm tra package version và binary version của Cypress.</em>
</p>

Để kiểm tra binary có hoạt động:

```powershell
npx cypress verify
```

Kết quả thành công:

```text
Cypress verification passed.
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/cypress/Cypress_step4_2.png" alt="Xác minh Cypress binary" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.1.7. Xác minh Cypress binary hoạt động thành công.</em>
</p>

Nếu thấy `Cypress binary version: not installed`, chạy:

```powershell
npx cypress install
npx cypress verify
```

Các bước cài đặt và yêu cầu hệ thống bám theo hướng dẫn chính thức của Cypress [[26]](#cy-ref-26).

---

## 2.2 Puppeteer

### 2.2.1 Giới thiệu

Puppeteer là thư viện JavaScript cung cấp API cấp cao để điều khiển Chrome hoặc Firefox thông qua Chrome DevTools Protocol (CDP) hoặc WebDriver BiDi [[3]](#pptr-ref-3). Công cụ chạy trình duyệt ở chế độ Headless theo mặc định nhưng cũng có thể chạy Headful để người kiểm thử quan sát trực tiếp. Puppeteer có thể mở trang, tìm phần tử, nhấp chuột, nhập dữ liệu, điều hướng và mô phỏng các tương tác bàn phím, chuột hoặc cảm ứng. Ngoài thao tác UI, công cụ còn quan sát request/response, console, lỗi JavaScript, cookie và trạng thái của trình duyệt. Những khả năng này giúp Puppeteer phù hợp với browser automation, UI testing, kiểm thử tích hợp qua trình duyệt và End-to-End Testing. Puppeteer cũng hỗ trợ chụp screenshot, tạo PDF, thu thập timeline trace và crawl nội dung của ứng dụng web [[3]](#pptr-ref-3). Tuy nhiên, Puppeteer là browser automation library chứ không phải test framework hoàn chỉnh; test runner, assertion và reporter thường phải được bổ sung từ bên ngoài [[4]](#pptr-ref-4). Vì vậy, giá trị cốt lõi của Puppeteer nằm ở khả năng điều khiển và quan sát browser thật một cách trực tiếp, linh hoạt và có thể lập trình.

Năm 2017, Google đưa Headless Mode vào Chrome 59, tạo điều kiện để Chrome chạy trong môi trường tự động mà không cần giao diện hiển thị [[2]](#pptr-ref-2). Trong bối cảnh đó, Puppeteer được phát triển để đơn giản hóa việc sử dụng năng lực tự động hóa của Chrome thông qua API JavaScript cấp cao; dự án hiện do Chrome Browser Automation team duy trì [[4]](#pptr-ref-4). Tính đến ngày 29/10/2026, phiên bản mới nhất là Puppeteer 25.16.0, phát hành ngày 22/10/2026 [[5]](#pptr-ref-5), hỗ trợ Chrome for Testing 156.0.8078.47 và Firefox 158.0.1 [[6]](#pptr-ref-6). Gói `puppeteer` vẫn có lượng tải xuống lớn trên npm, cho thấy công cụ tiếp tục được sử dụng đáng kể trong hệ sinh thái JavaScript [[7]](#pptr-ref-7).

### 2.2.2 Nguyên lý

Puppeteer được xây dựng để điều khiển Chrome và Firefox bằng API JavaScript cấp cao, giúp người dùng không phải làm việc trực tiếp với giao thức tự động hóa cấp thấp. Kiến trúc này tối ưu sự đơn giản, tốc độ và tính linh hoạt khi tự động hóa browser. Puppeteer chạy ngoài tiến trình browser và gửi lệnh qua CDP hoặc WebDriver BiDi [[3]](#pptr-ref-3)[[4]](#pptr-ref-4).

### 2.2.3 Kiến trúc

#### Luồng hoạt động tổng quan

Test Script cung cấp dữ liệu và kết quả mong đợi, sau đó gọi Puppeteer API. API chuyển lệnh qua Automation Protocol: Chrome dùng CDP mặc định, còn Firefox dùng WebDriver BiDi mặc định. Browser thực thi lệnh trong một BrowserContext có cookie và storage riêng. Test thao tác với Page hoặc Frame để quan sát DOM/UI, điều hướng/network và thông tin console/error/trace. Các dữ liệu thu được tạo thành Actual Result, rồi được assertion trong test hoặc thư viện bên ngoài so sánh với kết quả mong đợi để kết luận PASS hoặc FAIL [[4]](#pptr-ref-4).

```mermaid
flowchart LR
    A[Test Script<br/>Data + Expected] --> B[Puppeteer API]
    B --> C{Automation Protocol}
    C -->|Chrome| D[CDP]
    C -->|Firefox| E[WebDriver BiDi]
    D --> F[Browser]
    E --> F
    F --> G[BrowserContext<br/>Cookie + Storage]
    G --> H[Page / Frame]
    H --> I[DOM và UI]
    H --> J[Navigation và Network]
    H --> K[Console / Error / Trace]
    I --> L[Actual Result]
    J --> L
    K --> L
    L --> M[Assertion<br/>PASS / FAIL]
```

<p align="center" style="text-align: center; margin: 8px 0 16px 0;">
<em>Hình 2.2.1. Kiến trúc tổng quan và luồng tương tác giữa các thành phần của Puppeteer.</em>
</p>

Các thành phần trong kiến trúc có những chức năng sau:

**Test Script:** chứa mã tự động hóa, dữ liệu đầu vào và kết quả mong đợi.
**Puppeteer API:** cung cấp các lệnh JavaScript cấp cao để khởi chạy browser, mở trang và thực hiện thao tác.
**Automation Protocol:** chọn giao thức phù hợp để chuyển lệnh từ Puppeteer API đến browser.
**CDP:** là giao thức mặc định để Puppeteer điều khiển Chrome.
**WebDriver BiDi:** là giao thức mặc định để Puppeteer điều khiển Firefox [[4]](#pptr-ref-4).
**Browser:** nhận lệnh từ giao thức và thực thi trang web ở chế độ Headless hoặc Headful.
**BrowserContext:** tạo phiên độc lập, không dùng chung cookie và local storage với context khác [[10]](#pptr-ref-10).
**Page/Frame:** đại diện cho tab, document chính hoặc iframe mà test cần thao tác [[12]](#pptr-ref-12).
**DOM và UI:** cung cấp phần tử và trạng thái giao diện để test đọc hoặc tương tác.
**Navigation và Network:** cung cấp URL, hoạt động điều hướng, request và response của trang.
**Console/Error/Trace:** cung cấp log, lỗi và dữ liệu trace để theo dõi hoặc tìm nguyên nhân lỗi [[11]](#pptr-ref-11)[[15]](#pptr-ref-15).
**Actual Result:** tập hợp trạng thái và dữ liệu thực tế thu được sau khi browser thực thi.
**Assertion — PASS/FAIL:** so sánh Actual Result với kết quả mong đợi và kết luận test đạt hay không.

#### Ví dụ về thực hiện kiểm thử chức năng đăng nhập

**Test Script:** khai báo tài khoản, các bước đăng nhập và kết quả mong đợi là trang Dashboard xuất hiện.
**Puppeteer API:** khởi chạy browser, mở Page, truy cập trang đăng nhập, nhập tài khoản và nhấn nút đăng nhập.
**Automation Protocol:** chọn giao thức tương ứng với browser được cấu hình.
**CDP/WebDriver BiDi:** dùng CDP nếu chạy Chrome hoặc WebDriver BiDi nếu chạy Firefox để chuyển lệnh đến browser.
**Browser:** thực hiện các thao tác đăng nhập trên trang web.
**BrowserContext:** lưu cookie và storage của phiên đăng nhập, tách biệt với các context khác.
**Page/Frame:** đại diện cho trang đăng nhập và vùng document mà test đang thao tác.
**DOM và UI:** phản ánh giá trị trong form, thông báo đăng nhập và nội dung Dashboard.
**Navigation và Network:** ghi nhận request đăng nhập, response và việc chuyển trang đến Dashboard.
**Console/Error/Trace:** cung cấp log, lỗi hoặc trace nếu cần phân tích quá trình chạy.
**Actual Result:** tổng hợp URL, nội dung Dashboard, response và lỗi thực tế thu được.
**Assertion — PASS/FAIL:** trả về PASS nếu kết quả đúng mong đợi; ngược lại trả về FAIL.

### 2.2.4 Cài đặt

#### Bước 1: Kiểm tra Node.js và npm

Mở PowerShell hoặc Terminal:

```powershell
node -v
npm -v
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/puppeteer/Puppeteer_step1.png" alt="Kết quả kiểm tra phiên bản Node.js và npm" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.2.2. Kiểm tra Node.js và npm trước khi cài đặt Puppeteer.</em>
</p>

Nếu cả hai lệnh hiển thị phiên bản, có thể tiếp tục. Nếu terminal báo không nhận diện lệnh, cần cài Node.js trước. Phiên bản Puppeteer hiện tại yêu cầu Node.js theo phiên bản maintenance LTS được nêu trong tài liệu hệ thống [[18]](#pptr-ref-18).

#### Bước 2: Đi tới thư mục dự án

```powershell
cd D:\duong-dan\du-an
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/puppeteer/Puppeteer_step2.png" alt="Di chuyển tới thư mục dự án" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.2.3. Mở terminal tại thư mục dự án cần cài Puppeteer.</em>
</p>

Nếu dự án chưa có `package.json`, chạy:

```powershell
npm init -y
```

#### Bước 3: Cài đặt Puppeteer

```powershell
npm install --save-dev puppeteer
```

Gói `puppeteer` tự động tải Chrome for Testing tương thích. Nếu install script bị package manager chặn, có thể cài browser thủ công [[1]](#pptr-ref-1):

```powershell
npx puppeteer browsers install
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/puppeteer/Puppeteer_step3.png" alt="Cài đặt package Puppeteer bằng npm" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.2.4. Cài đặt Puppeteer và browser tương thích trong dự án.</em>
</p>

#### Bước 4: Kiểm tra package đã được cài đặt

```powershell
npm list puppeteer
```

Kết quả thành công có dạng:

```text
your-project
└── puppeteer@25.x.x
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/puppeteer/Puppeteer_step4.png" alt="Kết quả kiểm tra package Puppeteer" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.2.5. Xác nhận Puppeteer đã được npm cài đặt trong dự án.</em>
</p>

---

## 2.3 Playwright

### 2.3.1 Giới thiệu

Playwright là một framework kiểm thử tự động mã nguồn mở hiện đại được phát triển và duy trì bởi Microsoft, chuyên biệt cho việc kiểm thử ứng dụng web từ đầu cuối (End-to-End). Công cụ hỗ trợ điều khiển tất cả các trình duyệt web hiện đại hàng đầu bao gồm Chromium (Google Chrome, Microsoft Edge), Firefox và WebKit (Apple Safari) thông qua một API duy nhất. Playwright cho phép kỹ sư tương tác trực tiếp ở cấp độ giao thức trình duyệt, hỗ trợ đa dạng các ngôn ngữ lập trình phổ biến như TypeScript, JavaScript, Python, C# (.NET) và Java. Framework được tích hợp sẵn các cơ chế tiên tiến như tự động chờ (Auto-waiting), cô lập môi trường thực thi (Browser Contexts) siêu nhanh và khả năng can thiệp tầng mạng sâu. Nhờ hiệu năng vượt bậc và tính ổn định cao, Playwright nhanh chóng trở thành tiêu chuẩn kiểm thử tự động thế hệ mới cho các ứng dụng web phức tạp.

Về nguồn gốc và độ thịnh hành, Playwright chính thức ra mắt vào đầu năm 2020 bởi nhóm kỹ sư nòng cốt từng phát triển Puppeteer tại Google trước khi chuyển sang làm việc tại Microsoft. [1] Dự án ra đời nhằm giải quyết triệt để sự cố "flaky test" (bài test chạy lúc được lúc không) của các công cụ truyền thống như Selenium khi đối mặt với các ứng dụng Single Page Application (SPA) và Progressive Web App (PWA). Tính đến nay, Playwright đã trở thành một trong hai framework kiểm thử web hàng đầu thế giới (cùng với Cypress), đạt hàng triệu lượt tải hàng tuần trên npm, sở hữu cộng đồng đóng góp sôi nổi trên GitHub với các bản cập nhật định kỳ hàng tháng từ Microsoft [5], và đang dần thay thế hoàn toàn Selenium ở các dự án phát triển mới. [6]

### 2.3.2 Nguyên lý

Nguyên lý cốt lõi của Playwright được xây dựng nhằm mục tiêu tối đa hóa tốc độ thực thi, độ tin cậy và triệt tiêu hoàn toàn sự cố bất đồng bộ (flakiness) trong quá trình kiểm thử ứng dụng web. Thay vì dựa trên kiến trúc HTTP WebDriver trung gian của Selenium, Playwright sử dụng kiến trúc đa quy trình (multi-process architecture) và giao tiếp trực tiếp với tiến trình trình duyệt thông qua một kết nối WebSocket nhị phân duy nhất được duy trì liên tục trong suốt vòng đời của bài test. [11]

### 2.3.3 Kiến trúc

Cấu trúc kiến trúc của Playwright bao gồm các thành phần tương tác chặt chẽ với nhau:
1. **Playwright API**: Interface chính mà developers sử dụng để viết test bằng các ngôn ngữ được hỗ trợ.
2. **Browser Launcher**: Thành phần chịu trách nhiệm khởi động và quản lý vòng đời các phiên bản trình duyệt.
3. **Browser Contexts**: Môi trường cô lập tương tự như "incognito profile" trong trình duyệt, cho phép tạo hàng trăm ngữ cảnh kiểm thử độc lập chỉ trong vài mili-giây mà không tốn tài nguyên mở lại tiến trình trình duyệt.
4. **Pages**: Đại diện cho một tab trình duyệt bên trong Context, nơi diễn ra các thao tác tương tác giao diện và kiểm thử.
5. **CDP (Chrome DevTools Protocol)**: Giao thức mà Playwright sử dụng để giao tiếp trực tiếp với trình duyệt Chromium.
6. **WebSocket connections**: Được sử dụng để giao tiếp với Firefox và WebKit thông qua kết nối duy nhất, giúp các lệnh được gửi nhận tức thì hai chiều, giảm tối đa các điểm có thể gây lỗi mạng.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/playwright/playwright_architecture.png" alt="Kiến trúc đa tiến trình của Playwright" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.3.1. Sơ đồ kiến trúc đa tiến trình của Playwright.</em>
</p>

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/playwright/image_5.png" alt="Mô hình kết nối WebSocket đơn nhất của Playwright" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.3.2. Cơ chế truyền thông trực tiếp qua WebSocket của Playwright.</em>
</p>

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/playwright/selenium_http_model.png" alt="Mô hình kết nối HTTP WebDriver của Selenium" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.3.3. Mô hình giao tiếp HTTP WebDriver nhiều tầng của Selenium (đối chiếu).</em>
</p>


Quy trình hoạt động khi thực thi một bài test:
1. Khởi tạo một phiên bản trình duyệt mới (*browser instance*).
2. Tạo một *browser context* - môi trường cô lập tài nguyên (cookies, cache).
3. Tạo một trang mới (*page*) trong browser context.
4. Thực hiện các hành động test như điều hướng, click, nhập dữ liệu (kết hợp cơ chế Auto-waiting tự động chờ DOM sẵn sàng).
5. Kiểm tra kết quả thông qua các assertion.
6. Đóng page, browser context và browser để giải phóng tài nguyên.

### 2.3.4 Cài đặt

#### 1. Cài đặt với Node.js: [13]

**Bước 1**: Mở terminal (hoặc terminal tích hợp trong VS Code: `Ctrl + ~`).
**Bước 2**: Tạo một thư mục mới cho dự án và di chuyển vào đó:
  ```bash
  mkdir playwright-demo
  cd playwright-demo
  ```
**Bước 3**: Khởi tạo dự án Playwright:
  ```bash
  npm init playwright@latest
  ```
**Bước 4**: Trình cài đặt sẽ hỏi bạn các câu lựa chọn cấu hình:
  a. *Choose between TypeScript or JavaScript*: Chọn **TypeScript**.
  b. *Name of your test folder*: Mặc định là **tests** (nhấn Enter).
  c. *Add a GitHub Actions workflow*: Chọn **true** hoặc **false** tùy nhu cầu.
  d. *Install Playwright browsers*: Chọn **true** (để cài đặt các trình duyệt cần thiết: Chromium, Firefox, WebKit).

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/playwright/image_1.png" alt="Minh họa lựa chọn cấu hình khi khởi tạo Playwright" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.3.4. Giao diện lựa chọn cấu hình khi khởi tạo dự án Playwright.</em>
</p>

**Bước 5**: Sau khi quá trình hoàn tất, Playwright và các trình duyệt liên quan sẽ được cài đặt. Cấu trúc thư mục cơ bản và file test mẫu (`tests/example.spec.ts`) sẽ tự động được tạo.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/playwright/image_2.png" alt="Thông báo cài đặt hoàn tất Playwright" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.3.5. Màn hình thông báo hoàn tất cài đặt Playwright.</em>
</p>

**Bước 6**: Nếu bạn bỏ qua bước cài đặt trình duyệt ở trên, hoặc muốn cài đặt lại/thêm trình duyệt, bạn có thể chạy:
  ```bash
  npx playwright install
  ```

#### 2. Cài đặt với các ngôn ngữ khác:
**Python: [14]**
  ```bash
  pip install pytest-playwright
  playwright install
  ```
**.NET / C#: [15]**
  ```bash
  dotnet new nunit -n PlaywrightTests
  cd PlaywrightTests
  dotnet add package Microsoft.Playwright.NUnit
  dotnet build
  pwsh bin/Debug/netX/playwright.ps1 install
  ```
**Java: [16]**
  Thêm dependency vào file `pom.xml`:
  ```xml
  <dependency>
    <groupId>com.microsoft.playwright</groupId>
    <artifactId>playwright</artifactId>
    <version>1.48.0</version>
  </dependency>
  ```

---

## 2.4 TestRigor

### 2.4.1 Giới thiệu

testRigor là một nền tảng kiểm thử tự động không mã (No-Code / Codeless) thế hệ mới hoạt động hoàn toàn trên nền tảng điện toán đám mây (Cloud-native). Công cụ cho phép người dùng viết toàn bộ các kịch bản kiểm thử bằng tiếng Anh tự nhiên thuần túy (Plain English), mô phỏng chính xác hành vi và nhận thức thị giác của người dùng cuối. testRigor hỗ trợ kiểm thử đa nền tảng bao gồm Desktop Web, Mobile Web, ứng dụng Native/Hybrid Mobile (iOS & Android), API cũng như các luồng xử lý đa kênh. Hệ thống ứng dụng trí tuệ nhân tạo thị giác máy tính (AI Computer Vision) kết hợp cùng nhận dạng ký tự quang học (OCR) để tương tác trực tiếp trên màn hình hiển thị mà không phụ thuộc vào mã nguồn HTML bên dưới. Nhờ cơ chế tự động sửa lỗi kịch bản (Self-healing), testRigor giúp các tổ chức giảm thiểu tới 99,5% thời gian và chi phí bảo trì kịch bản kiểm thử định kỳ.

Về nguồn gốc và độ thịnh hành, testRigor tiên phong ứng dụng các công nghệ tiên tiến bao gồm AI Computer Vision, nhận dạng ký tự quang học (OCR) và xử lý ngôn ngữ tự nhiên (NLP) để giải quyết bài toán lớn nhất của ngành kiểm thử: sự đứt gãy liên tục của kịch bản do cấu trúc mã nguồn web thay đổi. Về mức độ thịnh hành, testRigor nằm trong top giải pháp No-Code/AI Testing hàng đầu, thuộc danh sách Inc. 5000 (2025) với tốc độ tăng trưởng doanh thu 3 năm đạt trên 521%. [1] Công cụ hiện được hơn 90.000+ công ty (bao gồm nhiều doanh nghiệp Fortune 500) tin dùng để chuyển đổi đội ngũ QA Manual thành Automation Testers mà không cần lập trình. [2] testRigor cũng là nền tảng tiên phong hỗ trợ kết nối trực tiếp với các AI Coding Agents qua giao thức MCP (Model Context Protocol) và Claude Code Skills [3], đang dần thay thế Selenium/Cypress trong kiểm thử UAT, Regression Testing và các luồng người dùng End-to-End.

### 2.4.2 Nguyên lý

Nguyên lý hoạt động của testRigor được thiết kế theo tư duy "End-User Emulation" – mô phỏng nhận thức thị giác và tương tác của con người trên ứng dụng thay vì bám vào cấu trúc kỹ thuật của cây DOM HTML.

### 2.4.3 Kiến trúc

Hệ thống vận hành theo quy trình tuần tự 5 giai đoạn khép kín:

1. **INPUT**: Tiếp nhận kịch bản kiểm thử bằng tiếng Anh tự nhiên (*Plain English Scripts*), cấu hình môi trường trình duyệt trên Cloud (*Browser Config*) và bộ dữ liệu kiểm thử (*Test Data*).
2. **PRE-CONDITIONS**: Khởi tạo máy ảo sạch trên hạ tầng đám mây, thiết lập đường truyền bảo mật (Secure Tunnel) nếu cần kiểm thử môi trường nội bộ (`localhost`), và chuẩn bị trạng thái phiên làm việc (*Session State*).
3. **AI ANALYSIS & EXECUTION**: 
   Bộ xử lý ngôn ngữ tự nhiên (NLP) diễn giải câu lệnh thành ý định thao tác người dùng.
   AI Computer Vision & OCR quét toàn bộ ảnh chụp màn hình render của trang web.
   Thuật toán *Smart Element Matching* tự động khớp câu lệnh tiếng Anh với phần tử hiển thị dựa trên nội dung và vị trí tương quan không gian (ví dụ: "below", "to the right of") rồi thực thi kịch bản trên Web & API.
4. **AUTO-WAITING & SELF-HEALING**: Hệ thống tự động chờ các luồng xử lý ngầm (AJAX, chuyển động CSS, tải API) hoàn tất (*Smart Waiting*). Đồng thời, thuật toán *Self-Healing* tự động phân tích và điều chỉnh bộ định vị khi giao diện HTML hoặc bố cục trang web thay đổi (*Auto Fix Locators*), ngăn ngừa việc bài test bị lỗi vô cớ.
5. **OUTPUT & ARTIFACTS**: Trả về trạng thái Pass/Fail, bằng chứng ảnh chụp màn hình từng bước có highlight vị trí tương tác, video quay lại toàn bộ phiên test và tự động đồng bộ kết quả sang các hệ thống quản lý dự án (*Jira/Slack/TestRail*).

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/testrigor/testrigor_architecture.png" alt="Sơ đồ nguyên lý hoạt động 5 giai đoạn của testRigor" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.4.1. Sơ đồ quy trình xử lý tuần tự tích hợp AI của testRigor.</em>
</p>

### 2.4.4 Cài đặt

Quy trình thiết lập và cài đặt một bộ kiểm thử trên nền tảng testRigor: [9]

**a. Bước 1**: Đăng nhập vào ứng dụng testRigor bằng tài khoản của bạn tại [https://testrigor.com](https://testrigor.com).
**b. Bước 2**: Cấu hình Test Suite kiểm thử website với các thông tin:
  **Test Suite Name**: Nhập tên bộ test rõ ràng, dễ hiểu.
  **Type of testing**: Chọn loại kiểm thử (*Desktop Web Testing*, *Mobile Web Testing*, hoặc *Native and Hybrid Mobile*) tùy theo yêu cầu.
  **URL to run test on**: Nhập URL trang web cần kiểm thử.
  **Testing credentials...**: (Tùy chọn) Nhập tài khoản/mật khẩu đăng nhập. testRigor sẽ tự động xử lý luồng đăng nhập qua từ khóa `login` mà không cần viết kịch bản riêng.
  **OS and Browser**: Chọn hệ điều hành và trình duyệt muốn chạy test.
  **Number of test cases to generate using AI**: Chọn số lượng test case muốn AI tự động sinh ra dựa trên mô tả ứng dụng (từ 0 đến 200). Chọn giá trị **3**.
**c. Bước 3**: Bấm **Create Test Suite**.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/testrigor/image_7.png" alt="Giao diện tạo mới Test Suite trên testRigor" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.4.2. Giao diện cấu hình tạo mới Test Suite với AI trong testRigor.</em>
</p>

**d. Bước 4**: Màn hình tiếp theo sẽ hiển thị 3 test case do AI tạo ra. Bạn có thể chỉnh sửa, tạo lại hoặc xóa các test case này. Bấm **Add and Build**.
**e. Bước 5**: Tại trang danh sách test cases, các test case do AI khởi tạo sẽ tự động thực thi. Trạng thái hiển thị màu **hổ phách (amber)** kèm thông báo tiến độ và thời gian còn lại dự kiến.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/testrigor/image_8.png" alt="Các test case đang trong tiến trình chạy với trạng thái màu hổ phách" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.4.3. Các test case AI đang được thực thi trên Cloud của testRigor.</em>
</p>

**f. Bước 6**: Khi hoàn tất, trạng thái chuyển sang màu **xanh (green)** nếu Pass, hoặc màu **đỏ (red)** nếu Fail. Bạn có thể bấm vào để xem log chi tiết.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/testrigor/image_9.png" alt="Các test case hoàn thành với trạng thái màu xanh Pass" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.4.4. Trạng thái bài test thực thi thành công trong testRigor.</em>
</p>

**g. Bước 7**: Để tạo test case mới, bấm **Add Custom Test Case** ở góc trên bên trái màn hình.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/testrigor/image_10.png" alt="Nút chức năng Add Custom Test Case" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.4.5. Nút chức năng Add Custom Test Case trong testRigor.</em>
</p>

**h. Bước 8**: Cửa sổ popup xuất hiện, nhập mô tả (*Description*) và các bước kiểm thử (*Test steps*) bằng ngôn ngữ tự nhiên (Plain English). Sau đó bấm **Add and Run**.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/testrigor/image_11.png" alt="Cửa sổ nhập liệu kịch bản kiểm thử bằng Plain English" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.4.6. Soạn thảo kịch bản kiểm thử bằng tiếng Anh tự nhiên trong testRigor.</em>
</p>

**i. Bước 9**: Cửa sổ đóng lại, test case vừa tạo sẽ lập tức được thực thi trên giao diện danh sách test cases.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/testrigor/image_13.png" alt="Kịch bản kiểm thử tùy chỉnh hoàn thành thành công" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.4.7. Danh sách test case tùy chỉnh thực thi thành công trong testRigor.</em>
</p>

---

## 2.5 Stagehand

### 2.5.1 Giới thiệu

Stagehand là SDK do Browserbase phát triển để điều khiển trình duyệt bằng lệnh lập trình và ngôn ngữ tự nhiên. Trong kiểm thử web, công cụ có thể tìm trường nhập liệu, thực hiện thao tác và đọc dữ liệu trên trang. Ba API AI chính là `act()`, `observe()` và `extract()`. Người viết có thể dùng AI ở bước nhận diện giao diện, sau đó dùng locator cho thao tác đã xác định. Stagehand v4 điều khiển browser qua Chrome DevTools Protocol (CDP), không cần Playwright làm dependency. Các API trực tiếp giúp chương trình giữ quyền kiểm soát việc điều hướng, nhập dữ liệu và chờ trạng thái. Để dùng Stagehand cho testing, cần bổ sung assertion và cách tổ chức test vì SDK không cung cấp toàn bộ vai trò của test runner. Báo cáo khảo sát công cụ qua luồng áp dụng mã giảm giá, tập trung vào cách phối hợp AI với phép kiểm chứng nghiệp vụ.

Stagehand xuất phát từ nhu cầu kết hợp khả năng hiểu trang của AI với mức kiểm soát của mã tự động hóa. Thiết kế v4 cung cấp các công cụ riêng để chương trình hoặc agent framework bên ngoài điều phối luồng. Dự án có kho mã công khai, tài liệu theo phiên bản, cookbook và khoảng 25,8 nghìn sao GitHub tại thời điểm tra cứu. Số sao phản ánh sự quan tâm của cộng đồng, chưa phải bằng chứng về tỷ lệ phát hiện lỗi hay mức tiết kiệm công bảo trì.

### 2.5.2 Nguyên lý

Stagehand v4 tách việc mở trình duyệt khỏi việc tạo đối tượng Stagehand. `localBrowser` mở Chrome cục bộ, còn `browserbase` tạo hoặc kết nối phiên trình duyệt trên dịch vụ Browserbase. `Stagehand.create()` gắn lớp AI vào browser đã có. Đối tượng `page` cung cấp các thao tác trực tiếp như điều hướng, nhập liệu và chụp ảnh. Khi gọi `observe()`, Stagehand phân tích trang để đề xuất các hành động có selector. Lời gọi này trả kết quả cho chương trình lựa chọn, chưa thực thi hành động. `act()` nhận một chỉ dẫn hoặc đối tượng hành động và thực hiện thao tác. Ảnh chụp cấu trúc trang phục vụ thao tác có thể gộp cây accessibility của các frame. `extract()` đọc dữ liệu theo schema; tùy chọn ảnh hỗ trợ trường hợp cần thông tin thị giác. Chương trình có thể lấy selector do AI tìm được rồi dùng `page.locator()` cho bước nhập dữ liệu. Kết quả v4 nằm trong `result.data`, còn thông tin sử dụng và cache nằm ở metadata. Stagehand v4 đã bỏ bộ điều phối `agent()` của v3; người phát triển tự viết luồng hoặc tích hợp agent framework bên ngoài.

### 2.5.3 Kiến trúc

Kiến trúc của Stagehand v4 được phân chia thành các lớp điều khiển độc lập, cho phép chương trình kiểm thử giữ quyền kiểm soát tối đa đối với các thao tác cốt lõi trong khi tận dụng AI cho các tác vụ hiểu ngữ nghĩa giao diện phức tạp:

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/stagehand/figure-2-color.png" alt="Các lớp điều khiển của Stagehand v4" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.5.1. Các lớp điều khiển của Stagehand v4. Nhánh lệnh trực tiếp không cần suy luận AI cho từng thao tác.</em>
</p>

Trong kiến trúc này, việc đọc và thao tác UI vẫn khác với kiểm tra dữ liệu backend. Chẳng hạn, dòng chữ “Đặt hàng thành công” trên trang chỉ là một bằng chứng giao diện. Muốn xác nhận đơn hàng thật sự được lưu với đúng số tiền, bài kiểm thử phải đối chiếu thêm dữ liệu từ API hoặc nguồn kiểm chứng của hệ thống.

Các thành phần cốt lõi trong kiến trúc Stagehand bao gồm:
**Chương trình kiểm thử (Test Program/Runner):** Chịu trách nhiệm khởi tạo môi trường, tổ chức luồng thực thi, cung cấp dữ liệu kiểm thử và thực hiện các câu lệnh kiểm chứng (assertions).
**Stagehand SDK (Lớp điều phối AI):** Cung cấp bộ ba API cốt lõi (`act()`, `observe()`, `extract()`). Ở Stagehand v4, lớp này được gắn trực tiếp vào browser thông qua `Stagehand.create()`.
**Mô hình AI / Vision LLM:** Tiếp nhận ảnh chụp màn hình kết hợp cây accessibility đa frame để phân tích bố cục, trích xuất dữ liệu theo schema Zod hoặc đề xuất bộ định vị cho các hành động.
**Chrome DevTools Protocol (CDP):** Giao thức truyền thông trực tiếp giúp Stagehand điều khiển trình duyệt ở mức thấp mà không cần phụ thuộc vào thư viện bên thứ ba như Playwright.
**Trình duyệt thực thi:** Hỗ trợ linh hoạt giữa trình duyệt Chrome cục bộ (`localBrowser`) và phiên trình duyệt trên đám mây Browserbase (`browserbase`) phục vụ việc chạy phân tán và xem lại phiên test (Session Replay).
**Ứng dụng mục tiêu (AUT) & Backend/API:** Ứng dụng web cần kiểm thử và hệ thống dịch vụ backend phía sau.

### 2.5.4 Cài đặt

Quy trình cài đặt môi trường và thiết lập bộ kiểm thử với Stagehand v4:

#### Bước 1: Chuẩn bị môi trường và dữ liệu
Yêu cầu Node.js >= 22.18 (khuyến nghị Node.js 24.18.0), npm >= 11.16.0 và Google Chrome cài sẵn trên hệ thống. 

Cài đặt package `@browserbasehq/stagehand` phiên bản 4.3.0, thư viện schema validation `zod` và `dotenv`:

```bash
npm install @browserbasehq/stagehand zod dotenv
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/stagehand/eshop-setup-stagehand.png" alt="Môi trường demo EShop Stagehand" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.5.2. Runtime, package, API và repo EShop thực tế dùng trong lần chạy; đường dẫn database là bản riêng của demo.</em>
</p>

#### Bước 2: Khởi động ứng dụng kiểm thử
Di chuyển vào thư mục demo, cài đặt dependencies và khởi chạy ứng dụng web cùng backend API trên cổng cục bộ (frontend tại `http://localhost:5173`, API tại `http://localhost:3000`):

```bash
cd demo
npm ci
node start-eshop.mjs
```

#### Bước 3: Chạy kịch bản kiểm thử ở chế độ xác định (Deterministic Mode)
Mở một cửa sổ terminal mới và thực thi kịch bản bằng lệnh:

```bash
RUN_AI=0 npm run stagehand
```

Script tự động tạo tài khoản người dùng mới, đăng nhập qua UI, thêm sản phẩm vào giỏ, kiểm tra áp dụng mã giảm giá SAVE10 và BIGBUY, thực hiện checkout, đối chiếu trạng thái đơn hàng qua API backend và kiểm tra tính năng làm sạch giỏ hàng.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/stagehand/eshop-stagehand-run.png" alt="Nhật ký Stagehand chạy EShop" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.5.3. Nhật ký thật của demo Stagehand trên EShop: 5 PASS, 2 FAIL, chưa gọi AI.</em>
</p>

#### Bước 4: Cấu hình và kích hoạt nhánh kiểm thử tích hợp AI
Để bật khả năng nhận diện bằng AI, tạo tệp cấu hình `.env` với thông tin API key và tên mô hình:

```dotenv
MODEL_NAME=replace-with-provider/model
MODEL_API_KEY=replace-me
ESHOP_WEB_URL=http://localhost:5173
ESHOP_API_URL=http://localhost:3000
```

Chạy kịch bản kiểm thử với cờ kích hoạt AI:

```bash
RUN_AI=1 npm run stagehand
```

Ở chế độ này, Stagehand nạp cấu hình và truyền model vào `Stagehand.create()`. Nhánh AI dùng `observe()` tìm kiếm trường nhập liệu, `act()` kích hoạt nút áp dụng và `extract()` trích xuất giá trị thành tiền tự động.

#### Bước 5: Đoạn mã adapter mẫu tích hợp Stagehand v4

```ts
import 'dotenv/config';
import { writeFile } from 'node:fs/promises';
import { localBrowser, Stagehand } from '@browserbasehq/stagehand';
import { z } from 'zod/v4';
import { runEshopFlow, runAI } from './eshop-flow';

const browser = await localBrowser.launch({ headless: true });
let stagehand: Awaited<ReturnType<typeof Stagehand.create>> | undefined;

try {
  if (runAI && (!process.env.MODEL_API_KEY || !process.env.MODEL_NAME)) {
    throw new Error('Cần MODEL_NAME và MODEL_API_KEY');
  }
  stagehand = await Stagehand.create({
    browser,
    ...(runAI ? {
      model: { modelName: process.env.MODEL_NAME as any, apiKey: process.env.MODEL_API_KEY },
    } : {})
  });
  const page = await browser.context.activePage();
  await page.setViewportSize(1440, 1000);

  await runEshopFlow({
    name: 'stagehand',
    page,
    fill: async (selector, value, description) => {
      if (runAI) {
        const { data } = await stagehand!.observe(`Find ${description}`);
        if (data.length !== 1) throw new Error(`Cần một ô nhập, nhận ${data.length}`);
        await page.locator(data[0].selector).fill(value);
      } else {
        await page.locator(selector).fill(value);
      }
    },
    click: async (selector, description) => {
      if (runAI) {
        const result = await stagehand!.act(`Click ${description}`);
        if (!result.data.success) throw new Error(result.data.message);
      } else {
        await page.locator(selector).click();
      }
    },
    checkpoint: async (name, content) => {
      console.log(`CHECKPOINT ${name}: ${content}`);
    },
    ...(runAI ? {
      readTotal: async () => {
        const { data } = await stagehand!.extract(
          'Read Thành tiền after coupon in VND as a number',
          z.object({ total: z.number() })
        );
        return data.total;
      }
    } : {}),
  });

  await writeFile('results/eshop-stagehand-metrics.json', JSON.stringify(await stagehand.metrics(), null, 2));
} finally {
  if (stagehand) await stagehand.close();
  await browser.close();
}
```

#### Bước 6: Đánh giá kết quả và thu thập bằng chứng
Trong quá trình thực thi kịch bản, hệ thống đối chiếu kết quả giao diện và backend, ghi nhận chính xác các lỗi nghiệp vụ tồn tại trên hệ thống kiểm thử:

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/stagehand/eshop-stagehand-save10.png" alt="EShop SAVE10 thực tế" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.5.4. EShop áp dụng SAVE10 cho đơn 6.000.000 đồng nhưng hiển thị thành tiền 60.000.000; oracle FR-09 là 5.400.000 đồng.</em>
</p>

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/stagehand/eshop-stagehand-bigbuy.png" alt="EShop BIGBUY thực tế" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.5.5. Nhánh BIGBUY hiển thị đúng 5.950.000 đồng; sau checkout, API xác nhận đơn mới ở trạng thái pending với cùng số tiền.</em>
</p>

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/stagehand/eshop-stagehand-cart-after.png" alt="Giỏ EShop sau checkout" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.5.6. Quay lại giỏ sau thông báo checkout thành công: sản phẩm vẫn còn, sai yêu cầu xóa giỏ của FR-08.</em>
</p>

---

## 2.6 Midscene

### 2.6.1 Giới thiệu

Midscene.js là công cụ mã nguồn mở đưa AI thị giác vào tự động hóa và kiểm thử giao diện web. Người kiểm thử mô tả thao tác và kết quả mong đợi bằng ngôn ngữ tự nhiên, sau đó agent quan sát màn hình để thực hiện. Công cụ hỗ trợ các bước như tìm sản phẩm, nhập biểu mẫu và kiểm tra thông báo trên trang. SDK có thể tích hợp vào Playwright hoặc Puppeteer để kết hợp thao tác AI với mã kiểm thử hiện có. Midscene Test cung cấp thêm cách tổ chức test bằng YAML, lifecycle hook và báo cáo thực thi. Với web testing, điểm đáng khảo sát là khả năng nhận diện nội dung đang hiển thị khi khó duy trì locator DOM. Người viết vẫn cần xác định dữ liệu đầu vào và điều kiện pass/fail, đặc biệt với số tiền hoặc quyền truy cập. Báo cáo dùng luồng áp dụng mã giảm giá trên repo EShop để phân tích phần việc AI hỗ trợ và các bước cần kiểm chứng chính xác.

Ý tưởng của Midscene là dùng ảnh chụp màn hình làm đầu vào chung cho việc hiểu và thao tác giao diện. Cách tiếp cận này hướng đến kiểm tra những gì người dùng nhìn thấy, kể cả nội dung không có phần tử DOM riêng như hình vẽ trên Canvas. Dự án có mã nguồn công khai, tài liệu, ví dụ và khoảng 15,4 nghìn sao GitHub tại thời điểm tra cứu. Mức quan tâm đó cho thấy cộng đồng đang theo dõi dự án; độ tin cậy trong kiểm thử phải được đánh giá trên test case cụ thể.

### 2.6.2 Nguyên lý

Midscene hướng đến việc thao tác và kiểm tra giao diện theo những gì người dùng nhìn thấy. Kịch bản truyền vào agent có thể là một mục tiêu nhiều bước hoặc một thao tác cụ thể. Với `aiAct()`, agent chụp giao diện hiện tại rồi gửi yêu cầu cùng thông tin hình ảnh đến mô hình. Mô hình phân tích trạng thái và lập kế hoạch cho bước tiếp theo. Bộ định vị xác định vị trí mục tiêu trên ảnh. Adapter của nền tảng chuyển kết quả đó thành thao tác chuột, bàn phím hoặc cảm ứng. Trên web, adapter có thể làm việc với trang Playwright hoặc Puppeteer. Sau hành động, agent quan sát lại giao diện để quyết định tiếp tục hay dừng. Các API tức thời như `aiTap()` chỉ cần tìm mục tiêu cho một hành động đã biết, nên không lập cả chuỗi bước như `aiAct()`. Nhóm insight đọc trạng thái giao diện để trích xuất dữ liệu hoặc kiểm tra điều kiện. Đầu vào mặc định của nhóm này là ảnh; một số lời gọi có thể bổ sung DOM khi cần đọc thuộc tính không hiện trên màn hình. Báo cáo thực thi lưu ảnh và thông tin tác vụ để người kiểm thử xem lại.

### 2.6.3 Kiến trúc

Kiến trúc của Midscene.js được tổ chức xoay quanh mô hình thị giác đa phương thức (Multimodal Vision), sử dụng hình ảnh giao diện làm cầu nối giữa ngôn ngữ tự nhiên và các sự kiện điều khiển trình duyệt:

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/midscene/figure-1-color.png" alt="Sơ đồ luồng tương tác của Midscene trong kiểm thử web" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.6.1. Luồng tương tác của Midscene trong bài kiểm thử web; sơ đồ tổng hợp từ tài liệu chính thức.</em>
</p>

Một assertion AI đánh giá điều kiện trên giao diện vẫn cần kết quả mong đợi rõ ràng. Ví dụ, việc nhấn đúng nút “Đặt hàng” chưa chứng minh hệ thống đã lưu đúng số tiền; bài kiểm thử cần đối chiếu thêm dữ liệu đơn hàng qua API nếu kiểm tra cả backend.

Các thành phần cấu thành kiến trúc Midscene bao gồm:
**Kịch bản kiểm thử (Test Script/Runner):** Được viết bằng TypeScript thông qua Playwright Test, Puppeteer hoặc định nghĩa luồng bằng file YAML trong Midscene Test.
**Midscene Agent Core:** Lớp nhân điều phối gồm các phân hệ: lập kế hoạch đa bước (`aiAct`), thao tác hành vi (`aiTap`, `aiInput`, `aiHover`, `aiScroll`), trích xuất thông tin UI (`aiQuery`, `aiNumber`, `aiBoolean`) và kiểm chứng trạng thái (`aiAssert`, `aiWaitFor`).
**Mô hình AI thị giác (Vision LLM):** Mô hình đa phương thức phân tích ảnh chụp màn hình của trang web, nhận diện tọa độ của phần tử mục tiêu và đưa ra chỉ dẫn hành động tiếp theo.
**Platform Adapter:** Tầng tương thích nền tảng (`PlaywrightAgent`, `PuppeteerAgent`, Chrome Extension), chuyển đổi các chỉ dẫn vị trí tọa độ thành thao tác chuột, bàn phím hoặc cảm ứng thực tế trên trình duyệt.
**Trình duyệt & Giao diện ứng dụng (AUT):** Môi trường thực thi nơi ứng dụng web hiển thị, bao gồm cả các thành phần DOM truyền thống và các nội dung vẽ trên HTML5 Canvas.

### 2.6.4 Cài đặt

Quy trình thiết lập môi trường và vận hành kịch bản kiểm thử với Midscene.js:

#### Bước 1: Chuẩn bị môi trường và thư viện
Yêu cầu Node.js >= 22.18 (khuyến nghị 24.18.0), npm >= 11.16.0 và Google Chrome.

Cài đặt package `@midscene/web` phiên bản 1.17.2, Playwright test framework và `dotenv`:

```bash
npm install @midscene/web @playwright/test dotenv
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/midscene/eshop-setup-midscene.png" alt="Môi trường demo EShop Midscene" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.6.2. Runtime, package, API và repo EShop thực tế dùng trong lần chạy; đường dẫn database là bản riêng của demo.</em>
</p>

#### Bước 2: Khởi động ứng dụng kiểm thử
Khởi chạy dịch vụ backend và frontend của ứng dụng thương mại điện tử (EShop):

```bash
cd demo
npm ci
node start-eshop.mjs
```

Địa chỉ frontend hoạt động tại `http://localhost:5173`, API backend tại `http://localhost:3000`.

#### Bước 3: Thực thi kịch bản ở chế độ xác định (Deterministic Mode)
Chạy kịch bản kiểm thử không sử dụng AI inference bằng lệnh:

```bash
RUN_AI=0 npm run midscene
```

Script thực hiện tuần tự việc tạo tài khoản, đăng nhập, đặt mua sản phẩm, nhập coupon SAVE10/BIGBUY, thanh toán checkout và xác thực dữ liệu đơn hàng. Kết quả thực thi được tổng hợp tự động vào báo cáo trực quan dạng HTML tại đường dẫn `demo/midscene_run/report/eshop-midscene.html`.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/midscene/eshop-midscene-report.png" alt="HTML report Midscene trên EShop" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.6.3. HTML report thật của demo EShop tại checkpoint SAVE10; ảnh cho thấy UI báo áp dụng mã thành công nhưng thành tiền sai.</em>
</p>

#### Bước 4: Thiết lập cấu hình và kích hoạt nhánh AI
Để kích hoạt chế độ tương tác thông qua AI thị giác, cấu hình file `.env` với các tham số tương ứng với mô hình hỗ trợ vision:

```dotenv
MIDSCENE_MODEL_BASE_URL=https://your-provider.example/v1
MIDSCENE_MODEL_API_KEY=replace-me
MIDSCENE_MODEL_NAME=replace-me
MIDSCENE_MODEL_FAMILY=replace-me
ESHOP_WEB_URL=http://localhost:5173
ESHOP_API_URL=http://localhost:3000
```

Chạy kịch bản với cờ kích hoạt AI:

```bash
RUN_AI=1 npm run midscene
```

Agent sẽ sử dụng `aiInput()` để định vị và nhập coupon, `aiTap()` để nhấp nút Áp dụng và `aiNumber()` để đọc số tiền thực tế hiển thị trên giao diện.

#### Bước 5: Đoạn mã adapter mẫu tích hợp Midscene với Playwright

```ts
import 'dotenv/config';
import { chromium } from '@playwright/test';
import { PlaywrightAgent } from '@midscene/web/playwright';
import { runEshopFlow, runAI, webUrl } from './eshop-flow';

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, locale: 'vi-VN' });
await page.goto(webUrl);

const agent = new PlaywrightAgent(page, { reportFileName: 'eshop-midscene' });

try {
  await runEshopFlow({
    name: 'midscene',
    page,
    fill: async (selector, value, description) => {
      if (runAI) await agent.aiInput(description, { value });
      else await page.locator(selector).fill(value);
    },
    click: async (selector, description) => {
      if (runAI) await agent.aiTap(description);
      else await page.locator(selector).click();
    },
    checkpoint: (name, content) => agent.recordToReport(name, { content }),
    ...(runAI ? {
      readTotal: () => agent.aiNumber('Số tiền sau giảm giá tại dòng Thành tiền, đơn vị đồng, chỉ trả số')
    } : {}),
  });
  console.log(`Midscene report: ${agent.reportFile}`);
} finally {
  await agent.destroy();
  await browser.close();
}
```

#### Bước 6: Đánh giá kết quả và các bằng chứng lỗi phát hiện
Bằng chứng đối chiếu cho thấy kịch bản đã phát hiện chính xác lỗi tính toán thành tiền sai khi áp dụng mã giảm giá SAVE10 và lỗi không xóa sản phẩm trong giỏ sau khi checkout thành công:

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/midscene/eshop-midscene-save10.png" alt="EShop SAVE10 thực tế" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.6.4. EShop áp dụng SAVE10 cho đơn 6.000.000 đồng nhưng hiển thị thành tiền 60.000.000; oracle FR-09 là 5.400.000 đồng.</em>
</p>

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/midscene/eshop-midscene-bigbuy.png" alt="EShop BIGBUY thực tế" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.6.5. Nhánh BIGBUY hiển thị đúng 5.950.000 đồng; sau checkout, API xác nhận đơn mới ở trạng thái pending với cùng số tiền.</em>
</p>

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/midscene/eshop-midscene-cart-after.png" alt="Giỏ EShop sau checkout" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.6.6. Quay lại giỏ sau thông báo checkout thành công: sản phẩm vẫn còn, sai yêu cầu xóa giỏ của FR-08.</em>
</p>

---

## 2.7 Selenium

### 2.7.1 Giới thiệu

**Selenium** là một bộ công cụ mã nguồn mở phổ biến trong lĩnh vực **kiểm thử tự động ứng dụng web (Web Automation Testing)**. Công cụ cho phép tự động hóa các thao tác trên trình duyệt như nhấp chuột, nhập dữ liệu, điều hướng và kiểm tra kết quả hiển thị. Selenium hỗ trợ nhiều ngôn ngữ lập trình như Java, Python, C# và JavaScript, đồng thời tương thích với các trình duyệt phổ biến như Chrome, Firefox và Edge. Nhờ đó, Selenium giúp giảm thiểu công việc thủ công, tiết kiệm thời gian và nâng cao hiệu quả kiểm thử phần mềm.

Selenium ra đời vào năm **2004**, được phát triển bởi **Jason Huggins tại ThoughtWorks (Mỹ)**, với tên gọi ban đầu là *JavaScriptTestRunner*, nhằm tự động hóa các tác vụ kiểm thử lặp lại trên ứng dụng web. Sau đó, công cụ được phát triển thành dự án mã nguồn mở và ngày càng phổ biến. Đến năm 2026, Selenium vẫn duy trì vị thế trong lĩnh vực kiểm thử tự động. Theo khảo sát *Stack Overflow Developer Survey 2026*, **12% trong số 10.604 người trả lời câu hỏi về công cụ kiểm thử** cho biết đã sử dụng Selenium trong năm qua, cao hơn Cypress (8,2%) nhưng thấp hơn Playwright (24,9%). Bên cạnh đó, dự án Selenium đạt hơn **34.500 stars trên GitHub** tính đến tháng 10/2026, cho thấy sự quan tâm đáng kể từ cộng đồng lập trình viên.

### 2.7.2 Nguyên lý

Đặc trưng của Selenium là **cơ chế tự động hóa dựa trên kịch bản được lập trình sẵn (Script-based Automation)**, trong đó trình tự thực hiện và điều kiện kiểm tra được xác định bởi người viết mã kiểm thử. Nhờ vậy, Selenium cho phép kiểm soát chính xác quá trình thực thi, bảo đảm khả năng tái lập và tính nhất quán của các kịch bản kiểm thử.

### 2.7.3 Kiến trúc

Selenium hoạt động dựa trên kiến trúc điều khiển trình duyệt thông qua **WebDriver**, một giao diện lập trình ứng dụng (API) tuân theo tiêu chuẩn **W3C WebDriver**. Kiến trúc hoạt động của Selenium bao gồm các thành phần chính: **Test Script, Selenium WebDriver API, Browser Driver và Web Browser**.

Khi thực thi một kịch bản kiểm thử (Test Script), các câu lệnh được viết bằng ngôn ngữ lập trình như Python, Java hoặc C# sẽ được thư viện Selenium WebDriver chuyển thành các yêu cầu theo giao thức WebDriver. Các yêu cầu này thường được truyền qua HTTP đến **Browser Driver** tương ứng, chẳng hạn như ChromeDriver đối với Chrome hoặc GeckoDriver đối với Firefox. Browser Driver đóng vai trò trung gian, tiếp nhận và chuyển các lệnh điều khiển đến trình duyệt để thực thi.

Sau khi thực hiện lệnh, trình duyệt gửi kết quả hoặc thông tin lỗi ngược lại thông qua Browser Driver và WebDriver API để kịch bản kiểm thử tiếp tục xử lý. Quá trình này diễn ra theo **cơ chế gửi lệnh – thực thi – phản hồi (Command – Execution – Response)**. Dựa trên kết quả nhận được, kịch bản kiểm thử có thể sử dụng các câu lệnh kiểm tra (assertions) để đối chiếu trạng thái thực tế với kết quả mong đợi.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/selenium/selenium_architecture.png" alt="Selenium architecture" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.7.1. Kiến trúc và nguyên lý hoạt động của Selenium.</em>
</p>

### 2.7.4 Cài đặt

#### Prerequisite: 
 
Kiểm tra **python** đã được cài đặt: 
```powershell
python --version
```

#### Cài đặt Selenium

1. Tiến hành cài đặt **Selenium** với lệnh:
```powershell
pip install -U selenium
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/selenium/selenium_installation_2.png" alt="Selenium íntstallation" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.7.2. Cài đặt thư viện Selenium trong môi trường dự án.</em>
</p>

2. Kiểm tra **Selenium** đã được cài đặt bằng lệnh:
```powershell
pip list
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/selenium/selenium_installation_3.png" alt="Selenium íntstallation check" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.7.3. Kiểm tra gói cài đặt Selenium.</em>
</p>

> Cách cài đặt Selenium là như nhau trên mọi hệ điều hành (Windows, MacOS, Linux).

#### Kiểm tra Selenium

Tạo file `selenium_test.py`:

```python
from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver = webdriver.Chrome()

driver.get("https://selenium.dev/documentation")
assert "Selenium" in driver.title

elem = driver.find_element(By.ID, "m-documentationwebdriver")
elem.click()
assert "WebDriver" in driver.title

time.sleep(10)

driver.quit()
```

Chạy thử chương trình:
```powerpowershell
python selenium_test.py
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/selenium/selenium_installation_4.png" alt="Selenium verify" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.7.4. Kết quả thực thi kịch bản kiểm thử với Selenium WebDriver.</em>
</p>

---

## 2.8 Browser Use

### 2.8.1 Giới thiệu

**Browser Use** là một công cụ mã nguồn mở trong lĩnh vực **tự động hóa trình duyệt bằng trí tuệ nhân tạo (AI-powered Browser Automation)**. Công cụ kết hợp các mô hình ngôn ngữ lớn (LLM) với khả năng điều khiển trình duyệt, cho phép thực hiện các tác vụ như nhấp chuột, nhập dữ liệu, điều hướng và trích xuất thông tin thông qua yêu cầu bằng ngôn ngữ tự nhiên. Nhờ khả năng phân tích trạng thái trang web và tự quyết định hành động, Browser Use giúp giảm sự phụ thuộc vào các kịch bản lập trình cố định, mở ra hướng tiếp cận linh hoạt cho tự động hóa và kiểm thử ứng dụng web.

Browser Use ra đời vào năm **2024**, được phát triển bởi **Magnus Müller và Gregor Žunič**, với ý tưởng kết hợp AI và công nghệ thu thập dữ liệu web để tạo ra các tác nhân có khả năng tự tương tác với trình duyệt. Dự án nhanh chóng thu hút sự quan tâm của cộng đồng và tiếp tục được phát triển dưới dạng mã nguồn mở. Tính đến tháng 10/2026, Browser Use đã đạt hơn **118.000 stars và 13.000 forks trên GitHub**, cho thấy sức hút đáng kể trong lĩnh vực tự động hóa bằng AI. Bên cạnh thư viện mã nguồn mở, Browser Use còn phát triển dịch vụ Cloud và API, hỗ trợ triển khai các AI Agent trên hạ tầng trình duyệt đám mây.

### 2.8.2 Nguyên lý

Khác với Selenium, Browser Use áp dụng **cơ chế tự động hóa dựa trên mục tiêu (Goal-driven Automation)** thay vì yêu cầu xác định trước toàn bộ trình tự thao tác. Nhờ khả năng ra quyết định linh hoạt của LLM, Browser Use có thể điều chỉnh phương án thực hiện khi trạng thái hoặc cấu trúc trang web thay đổi. Tuy nhiên, kết quả thực thi có thể không hoàn toàn nhất quán giữa các lần chạy do phụ thuộc vào quá trình suy luận của mô hình AI.

### 2.8.3 Kiến trúc

Browser Use hoạt động dựa trên kiến trúc **AI Agent kết hợp với mô hình ngôn ngữ lớn (Large Language Model – LLM)** nhằm tự động hóa quá trình điều khiển trình duyệt thông qua các yêu cầu bằng ngôn ngữ tự nhiên. Kiến trúc của Browser Use bao gồm các thành phần chính: **User Task, AI Agent, LLM, Browser Session và Browser Automation Layer**.

Khi nhận được yêu cầu từ người dùng (User Task), **AI Agent** đóng vai trò điều phối quá trình thực thi. Trước tiên, Agent thu thập trạng thái hiện tại của trình duyệt thông qua Browser Session, bao gồm thông tin cấu trúc trang web và hình ảnh giao diện khi cần thiết. Dữ liệu này được đưa vào ngữ cảnh của LLM để phân tích, xác định mục tiêu và lựa chọn hành động phù hợp.

Sau khi LLM đưa ra quyết định, AI Agent chuyển hành động được lựa chọn đến lớp tự động hóa trình duyệt (Browser Automation Layer). Lớp này thực thi các thao tác thông qua cơ chế điều khiển trình duyệt, chủ yếu dựa trên **Chrome DevTools Protocol (CDP)**. Kết quả thực thi và trạng thái trình duyệt sau hành động tiếp tục được thu thập để phục vụ bước xử lý tiếp theo.

Toàn bộ quá trình vận hành theo **vòng lặp quan sát – suy luận – hành động (Observe – Reason – Act)**, trong đó Agent liên tục cập nhật trạng thái môi trường, sử dụng LLM để xác định hành động tiếp theo và thực thi cho đến khi hoàn thành tác vụ hoặc đạt điều kiện dừng.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/browser-use/browser_use_architecture.png" alt="Browser Use architecture" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.8.1. Kiến trúc và nguyên lý hoạt động của Browser Use.</em>
</p>

### 2.8.4 Cài đặt

#### Prerequisite: 
 
Kiểm tra **python** đã được cài đặt: 
```powershell
python --version
```

#### Cài đặt Browser Use
1. Tiến hành cài đặt môi trường bằng lệnh:
```powershell
pip install uv
uv venv --python 3.12
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/browser-use/browser_use_installation_1.png" alt="Browser use installation" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.8.2. Cài đặt môi trường ảo cho Browser Use.</em>
</p>

2. Kích hoạt môi trường với lệnh:
```powershell
# Windows
.venv/Scripts/activate

# MacOS & Linux
source .venv/bin/activate
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/browser-use/browser_use_installation_2.png" alt="Browser use installation" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.8.3. Kích hoạt môi trường thực thi cho Browser Use.</em>
</p>

3. Cài đặt Browser Use:
```powershell
uv pip install browser-use
uvx browser-use install
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/browser-use/browser_use_installation_3.png" alt="Browser use installation" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.8.4. Cài đặt gói thư viện Browser Use.</em>
</p>

#### Chọn LLM để thiết lập Agent:
Tạo file `.env` và thiết lập API key cho LLM:
```powershell
# Browser Use LLM
BROWSER_USE_API_KEY=YOUR_KEY
```

> Có thể chọn LLM từ các nền tảng khác (nếu được hỗ trợ), khi ấy key của file `.env` sẽ thay đổi tương ứng.
> 
> Google: GOOGLE_API_KEY=   
> Open AI: OPENAI_API_KEY=   
> Anthropic: ANTHROPIC_API_KEY=

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/browser-use/browser_use_installation_4.png" alt="Browser use installation" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.8.5. Cấu hình API key cho Browser Use Agent.</em>
</p>

#### Chạy chương trình để kiểm tra Browser Use
Tạo file `browser_use_test.py`:

```python
from browser_use import Agent, ChatBrowserUse
from dotenv import load_dotenv
import asyncio

load_dotenv()

async def main():
    llm = ChatBrowserUse()
    task = "Find the number 1 post on Show HN"
    agent = Agent(task=task, llm=llm)
    await agent.run()

if __name__ == "__main__":
    asyncio.run(main())
```
> Với external LLM, script sẽ thay đổi, xem thêm tại [đây](https://docs.browser-use.com/open-source/quickstart)

Chạy thử chương trình:
```powerpowershell
python browser_use_test.py
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/browser-use/browser_use_installation_6.png" alt="Browser use installation" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.8.6. Kết quả thực thi kịch bản tự hành với Browser Use.</em>
</p>

> Ngoài cách sử dụng python framework, Browser Use còn có thể được cài đặt fully hosted cloud hoặc Browser Use CLI. Có thể xem thêm tại [đây](https://github.com/browser-use/browser-use#which-browser-use-do-i-need).

---

## 2.9 Katalon Studio

### 2.9.1 Giới thiệu

Katalon Studio là một nền tảng kiểm thử tự động theo hướng low-code (ít mã) và "all-in-one", cho phép kiểm thử ứng dụng Web, API, Mobile (Android/iOS) và Desktop (Windows) trên cùng một môi trường làm việc thống nhất. Công cụ được xây dựng dưới dạng một IDE hoàn chỉnh, tích hợp sẵn trình ghi thao tác (Web Recorder), kho đối tượng giao diện (Object Repository), bộ quản lý dữ liệu kiểm thử (Data Files) và hệ thống xuất báo cáo, nên người dùng không phải tự lắp ghép nhiều thư viện rời rạc như khi dùng Selenium thuần. Katalon Studio cung cấp hai chế độ soạn kịch bản song song: **Manual View** dạng bảng từ khóa (keyword-driven) dành cho tester ít kinh nghiệm lập trình và **Script View** viết bằng Groovy/Java dành cho kỹ sư cần tùy biến sâu. Ở tầng thực thi, công cụ kế thừa các framework mã nguồn mở đã được kiểm chứng là **Selenium WebDriver** cho web và **Appium** cho mobile, đồng thời tự động quản lý và cập nhật phiên bản driver của trình duyệt. Katalon hỗ trợ đầy đủ ba kỹ thuật kiểm thử tự động cốt lõi gồm **Record and Playback**, **Data-driven Testing** và **Checkpoint**, cùng với khả năng chạy song song đa trình duyệt và tích hợp CI/CD thông qua **Katalon Runtime Engine (KRE)**. Các tính năng trí tuệ nhân tạo như Self-healing locator, Smart Wait và trợ lý **Katalon AI Assistant (StudioAssist)** kết hợp giao thức MCP giúp rút ngắn đáng kể thời gian viết và bảo trì kịch bản. Katalon Studio cung cấp phiên bản Free cho cá nhân và gói Enterprise cho doanh nghiệp, đồng thời kết nối trực tiếp với nền tảng **Katalon TestOps** để quản lý và phân tích chất lượng kiểm thử tập trung. [1]

Katalon Studio khởi đầu là một dự án nội bộ vào năm 2015 của đội ngũ kỹ sư tại **KMS Technology** – công ty phần mềm có trung tâm phát triển lớn tại Việt Nam – nhằm giảm rào cản kỹ thuật khi áp dụng Selenium và Appium vào các dự án thực tế. [2] Tháng 9/2016, công cụ chính thức được phát hành miễn phí ra công chúng, nhanh chóng được cộng đồng QA quốc tế đón nhận và sau đó tách ra thành công ty Katalon, Inc. độc lập, huy động thành công vòng gọi vốn Series A trị giá 27 triệu USD vào năm 2021. [2] Tính đến năm 2026, hệ sinh thái Katalon đã phục vụ hơn một triệu chuyên gia phần mềm tại hơn 80 quốc gia, trải rộng từ các startup công nghệ đến các tập đoàn lớn. Công cụ liên tục được đánh giá cao trên Gartner Peer Insights và được ghi nhận trong các báo cáo của Gartner cho nhóm công cụ kiểm thử phần mềm tăng cường bằng AI (AI-Augmented Software Testing). [3]

### 2.9.2 Nguyên lý

Ý tưởng cốt lõi của Katalon Studio là xây dựng một **lớp trừu tượng (abstraction layer)** phía trên các framework mã nguồn mở Selenium WebDriver và Appium, nhằm tối đa hóa khả năng tái sử dụng, tối thiểu hóa công sức thiết lập và bảo trì, đồng thời hạ thấp rào cản lập trình cho đội ngũ kiểm thử. Thay vì buộc kỹ sư phải tự dựng khung dự án (test runner, assertion, page object, reporting) từ đầu như khi dùng Selenium thuần, Katalon cung cấp sẵn cấu trúc dự án chuẩn hóa và bộ thư viện từ khóa tích hợp (built-in keywords) đóng gói trọn vẹn các thao tác phổ biến như mở trình duyệt, click, nhập liệu, gọi API hay kiểm tra kết quả. Nguyên lý trọng tâm thứ hai là **tách biệt bốn lớp độc lập của một bài kiểm thử**: logic kịch bản (Test Case), đối tượng giao diện (Test Object trong Object Repository), dữ liệu kiểm thử (Data Files) và cấu hình môi trường (Execution Profile). Nhờ sự phân tách này, khi giao diện thay đổi người dùng chỉ cần cập nhật locator ở một nơi duy nhất trong Object Repository, còn khi đổi bộ dữ liệu hoặc chuyển môi trường (Dev/Staging/Prod) thì không phải chỉnh sửa mã kịch bản. Katalon vận hành theo mô hình **kiểm thử hướng từ khóa (Keyword-driven Testing)**: mỗi bước kiểm thử là một từ khóa đi kèm đối tượng và tham số, có thể soạn trực quan dạng bảng ở Manual View hoặc viết mã Groovy ở Script View, trong đó hai chế độ luôn tự động đồng bộ hai chiều. Khi thực thi, toàn bộ test case được biên dịch thành mã Groovy chạy trên máy ảo Java (JVM), ánh xạ từng từ khóa thành các lời gọi chuẩn tới Selenium WebDriver, Appium hoặc HTTP Client tương ứng. Bên cạnh đó, cơ chế **Smart Wait** tự động theo dõi trạng thái DOM và chờ các yêu cầu AJAX/JavaScript hoàn tất trước khi tương tác, giúp giảm thiểu hiện tượng flaky test thường gặp ở Selenium truyền thống. Khi một bộ định vị mặc định bị gãy do thay đổi HTML, cơ chế **Self-healing** sẽ tự động thử lần lượt các phương thức định vị dự phòng (XPath tương đối, thuộc tính, CSS selector, hình ảnh) để bài test tiếp tục chạy và đề xuất cập nhật locator mới cho người dùng phê duyệt. [4] Mọi kết quả thực thi, log từng bước, ảnh chụp màn hình và video đều được thu thập tự động để xuất báo cáo hoặc đẩy lên Katalon TestOps. Như vậy, điểm khác biệt lớn nhất của Katalon Studio so với Selenium, Playwright hay Cypress không nằm ở giao thức điều khiển trình duyệt cấp thấp mà nằm ở triết lý đóng gói trọn vẹn toàn bộ vòng đời kiểm thử vào một IDE thống nhất.

### 2.9.3 Kiến trúc

Kiến trúc của Katalon Studio được tổ chức thành các tầng xếp chồng, trong đó mỗi tầng đảm nhận một vai trò chuyên biệt và che giấu độ phức tạp kỹ thuật của tầng bên dưới:

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/katalon/katalon_architecture.png" alt="Kiến trúc tổng quan của Katalon Studio" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.9.1. Sơ đồ kiến trúc phân tầng của Katalon Studio.</em>
</p>

Các thành phần trong kiến trúc thực hiện các chức năng sau:

1. **Tầng giao diện IDE (Eclipse RCP)**: Môi trường làm việc được xây dựng trên nền tảng Eclipse Rich Client Platform, bao gồm *Web Recorder & Object Spy* (ghi nhận thao tác người dùng và bắt thuộc tính phần tử giao diện), *Manual View* (soạn bước kiểm thử dạng bảng từ khóa không cần viết code), *Script View* (soạn thảo mã Groovy/Java chuyên sâu) và *Katalon AI Assistant (StudioAssist & MCP)* (trợ lý AI sinh mã, giải thích kịch bản và kết nối ngữ cảnh dự án).
2. **Tầng tài nguyên dự án (Project Artifacts)**:
   *Test Cases*: đơn vị kịch bản chứa trình tự các bước kiểm thử và điểm kiểm tra.
   *Object Repository*: kho lưu trữ tập trung các Test Object kèm đa dạng chiến lược định vị (XPath, CSS, Attributes, Image).
   *Data Files*: quản lý nguồn dữ liệu kiểm thử từ Excel, CSV, Database (JDBC) hoặc Internal Data phục vụ Data-driven Testing.
   *Test Suites / Test Suite Collections*: gom nhóm test case, thiết lập ánh xạ biến dữ liệu (Data Binding) và cấu hình chạy tuần tự hoặc song song đa trình duyệt.
   *Custom Keywords*: cho phép kỹ sư định nghĩa các hàm Groovy dùng chung để mở rộng bộ từ khóa gốc.
   *Execution Profiles*: quản lý các tập biến toàn cục (`GlobalVariable`) theo từng môi trường chạy.
3. **Tầng thực thi (Groovy Engine trên JVM)**: Biên dịch và điều phối kịch bản trên JVM; cung cấp các gói từ khóa *WebUI*, *Mobile*, *WS* (Web Service) và *Windows*, kết hợp cùng *Smart Wait*, *Self-healing* và *Test Listeners & Hooks* (chạy logic khởi tạo/dọn dẹp trước và sau mỗi bài test).
4. **Tầng Driver điều khiển (Core Automation Drivers)**: Tầng giao tiếp trực tiếp với nền tảng thực thi gồm *Selenium WebDriver* (ChromeDriver, GeckoDriver, EdgeDriver, SafariDriver), *Appium* (UiAutomator2, XCUITest), *HTTP Client* (REST/SOAP) và *WinAppDriver*.
5. **Ứng dụng cần kiểm thử (AUT)**: Trình duyệt Web, thiết bị di động thật hoặc trình giả lập (Emulator/Simulator), máy chủ Backend API và ứng dụng Windows Desktop.
6. **Báo cáo & CI/CD**: Xuất báo cáo định dạng HTML, PDF, CSV, JUnit XML kèm log từng bước, screenshot và video; đồng bộ dữ liệu lên *Katalon TestOps*; thực thi dòng lệnh không giao diện qua *Katalon Runtime Engine (KRE)* trên Jenkins, GitHub Actions, GitLab CI hoặc Azure DevOps.

Quy trình hoạt động tổng quan khi thực thi một bài kiểm thử:
1. Kỹ sư ghi thao tác qua Web Recorder hoặc thiết kế kịch bản trong Manual/Script View; các phần tử UI được trích xuất và lưu tập trung vào Object Repository.
2. Các Test Case được đưa vào Test Suite, liên kết với Data File (nếu kiểm thử hướng dữ liệu), chọn Execution Profile và trình duyệt đích.
3. Groovy Engine biên dịch kịch bản trên JVM, nạp biến môi trường từ Profile và từng dòng dữ liệu từ Data File.
4. Tầng thực thi gọi tuần tự từng Keyword; mỗi Keyword chuyển đổi thành lệnh điều khiển Selenium WebDriver, Appium hoặc HTTP Client gửi xuống AUT, đồng thời kích hoạt Smart Wait và Self-healing khi cần.
5. Các lệnh xác minh (`WebUI.verify...`, Checkpoint) đối chiếu trạng thái thực tế với kỳ vọng, ghi nhận log chi tiết và chụp ảnh màn hình khi phát sinh lỗi.
6. Kết thúc phiên chạy, hệ thống tổng hợp báo cáo HTML/PDF/JUnit và đồng bộ kết quả lên Katalon TestOps (hoặc trả mã thoát cho pipeline CI/CD thông qua KRE).

### 2.9.4 Cài đặt

Quy trình cài đặt, kích hoạt và xác minh hoạt động của Katalon Studio được thực hiện tuần tự qua các bước sau: [8]

#### Bước 1: Kiểm tra yêu cầu hệ thống

<p align="center" style="text-align: center;"><em>Bảng 2.1. Yêu cầu cấu hình phần cứng và phần mềm của Katalon Studio.</em></p>

| Thành phần | Yêu cầu cấu hình |
| :--- | :--- |
| **Hệ điều hành** | Windows 10/11 (64-bit), macOS (Sonoma/Sequoia trở lên) hoặc Linux (Ubuntu 22.04/24.04 LTS có môi trường desktop) |
| **CPU & RAM** | CPU tối thiểu 4 nhân; RAM tối thiểu 4–8 GB (khuyến nghị 16 GB khi chạy song song hoặc kèm giả lập Mobile) |
| **Dung lượng ổ cứng** | Tối thiểu 2 GB trống cho bộ cài đặt (khuyến nghị SSD để tăng tốc khởi động IDE và ghi báo cáo) |
| **Môi trường Java** | Không cần cài rời bên ngoài vì gói Katalon Studio đã đóng gói sẵn JRE tương thích |
| **Kết nối mạng** | Có kết nối Internet để đăng nhập kích hoạt bản quyền và tải WebDriver tương ứng trình duyệt |

#### Bước 2: Tạo tài khoản và tải bộ cài đặt Katalon Studio

Truy cập cổng tải xuống chính thức tại [https://katalon.com/download](https://katalon.com/download) và đăng ký một tài khoản Katalon miễn phí bằng email.
Lựa chọn phiên bản **Katalon Studio** phù hợp với hệ điều hành đang sử dụng (`.zip` / `.exe` cho Windows, `.dmg` cho macOS, hoặc `.tar.gz` cho Linux).

#### Bước 3: Giải nén và khởi chạy ứng dụng

**Trên Windows / Linux**: Giải nén tệp tải về vào thư mục có đường dẫn không chứa dấu tiếng Việt hoặc ký tự đặc biệt (ví dụ `D:\Tools\Katalon_Studio`), sau đó khởi chạy từ Terminal/PowerShell:

  ```powershell
  cd D:\Tools\Katalon_Studio
  .\katalon.exe
  ```

**Trên macOS**: Mở tệp `.dmg`, kéo biểu tượng **Katalon Studio** vào thư mục **Applications** và nhấp đúp để mở ứng dụng.

#### Bước 4: Đăng nhập và kích hoạt bản quyền (Activate License)

Ở lần khởi chạy đầu tiên, hộp thoại kích hoạt bản quyền sẽ xuất hiện. Nhấn chọn **Log in from Browser** để xác thực bằng tài khoản Katalon trên trình duyệt (hoặc cấu hình *License server* / *Offline license* đối với mạng doanh nghiệp nội bộ).

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/katalon/katalon_login_activate.png" alt="Hộp thoại đăng nhập và kích hoạt bản quyền Katalon Studio" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.9.2. Hộp thoại đăng nhập và kích hoạt giấy phép Katalon Studio.</em>
</p>

#### Bước 5: Khởi tạo dự án kiểm thử Web đầu tiên

Trên thanh menu chính, chọn **File → New → Project**.
Điền các thông tin cấu hình trong hộp thoại **New Project**:
  **Name**: Đặt tên dự án (ví dụ `DemoKatalon` hoặc `Testing is fun`).
  **Type**: Chọn **Web** (hoặc **Generic** nếu muốn kết hợp đa nền tảng).
  **Project**: Chọn **Blank** để tạo dự án trống hoặc chọn **Sample Web UI Tests Project** để nạp sẵn ví dụ mẫu.
  **Location**: Chọn đường dẫn lưu trữ dự án trên máy rồi nhấn **OK**.
Katalon Studio sẽ tự động khởi tạo cây thư mục chuẩn gồm `Test Cases`, `Object Repository`, `Test Suites`, `Data Files`, `Keywords`, `Profiles` và `Reports`.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/katalon/katalon_new_project.png" alt="Giao diện hộp thoại khởi tạo dự án mới trong Katalon Studio" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.9.3. Cấu hình khởi tạo dự án Web UI Testing mới trong Katalon Studio.</em>
</p>

#### Bước 6: Cập nhật WebDriver và tạo kịch bản kiểm thử xác minh

Để đồng bộ phiên bản driver với trình duyệt cài trên máy, chọn **Tools → Update WebDrivers → Chrome** (các phiên bản Katalon mới cũng hỗ trợ tự động tải driver khi bắt đầu chạy test).
Người dùng có thể ghi nhanh thao tác bằng cách nhấn nút **Web Recorder** trên thanh công cụ, nhập URL kiểm thử và bấm **Record** → **Save Script**:

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/katalon/katalon_web_recorder.png" alt="Hộp thoại Web Recorder ghi nhận thao tác trên trình duyệt" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.9.4. Công cụ Web Recorder ghi nhận thao tác trên trình duyệt trong Katalon.</em>
</p>

Hoặc tạo Test Case mới bằng chuột phải vào **Test Cases → New → Test Case**, kiểm tra giao diện bảng từ khóa ở tab **Manual** hoặc chuyển sang tab **Script** để nhập mã Groovy kiểm thử trang mẫu CURA Healthcare:

  ```groovy
  import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

  WebUI.openBrowser('')
  WebUI.navigateToUrl('https://katalon-demo-cura.herokuapp.com/')
  WebUI.verifyTextPresent('CURA Healthcare Service', false)
  WebUI.closeBrowser()
  ```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/katalon/katalon_test_case_editor.png" alt="Giao diện soạn thảo Test Case ở chế độ Manual View và tab chuyển đổi Script" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.9.5. Trình soạn thảo Test Case (Manual View và Script View) trong Katalon.</em>
</p>

#### Bước 7: Thực thi bài kiểm thử và kiểm tra trạng thái hoàn tất

Chọn trình duyệt mục tiêu (**Chrome**) tại nút mũi tên cạnh biểu tượng **Run** trên thanh công cụ để bắt đầu chạy.
Katalon tự động mở trình duyệt điều khiển trang mục tiêu; khi khung **Job Progress** và **Log Viewer** ghi nhận trạng thái **Passed**, quá trình cài đặt và cấu hình Katalon Studio đã thành công trọn vẹn.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/katalon/katalon_run_test.png" alt="Katalon Studio thực thi kịch bản trên Chrome và trả về kết quả Passed" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.9.6. Katalon Studio thực thi kiểm thử tự động trên Chrome.</em>
</p>

#### Bước 8 (Tùy chọn): Sinh lệnh thực thi Console Mode cho Katalon Runtime Engine (CI/CD)

Khi cần đưa bộ kiểm thử lên máy chủ CI/CD chạy không giao diện (headless/console), mở công cụ **Build CMD** trên thanh công cụ để mở hộp thoại **Generate Command for Console Mode**, chọn Test Suite, trình duyệt, Profile và điền API Key để sinh câu lệnh chuẩn cho `katalonc`:

```bash
katalonc -noSplash -runMode=console -projectPath="D:\KatalonProjects\DemoKatalon\DemoKatalon.prj" -retry=0 -testSuitePath="Test Suites/TS-healthcare-tests" -browserType="Chrome" -executionProfile="default" -apiKey="<KATALON_API_KEY>"
```

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/katalon/katalon_kre_cmd.png" alt="Hộp thoại Generate Command for Console Mode trong Katalon Studio" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.9.7. Công cụ Command Builder sinh lệnh thực thi KRE trong Katalon.</em>
</p>

---

## 2.10 mabl

### 2.10.1 Giới thiệu

mabl là một nền tảng kiểm thử tự động low-code, được xây dựng theo hướng "AI-native" và vận hành hoàn toàn dưới dạng dịch vụ đám mây (SaaS). Công cụ cho phép tạo và vận hành kiểm thử End-to-End cho ứng dụng Web, Mobile, API, đồng thời tích hợp sẵn kiểm thử trợ năng (Accessibility) và đo lường hiệu năng ngay trên cùng một nền tảng. Thay vì viết mã kịch bản từ đầu, người dùng tạo bài test bằng cách thao tác trực tiếp trên ứng dụng thông qua **mabl Trainer** trong **mabl Desktop App**; mỗi thao tác được ghi lại thành một bước low-code trực quan và khi cần vẫn có thể chèn đoạn mã JavaScript tùy biến. Các bài test sau đó được thực thi song song trên hạ tầng đám mây của mabl, giúp nhóm phát triển không phải tự cài đặt và bảo trì trình duyệt, Selenium Grid hay máy chủ chạy test. Điểm nổi bật cốt lõi của mabl là cơ chế **Adaptive Auto-healing**: khi giao diện thay đổi, nền tảng tự động đối chiếu đa thuộc tính để nhận diện lại phần tử và cập nhật bài test mà không cần sửa tay. Ngoài kết quả Pass/Fail, mỗi lần chạy còn tự động thu thập dữ liệu chẩn đoán phong phú như ảnh chụp màn hình, DOM snapshot, thay đổi giao diện (Visual Diff), thời gian tải trang, lỗi JavaScript và liên kết hỏng. mabl tích hợp chặt chẽ với các hệ thống CI/CD (GitHub Actions, Jenkins, GitLab, Azure DevOps), công cụ quản lý công việc (Jira), kênh liên lạc (Slack, Microsoft Teams), giao thức MCP và cung cấp **mabl CLI** để chạy test cục bộ. Đây là giải pháp thương mại hướng tới các đội ngũ Agile/DevOps chuyên nghiệp và cung cấp gói dùng thử miễn phí (Free Trial) cho người mới bắt đầu. [1]

mabl được thành lập vào năm 2017 tại Boston (Mỹ) bởi **Izzy Azeri** và **Dan Belcher** – hai nhà sáng lập trước đó đã xây dựng Stackdriver, nền tảng giám sát hạ tầng đám mây được Google mua lại vào năm 2014. [2] Ý tưởng ra đời của mabl xuất phát từ thực tế rằng quy trình kiểm thử truyền thống dựa trên mã nguồn cứng thường xuyên trở thành nút thắt cổ chai trước tốc độ phát hành liên tục của DevOps và CI/CD. Vì vậy, ngay từ đầu mabl đã định vị là nền tảng "intelligent test automation" ứng dụng học máy và AI tạo sinh (GenAI) để giảm tối đa gánh nặng bảo trì kịch bản, cho phép cả QA, lập trình viên và nhân sự nghiệp vụ cùng tham gia đảm bảo chất lượng. Đến năm 2026, mabl đã trở thành một trong những nền tảng dẫn đầu thị trường kiểm thử low-code tích hợp AI (Agentic Testing) cho doanh nghiệp, thường xuyên được đặt lên bàn cân so sánh trực tiếp cùng testRigor và Katalon. [3]

### 2.10.2 Nguyên lý

Triết lý thiết kế của mabl là "kiểm thử thông minh thống nhất cho DevOps": tối đa hóa tốc độ khởi tạo kịch bản và tối thiểu hóa chi phí bảo trì để hoạt động đảm bảo chất lượng theo kịp nhịp độ phát hành liên tục của các nhóm Agile. Khác với các framework buộc kỹ sư phải tự dựng và vận hành hạ tầng như Selenium hay Playwright, mabl được thiết kế theo mô hình **cloud-native (SaaS)**, trong đó toàn bộ việc lưu trữ kịch bản, điều phối máy ảo, thực thi song song đa trình duyệt và phân tích kết quả đều do nền tảng đám mây đảm nhận. Kịch bản kiểm thử trong mabl không viết bằng các tệp mã nguồn tĩnh mà được "huấn luyện" (*train*): người dùng tương tác trực tiếp với ứng dụng trong cửa sổ trình duyệt cô lập của mabl Trainer, mỗi hành động được chuyển hóa thành một bước low-code có thể đóng gói thành **Flow** tái sử dụng và tham số hóa dữ liệu qua **DataTable**. Nguyên lý đột phá nhất của mabl nằm ở cách định danh phần tử giao diện: thay vì chỉ bám vào một chuỗi XPath hoặc CSS Selector duy nhất, mabl thu thập đồng thời hàng chục thuộc tính ngữ cảnh của phần tử (văn bản hiển thị, `id`, `class`, `aria-label`, tọa độ tương đối, thẻ cha/con và lịch sử tương tác). Khi thực thi trên đám mây, động cơ tìm kiếm phần tử chấm điểm độ tương đồng đa chiều với trạng thái DOM thực tế; nếu lập trình viên đổi tên class hay dịch chuyển vị trí nút bấm nhưng phần tử vẫn đạt ngưỡng tin cậy và vượt qua bước kiểm tra (assertion) đi kèm, mabl sẽ tự động chữa lành (**Adaptive Auto-healing**) và cập nhật hồ sơ phần tử cho các lần chạy kế tiếp. [4] Song song với kiểm tra chức năng, mỗi phiên chạy trên mabl Cloud đều tự động ghi nhận dữ liệu chẩn đoán toàn diện gồm ảnh chụp màn hình từng bước, DOM snapshot, tệp HAR mạng, lỗi JavaScript console, thời gian tải ứng dụng và vi phạm trợ năng WCAG. Các mô hình học máy đối chiếu luồng dữ liệu này với đường cơ sở lịch sử (*historical baseline*) để chủ động cảnh báo sai lệch giao diện (Visual Change Detection) hoặc suy giảm hiệu năng bất thường. Ở lớp tác nhân thông minh, mabl kết hợp AI tạo sinh (GenAI) để chuyển đặc tả ngôn ngữ tự nhiên thành khung kịch bản, đánh giá các điều kiện kiểm tra ngữ nghĩa phức tạp (*GenAI Assertions*) và tự động tóm tắt nguyên nhân lỗi thực thi. Cuối cùng, mabl gắn chặt kiểm thử vào vòng lặp phát triển thông qua cơ chế chạy cục bộ tức thì qua `mabl CLI` và kích hoạt tự động trên đám mây theo sự kiện triển khai (*Deployment Events*) từ hệ thống CI/CD.

### 2.10.3 Kiến trúc

Kiến trúc của mabl xoay quanh nền tảng đám mây trung tâm, kết nối liền mạch giữa môi trường tạo kiểm thử ở máy người dùng, ứng dụng mục tiêu và hệ sinh thái DevOps:

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/mabl/mabl_architecture.png" alt="Kiến trúc Cloud-native và AI-native của nền tảng mabl" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.10.1. Sơ đồ kiến trúc tổng quan và luồng tương tác của mabl.</em>
</p>

Các thành phần trong kiến trúc thực hiện các chức năng sau:

1. **Tầng Tạo & Chạy cục bộ (Client / Authoring Layer)**:
   *mabl Desktop App*: ứng dụng đa nền tảng (Windows, macOS, Linux) dùng để quản lý kịch bản, chạy kiểm thử cục bộ và mở phiên ghi thao tác.
   *mabl Trainer*: trình ghi tương tác chạy trên cửa sổ trình duyệt sạch (stateless), tự động thu thập thuộc tính đa chiều của phần tử và chuyển thao tác thành bước kiểm thử.
   *Steps + Flows + JS Snippets*: hệ thống bước kiểm thử low-code (click, nhập liệu, điều kiện, vòng lặp), khối *Flows* dùng chung giữa nhiều bài test và đoạn mã JavaScript tùy chỉnh.
   *GenAI Test Creation & GenAI Assertions*: công cụ AI sinh kịch bản từ mô tả yêu cầu và xác minh nội dung động/hình ảnh bằng câu lệnh ngôn ngữ tự nhiên.
   *mabl CLI*: giao diện dòng lệnh cho phép lập trình viên kích hoạt chạy test headless ngay trên máy cá nhân hoặc trong script CI.
2. **mabl Cloud (Nền tảng SaaS trung tâm)**:
   *Workspace Management*: quản lý tập trung *Applications*, *Environments* (Dev/Staging/Prod), *Tests & Flows*, *Plans* (kế hoạch điều phối lịch chạy và trình duyệt) cùng *DataTables & Credentials* được mã hóa an toàn.
   *Orchestrator & Scheduler*: bộ điều phối tiếp nhận yêu cầu từ lịch định kỳ, người dùng hoặc CI/CD để cấp phát tài nguyên thực thi.
   *Cloud Execution Engine*: cụm môi trường đám mây tự mở rộng quy mô, chạy song song kịch bản trên Chrome, Firefox, Edge, Safari (WebKit), thiết bị di động ảo và API.
   *Adaptive Auto-healing & AI Engine*: động cơ học máy chấm điểm tương đồng phần tử, tự sửa bước kiểm thử có kiểm soát qua assertion và vận hành các tác nhân GenAI.
   *Results, Diagnostics & AI Insights*: kho lưu trữ và phân tích biến động giao diện, chỉ số hiệu năng tải trang, kiểm tra trợ năng WCAG, tệp HAR/DOM và bản tóm tắt lỗi bằng AI.
3. **Ứng dụng cần kiểm thử (AUT)**: Bao gồm Web Application, Mobile Application (Android/iOS) và REST/GraphQL API; đối với các môi trường staging nằm sau tường lửa nội bộ, **mabl Link Tunnel** thiết lập đường hầm mã hóa an toàn từ mạng doanh nghiệp lên mabl Cloud.
4. **Kích hoạt thực thi & Tích hợp hệ sinh thái DevOps**: Hỗ trợ chạy theo lịch (*Scheduled Plans*), kích hoạt theo sự kiện triển khai (*Deployment Events*), tích hợp sẵn vào GitHub Actions, Jenkins, GitLab, Azure DevOps, đồng bộ lỗi hai chiều với Jira/Slack/Teams và mở truy vấn cho các AI Agent bên ngoài qua máy chủ **mabl MCP**.

Quy trình hoạt động tổng quan khi thực thi một bài kiểm thử:
1. Người kiểm thử khởi tạo bài test bằng mô tả GenAI hoặc mở mabl Trainer trong Desktop App để thao tác trên ứng dụng; Trainer ghi lại trình tự bước, assertion và bộ thuộc tính đa chiều của từng phần tử.
2. Kịch bản được lưu đồng bộ lên Workspace trên mabl Cloud, gắn với Application, Environment, DataTable và đưa vào Plan kiểm thử.
3. Phiên chạy được kích hoạt thủ công, theo lịch định kỳ hoặc tự động khi pipeline CI/CD phát tín hiệu Deployment Event.
4. Orchestrator phân phối các bài test trong Plan tới Cloud Execution Engine để chạy song song trên các trình duyệt/thiết bị được cấu hình (đi qua mabl Link nếu AUT nằm ở mạng nội bộ).
5. Tại mỗi bước tương tác, Adaptive Auto-healing & AI Engine đối chiếu phần tử thực tế; nếu UI thay đổi nhưng vượt qua kiểm định assertion, hệ thống tự động thích ứng và ghi nhận lịch sử auto-heal.
6. Toàn bộ bằng chứng (screenshot, DOM, HAR, console log, chỉ số tốc độ, WCAG) được chuyển về Results & Insights; AI tự động phân tích nguyên nhân nếu có lỗi và đẩy thông báo tức thời về CI/CD, Slack hoặc Jira.

### 2.10.4 Cài đặt

Quy trình thiết lập môi trường làm việc với mabl (bao gồm cả giao diện mabl Desktop App và công cụ dòng lệnh `mabl CLI`) được thực hiện như sau: [7]

#### Bước 1: Đăng ký tài khoản và khởi tạo Workspace trên mabl Cloud

Truy cập trang đăng ký dùng thử chính thức tại [https://www.mabl.com/trial-registration](https://www.mabl.com/trial-registration), điền email công việc (hoặc đăng nhập nhanh qua Google/Microsoft SSO).
Ngay sau khi kích hoạt tài khoản, hệ thống tự động cấp phát một **Workspace** trên đám mây – nơi quản lý tập trung toàn bộ ứng dụng, môi trường, kịch bản, kế hoạch chạy và bảng chỉ số chất lượng.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/mabl/mabl_workspace_dashboard.png" alt="Giao diện tổng quan Workspace của mabl sau khi khởi tạo tài khoản" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.10.2. Giao diện trang chủ Workspace trên nền tảng mabl.</em>
</p>

#### Bước 2: Tải và cài đặt mabl Desktop App

Tại giao diện Workspace (hoặc truy cập `https://app.mabl.com/download`), tải bộ cài đặt **mabl Desktop App** tương ứng với hệ điều hành đang sử dụng (Windows 10/11, macOS Intel/Apple Silicon, hoặc Linux).
Tiến hành cài đặt:
  **Windows**: Chạy tệp cài đặt `.exe` và hoàn tất trình hướng dẫn thiết lập.
  **macOS**: Mở tệp `.dmg` và kéo biểu tượng **mabl** vào thư mục **Applications**.
Khởi động **mabl Desktop App** và đăng nhập vào Workspace vừa tạo ở Bước 1.

#### Bước 3: Khai báo Application và Environment cần kiểm thử

Trong menu bên trái của mabl Desktop App, chọn **Configuration → Applications → New application**.
Đặt tên cho ứng dụng (ví dụ `Demo Web App`), tạo **Environment** (ví dụ `Staging` hoặc `Dev`) và khai báo đường dẫn Base URL của trang web mục tiêu (chẳng hạn `https://katalon-demo-cura.herokuapp.com/`).

#### Bước 4: Khởi tạo bài kiểm thử đầu tiên bằng GenAI hoặc mabl Trainer

Nhấn nút **New test → Browser test** ở thanh điều hướng bên trái.
Tại màn hình khởi tạo, người dùng có thể nhập trực tiếp mô tả kịch bản bằng ngôn ngữ tự nhiên vào khung **What should we test today?** rồi nhấn **Start planning** để AI dựng khung kịch bản, hoặc nhấn **Create manually instead** để mở trực tiếp cửa sổ trình duyệt cô lập cùng thanh công cụ **mabl Trainer**, thao tác click/nhập liệu, thêm Assertion và bấm **Save**:

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/mabl/mabl_genai_test_creation.png" alt="Màn hình khởi tạo bài kiểm thử mới bằng mô tả GenAI hoặc tạo thủ công qua mabl Trainer" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.10.3. Tạo mới Browser Test bằng GenAI hoặc mabl Trainer.</em>
</p>

#### Bước 5: Thực thi bài kiểm thử và theo dõi kết quả trên Results

Mở bài kiểm thử vừa lưu và nhấn **Run test**, lựa chọn **Local run** (chạy nhanh ngay trên trình duyệt máy cá nhân để kiểm chứng tức thì) hoặc **Cloud run** (chạy song song trên hạ tầng trình duyệt đám mây của mabl kèm thu thập đầy đủ chẩn đoán).
Chuyển sang mục **Results** để theo dõi trạng thái thực thi thời gian thực (*Running* / *Passed* / *Failed*), xem ảnh chụp màn hình từng bước, log mạng và báo cáo phân tích lỗi.

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/mabl/mabl_cloud_parallel_runs.png" alt="Trang Results theo dõi các phiên chạy kiểm thử song song trên trình duyệt của mabl" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 2.10.4. Theo dõi trạng thái thực thi song song trên mabl Cloud.</em>
</p>

#### Bước 6: Cài đặt và chạy kiểm thử qua mabl CLI

Công cụ dòng lệnh `mabl CLI` cho phép lập trình viên quản lý Workspace và chạy kiểm thử headless trực tiếp từ Terminal (yêu cầu máy đã cài đặt **Node.js bản LTS**): [7]

Kiểm tra phiên bản Node.js và cài đặt toàn cục gói `@mablhq/mabl-cli`:

  ```bash
  node -v
  npm install -g @mablhq/mabl-cli
  mabl --version
  ```

Đăng nhập xác thực phiên làm việc với tài khoản mabl qua trình duyệt và kiểm tra thông tin tài khoản:

  ```bash
  mabl auth login
  mabl auth info
  ```

Liệt kê danh sách bài test trong Workspace và kích hoạt chạy thử một bài test ở chế độ headless ngay từ dòng lệnh:

  ```bash
  mabl tests list
  mabl tests run --id <TEST_ID> --headless
  ```

#### Bước 7 (Tùy chọn): Tích hợp tự động vào pipeline CI/CD

Khi cấu hình trên máy chủ CI/CD (GitHub Actions, GitLab CI, Jenkins), sử dụng API Key loại *CI/CD Integration* (khởi tạo trong mục **Settings → APIs**) để kích hoạt sự kiện triển khai và đợi kết quả kiểm thử:

```bash
mabl auth activate-key <MABL_CICD_API_KEY>
mabl deployments create --application-id <APPLICATION_ID> --environment-id <ENVIRONMENT_ID> --await-completion
```

> Bên cạnh `mabl CLI`, mabl cũng cung cấp sẵn Action/Plugin chính thức trên GitHub Marketplace, Jenkins, GitLab và Azure DevOps để nhúng bước kiểm thử tự động vào pipeline chỉ bằng vài dòng khai báo YAML.

# 3. So sánh

Phần 3 này tập trung về việc so sánh, phân tích, đưa ra kết luận sau quá trình tìm hiểu 10 tool ở phần 2. Phần này sẽ tập trung đưa ra sự giống nhau, khác nhau, tổng hợp để làm nổi bật lên tính ứng dụng các công cụ. Các nội dung được so sánh như so sánh chức năng để xem khả năng hỗ trợ và sự phát triển ở trong thời đại mà AI đã được ứng dụng, so sánh các thành phần được kiểm thử để cho thấy được sự linh hoạt, so sánh khả năng tạo báo cáo để hỗ trợ quản lý và kiểm soát,...

## 3.1 So sánh các chức năng chính

- **Cypress**
  - kết hợp kiểm thử E2E trên trình duyệt, Component Testing và kiểm thử HTTP API.
  - Tự chờ, thử lại truy vấn và assertion để đồng bộ với giao diện động; `cy.intercept()` theo dõi hoặc giả lập request/response, kể cả nhánh lỗi.
  - Command Log, screenshot, video và chức năng AI hỗ trợ viết hoặc giải thích test.
  - Điểm mạnh riêng là kiểm thử component, giao diện, API và network trong cùng hệ sinh thái web.

Sơ đồ dưới đây nối từng chức năng kiểm thử với phần ứng dụng cần kiểm thử:

```mermaid
flowchart LR
    F["Chức năng kiểm thử"] --> UI["Giao diện / E2E"]
    UI --> DOM["DOM, biểu mẫu, điều hướng, session"]
    F --> CT["Component Testing"]
    CT --> CMP["Component cô lập, props, state"]
    F --> API["API / network"]
    API --> REQ["Endpoint, request/response, mock"]
    F --> A11Y["Accessibility"]
    A11Y --> SEM["Ngữ nghĩa, focus, thao tác bàn phím"]
    F --> VIS["Kiểm thử trực quan"]
    VIS --> VIEW["Ảnh chụp, bố cục, sai khác hiển thị"]
```

- **Puppeteer**
  - cũng tự động hóa luồng UI và E2E, nhưng được cung cấp như một thư viện điều khiển trình duyệt ở mức thấp hơn.
  - API dựa trên CDP hoặc WebDriver BiDi cho phép điều khiển Chrome/Firefox, quản lý các phiên browser độc lập, theo dõi và chặn request, đồng thời quan sát console, lỗi trang và trace.
  - Puppeteer không đóng gói sẵn test runner, bộ kiểm thử API độc lập hay dashboard.
  - dự án thường ghép nó với runner và thư viện assertion bên ngoài.
  - Khả năng kiểm thử Chrome Extension là một phạm vi bổ sung đáng chú ý.

```mermaid
flowchart LR
    P["Puppeteer API"] --> PROTO["CDP / WebDriver BiDi"]
    PROTO --> B["Chrome / Firefox"]
    P --> EXT["Có thể kiểm thử Chrome Extension"]
    P -. "ghép bên ngoài" .-> RUN["Runner, assertion, dashboard"]
```

- **Playwright**
  - giữ các thao tác UI, E2E, assertion và network interception quen thuộc, đồng thời đóng gói test runner, cô lập browser context, tự chờ và công cụ tạo mã từ thao tác.
  - APIRequestContext hỗ trợ kiểm thử endpoint riêng hoặc chuẩn bị dữ liệu trước E2E.
  - Component Testing cũng được hỗ trợ.
  - Khả năng chạy Chromium, Firefox và WebKit qua một API làm Playwright trở thành framework web có phạm vi tích hợp rộng trong nhóm công cụ dựa trên mã.
  - Các tiện ích AI có thể kết hợp ở bước sinh mã hoặc phân tích trace, nhưng không thay thế việc kiểm tra assertion.

```mermaid
flowchart LR
    PW["Playwright"] --> RUN["Runner tích hợp"]
    PW --> CT["Component + API testing"]
    PW --> BROWSERS["Chromium / Firefox / WebKit"]
    PW --> CTX["Browser context cô lập"]
```

- **testRigor**
  - bao phủ các luồng E2E, dữ liệu kiểm thử và API, nhưng khác biệt ở cách tạo kịch bản: người kiểm thử mô tả thao tác bằng tiếng Anh thông thường thay vì viết selector và lệnh lập trình.
  - Computer Vision, OCR, định vị theo chữ/vị trí, tự chờ và self-healing giúp AI tương tác với giao diện đã render.
  - Nền tảng còn hỗ trợ Mobile Web và ứng dụng native/hybrid iOS, Android, cùng các luồng như OTP, kiểm tra tệp tải về và chạy test song song trên cloud.
  - Đây là hướng tiếp cận ít mã nhất trong nhóm.
  - việc hoàn thành thao tác vẫn cần assertion nghiệp vụ để xác nhận kết quả đúng.

```mermaid
flowchart LR
    TR["testRigor"] --> CLOUD["Cloud, chạy song song"]
    T["Mô tả bằng tiếng Anh"] --> V["Computer Vision + OCR"]
    V --> TARGET["Web / Mobile / Native app"]
    TARGET --> ASSERT["Assertion nghiệp vụ xác nhận kết quả"]
```

- **Stagehand**
  - là SDK điều khiển browser có lớp AI, không phải bộ test no-code hoàn chỉnh.
  - observe() đề xuất hành động và selector, act() thực hiện chỉ dẫn tự nhiên, còn extract() đọc dữ liệu theo schema.
  - người viết có thể xem xét lựa chọn của AI rồi tiếp tục bằng locator và assertion xác định.
  - Cách kết hợp này hữu ích khi giao diện đổi nhưng nhãn hoặc ý nghĩa của phần tử còn giữ nguyên.
  - Stagehand cần chương trình kiểm thử và runner bên ngoài để tổ chức test, tạo assertion, kiểm tra API hoặc kết luận PASS/FAIL.

```mermaid
flowchart LR
    S["Stagehand SDK"] --> OBS["observe: đề xuất selector / hành động"]
    OBS --> REVIEW["Người viết xem xét"]
    REVIEW --> ACT["act: thực hiện"]
    S --> EXT["extract: dữ liệu theo schema"]
    S -. "runner / assertion ngoài" .-> TEST["Kết luận PASS / FAIL"]
```

- **Midscene**
  - tập trung hơn vào việc nhìn giao diện: agent phân tích ảnh chụp màn hình để thao tác, truy vấn và kiểm tra điều kiện bằng ngôn ngữ tự nhiên.
  - Cách này hữu ích với Canvas, biểu tượng hoặc nội dung không có locator DOM thuận tiện.
  - aiAssert có thể đánh giá trạng thái nhìn thấy được.
  - Giống Stagehand, Midscene cần oracle rõ ràng cho số liệu nghiệp vụ và dữ liệu backend.
  - assertion thị giác không tự chứng minh rằng dữ liệu đã được lưu đúng.
  - Runner hoặc host framework vẫn đảm nhiệm phần tổ chức test và kiểm tra chính xác.

```mermaid
flowchart LR
    M["Ảnh chụp giao diện"] --> AGENT["Midscene agent thị giác"]
    AGENT --> ACT["Thao tác / truy vấn bằng ngôn ngữ tự nhiên"]
    AGENT --> ASSERT["aiAssert: trạng thái nhìn thấy"]
    ASSERT --> VISUAL["Kết quả quan sát được"]
    ORACLE["Oracle nghiệp vụ / backend"] -. "xác minh riêng" .-> FINAL["Kết quả nghiệp vụ"]
```

- **Selenium**
  - cung cấp nền tảng điều khiển browser theo chuẩn W3C WebDriver, với nhiều ngôn ngữ và trình duyệt.
  - Selenium WebDriver phù hợp với kịch bản UI/E2E có trình tự và điều kiện kiểm tra được lập trình trước.
  - Selenium IDE bổ sung ghi/phát lại thao tác, còn Selenium Grid hỗ trợ phân tán phiên chạy.
  - So với các nền tảng all-in-one, Selenium để nhóm tự chọn test runner, assertion, API client và công cụ báo cáo.
  - bản thân WebDriver không phải bộ kiểm thử API hay component.

```mermaid
flowchart LR
    CLIENT["Bindings đa ngôn ngữ"] --> WD["W3C WebDriver"]
    IDE["Selenium IDE: ghi / phát lại"] --> WD
    WD --> B["Trình duyệt tương thích"]
    GRID["Selenium Grid: phân tán phiên chạy"] --> B
    TEAM["Runner / assertion / reporter do nhóm chọn"] -.-> WD
```

- **Browser Use**
  - biến mô tả mục tiêu thành tác vụ cho AI Agent: agent quan sát trạng thái trang qua DOM và hình ảnh, chọn hành động rồi xem kết quả để quyết định bước tiếp theo.
  - Điều này giảm việc phải xác định trước toàn bộ chuỗi thao tác và phù hợp cho kiểm thử khám phá hoặc luồng khó mô tả bằng selector cố định.
  - Tuy nhiên, cùng một mục tiêu có thể dẫn đến cách thực hiện khác nhau.
  - cần assertion độc lập để kết quả agent không bị nhầm với việc ứng dụng đã đạt yêu cầu.

```mermaid
flowchart LR
    GOAL["Mục tiêu tự nhiên"] --> OBS["Agent quan sát DOM + ảnh"]
    OBS --> PLAN["Chọn hành động"]
    PLAN --> ACT["Thao tác browser"]
    ACT --> OBS
    ACT --> VERIFY["Assertion độc lập"]
    VERIFY -. "xác nhận yêu cầu" .-> RESULT["Đạt / chưa đạt"]
```

- **Katalon Studio**
  - đóng gói nhiều bước vốn phải ghép riêng ở các công cụ mã nguồn mở: Web Recorder, Object Repository, Manual View, Script View, Data Files và báo cáo.
  - Nền tảng hỗ trợ Web, REST/SOAP API, mobile Android/iOS và ứng dụng Windows.
  - người dùng có thể bắt đầu bằng keyword rồi mở rộng bằng Groovy/Java.
  - Smart Wait, self-healing, chạy song song, tích hợp CI/CD và trợ lý AI làm Katalon phù hợp với nhóm QA cần một IDE thống nhất, nhất là khi phải kiểm thử nhiều loại ứng dụng.

```mermaid
flowchart LR
    IDE["Katalon Studio IDE"] --> AUTHOR["Recorder / Manual / Script"]
    AUTHOR --> TARGETS["Web / API / Mobile / Windows"]
    IDE --> DATA["Object Repository + Data Files"]
    IDE --> REPORT["Execution log + báo cáo"]
```

- **mabl**
  - có cách tạo test bằng thao tác ghi nhận trên mabl Trainer hoặc bằng mô tả GenAI, rồi lưu Flow và DataTable để tái sử dụng.
  - Khác với một thư viện chạy trên máy của nhóm, mabl điều phối phần lớn execution, chạy song song và lưu chẩn đoán trên cloud.
  - Adaptive Auto-healing, GenAI Assertions, kiểm thử Web/Mobile/API, trợ năng WCAG và đo hiệu năng tạo thành một quy trình tập trung.
  - Năng lực AI và vận hành tích hợp rộng, đổi lại nhóm cần chấp nhận mô hình SaaS và chi phí thuê bao.

```mermaid
flowchart LR
    CREATE["Trainer / GenAI"] --> REUSE["Flow + DataTable"]
    REUSE --> CLOUD["Cloud execution song song"]
    CLOUD --> HEAL["Auto-healing + GenAI Assertions"]
    CLOUD --> OBS["Chẩn đoán tập trung"]
```

<p align="center" style="text-align: center;"><em>Bảng 3.1. So sánh các nhóm chức năng chính của 10 công cụ kiểm thử.</em></p>

| Công cụ | E2E web | Component | API | Dữ liệu | Tạo test / ghi thao tác | Network / mock | AI tích hợp |
|---|---|---|---|---|---|---|---|
| Cypress | ✓ | **Tốt nhất** | ✓ | ✓ |  AI gợi ý, vẫn cần review mã | **Tốt nhất** | ✓ |
| Puppeteer | ✓ | — |  qua HTTP client ngoài |  qua mã/runner | — | ✓ | — |
| Playwright | **Tốt nhất** | ✓ | ✓ | ✓ | ✓ Codegen | **Tốt nhất** |  Codegen/AI ngoài |
| testRigor | ✓ | — | ✓ | ✓ | **Tốt nhất: Plain English** |  mock API | **Tốt nhất: AI thị giác** |
| Stagehand | ✓ |  cần host component |  HTTP ngoài |  cần runner |  prompt trong SDK | — | ✓ |
| Midscene | ✓ |  cần host component |  HTTP ngoài |  cần runner |  prompt trong SDK | — | ✓ |
| Selenium | ✓ | — |  thư viện ngoài |  test runner | ✓ Selenium IDE | — | — |
| Browser Use | ✓ | — |  custom tool |  mã điều phối | ✓ mục tiêu bằng ngôn ngữ tự nhiên | — | ✓ |
| Katalon Studio | ✓ | — | **Tốt nhất: REST/SOAP** | **Tốt nhất** | ✓ Recorder + Manual View | — | ✓ |
| mabl | ✓ | — | ✓ | ✓ | ✓ Trainer + GenAI |  có chẩn đoán HAR | ✓ |

**Chú giải:**  có sẵn hoặc được tích hợp trong hệ sinh thái;  cần giới hạn, mã bổ sung hoặc công cụ/runner khác; — không phải chức năng được báo cáo là có sẵn trong lõi. “Network/mock” chỉ việc kiểm soát request/response, không đồng nghĩa với kiểm thử API độc lập. Nhãn Tốt nhất áp dụng riêng cho tiêu chí ghi trong ô.

## 3.2 So sánh số lượng và khả năng kiểm thử các thành phần

- **Cypress**
  - bao phủ trực tiếp DOM, form, điều hướng, session, component mount trong browser, HTTP API và request/response của ứng dụng.
  - Component có thể được mount riêng với props hoặc dữ liệu giả; API và network có lệnh riêng.
  - Accessibility có thể kiểm tra qua plugin hoặc dịch vụ Cypress; scan tự động vẫn cần đánh giá thủ công bổ sung.

Sơ đồ phân cấp các lớp này giúp thấy rõ mỗi loại kiểm thử nhắm vào thành phần nào:

```mermaid
flowchart LR
    APP["Ứng dụng web"] --> FRONT["Frontend"]
    FRONT --> COMP["Component cô lập"]
    COMP --> PROPS["Props, state, dữ liệu giả"]
    FRONT --> PAGE["Trang đang chạy"]
    PAGE --> UI["DOM, form, điều hướng, session"]
    APP --> SERVICE["API / dịch vụ"]
    SERVICE --> HTTP["Endpoint, request, response"]
    PAGE --> ACCESS["Accessibility"]
    ACCESS --> SEM["Ngữ nghĩa, focus, thao tác bàn phím"]
```

- **Puppeteer**
  - bao phủ DOM, form, điều hướng, frame, Shadow DOM, browser state, network và extension.
  - Có thể đọc accessibility tree và thu trace phục vụ chẩn đoán, nhưng đó không phải bộ quét WCAG hoặc bài đo tải hoàn chỉnh.
  - Component cần được render trong một host như Storybook.
  - kiểm thử API và assertion thường do thư viện bên ngoài đảm nhiệm.

- **Playwright**
  - kiểm tra các phần tử DOM, iframe, Shadow DOM, tab, popup, storage, network/API và component được mount riêng.
  - Các lớp này có thể dùng chung runner và browser context cô lập.
  - Mobile emulation phục vụ kiểm tra giao diện web ở viewport hoặc chế độ cảm ứng, không tương đương với kiểm thử ứng dụng native.
  - Accessibility thường được mở rộng bằng thư viện chuyên dụng.
  - ảnh chụp và trace hỗ trợ kiểm tra giao diện.

- **testRigor**
  - bao phủ luồng web trên trình duyệt desktop, Mobile Web và ứng dụng native/hybrid iOS/Android.
  - báo cáo còn mô tả kiểm tra API, dữ liệu, tệp và xác thực OTP/2FA.
  - Computer Vision/OCR quan sát nội dung đã render, nên có thể kiểm thử theo văn bản và vị trí mà không cần truy cập selector DOM.
  - Đây là kiểm thử thành phần đang chạy trong ứng dụng, không phải mount component UI độc lập như Cypress hoặc Playwright.

- **Stagehand**
  - thao tác form, menu, modal, danh sách, bảng, trạng thái và nội dung browser qua locator hoặc AI.
  - Có thể kiểm thử component đã được render trong host như Storybook, nhưng host mới chịu trách nhiệm mount, cấp props và mock dependency.
  - API/backend cần HTTP client và assertion riêng.
  - hình ảnh hoặc thành công của một thao tác không xác nhận được dữ liệu nghiệp vụ phía máy chủ.

- **Midscene**
  - phù hợp với các nội dung hiển thị như biểu mẫu thay bố cục, bảng, toast, icon và Canvas.
  - Nó có thể tương tác với component đã render trên host, nhưng không tự mount component.
  - API và dữ liệu backend phải được kiểm tra bằng công cụ khác.
  - Với tổng tiền, quyền truy cập hoặc trạng thái đơn hàng, cần đối chiếu dữ liệu có cấu trúc thay vì chỉ dựa vào kết luận thị giác.

- **Selenium**
  - tập trung vào WebElement, DOM, form, điều hướng, cửa sổ và browser state trên trình duyệt.
  - Nó kiểm tra được kết quả backend thông qua giao diện, nhưng để kiểm tra endpoint hoặc dữ liệu cơ sở dữ liệu cần ghép HTTP client hay thư viện khác.
  - Selenium không cung cấp cơ chế mount component.
  - các bước trợ năng, visual regression và báo cáo cũng thường phụ thuộc công cụ bên ngoài.

- **Browser Use**
  - kiểm thử thao tác và luồng UI bằng cách kết hợp trạng thái DOM với hình ảnh rồi để Agent lựa chọn hành động.
  - Đây là phạm vi browser web, hữu ích cho exploratory testing và các luồng nhiều bước.
  - Tài liệu khảo sát không mô tả bộ test API, component mount hay native mobile riêng.
  - lời gọi API chỉ có thể được bổ sung qua custom tool.
  - Nhận diện bằng hình ảnh cũng không thay thế kiểm tra WCAG.

- **Katalon Studio**
  - có phạm vi thành phần rộng gồm Web UI, REST/SOAP, Android/iOS, ứng dụng Windows, dữ liệu tệp và cơ sở dữ liệu.
  - Điểm mạnh là có thể nối thao tác UI với kiểm tra service hoặc dữ liệu trong cùng bộ test.
  - điểm khác biệt rõ nhất là phạm vi mobile và desktop native.
  - Katalon không hướng đến mount component giao diện độc lập như Cypress hoặc Playwright.

- **mabl**
  - hỗ trợ Web UI, Mobile Web, ứng dụng mobile Android/iOS, REST/GraphQL API, visual layout, trợ năng WCAG và telemetry hiệu năng phía client.
  - Nhờ có dữ liệu DOM, HAR và ảnh theo từng bước, nó có thể nối hành trình người dùng với chẩn đoán trợ năng hoặc tốc độ tải.
  - mabl không phải công cụ mount component riêng lẻ và ứng dụng desktop của mabl dùng để quản lý test, không phải target Windows Desktop.

<p align="center" style="text-align: center;"><em>Bảng 3.2. So sánh khả năng kiểm thử các thành phần và loại ứng dụng.</em></p>

| Công cụ | UI / E2E | Component độc lập | API / backend | Mobile / desktop native | Visual, a11y, hiệu năng |
|---|---|---|---|---|---|
| Cypress | ✓ | **Tốt nhất** | ✓ | Web responsive; không native |  WCAG qua axe/Cloud |
| Puppeteer | ✓ | — |  HTTP ngoài | Browser web |  Accessibility tree/trace; không phải WCAG scan |
| Playwright | **Tốt nhất** | ✓ | ✓ | Web, có mobile emulation |  Visual snapshot; a11y qua thư viện |
| testRigor | ✓ | — | ✓ | Native/hybrid iOS/Android; desktop web | ✓ Computer Vision/OCR |
| Stagehand | ✓ |  cần host |  HTTP ngoài | Browser web |  ảnh/extract; không phải WCAG |
| Midscene | ✓ |  cần host |  HTTP ngoài | Browser web | **Tốt nhất: Canvas/visual** |
| Selenium | ✓ | — |  thư viện ngoài | Browser web |  qua công cụ bổ sung |
| Browser Use | ✓ | — |  custom tool | Browser web |  Agent quan sát ảnh; không phải WCAG |
| Katalon Studio | ✓ | — | ✓ REST/SOAP | Android/iOS và Windows app |  Visual qua TestCloud/TestOps |
| mabl | ✓ | — | ✓ REST/GraphQL | Android/iOS; không phải desktop app | **Tốt nhất: WCAG, visual và hiệu năng** |

## 3.3 So sánh khả năng hỗ trợ báo cáo

- **Cypress**
  - Command Log, DOM snapshot, screenshot và video giúp lần theo từng bước.
  - Reporter xuất kết quả cho terminal hoặc CI; Cypress Cloud bổ sung lịch sử run, phân tích lỗi/flaky test và Test Replay.
  - Kết hợp debug cục bộ với quản lý kết quả tập trung; một số chức năng cloud phụ thuộc gói dịch vụ.

Các loại bằng chứng có thể nhóm theo câu hỏi cần trả lời khi xem lại lần chạy:

```mermaid
flowchart LR
    E["Bằng chứng kiểm thử"] --> STEP["Theo dõi từng bước"]
    STEP --> LOG["Command Log, DOM snapshot"]
    E --> VIS["Quan sát giao diện"]
    VIS --> SHOT["Screenshot, video"]
    E --> RUN["Kết quả lần chạy"]
    RUN --> REPORT["Reporter, lịch sử run"]
    E --> DIAG["Chẩn đoán lỗi"]
    DIAG --> FLAKY["Phân tích flaky test, Test Replay"]
```

- **Puppeteer**
  - thu được screenshot, console, lỗi trang, request/response và trace, nhưng lõi không có HTML reporter, dashboard hoặc lịch sử run hoàn chỉnh.
  - Test runner như Jest, Mocha hoặc Node test runner phải tổ chức PASS/FAIL và xuất báo cáo.
  - Nhóm có nhiều quyền chọn cấu trúc, nhưng phải tự ghép artifact với test case.

- **Playwright**
  - có HTML Reporter cùng các định dạng List, Dot, JSON và JUnit XML.
  - ảnh, video và trạng thái flaky có thể gắn với test run.
  - Trace Viewer liên kết các hành động với DOM snapshot, network, console và stack trace.
  - Đây là lựa chọn có báo cáo và chẩn đoán tích hợp sâu nhất trong nhóm framework mã nguồn mở được khảo sát.

- **testRigor**
  - đặt reporting trên cloud: dashboard theo dõi trạng thái chạy, execution log, ảnh từng bước có đánh dấu vị trí tương tác, video và báo cáo PDF.
  - Kết quả có thể nối với Jira, Slack hoặc Teams và phân quyền cho nhóm QA.
  - Giao diện này thuận lợi cho việc đọc kết quả mà không cần mở mã hoặc cấu hình reporter riêng.

- **Stagehand**
  - ghi structured log, screenshot, metadata và metrics về lượt gọi mô hình.
  - Nếu chạy qua Browserbase, dashboard có thể xem phiên trực tiếp hoặc phát lại phiên cloud.
  - Tuy nhiên, runner bên ngoài vẫn phải xác định assertion và trạng thái PASS/FAIL.
  - replay cho biết thao tác đã diễn ra ra sao chứ không chứng minh nghiệp vụ đúng.

- **Midscene**
  - tự tạo HTML report gồm tác vụ và ảnh, hỗ trợ checkpoint, hợp nhất nhiều report và xuất dữ liệu JSON/Markdown.
  - Checkpoint giúp xem lại trạng thái trước/sau khi thao tác, đặc biệt khi mục tiêu nằm trên Canvas hoặc giao diện khó định vị.
  - Kết quả vẫn cần đọc cùng assertion và report của runner để phân biệt lỗi giao diện với sai lệch nghiệp vụ.

- **Selenium**
  - cung cấp trạng thái thực thi, exception, log và khả năng chụp ảnh khi lỗi.
  - Để có bảng Pass/Fail, thời gian chạy hoặc lịch sử, nhóm chọn pytest-html, JUnit/Allure hay reporter tương ứng với test runner.
  - Chất lượng báo cáo vì thế phụ thuộc vào bộ công cụ bao quanh Selenium.

- **Browser Use**
  - lưu Agent History với các hành động, trang đã truy cập, ảnh, lỗi và thời gian thực thi.
  - Dữ liệu này hữu ích để xem agent đã chọn đường đi nào trong một tác vụ.
  - Để biến kết quả thành báo cáo hồi quy đáng tin cậy, cần thêm test runner, assertion rõ ràng và cơ chế tổng hợp test case.

- **Katalon Studio**
  - có Log Viewer theo dạng cây hoặc bảng, hiển thị Pass/Fail, thời gian từng bước, log và bằng chứng.
  - Có thể xuất HTML, PDF, CSV hoặc JUnit XML kèm screenshot/video.
  - TestOps gom lịch sử từ các thành viên và pipeline để xem xu hướng ổn định, độ bao phủ và lỗi liên quan.
  - Báo cáo tích hợp sẵn giúp giảm phần phải tự lắp ghép.

- **mabl**
  - tập trung vào quality observability: dashboard theo dõi tỷ lệ Pass/Fail và độ bao phủ, còn mỗi bước có thể lưu ảnh và visual diff, DOM snapshot, HAR, console, tốc độ tải và dữ liệu WCAG.
  - AI hỗ trợ tóm tắt nguyên nhân lỗi và liên kết kết quả với quy trình DevOps.
  - Trong nhóm này, mabl có phạm vi chẩn đoán cloud rộng nhất.
  - Playwright nổi bật ở trace kỹ thuật, còn Katalon ở khả năng xuất nhiều định dạng cục bộ.

<p align="center" style="text-align: center;"><em>Bảng 3.3. So sánh khả năng hỗ trợ báo cáo và thu thập bằng chứng.</em></p>

| Công cụ | Báo cáo và bằng chứng | Nhận xét |
|---|---|---|
| Cypress | Command Log, DOM snapshot, screenshot/video, reporter, Cloud history và Test Replay | Mạnh từ debug cục bộ đến phân tích CI; tính năng nâng cao gắn với Cloud |
| Puppeteer | Screenshot, console, page error, network, trace | Artifact phong phú; runner ngoài tạo báo cáo và lịch sử |
| Playwright | HTML/List/JSON/JUnit, screenshot/video, Trace Viewer | **Tốt nhất cho trace kỹ thuật tích hợp trong framework mã nguồn mở** |
| testRigor | Cloud dashboard, log từng bước, ảnh highlight, video, PDF, tích hợp nhóm | **Tốt nhất cho báo cáo thị giác dễ đọc với nhóm ít viết mã** |
| Stagehand | Structured log, screenshot, metadata, metrics, Browserbase replay | Cần runner/assertion ngoài để đưa ra PASS/FAIL |
| Midscene | HTML report, ảnh, checkpoint, JSON/Markdown | Mạnh khi cần xem lại đường đi và trạng thái giao diện bằng ảnh |
| Selenium | Log, exception, screenshot; reporter từ pytest/JUnit/Allure | Phụ thuộc test runner và công cụ báo cáo ghép thêm |
| Browser Use | Agent History, hành động, ảnh, lỗi và thời gian | Tốt cho xem lại từng tác vụ; cần runner để quản lý hồi quy |
| Katalon Studio | Log Viewer, HTML/PDF/CSV/JUnit XML, screenshot/video, TestOps | **Tốt nhất về định dạng xuất và quản lý báo cáo tích hợp trong IDE** |
| mabl | Dashboard, screenshot/diff, DOM, HAR, console, hiệu năng, WCAG, AI insights | **Tốt nhất về độ rộng dữ liệu quan sát và phân tích trên cloud** |

## 3.4 So sánh các tiêu chí khác

- **Cypress**
  - cần Node.js và quy trình dự án JavaScript/TypeScript ở mức vừa phải; tài liệu và cộng đồng của hệ sinh thái khá rộng.
  - Cypress App miễn phí/mã nguồn mở; Cypress Cloud và điều phối nâng cao có thể phát sinh chi phí.
  - AI hỗ trợ tạo lệnh, hiểu ý định test và tóm tắt lỗi; mã sinh ra cần được review.

Có thể nhìn các tiêu chí chọn Cypress qua ba nhánh: môi trường phát triển, mô hình vận hành và mức hỗ trợ AI:

```mermaid
flowchart LR
    C["Tiêu chí đánh giá Cypress"] --> DEV["Môi trường phát triển"]
    DEV --> JS["Node.js, JavaScript / TypeScript"]
    C --> COST["Vận hành và chi phí"]
    COST --> APP["Cypress App miễn phí, mã nguồn mở"]
    COST --> CLOUD["Cloud / điều phối nâng cao có thể tính phí"]
    C --> AI["Hỗ trợ AI"]
    AI --> REVIEW["Sinh lệnh, giải thích, tóm tắt lỗi; cần review"]
```

- **Puppeteer**
  - cài nhanh qua npm và có tài liệu API rõ, nhưng nhóm phải tự chọn runner, assertion và reporter.
  - Công cụ tập trung vào JavaScript/TypeScript, chạy trên các môi trường desktop phổ biến cùng Chrome/Firefox.
  - Lõi Apache-2.0 không thu phí bản quyền.
  - hạ tầng CI và công cụ bổ sung vẫn có chi phí.
  - AI không có sẵn trong lõi.

- **Playwright**
  - có lệnh khởi tạo dự án, test runner, Codegen và tiện ích VS Code nên giảm công dựng ban đầu.
  - TypeScript/JavaScript là lựa chọn phổ biến, đồng thời có binding Python, Java và C#.
  - Có thể chạy trên Windows, macOS và Linux với Chromium, Firefox hoặc WebKit.
  - lõi mã nguồn mở Apache-2.0.
  - Codegen và phân tích trace hỗ trợ việc viết/debug, còn GenAI thường đến từ tích hợp bên ngoài.

- **testRigor**
  - có rào cản thiết lập máy thấp vì suite và execution nằm trên SaaS.
  - người viết dùng tiếng Anh tự nhiên thay cho ngôn ngữ lập trình.
  - Đổi lại, tổ chức phụ thuộc nền tảng cloud và mô hình bản quyền thương mại.
  - tài liệu khảo sát không đưa giá gói để so sánh định lượng.
  - AI, thị giác máy tính, OCR và self-healing là thành phần cốt lõi của sản phẩm.

- **Stagehand**
  - cần kiến thức lập trình để cấu hình SDK, browser và mô hình.
  - tài liệu theo phiên bản và cookbook hỗ trợ học API.
  - Báo cáo khảo sát nêu TypeScript, Python và Go, chạy với Chrome cục bộ hoặc phiên Browserbase.
  - SDK mã nguồn mở MIT không đồng nghĩa với miễn phí cho mọi lượt chạy: mô hình và dịch vụ browser cloud có thể phát sinh phí.
  - AI tập trung ở các thao tác observe, act và extract.

- **Midscene**
  - là SDK nên người dùng cần tích hợp với browser/runner và cấu hình mô hình thay vì chỉ đăng nhập rồi tạo suite.
  - Báo cáo sử dụng JavaScript/TypeScript và YAML để mô tả test.
  - môi trường phụ thuộc runtime cùng browser được tích hợp.
  - Mã nguồn mở giảm phí bản quyền, nhưng lượt gọi mô hình có thể tính phí.
  - Trọng tâm AI là hiểu ảnh, lập kế hoạch hành động và assertion thị giác.

- **Selenium**
  - có thư viện và tài liệu lâu đời, cài thư viện cơ bản không phức tạp.
  - để có quy trình hoàn chỉnh cần chọn thêm browser driver, runner, assertion và reporting phù hợp.
  - Nó hỗ trợ nhiều ngôn ngữ như Java, Python, C# và JavaScript, trên Windows, macOS, Linux cùng các trình duyệt WebDriver tương thích.
  - Selenium mã nguồn mở.
  - chi phí chủ yếu nằm ở hạ tầng Grid, tích hợp và công duy trì.
  - AI không có sẵn trong WebDriver.

- **Browser Use**
  - cần môi trường Python, browser và cấu hình mô hình/API tương ứng.
  - người dùng có thể nêu mục tiêu bằng ngôn ngữ tự nhiên nhưng vẫn cần mã để tổ chức và xác minh bộ test.
  - Thư viện có thể chạy trên Windows, macOS hoặc Linux, đồng thời có lựa chọn dịch vụ browser cloud.
  - Phần framework mã nguồn mở không loại bỏ chi phí suy luận LLM hoặc cloud.
  - AI là cơ chế điều khiển chính, kéo theo yêu cầu xem xét tính ổn định và dữ liệu gửi ra dịch vụ.

- **Katalon Studio**
  - gom IDE, driver, Web Recorder và quản lý dữ liệu trong một gói nên người mới có thể bắt đầu bằng Manual View.
  - khi cần mở rộng có thể dùng Groovy/Java.
  - Tài liệu, Katalon Academy và cộng đồng hỗ trợ quá trình học.
  - Mô hình freemium có bản Free cho nhu cầu cơ bản, trong khi Enterprise và Katalon Runtime Engine có bản quyền trả phí.
  - AI hỗ trợ viết/giải thích test và self-healing, nhưng một số khả năng phụ thuộc gói hoặc cấu hình dịch vụ.

- **mabl**
  - giảm phần cài đặt hạ tầng bằng Desktop App, CLI và cloud execution.
  - người dùng tạo test bằng Trainer hoặc GenAI, chỉ bổ sung JavaScript khi cần logic riêng.
  - Ứng dụng quản lý chạy trên Windows, macOS và Linux, còn các browser/mobile execution được điều phối trên cloud.
  - Đây là dịch vụ SaaS thương mại.
  - cần tính đến thuê bao và mức phụ thuộc nền tảng.
  - AI-native bao gồm sinh test, assertion ngữ nghĩa, self-healing và phân tích lỗi.

<p align="center" style="text-align: center;"><em>Bảng 3.4. So sánh thiết lập, ngôn ngữ, môi trường, chi phí và mức độ tích hợp AI.</em></p>

| Công cụ | Thiết lập, tài liệu và hệ sinh thái | Ngôn ngữ / cách viết | Môi trường chính | Mô hình chi phí theo tài liệu | AI |
|---|---|---|---|---|---|
| Cypress | npm/Node; mức vừa; tài liệu và cộng đồng rộng | JavaScript, TypeScript | Windows/macOS/Linux; browser local hoặc CI | App miễn phí/mã nguồn mở; Cloud có gói thương mại | Hỗ trợ sinh lệnh, tóm tắt và phân tích |
| Puppeteer | npm dễ bắt đầu; runner và reporter tự chọn | JavaScript, TypeScript | Windows/macOS/Linux; Chrome, Firefox | Mã nguồn mở Apache-2.0; hạ tầng ngoài | Không có AI native |
| Playwright | CLI khởi tạo, runner và VS Code; tài liệu phong phú | TypeScript/JavaScript, Python, Java, C# | Windows/macOS/Linux; Chromium, Firefox, WebKit | Mã nguồn mở Apache-2.0 | Codegen; GenAI qua tích hợp ngoài |
| testRigor | Suite cloud; ít cài đặt máy; tài liệu và hỗ trợ hãng | Tiếng Anh tự nhiên | Cloud; desktop/mobile web và native mobile | SaaS thương mại; không nêu giá cụ thể | CV/OCR, self-healing, sinh test |
| Stagehand | SDK và cấu hình browser/model; tài liệu theo phiên bản | TypeScript, Python, Go | Chrome cục bộ hoặc Browserbase | SDK MIT; model/cloud có thể tính phí | observe, act, extract |
| Midscene | SDK, browser và model; tài liệu/examples dự án | JavaScript/TypeScript, YAML | Runtime và browser tích hợp | Mã nguồn mở; lượt gọi model có thể tính phí | Agent thị giác, aiAssert |
| Selenium | Cần ghép runner/report; hệ sinh thái trưởng thành | Java, Python, C#, JavaScript và hơn | Windows/macOS/Linux; browser qua WebDriver | Mã nguồn mở; Grid/hạ tầng ngoài | Không có AI native |
| Browser Use | Python, browser và cấu hình LLM; hệ sinh thái đang phát triển | Python và mục tiêu ngôn ngữ tự nhiên | Windows/macOS/Linux; local hoặc cloud browser | Framework mã nguồn mở; LLM/cloud có thể tính phí | AI Agent là lõi |
| Katalon Studio | IDE all-in-one, Academy và cộng đồng hỗ trợ | Manual/keyword, Groovy, Java | Web, Android/iOS, Windows desktop | Freemium; Enterprise/KRE trả phí | StudioAssist, self-healing, MCP |
| mabl | SaaS và Trainer; ít tự quản lý hạ tầng, hỗ trợ hãng | Low-code, có JavaScript tùy biến | Desktop App Windows/macOS/Linux; execution cloud | Thuê bao SaaS thương mại | GenAI, self-healing, insights |

Chi phí trong bảng là mô hình tổng quát được ghi nhận trong các báo cáo, không phải báo giá hiện hành; giá dịch vụ cloud, license và API có thể thay đổi theo gói sử dụng. Các công cụ mã nguồn mở vẫn cần tính công bảo trì và hạ tầng, còn công cụ cloud giảm phần vận hành nội bộ nhưng tăng mức phụ thuộc nhà cung cấp.

# 4. Các quy trình kiểm thử
## 4.1 End-to-End Testing (E2E)

**Pipeline chung:**

- **Bước 1:** Xác định hành trình người dùng và kết quả cần đạt.
- **Bước 2:** Chuẩn bị môi trường, dữ liệu và trạng thái ban đầu.
- **Bước 3:** Mở ứng dụng trong trình duyệt.
- **Bước 4:** Thực hiện các thao tác qua giao diện.
- **Bước 5:** Kiểm tra kết quả hiển thị cùng những tác động nghiệp vụ cần thiết.
- **Bước 6:** Lưu bằng chứng, rồi dọn dữ liệu thử nghiệm.

```mermaid
flowchart LR
    A["Kịch bản và tiêu chí đạt"] --> B["Chuẩn bị môi trường, dữ liệu"]
    B --> C["Mở ứng dụng trong browser"]
    C --> D["Thực hiện hành động người dùng"]
    D --> E["Kiểm tra UI và kết quả nghiệp vụ"]
    E --> F["Lưu log, ảnh, báo cáo"]
    F --> G["Dọn dữ liệu thử nghiệm"]
```

**Cypress.**

**Mục tiêu:** kiểm tra một luồng người dùng hoàn chỉnh qua UI và các tầng tích hợp của hệ thống.
**Ví dụ:** đăng nhập bằng tài khoản hợp lệ và xác minh trang Dashboard xuất hiện.

Cypress đi theo pipeline chung từ mở ứng dụng đến thao tác, assertion và lưu bằng chứng; điểm riêng là lệnh chạy gắn chặt với browser và Command Log. Cách này gần Playwright ở kiểm thử E2E có kiểm soát, còn Puppeteer thiên về API điều khiển browser mức thấp hơn.

```mermaid
flowchart LR
    A["Spec + dữ liệu"] --> B["cy.visit() mở ứng dụng"]
    B --> C["Query, click, nhập liệu"]
    C --> D["Frontend gửi request"]
    D --> E["Backend trả response"]
    E --> F["DOM / URL cập nhật"]
    F --> G["Retry assertion"]
    G --> H["PASS/FAIL + Command Log, screenshot, video"]
```

*Cypress tương tác trực tiếp với browser và ghi lại Command Log.*

**Puppeteer.**

**Mục tiêu:** kiểm tra một hành trình hoàn chỉnh từ browser đến backend và dịch vụ tích hợp.
**Ví dụ:** đăng nhập, truy cập Dashboard và xác minh URL, UI cùng request liên quan.

Puppeteer cũng mở ứng dụng, chạy hành trình rồi đối chiếu UI và kết quả nghiệp vụ theo pipeline chung, nhưng phần nổi bật là điều khiển Page và quan sát network trực tiếp. Nó gần Playwright về browser automation; khác ở chỗ test runner, assertion và báo cáo thường do nhóm ghép thêm.

```mermaid
flowchart LR
    A["Tạo BrowserContext"] --> B["Mở Page và ứng dụng"]
    B --> C["Thực hiện hành trình UI"]
    C --> D["Theo dõi request/response"]
    D --> E["Assert URL, DOM và network"]
    E --> F["Lưu screenshot, đóng context"]
    F --> G["PASS / FAIL"]
```

*Puppeteer dùng BrowserContext riêng và cho phép quan sát traffic của browser.*

**Playwright.**

Kiểm thử toàn bộ luồng tương tác thực tế từ giao diện trình duyệt đến máy chủ backend.

Playwright giữ đủ các bước của pipeline chung, đồng thời tách Browser Context và dùng auto-wait cùng trace/video để hỗ trợ chẩn đoán. Nó tương đồng với Cypress ở luồng E2E có assertion rõ ràng, nhưng quản lý context và artifacts theo cơ chế riêng.

```mermaid
flowchart LR
    A["Chạy test và tạo context cô lập"] --> B["Điều hướng tới ứng dụng"]
    B --> C["Locator thực hiện thao tác"]
    C --> D["Request tới backend"]
    D --> E["Auto-wait và assertion"]
    E --> F["HTML report, trace, video"]
```

*Playwright dùng context cô lập, auto-wait và artifacts.*

**testRigor.**

Kiểm thử toàn bộ luồng người dùng thông qua các chỉ dẫn tiếng Anh tự nhiên được AI diễn dịch.

testRigor vẫn đi từ mục tiêu, thao tác UI đến xác minh và báo cáo, nhưng đầu vào là chỉ dẫn Plain English được xử lý trên cloud bằng Vision/NLP. Cách tiếp cận AI này gần Browser Use; khác ở chỗ testRigor thực thi kịch bản ngôn ngữ tự nhiên còn Browser Use lặp quan sát và lập bước tiếp theo.

```mermaid
flowchart LR
    A["Viết bước bằng Plain English"] --> B["Khởi tạo browser trên cloud"]
    B --> C["Vision/NLP nhận diện phần tử"]
    C --> D["Thực hiện thao tác UI"]
    D --> E["Smart Waiting"]
    E --> F["Lưu screenshot từng bước"]
    F --> G["Pass/Fail + video"]
```

*testRigor diễn giải ngôn ngữ tự nhiên bằng Vision/NLP trên cloud.*

**Stagehand.**

Demo dùng repo `eshop-sut`, commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`, với React/Vite tại `http://localhost:5173` và backend Express/SQLite tại `http://localhost:3000`. Đặc tả đối chiếu là tài liệu yêu cầu nghiệp vụ EShop, nhất là FR-07, FR-08, FR-09 và FR-10. Luồng đi qua web, API và CSDL cục bộ; EShop không tích hợp cổng thanh toán thật hoặc sandbox bên thứ ba trong demo này.

Mỗi lần chạy tạo một tài khoản test mới để không vướng giới hạn một lần dùng coupon. Người dùng đăng nhập qua UI, thêm một **Tai nghe AirPods Pro 2** giá **6.000.000 đồng** từ trang danh sách, mở giỏ rồi tới Checkout. Với `SAVE10`, FR-09 yêu cầu giảm 10%, tức còn **5.400.000 đồng**. Test ghi lại sai lệch nhưng không tạo đơn với số tiền sai; sau đó đổi sang `BIGBUY`, giảm cố định 50.000 đồng để tiếp tục nhánh checkout có kỳ vọng **5.950.000 đồng**. Cuối luồng, test gọi `GET /api/orders/my-orders` để kiểm tra số tiền, trạng thái đơn và kiểm tra lại giỏ theo FR-08.

Trong EShop, phần có thể giao cho AI là nhận diện nút của đúng sản phẩm hoặc tìm ô coupon khi bố cục đổi. Phép tính giảm giá và trạng thái CSDL cần oracle xác định. Lỗi SAVE10 minh họa rõ điều này: thông báo “Áp dụng thành công” vẫn xuất hiện dù thành tiền sai. Khả năng hoàn thành thao tác vì vậy cần được đánh giá tách với khả năng phát hiện lỗi; lần chạy này chưa so sánh độ bền khi đổi UI hoặc đo chi phí AI.

Stagehand giữ hành trình UI và oracle nghiệp vụ của pipeline chung, nhưng giao một số thao tác nhận diện cho observe/act/extract rồi đối chiếu kết quả qua API. Nó gần Midscene ở lớp AI điều khiển browser; báo cáo EShop lưu ý nhánh AI chưa được bật trong lần chạy được ghi nhận.

```mermaid
flowchart LR
    A["Tạo user và đăng nhập"] --> B["Chọn AirPods<br/>6.000.000 đồng"]
    B --> C["observe() / act()<br/>áp SAVE10"]
    C --> D["extract() đọc tiền"]
    D --> E{"Đúng 5.400.000?"}
    E -->|"Sai"| F["Ghi lỗi<br/>không tạo đơn"]
    E -->|"Đúng"| G["Tiếp tục BIGBUY"]
    F --> G
    G --> H["act() + extract()<br/>đối chiếu 5.950.000"]
    H --> I["Checkout và GET my-orders"]
    I --> J["Assert đơn hàng, trạng thái,<br/>giỏ rỗng"]
```

*EShop dùng observe/act/extract của Stagehand cùng oracle API; lần chạy được ghi nhận chưa bật AI.*

**Midscene.**

Demo dùng repo `eshop-sut`, commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`, với React/Vite tại `http://localhost:5173` và backend Express/SQLite tại `http://localhost:3000`. Đặc tả đối chiếu là tài liệu yêu cầu nghiệp vụ EShop, nhất là FR-07, FR-08, FR-09 và FR-10. Luồng đi qua web, API và CSDL cục bộ; EShop không tích hợp cổng thanh toán thật hoặc sandbox bên thứ ba trong demo này.

Mỗi lần chạy tạo một tài khoản test mới để không vướng giới hạn một lần dùng coupon. Người dùng đăng nhập qua UI, thêm một **Tai nghe AirPods Pro 2** giá **6.000.000 đồng** từ trang danh sách, mở giỏ rồi tới Checkout. Với `SAVE10`, FR-09 yêu cầu giảm 10%, tức còn **5.400.000 đồng**. Test ghi lại sai lệch nhưng không tạo đơn với số tiền sai; sau đó đổi sang `BIGBUY`, giảm cố định 50.000 đồng để tiếp tục nhánh checkout có kỳ vọng **5.950.000 đồng**. Cuối luồng, test gọi `GET /api/orders/my-orders` để kiểm tra số tiền, trạng thái đơn và kiểm tra lại giỏ theo FR-08.

Trong EShop, phần có thể giao cho AI là nhận diện nút của đúng sản phẩm hoặc tìm ô coupon khi bố cục đổi. Phép tính giảm giá và trạng thái CSDL cần oracle xác định. Lỗi SAVE10 minh họa rõ điều này: thông báo “Áp dụng thành công” vẫn xuất hiện dù thành tiền sai. Khả năng hoàn thành thao tác vì vậy cần được đánh giá tách với khả năng phát hiện lỗi; lần chạy này chưa so sánh độ bền khi đổi UI hoặc đo chi phí AI.

Midscene cũng theo hành trình UI rồi xác minh bằng oracle API, nhưng dùng aiTap/aiInput/aiNumber để nhận diện và đọc dữ liệu trên màn hình. Cách dùng gần Stagehand; điểm khác nằm ở API thao tác AI, còn lần chạy EShop được ghi nhận cũng chưa bật nhánh AI.

```mermaid
flowchart LR
    A["Tạo user và đăng nhập"] --> B["Chọn AirPods<br/>6.000.000 đồng"]
    B --> C["aiInput() / aiTap()<br/>áp SAVE10"]
    C --> D["aiNumber() đọc tiền"]
    D --> E{"Đúng 5.400.000?"}
    E -->|"Sai"| F["Ghi lỗi<br/>không tạo đơn"]
    E -->|"Đúng"| G["Tiếp tục BIGBUY"]
    F --> G
    G --> H["aiInput() / aiTap()<br/>đối chiếu 5.950.000"]
    H --> I["Checkout và GET my-orders"]
    I --> J["Assert đơn hàng, trạng thái,<br/>giỏ rỗng"]
```

*EShop dùng aiTap/aiInput/aiNumber của Midscene cùng oracle API; lần chạy được ghi nhận chưa bật AI.*

**Selenium.**

**Mục tiêu:** Kiểm tra một quy trình nghiệp vụ hoàn chỉnh từ góc nhìn người dùng, có thể đi qua nhiều trang và liên quan đến backend, cơ sở dữ liệu thông qua giao diện.

**Ví dụ:** Đăng nhập → Tìm sản phẩm → Thêm vào giỏ → Đặt hàng → Xác minh thông báo xác nhận. Selenium xác minh hành vi từ trình duyệt; để kiểm tra chính xác dữ liệu nội bộ có thể bổ sung API/DB assertions.

Selenium thực hiện tuần tự các bước pipeline chung bằng WebDriver, thường đặt rõ điều kiện trung gian, kết quả cuối và bước đóng phiên. Nó gần Katalon vì Katalon cũng dựa trên WebDriver; Katalon bổ sung thêm Test Object, Profile và self-healing tích hợp.

```mermaid
flowchart LR
    A["Khởi tạo WebDriver"] --> B["Mở ứng dụng"]
    B --> C["Thực hiện bước nghiệp vụ"]
    C --> D{"Điều kiện trung gian đạt?"}
    D -->|"Có"| E["Tiếp tục các bước"]
    E --> F["Assert kết quả cuối"]
    D -->|"Không"| G["Ghi FAIL và bằng chứng"]
    F --> H{"Toàn bộ tiêu chí đạt?"}
    H -->|"Có"| I["Ghi PASS"]
    H -->|"Không"| G
    I --> J["Đóng phiên, dọn dữ liệu"]
    G --> J
```

*Selenium chạy các bước xác định và kiểm tra điều kiện trung gian qua WebDriver.*

**Browser Use.**

**Mục tiêu:** Kiểm thử một luồng nghiệp vụ hoàn chỉnh qua nhiều trang hoặc chức năng, từ đầu vào đến kết quả cuối cùng.

**Ví dụ:** Truy cập cửa hàng → tìm sản phẩm → thêm vào giỏ → tiến hành đặt hàng trong môi trường kiểm thử → kiểm tra xác nhận đơn hàng.

Browser Use vẫn cần mục tiêu, tiêu chí đạt và kiểm tra kết quả như pipeline chung, nhưng thay chuỗi thao tác cố định bằng vòng lặp quan sát, lập kế hoạch và hành động của Agent. Nó gần testRigor ở việc dùng AI, nhưng Browser Use tự chọn bước tiếp theo theo trạng thái hiện tại.

```mermaid
flowchart LR
    A["Cung cấp mục tiêu + tiêu chí"] --> B["Agent quan sát trang"]
    B --> C["LLM lập bước kế tiếp"]
    C --> D["Agent thực hiện thao tác"]
    D --> E["Kiểm tra trạng thái mới"]
    E --> F{"Còn bước cần làm?"}
    F -->|"Có"| B
    F -->|"Không"| G["Đối chiếu success criteria"]
    G --> H{"Đạt yêu cầu?"}
    H -->|"Có"| I["PASS + lịch sử"]
    H -->|"Không"| J["FAIL + bước lỗi"]
```

*Browser Use lặp observe-plan-act và tự đánh giá tiêu chí hoàn thành.*

**Katalon Studio.**

Kiểm thử trọn vẹn hành trình người dùng trên giao diện trình duyệt thật từ lúc khởi tạo đến khi xuất báo cáo.

Katalon bao phủ hành trình, assertion và bằng chứng như pipeline chung, được tổ chức thành Test Suite, Profile và Test Object; khi locator lỗi có thể thử self-healing. Nó gần Selenium ở nền WebDriver nhưng đóng gói thêm quản lý đối tượng và báo cáo.

```mermaid
flowchart LR
    A["Chạy Test Suite<br/>Profile + Browser"] --> B["Khởi chạy WebDriver"]
    B --> C["Mở URL và lấy Test Object"]
    C --> D{"Locator chính hoạt động?"}
    D -->|"Có"| E["Thực thi keyword + Smart Wait"]
    D -->|"Không"| F["Thử locator dự phòng<br/>Self-healing"]
    F --> E
    E --> G["Checkpoint / WebUI.verify*"]
    G --> H["Report, log, screenshot, TestOps"]
```

*Katalon kết hợp Object Repository, WebDriver và nhánh self-healing.*

**mabl.**

Kiểm thử toàn diện luồng người dùng đa trình duyệt được kích hoạt tự động từ sự kiện triển khai CI/CD.

mabl vẫn chạy hành trình và assertion theo pipeline chung, nhưng thường được kích hoạt từ CI/CD và thực thi trên cloud đa trình duyệt với adaptive auto-healing. Nó gần testRigor ở mô hình cloud có AI, còn điểm nhấn riêng là plans, reusable flows và artifacts phục vụ CI.

```mermaid
flowchart LR
    A["CI/CD deployment event"] --> B["mabl Cloud chọn plan"]
    B --> C["Mở browser đa trình duyệt"]
    C --> D["Tìm phần tử và thao tác"]
    D --> E{"Selector cũ còn khớp?"}
    E -->|"Có"| G["Chạy assertion"]
    E -->|"Không"| F["Adaptive auto-healing"]
    F --> G
    G --> H["Lưu Screenshot, DOM, HAR, console"]
    H --> I["Pass/Fail + AI failure summary"]
```

*mabl được kích hoạt từ CI/CD và chạy trên cloud với adaptive auto-healing.*

## 4.2 Component Testing

**Pipeline chung:**

- **Bước 1:** Chọn component và trạng thái cần kiểm tra.
- **Bước 2:** Tạo fixture cho props, state và dữ liệu.
- **Bước 3:** Mount component trong browser hoặc môi trường render.
- **Bước 4:** Thực hiện tương tác.
- **Bước 5:** Kiểm tra DOM, sự kiện và kết quả hiển thị.
- **Bước 6:** Unmount và xóa fixture để test kế tiếp bắt đầu sạch.

```mermaid
flowchart LR
    A["Chọn component + trạng thái"] --> B["Chuẩn bị props, fixture, mock"]
    B --> C["Mount component"]
    C --> D["Tương tác"]
    D --> E["Assert DOM, event, state"]
    E --> F["Unmount / reset"]
```

**Cypress.**

**Mục tiêu:** kiểm tra độc lập giao diện, trạng thái và hành vi của một component.
**Ví dụ:** mount `LoginButton` với prop `disabled` và xác minh bằng `.should('be.disabled')`.

Cypress thực hiện đủ bước chọn trạng thái, mount, tương tác và assert của pipeline chung bằng Component Testing runner cùng cy.mount(). Cách này gần Playwright ở việc kiểm tra component trong browser, nhưng Cypress khởi chạy môi trường CT riêng thay vì dựa trên story gallery.

```mermaid
flowchart LR
    A["Chọn component + props"] --> B["Khởi động dev server"]
    B --> C["cy.mount() trong browser"]
    C --> D["Tương tác với component"]
    D --> E["Assert DOM, state, event"]
    E --> F["Command Log + PASS/FAIL"]
```

*Cypress Component Testing dùng dev server và cy.mount().*

**Playwright.** Mô hình component hiện được tổ chức như một test browser thông thường: component được bọc trong story, render qua gallery page do dự án phục vụ, rồi fixture `mount` trả locator để thao tác và assert. Vì gallery thuộc dev server của dự án, story quyết định providers, props và mock của từng trạng thái ([tài liệu Component Testing](https://playwright.dev/docs/test-components)).

Playwright giữ các bước chuẩn bị trạng thái, render, tương tác và assertion, với component được đặt trong story/gallery do project phục vụ. Cách này gần Cypress ở kiểm thử browser cô lập; khác ở mô hình gallery và mount fixture dựa trên story.

```mermaid
flowchart LR
    A["Story: props, providers, mock"] --> B["Dev server phục vụ gallery"]
    B --> C["Mount fixture nạp story"]
    C --> D["Locator tương tác component"]
    D --> E["Assertion và artifacts"]
```

*Playwright Component Testing render story qua gallery do project phục vụ.*

**Puppeteer.** Puppeteer điều khiển trang browser nhưng không tự cung cấp fixture mount cho framework component. Muốn kiểm tra component, cần render nó trong một host như Storybook hoặc trang demo, rồi kiểm tra giao diện đã render; test đó phụ thuộc host page.

Puppeteer chỉ tham gia phần browser sau khi component đã được render trong Storybook hoặc host page; mount và fixture vẫn do framework bên ngoài quản lý. Nó giống Selenium ở cách kiểm tra giao diện đang chạy, nhưng không cung cấp component runner như Cypress.

**testRigor.** Kịch bản tập trung vào hành vi người dùng trên giao diện đang chạy, không mount component độc lập bằng framework fixture. Có thể kiểm tra một component thông qua trang chứa nó, nhưng phạm vi sẽ bao gồm host app và assertion theo hành vi hiển thị.

testRigor kiểm tra trạng thái component thông qua hành vi nhìn thấy trên host app, nên không có bước mount component độc lập trong pipeline chung. Phạm vi của nó gần Puppeteer trên trang đã chạy, nhưng thao tác được mô tả bằng ngôn ngữ tự nhiên.

**Stagehand.**

Stagehand có thể thao tác component đã render trong trang Storybook hoặc một host kiểm thử. SDK không cung cấp cơ chế mount component; framework host đảm nhiệm props, mock dependency và kiểm tra sự kiện. API browser hỗ trợ tương tác, còn test host hoặc runner xác định kết quả.

Stagehand không thay host framework ở bước mount: Storybook hoặc test host tạo props, mock và trạng thái, sau đó Stagehand tương tác với component đã render. Điều này gần Midscene; khác Cypress và Playwright, nơi có runner/fixture component chuyên dụng.

```mermaid
flowchart LR
    A["Host framework khai báo story,<br/>props và mock"] --> B["Host mount component"]
    B --> C["Browser hiển thị component"]
    C --> D["Stagehand observe / act"]
    D --> E["Framework runner assert event,<br/>state và kết quả"]
```

*Stagehand tương tác với component đã render; việc mount thuộc host framework.*

**Midscene.**

Midscene có thể thao tác component đã render trên một trang host như Storybook. Việc mount, cấp props, mock dependency và kiểm tra sự kiện thuộc framework host. Tích hợp Midscene với Playwright không tự tạo ra khả năng mount component của Playwright Component Testing.

Midscene bắt đầu sau khi host framework đã mount component, rồi dùng các thao tác AI trên giao diện trước khi runner kiểm tra event và kết quả. Cách tổ chức giống Stagehand; cả hai phụ thuộc host để tạo fixture thay vì tự mount component.

```mermaid
flowchart LR
    A["Host framework khai báo story,<br/>props và mock"] --> B["Host mount component"]
    B --> C["Browser hiển thị component"]
    C --> D["Midscene nhận diện và tương tác"]
    D --> E["Framework runner assert event,<br/>state và kết quả"]
```

*Midscene tương tác với component đã render; việc mount thuộc host framework.*

**Selenium.** WebDriver thao tác với phần tử trong một trang browser, không mount component framework. Để giữ phạm vi hẹp, nhóm có thể phục vụ story hoặc trang harness riêng; nếu cần test state nội bộ thì dùng runner component của framework.

Selenium chỉ điều khiển phần tử trong trang đã phục vụ, còn props, mock và mount thuộc harness của framework theo pipeline chung. Nó gần Puppeteer ở việc kiểm tra host page, nhưng dùng WebDriver và có thể kết hợp nhiều ngôn ngữ test.

**Browser Use.** Agent có thể tương tác với component trên trang đã mở, nhưng không thiết lập props hoặc mount component như một component runner. Vì vậy, đây là kiểm tra giao diện trong host page chứ không phải mount độc lập.

Browser Use tham gia ở bước tương tác với component đã render, không thiết lập props hay mount fixture; phần kiểm tra vì vậy phản ánh host page. Nó gần Stagehand/Midscene ở điều khiển giao diện bằng Agent, nhưng không thay component runner của framework.

**Katalon Studio.** Luồng Web Recorder và browser test xác minh component qua trang ứng dụng đang chạy. Nếu mục tiêu là component cô lập với fixture/props, cần thực hiện ở runner component của framework rồi dùng Katalon cho luồng tích hợp giao diện.

Katalon xác minh component qua ứng dụng đang chạy bằng Web Recorder hoặc browser test, nên pipeline chỉ bao phủ trạng thái hiển thị trong host. Nó gần Selenium ở kiểm thử giao diện tích hợp; component cô lập vẫn cần runner của framework.

**mabl.** Test browser kiểm tra trạng thái component như người dùng nhìn thấy trong ứng dụng; quá trình tạo test không mount riêng component vào harness. Các trường hợp props hoặc state biên phù hợp hơn với component runner của framework.

mabl kiểm tra component như một phần trạng thái người dùng nhìn thấy trong browser test, không có bước mount riêng trong pipeline chung. Cách này gần Katalon và testRigor ở phạm vi app đang chạy; props/state biên phù hợp hơn với component runner.

## 4.3 API Testing

**Pipeline chung:**

- **Bước 1:** Chọn endpoint và hợp đồng cần xác minh.
- **Bước 2:** Chuẩn bị môi trường, dữ liệu và thông tin xác thực.
- **Bước 3:** Gửi request với method, headers, parameters và body.
- **Bước 4:** Kiểm tra status, headers, response body/schema và lỗi nghiệp vụ.
- **Bước 5:** Xác minh side effect nếu cần.
- **Bước 6:** Dọn dữ liệu được tạo.

```mermaid
flowchart LR
    A["Endpoint + hợp đồng"] --> B["Auth, môi trường, dữ liệu"]
    B --> C["Gửi request"]
    C --> D["Assert status / headers / body"]
    D --> E["Kiểm tra side effect"]
    E --> F["Dọn dữ liệu"]
```

**Cypress.**

**Mục tiêu:** kiểm tra endpoint, dữ liệu trả về và logic backend mà không cần thao tác qua UI.
**Ví dụ:** với endpoint giả định `POST /api/users`, xác minh response có status `201` và dữ liệu người dùng đã tạo.

Cypress đi theo pipeline API từ chuẩn bị dữ liệu đến gửi request, assert response và dọn dữ liệu bằng cy.request(). Nó gần Playwright ở khả năng gọi endpoint trực tiếp; điểm riêng là lệnh API nằm trong cùng chuỗi command của Cypress.

```mermaid
flowchart LR
    A["Endpoint + method + expected"] --> B["cy.request()"]
    B --> C["Backend xử lý"]
    C --> D["Status, headers, body"]
    D --> E["Assert contract / nghiệp vụ"]
    E --> F["Kiểm tra side effect và dọn dữ liệu"]
```

*Cypress API Testing gửi request bằng cy.request() và assert response.*

**Puppeteer.** Puppeteer quan sát request và response phát sinh khi browser chạy, nhưng không phải API test client độc lập. Với endpoint test, script thường dùng HTTP client của Node hoặc thư viện test khác để gửi request và assert; sự kiện mạng từ `Page` chủ yếu giúp đối chiếu traffic của giao diện [[9]](#pptr-ref-9).

Puppeteer không tự đảm nhiệm phần gửi request và contract assertion trong pipeline API; nhóm thường dùng HTTP client Node bên cạnh việc quan sát network của browser. Nó gần Stagehand/Midscene ở chỗ cần ghép client ngoài, nhưng Puppeteer có thể theo dõi traffic phát sinh từ Page.

**Playwright.**

Kiểm thử trực tiếp các endpoint REST API mà không cần mở giao diện trình duyệt.

Playwright bao phủ request, kiểm tra status/payload và side effect bằng APIRequestContext, rồi có thể nối với browser test. Cách này gần Cypress ở kiểm thử endpoint trực tiếp; khác biệt chính nằm ở APIRequestContext và việc tái sử dụng context/request state.

```mermaid
flowchart LR
    SETUP["Khai báo base URL, headers và token"] --> CTX["Tạo APIRequestContext"]
    CTX --> REQUEST["Gửi GET / POST / PUT / DELETE"]
    REQUEST --> RESPONSE["Nhận status, headers và payload"]
    RESPONSE --> STATUS{"Status code đạt yêu cầu?"}
    STATUS -->|"Có"| BODY["Assert schema và dữ liệu nghiệp vụ"]
    STATUS -->|"Không"| FAIL["Ghi lỗi response"]
    BODY --> SIDE{"Cần xác minh side effect?"}
    SIDE -->|"Có"| VERIFY["Đọc dữ liệu hoặc gọi endpoint đối chiếu"]
    SIDE -->|"Không"| CLEAN["Dọn dữ liệu test"]
    VERIFY --> CLEAN
    FAIL --> CLEAN
    CLEAN --> RESULT["Lưu kết quả API test"]
```

*Playwright APIRequestContext kiểm tra contract và side effect.*

**testRigor.**

Kiểm thử tích hợp dữ liệu từ API vào quy trình kiểm thử giao diện người dùng.

testRigor nhấn mạnh luồng kết hợp: gọi API để lấy hoặc tạo dữ liệu, trích giá trị rồi đưa vào form UI. Nó vẫn có request và kiểm tra theo pipeline chung, nhưng gần mabl ở API–UI integration hơn là một API contract test tách biệt.

```mermaid
flowchart LR
    SCRIPT["Viết luồng Plain English"] --> API["Gọi API lấy hoặc tạo dữ liệu"]
    API --> RESPONSE["Nhận JSON response"]
    RESPONSE --> VARIABLE["Trích xuất giá trị vào biến test"]
    VARIABLE --> UI["Điền giá trị vào form Web UI"]
    UI --> ASSERT["Thực thi thao tác và assertion trên giao diện"]
    ASSERT --> RESULT["Báo kết quả luồng API + UI"]
```

*testRigor chuyển dữ liệu API vào kịch bản Web UI.*

**Stagehand.**

Stagehand tập trung vào browser; `extract()` đọc dữ liệu trang, không phải bộ kiểm thử endpoint HTTP. Cần dùng HTTP client như `fetch` để gửi request và assertion kiểm tra status, schema, dữ liệu nghiệp vụ. Phản hồi của `page.goto()` chỉ phục vụ lần điều hướng tương ứng, không thay thế toàn bộ quy trình API testing.

Stagehand không thay HTTP client ở bước gửi endpoint và assert contract; runner thực hiện API test rồi mới dùng Stagehand kiểm tra UI liên quan. Nó gần Midscene ở cách chia API oracle và browser AI thành hai phần.

```mermaid
flowchart LR
    A["Runner gửi request qua HTTP client"] --> B["API trả status / schema / data"]
    B --> C["Assert response, lưu oracle"]
    C --> D["Stagehand mở trang liên quan"]
    D --> E["act() / extract() trạng thái UI"]
    E --> F["Đối chiếu UI với oracle API"]
```

*Stagehand không gửi endpoint test; runner ghép HTTP client với browser workflow.*

**Midscene.**

Midscene tập trung vào GUI; `aiAssert()` kiểm tra UI bằng AI, không phải API gửi request HTTP. Để kiểm thử endpoint, cần HTTP client như `fetch` hoặc Playwright `APIRequestContext`, rồi so sánh status, schema và dữ liệu. API cũng có thể chuẩn bị dữ liệu hoặc đối chiếu đơn sau thao tác UI.

Midscene dùng HTTP client hoặc APIRequestContext cho request, status và dữ liệu; aiAssert() chỉ bổ trợ xác minh trạng thái GUI. Cách này gần Stagehand, nhưng lời gọi AI và API browser khác nhau.

```mermaid
flowchart LR
    A["Runner gửi request qua HTTP client"] --> B["API trả status / schema / data"]
    B --> C["Assert response, lưu oracle"]
    C --> D["Midscene mở trang liên quan"]
    D --> E["Tương tác / aiAssert() trạng thái UI"]
    E --> F["Đối chiếu UI với oracle API"]
```

*Midscene không gửi endpoint test; runner ghép HTTP client với browser workflow.*

**Selenium.** WebDriver không gửi hay assert API request thay cho thư viện HTTP. Test suite có thể ghép client như Requests/Rest Assured để tạo dữ liệu hoặc xác minh backend, còn Selenium kiểm tra kết quả được trình bày trên trang [[11]](#sel-ref-11).

Selenium tập trung vào browser nên bước request, response và contract của pipeline cần một HTTP library đi kèm; Selenium dùng để xác minh kết quả được trình bày trên trang. Cách ghép này gần Puppeteer và Browser Use, vốn cũng không tự thay API client.

**Browser Use.** Agent browser không tự biến thành API contract test. Khi cần kiểm tra API, dùng HTTP client hoặc custom tool để gửi request và kiểm tra response; Browser Use tiếp tục đảm nhiệm luồng giao diện nếu test cần cả hai lớp.

Browser Use có thể dùng custom tool hoặc HTTP client để chuẩn bị dữ liệu và kiểm tra response, còn Agent tiếp tục phần UI nếu cần. Nó gần Selenium ở việc ghép thư viện API bên ngoài, nhưng phần giao diện được Agent chọn thao tác.

**Katalon Studio.**

Gửi yêu cầu trực tiếp tới REST/SOAP endpoint thông qua Web Service Object và tái sử dụng dữ liệu cho bước kiểm thử giao diện.

Katalon đi từ Web Service Request qua xác minh response, trích token/ID rồi truyền dữ liệu sang WebUI theo pipeline chung. Cách này gần mabl ở sự kết hợp API–UI; khác ở việc Katalon tổ chức request bằng Web Service Object và Profile.

```mermaid
flowchart LR
    REQUEST["Khai báo Web Service Request"] --> PROFILE["Nạp URL, headers và token từ Profile"]
    PROFILE --> SEND["Gọi WS.sendRequest()"]
    SEND --> API["Backend xử lý request"]
    API --> VERIFY["WS.verifyResponseStatusCode / ElementPropertyValue"]
    VERIFY --> EXTRACT["Trích xuất token hoặc ID từ payload"]
    EXTRACT --> UI["Truyền dữ liệu sang bước WebUI.*"]
    UI --> RESULT["Assert giao diện và lưu kết quả"]
```

*Katalon truyền dữ liệu Web Service Object sang bước WebUI.*

**mabl.**

Thiết lập nhanh dữ liệu kiểm thử qua tầng API trước khi xác minh giao diện người dùng và dọn dẹp dữ liệu sau khi chạy.

mabl đặt API setup trước browser assertions rồi dọn bằng API teardown, nên thể hiện rõ vòng đời dữ liệu của pipeline chung. Nó gần Katalon và testRigor ở việc kết hợp API với UI, nhưng flow setup/teardown gắn vào cloud test plan.

```mermaid
flowchart LR
    SETUP["API Setup: POST /api/orders"] --> CHECK["Xác nhận status 201"]
    CHECK --> VARS["Trích xuất orderId và authToken"]
    VARS --> BROWSER["Mở browser và nạp phiên đăng nhập"]
    BROWSER --> UI["Mở trang đơn hàng và chạy UI assertions"]
    UI --> TEARDOWN["API Teardown: DELETE /api/orders/orderId"]
    TEARDOWN --> RESULT["Lưu kết quả và dọn dữ liệu"]
```

*mabl nối API setup, browser UI assertions và API teardown.*

## 4.4 Accessibility Testing

**Pipeline chung:**

- **Bước 1:** Chọn trang, component và trạng thái tương tác cần đánh giá.
- **Bước 2:** Xác định bộ tiêu chí áp dụng.
- **Bước 3:** Đưa giao diện vào đúng trạng thái.
- **Bước 4:** Chạy scan tự động cho các lỗi có thể phát hiện từ DOM.
- **Bước 5:** Kiểm tra tên truy cập, cấu trúc ngữ nghĩa, thứ tự focus và thao tác bàn phím.
- **Bước 6:** Bổ sung đánh giá thủ công với công nghệ hỗ trợ.
- **Bước 7:** Sau khi sửa lỗi, chạy lại và lưu kết quả.

Scan tự động chỉ phát hiện một phần vấn đề, không tự chứng minh giao diện đã dễ dùng hoặc đáp ứng đầy đủ WCAG.

```mermaid
flowchart LR
    A["Chọn tiêu chí + trang / trạng thái"] --> B["Đưa UI vào trạng thái cần kiểm tra"]
    B --> C["Scan tự động trên DOM"]
    C --> D["Assert tên, role, focus, bàn phím"]
    D --> E["Đánh giá thủ công với công nghệ hỗ trợ"]
    E --> F["Sửa lỗi, chạy lại, lưu báo cáo"]
```

**Cypress.**

**Mục tiêu:** kiểm tra khả năng sử dụng giao diện bằng semantics, bàn phím và các quy tắc accessibility.
**Ví dụ:** xác minh các ô nhập trên trang đăng nhập có accessible name phù hợp; đây là một kiểm tra cụ thể, không đại diện cho toàn bộ WCAG.

Cypress đi từ chọn trang và trạng thái đến scan/assert rồi review theo pipeline chung; điểm riêng là có thể dùng assertion, plugin hoặc Cypress Cloud. Nó gần Playwright ở khả năng tích hợp axe, nhưng hình thức triển khai phụ thuộc package hoặc dịch vụ Cypress.

```mermaid
flowchart LR
    INPUT["Chọn page/component, rules và expected"] --> RENDER["Render bằng cy.visit() hoặc cy.mount()"]
    RENDER --> SCOPE["Xác định target và trạng thái"]
    SCOPE --> SCAN["Chạy assertion, plugin hoặc Cloud scan"]
    SCAN --> ANALYZE["Phân tích semantics, focus, keyboard và contrast"]
    ANALYZE --> ASSERT["Assert hành vi theo rule / WCAG"]
    ASSERT --> FOUND{"Có violation?"}
    FOUND -->|"Không"| PASS["PASS"]
    FOUND -->|"Có"| FAIL["FAIL kèm vị trí phần tử"]
    PASS --> REVIEW["Manual review"]
    FAIL --> REVIEW
    REVIEW --> RESULT["Lưu kết quả và bằng chứng"]
```

*Cypress kết hợp assertion/plugin/Cloud scan với review thủ công.*

**Puppeteer.**

**Mục tiêu:** kiểm tra Accessibility Tree và bổ sung quét accessibility bằng axe-core khi cần.
**Ví dụ:** kiểm tra accessible name của form đăng nhập, sau đó chạy `@axe-core/puppeteer` để tìm violation.

Puppeteer có thể dùng `page.accessibility.snapshot()` để lấy accessibility tree và kiểm tra trực tiếp role, accessible name, focus hoặc trạng thái của node. Đây là dữ liệu do Puppeteer cung cấp nhưng không phải bộ quét WCAG hoàn chỉnh. Gói bổ sung `@axe-core/puppeteer` tích hợp axe-core với `Page` hoặc `Frame`, tự đưa bộ máy phân tích vào trang và trả về các vi phạm phát hiện được. Kết quả tự động vẫn cần được kết hợp với assertion cụ thể và đánh giá thủ công [[13]](#pptr-ref-13)[[19]](#pptr-ref-19).

Puppeteer cung cấp accessibility snapshot để kiểm tra role/name/focus và có thể ghép axe-core khi cần scan rule. Nó theo các bước pipeline chung nhưng không tự là WCAG scanner hoàn chỉnh; gần Playwright ở việc tích hợp axe từ test code.

```mermaid
flowchart LR
    A["Mở trang, chọn element bằng ARIA"] --> B["Lấy accessibility snapshot"]
    B --> C["Assert role, name, focus, state"]
    C --> D{"Cần scan WCAG tự động?"}
    D -->|"Có"| E["Chạy axe-core trên Page/Frame"]
    D -->|"Không"| F["Manual review"]
    E --> G["Review violations"]
    G --> F
    F --> H["Lưu kết luận"]
```

*Puppeteer dùng snapshot và có thể bổ sung axe-core; kết quả cần review.*

**Playwright.** Có thể thêm `@axe-core/playwright` vào test, điều hướng và mở trạng thái cần quét, chạy `AxeBuilder.analyze()` rồi assert danh sách violation. Locator theo role giúp thao tác theo ngữ nghĩa nhưng tự nó không phải accessibility audit; tài liệu Playwright cũng khuyến nghị kết hợp scan tự động với đánh giá thủ công ([Accessibility testing](https://playwright.dev/docs/accessibility-testing)).

Playwright giữ bước tạo trạng thái, scan, assert và review bằng AxeBuilder trên Page. Nó gần Cypress khi dùng axe-core, nhưng kết quả được gọi trực tiếp từ test Playwright và assertion được quản lý trong runner đó.

```mermaid
flowchart LR
    TEST["Mở trang và thiết lập trạng thái"] --> LOCATOR["Tương tác bằng locator theo role/name"]
    LOCATOR --> AXE["Tạo AxeBuilder từ Page"]
    AXE --> ANALYZE["Gọi analyze()"]
    ANALYZE --> VIOLATIONS["Nhận danh sách violations"]
    VIOLATIONS --> ASSERT["Assert rule, impact và node liên quan"]
    ASSERT --> MANUAL["Review keyboard, focus và screen reader"]
    MANUAL --> RESULT["Lưu kết quả tự động và thủ công"]
```

*Playwright ghép AxeBuilder scan với assertion và review thủ công.*

**testRigor.** Nền tảng có tùy chọn chạy accessibility test trên từng page sau khi bật trong phần Error Reporting, dùng ngưỡng lỗi để quyết định lỗi nào được báo cáo. Đây là khác biệt so với các SDK cần người viết tự tích hợp scan vào mã test; việc review và xác minh thủ công vẫn cần thiết ([tài liệu Accessibility của testRigor](https://testrigor.com/accessibility-testing/)).

testRigor tự quét các page trong suite theo cấu hình và severity threshold, rồi tổng hợp issue để review. Nó gần mabl ở scan trên nền tảng cloud; khác ở cách kích hoạt và tổ chức kết quả accessibility.

```mermaid
flowchart LR
    CONFIG["Bật accessibility test trong Error Reporting"] --> RUN["Chạy test suite trên cloud"]
    RUN --> PAGES["Quét từng page trong hành trình"]
    PAGES --> FILTER["Áp severity threshold đã cấu hình"]
    FILTER --> FOUND{"Có issue vượt ngưỡng?"}
    FOUND -->|"Có"| ISSUE["Ghi accessibility issue vào report"]
    FOUND -->|"Không"| PASS["Page đạt ngưỡng tự động"]
    ISSUE --> REVIEW["Review thủ công và xác minh"]
    PASS --> REVIEW
    REVIEW --> RESULT["Tổng hợp kết quả của suite"]
```

*testRigor quét các page trên cloud theo severity threshold.*

**Stagehand.**

Stagehand dùng cây accessibility để hiểu trang trong một số bước thao tác, nhưng điều đó không phải phép kiểm tra WCAG. Cần kết hợp bộ quét như axe, kiểm thử keyboard, focus và screen reader. AI hoặc extraction chỉ hỗ trợ thu thập thông tin, còn vi phạm phải được đối chiếu với tiêu chí cụ thể.

Stagehand có thể dùng accessibility tree để hiểu trang, nhưng pipeline đánh giá WCAG vẫn cần scanner, kiểm tra bàn phím và review riêng. Điều này gần Midscene ở vai trò hỗ trợ quan sát; khác mabl/testRigor, nơi có bước scan tích hợp sẵn.

```mermaid
flowchart LR
    PAGE["Stagehand mở và quan sát trang"] --> TREE["Accessibility tree / extract hỗ trợ hiểu UI"]
    TREE --> LIMIT["Đây không phải WCAG scanner"]
    LIMIT --> AXE["Chạy axe hoặc scanner có rule xác định"]
    AXE --> KEYBOARD["Kiểm tra keyboard, focus và screen reader"]
    KEYBOARD --> WCAG["Đối chiếu findings với tiêu chí WCAG"]
    WCAG --> REVIEW["QA xác minh và lưu kết luận"]
```

*Stagehand dùng thông tin cây accessibility làm trợ giúp, rồi xác minh bằng rule độc lập.*

**Midscene.**

Midscene có thể hỗ trợ kiểm tra điều kiện nhìn thấy như thành phần bị che hoặc thông báo hiển thị không đầy đủ. Để đánh giá khả năng truy cập có hệ thống, cần bộ quét như axe, kiểm thử bàn phím và screen reader theo phạm vi. Nhận xét thị giác bằng AI không đủ để kết luận trang đạt WCAG.

Midscene hỗ trợ phát hiện một số dấu hiệu trực quan, sau đó phải bổ sung scanner theo rule và kiểm tra thủ công để hoàn tất pipeline. Nó gần Stagehand ở giới hạn của AI browser, nhưng thường nhấn mạnh nhận xét trên hình ảnh/giao diện.

```mermaid
flowchart LR
    PAGE["Midscene quan sát giao diện"] --> VISUAL["Phát hiện dấu hiệu nhìn thấy<br/>như che khuất hoặc thông báo thiếu"]
    VISUAL --> LIMIT["Visual AI không kết luận đạt WCAG"]
    LIMIT --> AXE["Chạy axe hoặc scanner có rule xác định"]
    AXE --> KEYBOARD["Kiểm tra keyboard, focus và screen reader"]
    KEYBOARD --> WCAG["Đối chiếu violations với tiêu chí WCAG"]
    WCAG --> REVIEW["QA xác minh và lưu kết luận"]
```

*Midscene tách nhận xét trực quan khỏi kết quả scanner WCAG.*

**Selenium.** WebDriver có thể điều hướng và gửi phím để kiểm tra focus hoặc thứ tự tab, còn scan WCAG thường được ghép qua axe-core hoặc thư viện tương tự trong test runner. Tách kết quả scan khỏi assertion keyboard giúp báo cáo rõ lỗi cấu trúc nào được tự động phát hiện và hành vi nào cần kiểm tra riêng [[11]](#sel-ref-11).

Selenium kiểm tra focus và thứ tự tab bằng WebDriver, còn scan WCAG được ghép qua axe-core hoặc thư viện tương tự. Cách chia hai loại kiểm tra này gần Katalon; khác ở chỗ Katalon có hướng dẫn integration cụ thể trong script.

```mermaid
flowchart LR
    A["Mở page và thiết lập trạng thái"] --> B["WebDriver gửi Tab / Shift+Tab"]
    B --> C["Assert focus và thứ tự tab"]
    C --> D["Chạy axe-core integration"]
    D --> E["Nhận rule violations"]
    E --> F["Ghi riêng keyboard và scan findings"]
    F --> G["Bằng chứng + manual review"]
```

*Selenium ghi nhận riêng keyboard assertions và axe findings.*

**Browser Use.** Agent có thể được giao nhiệm vụ thử điều hướng bằng bàn phím hoặc đọc giao diện, nhưng kết quả agent không phải một kết luận tuân thủ WCAG. Nếu dùng Browser Use cho bước khám phá, nên ghép scanner hoặc custom tool để tạo kết quả có rule và assertion xác định ([hướng dẫn Browser Use](https://docs.browser-use.com/open-source/quickstart)).

Browser Use có thể khám phá giao diện hoặc thử điều hướng bàn phím, nhưng pipeline cần scanner có rule để tạo finding ổn định và assertion được. Nó gần Selenium ở việc kết hợp kiểm tra tự động với review, còn Agent chủ yếu hỗ trợ bước khám phá.

```mermaid
flowchart LR
    GOAL["Giao mục tiêu khám phá accessibility cho Agent"] --> AGENT["Agent thử đọc giao diện hoặc điều hướng bàn phím"]
    AGENT --> OBS["Ghi nhận hành vi và trạng thái quan sát"]
    OBS --> LIMIT["Kết quả Agent không kết luận tuân thủ WCAG"]
    LIMIT --> SCAN["Gọi scanner hoặc custom tool có rule xác định"]
    SCAN --> ASSERT["Assert rule, impact và element"]
    ASSERT --> REVIEW["QA kiểm tra screen reader và trường hợp cần phán đoán"]
    REVIEW --> RESULT["Lưu kết quả có thể tái lập"]
```

*Browser Use hỗ trợ khám phá; scanner tạo kết quả theo rule.*

**Katalon Studio.** Có thể tích hợp axe-core để chạy scan cùng test thông thường; tài liệu Katalon hướng dẫn nhập thư viện và dùng nó trong script. Trang hướng dẫn ghi rõ integration này không được hỗ trợ chính thức cho mọi trường hợp, nên cần xác minh tương thích với project trước khi áp dụng ([tài liệu accessibility automation](https://docs.katalon.com/katalon-studio/integrations/accessibility-test-automation-in-katalon-studio)).

Katalon có thể gọi axe-core trong test script rồi lưu violations cùng execution log, sau đó review thủ công theo pipeline chung. Cách này gần Selenium ở việc ghép scanner vào test runner; cần lưu ý integration không được hỗ trợ chính thức cho mọi trường hợp.

```mermaid
flowchart LR
    PROJECT["Katalon project"] --> IMPORT["Import axe-core integration"]
    IMPORT --> TEST["Test script mở page và thiết lập trạng thái"]
    TEST --> SCAN["Gọi accessibility scan"]
    SCAN --> FINDINGS["Nhận violations và element liên quan"]
    FINDINGS --> ASSERT["Ghi assertion / execution log"]
    ASSERT --> REVIEW["Xác minh thủ công và kiểm tra tương thích"]
    REVIEW --> RESULT["Lưu kết quả cùng test execution"]
    NOTE["Tích hợp không được hỗ trợ chính thức cho mọi trường hợp"] -. "xác minh project" .-> IMPORT
```

*Katalon tích hợp axe-core trong script; cần kiểm tra tương thích project.*

**mabl.**

Nhúng trực tiếp các bước kiểm tra tiêu chuẩn WCAG vào hành trình người dùng thực tế để theo dõi chất lượng trợ năng liên tục.

mabl đưa Accessibility Check vào hành trình browser, áp ngưỡng WCAG và đưa kết quả lên dashboard. Nó gần testRigor ở scan cloud theo severity, nhưng mabl gắn kiểm tra vào từng bước của browser test.

```mermaid
flowchart LR
    PAGE["Mở page, modal hoặc form trong browser test"] --> CHECK["Thực thi Accessibility Check"]
    CHECK --> CONFIG["Áp WCAG 2.1 AA và severity threshold"]
    CONFIG --> SCAN["Quét DOM, ARIA và contrast"]
    SCAN --> DECISION{"Có lỗi Critical / Serious?"}
    DECISION -->|"Có"| FAIL["Đánh dấu step Fail và khoanh vùng phần tử"]
    DECISION -->|"Không"| PASS["Đánh dấu Pass và cập nhật Accessibility Dashboard"]
    FAIL --> REPORT["Lưu findings và hướng khắc phục"]
    PASS --> REPORT
```

*mabl đặt Accessibility Check trong hành trình browser và dashboard.*

# 5. AI supporting

Trí tuệ nhân tạo đang được đưa vào công cụ kiểm thử web theo bốn hướng chính: **(1) đề xuất và sinh kịch bản** (Studio AI, lệnh ngôn ngữ tự nhiên, agent sinh test), **(2) giải thích nguyên nhân lỗi**, **(3) tóm tắt kết quả và ý định của test**, và **(4) kết nối ngữ cảnh kiểm thử với AI coding agent qua Model Context Protocol (MCP)**. Bên cạnh đó, cơ chế **self-healing** (tự phục hồi bộ định vị khi giao diện thay đổi) là tính năng AI xuất hiện ở hầu hết các nền tảng thương mại. Mức độ tích hợp giữa 10 công cụ rất khác nhau: có công cụ được thiết kế AI-native ngay từ kiến trúc gốc, có công cụ bổ sung AI lên trên framework truyền thống, và có công cụ hoàn toàn không có AI trong lõi.

Với mỗi công cụ, phần này trình bày theo cùng một cấu trúc gồm ba ý: (1) các tính năng AI hiện có, (2) AI đã thay đổi quy trình kiểm thử **từ A (trước khi có AI) sang B (khi có AI)** như thế nào, và (3) đánh giá tác động tích cực, tiêu cực cùng mức độ đáp ứng kỳ vọng. Mục 5.11 tổng hợp và so sánh chung cho cả 10 công cụ.

| Công cụ | Mức tích hợp AI | Đề xuất / sinh test | Giải thích nguyên nhân lỗi | Tóm tắt | MCP | Self-healing |
| --- | --- | --- | --- | --- | --- | --- |
| Cypress | Tích hợp sẵn (cần Cypress Cloud) | Có: `cy.prompt()`, Studio AI, UI Coverage Test Generation | Có: AI Error Summaries | Có: Test Intent Summaries | Có: Cloud MCP | Có: `cy.prompt()` suy luận lại khi phần tử thay đổi |
| Puppeteer | Không có trong lõi | Không (dùng AI bên ngoài) | Không | Không | Không native; hệ sinh thái có Chrome DevTools MCP xây trên Puppeteer | Không |
| Playwright | Tích hợp theo hướng agent | Có: Codegen, Test Agents (planner, generator) | Một phần: nút "Copy prompt" + trợ lý AI | Một phần (qua LLM bên ngoài) | Có: Playwright MCP | Có: Healer agent đề xuất bản vá |
| TestRigor | AI-native | Có: sinh test case từ URL và mô tả | Một phần: bằng chứng ảnh/video từng bước | Không ghi nhận | Có | Có |
| Stagehand | AI-native SDK | Có: `act()`, `observe()`, `extract()` | Không (log, metrics để người phân tích) | Không | Một phần: cung cấp công cụ cho agent, WebMCP | Có: self-heal, replay Action/cache |
| Midscene | AI-native (thị giác) | Có: `aiAct()`, `aiTap()`, Playground | Không (HTML report để người xem) | Không | Không (đã ngừng MCP, chuyển sang Skills/CLI) | Có: định vị lại bằng ảnh, cache |
| Selenium | Không có trong lõi | Không (Selenium IDE ghi thao tác, không dùng AI) | Không | Không | Chỉ có MCP server cộng đồng | Chỉ qua thư viện bên thứ ba (Healenium) |
| Browser Use | AI-native agent | Có: giao task bằng ngôn ngữ tự nhiên | Một phần: agent ghi đánh giá từng bước | Một phần: kết quả cuối do agent tổng hợp | Có: chạy như MCP server | Gián tiếp: agent quan sát lại và đổi hướng |
| Katalon Studio | Tích hợp sẵn (một phần trả phí) | Có: StudioAssist (Ask/Agent mode) | Có | Có: giải thích mã | Có: Built-in MCP Servers | Có |
| mabl | AI-native | Có: Agentic / GenAI Test Creation | Có: Agent analysis | Có: AI Failure Summary | Có: mabl MCP Server | Có: Adaptive Auto-healing |

<p align="center" style="text-align: center;"><em>Bảng 5.1. Tổng quan mức độ tích hợp AI của 10 công cụ theo các nhóm tác vụ.</em></p>

## 5.1 Cypress

### 5.1.1 Các tính năng AI hiện có

Cypress tích hợp AI vào ba giai đoạn chính: tạo test, hiểu test và phân tích lỗi [[23]](#cy-ref-23). `cy.prompt()` chuyển các bước ngôn ngữ tự nhiên thành Cypress command, hiển thị code đã sinh và có thể export thành test thông thường [[24]](#cy-ref-24). Studio AI hỗ trợ đề xuất selector hoặc assertion trong lúc xây dựng test. Error Summaries giải thích nguyên nhân có thể của test failure, còn Test Intent Summaries tóm tắt test đang xác minh điều gì. UI Coverage Test Generation hỗ trợ đề xuất test cho khoảng trống coverage. Cloud MCP cung cấp ngữ cảnh Cypress Cloud cho AI coding agent để phân tích sức khỏe và độ ổn định của test suite.

Ngoài ra, `cy.prompt()` lưu lại ánh xạ giữa bước mô tả và phần tử đã tìm được; khi phần tử không còn khớp, lệnh gọi lại AI để suy luận lại theo ý định ban đầu của bước, tạo ra cơ chế tự phục hồi ở thời điểm chạy. Nhóm phát triển có thể chọn giữ `cy.prompt()` trong bộ test để tận dụng cơ chế này, hoặc export thành code Cypress tĩnh để chạy xác định trên CI [[25]](#cy-ref-25).

### 5.1.2 AI thay đổi quy trình kiểm thử từ A sang B

| Trước khi có AI | Khi dùng AI của Cypress | Tác động và giới hạn |
|---|---|---|
| Tự tìm selector và viết từng command | `cy.prompt()` sinh query/action từ mô tả tự nhiên | Giảm thời gian viết bước UI nhưng vẫn phải review code |
| Tự nghĩ assertion trong quá trình khám phá UI | Studio AI đề xuất assertion | Tăng tốc tạo test; đề xuất có thể chưa phản ánh đầy đủ nghiệp vụ |
| Đọc stack trace và log thủ công | AI Error Summaries tóm tắt failure | Rút ngắn thời gian triage nhưng không thay thế điều tra kỹ thuật |
| Đọc toàn bộ test để hiểu mục tiêu | Test Intent Summaries mô tả ý định | Hỗ trợ onboarding và review test |
| Tự dò vùng UI chưa được test | UI Coverage Test Generation đề xuất test | Hỗ trợ lấp khoảng trống nhưng vẫn cần ưu tiên theo rủi ro |
| Sao chép dữ liệu Cloud cho agent | Cloud MCP đưa ngữ cảnh trực tiếp cho agent | Phân tích thuận tiện hơn nhưng phụ thuộc Cloud và quyền truy cập |

<p align="center" style="text-align: center;"><em>Bảng 5.2. Sự thay đổi công đoạn kiểm thử khi dùng AI của Cypress.</em></p>

### 5.1.3 Đánh giá mức độ đáp ứng kỳ vọng và giới hạn

Sự thay đổi quan trọng là cách tiếp cận từ **viết selector và command hoàn toàn thủ công** sang **mô tả ý định rồi kiểm tra code AI sinh ra**. AI tác động mạnh nhất đến UI/DOM, form, component và luồng E2E vì đây là những nơi cần tìm element và tạo assertion. Tuy nhiên, `cy.prompt()` hiện chỉ hỗ trợ E2E trên browser Chromium, tối ưu cho prompt tiếng Anh, yêu cầu Cypress Cloud và chưa hỗ trợ các bước API như `cy.request()` [[25]](#cy-ref-25). Vì vậy, AI đã giảm đáng kể công việc lặp lại nhưng chưa thay thế kiến thức về Cypress, nghiệp vụ và chiến lược kiểm thử.

**Nhận định:**
- **Tích cực:** Cypress là framework mã nguồn mở có bộ AI đầy đủ nhất trong nhóm khảo sát, phủ cả bốn tác vụ đề xuất, giải thích lỗi, tóm tắt và MCP; code do AI sinh vẫn minh bạch trong Command Log và có thể export.
- **Tiêu cực:** Toàn bộ tính năng AI gắn với Cypress Cloud, làm tăng phụ thuộc vào dịch vụ trả phí; self-healing khi để `cy.prompt()` chạy ở runtime khiến test kém xác định hơn code tĩnh.
- **Mức đáp ứng kỳ vọng:** Đạt tốt ở mục tiêu tăng tốc viết test và triage lỗi; chưa đạt ở phạm vi (chỉ E2E, Chromium, chưa hỗ trợ API testing).

---

## 5.2 Puppeteer

### 5.2.1 Các tính năng AI hiện có

Puppeteer hiện không có Studio AI, AI failure explanation, AI summary hoặc Cloud MCP native trong core; tài liệu chính thức không liệt kê AI như một tính năng tích hợp [[3]](#pptr-ref-3) [[4]](#pptr-ref-4). Vì vậy, AI chỉ tham gia khi nhóm dự án chủ động kết nối mô hình hoặc dịch vụ bên ngoài với test code và artifact của Puppeteer.

AI bên ngoài có thể đề xuất selector, Page Object, test data và trường hợp biên hoặc tóm tắt console/network log. Puppeteer vẫn chịu trách nhiệm thực thi các thao tác xác định trên browser; kết quả do AI đề xuất cần được kiểm tra về độ ổn định, hallucination và nguy cơ lộ dữ liệu nhạy cảm.

Đáng chú ý, dù lõi Puppeteer không có AI, Puppeteer lại đang trở thành **lớp thực thi bên dưới cho các công cụ AI**. Điển hình là Chrome DevTools MCP do đội ngũ Chrome của Google phát triển: máy chủ MCP này dùng Puppeteer và Chrome DevTools Protocol để cho AI coding agent mở trình duyệt, đọc console, phân tích network và ghi performance trace [[AI-4]](#ai-ref-4). Nói cách khác, vai trò của Puppeteer dịch chuyển từ "thư viện cho người viết script" sang "công cụ để agent điều khiển trình duyệt".

### 5.2.2 AI thay đổi quy trình kiểm thử từ A sang B

| Công việc | Trước khi dùng AI | Khi kết hợp AI bên ngoài | Giới hạn |
|---|---|---|---|
| Sinh test | Viết kịch bản và code thủ công | Gợi ý test case hoặc skeleton Puppeteer từ requirement | Có thể sinh API/selector không tồn tại; cần review và chạy xác minh. |
| Tìm selector | Đọc DOM và chọn CSS/XPath thủ công | Đề xuất `data-testid`, ARIA hoặc Locator từ HTML | Selector có thể không ổn định khi UI thay đổi. |
| Sinh dữ liệu | Tự liệt kê happy path và boundary case | Mở rộng dữ liệu biên, negative case và tổ hợp đầu vào | Không tự biết ràng buộc nghiệp vụ nếu thiếu context. |
| Phân tích lỗi | Đọc log, screenshot, network và trace riêng lẻ | Tóm tắt artifact và gợi ý nguyên nhân khả dĩ | Có nguy cơ hallucination và lộ dữ liệu nhạy cảm. |
| Browser agent | Viết trước mọi bước điều khiển | AI lập kế hoạch, Puppeteer thực thi action cụ thể | Hành vi khó dự đoán hơn test xác định; cần giới hạn quyền và assertion. |

<p align="center" style="text-align: center;"><em>Bảng 5.3. Sự thay đổi công đoạn kiểm thử khi kết hợp Puppeteer với AI bên ngoài.</em></p>

### 5.2.3 Đánh giá mức độ đáp ứng kỳ vọng và giới hạn

Sự thay đổi tích cực là AI giảm thời gian khởi tạo test, mở rộng ý tưởng test case và hỗ trợ triage lượng log lớn. Sự thay đổi tiêu cực là test dễ chứa selector yếu, assertion hời hợt hoặc kết luận không có bằng chứng nếu nhóm tin hoàn toàn vào mô hình. AI đạt kỳ vọng tốt nhất ở vai trò trợ lý đề xuất và tóm tắt; quyết định PASS/FAIL vẫn phải dựa trên assertion xác định và dữ liệu thực do Puppeteer thu thập.

**Nhận định:**
- **Tích cực:** Không bị khóa vào nhà cung cấp AI nào; nhóm tự chọn mô hình và mức độ can thiệp. API CDP cấp thấp giúp Puppeteer trở thành nền tảng tốt cho các agent và MCP server.
- **Tiêu cực:** Mọi tích hợp AI đều phải tự xây dựng, tự bảo trì và tự kiểm soát rủi ro bảo mật dữ liệu; không có trải nghiệm AI "dùng ngay".
- **Mức đáp ứng kỳ vọng:** Chưa đạt nếu kỳ vọng là AI tích hợp sẵn trong công cụ; đạt ở vai trò hạ tầng thực thi cho hệ sinh thái AI bên ngoài.

---

## 5.3 Playwright

### 5.3.1 Các tính năng AI hiện có

Hiện nay Playwright đang tích hợp và mở rộng khả năng hỗ trợ của AI cho các tác vụ:
- **Studio AI / Codegen thông minh**: Công cụ ghi nhận thao tác của Playwright ứng dụng thuật toán suy luận để tự động lựa chọn các bộ định vị mang tính bền vững (ưu tiên role, label và test-id thay vì xpath cứng).
- **Giải thích nguyên nhân lỗi từ Trace Log**: Khi kết hợp với các trợ lý AI lập trình (như GitHub Copilot qua VS Code Extension), hệ thống có khả năng đọc tệp Trace và console log để phân tích nguyên nhân gây lỗi bài test và gợi ý đoạn code khắc phục.
- **Tích hợp thư viện AI bên thứ ba (ZeroStep AI, Playwright-AI)**: Cho phép viết kịch bản kết hợp ngôn ngữ tự nhiên, ví dụ `await ai('Click on the checkout button')`, trong đó mô hình LLM tự phân tích cây DOM để thực thi thao tác.

Bổ sung các tính năng AI chính thức được Playwright phát hành gần đây:
- **Nút "Copy prompt" (từ phiên bản 1.51)**: Trong HTML report, Trace Viewer và UI mode, mỗi lỗi có nút sao chép một prompt dựng sẵn gồm thông báo lỗi, đoạn code test và trạng thái trang, giúp dán ngay vào LLM để được giải thích nguyên nhân và gợi ý cách sửa. Tính năng có thể tắt bằng tùy chọn `noCopyPrompt` khi cần bảo vệ dữ liệu [[AI-1]](#ai-ref-1).
- **Playwright MCP (`@playwright/mcp`)**: Máy chủ MCP chính thức của Microsoft, cho phép AI coding agent điều khiển trình duyệt dựa trên **accessibility snapshot** (cây ngữ nghĩa có mã tham chiếu cho từng phần tử) thay vì ảnh chụp màn hình, nên không bắt buộc dùng mô hình thị giác và tốn ít token hơn [[AI-3]](#ai-ref-3).
- **Playwright Test Agents (từ phiên bản 1.56)**: Bộ ba agent gồm **planner** (khám phá ứng dụng và viết kế hoạch test dạng Markdown), **generator** (chuyển kế hoạch thành file `.spec.ts` chạy được) và **healer** (chạy test, phát hiện lỗi do locator hỏng và đề xuất bản vá). Các agent được khởi tạo bằng lệnh `npx playwright init-agents --loop=vscode|claude|opencode` [[AI-2]](#ai-ref-2).

### 5.3.2 AI thay đổi quy trình kiểm thử từ A sang B

**Đánh giá sự chuyển dịch nhờ AI:**
- *Từ A (Mô hình thủ công)*: Kỹ sư phải tự viết toàn bộ selector, liên tục bảo trì khi DOM thay đổi, tốn nhiều thời gian đọc log để tìm nguyên nhân test fail.
- *Sang B (Mô hình AI hỗ trợ)*: AI hỗ trợ sinh mã khung, gợi ý locator tối ưu và giải thích nhanh lỗi thực thi.

| Công đoạn | Trước khi có AI (A) | Khi có AI (B) | Tác động và giới hạn |
| --- | --- | --- | --- |
| Lập kế hoạch test | QA tự khám phá ứng dụng và viết test plan | Planner agent khám phá ứng dụng, sinh test plan Markdown | Tăng tốc giai đoạn đầu; kế hoạch cần QA duyệt theo rủi ro nghiệp vụ |
| Viết script | Viết tay hoặc dùng Codegen ghi thao tác | Generator agent sinh `.spec.ts` từ kế hoạch, dùng locator ổn định | Code vẫn là Playwright chuẩn, dễ review; assertion có thể còn nông |
| Phân tích lỗi | Mở trace, đọc stack trace và log thủ công | "Copy prompt" đóng gói ngữ cảnh lỗi cho LLM | Rút ngắn triage; prompt có thể chứa dữ liệu nhạy cảm của trang |
| Bảo trì khi UI đổi | Sửa từng locator bị hỏng | Healer agent chạy lại, chẩn đoán và đề xuất patch | Giảm công bảo trì; bản vá là thay đổi code nên cần review như PR |
| Kết nối với agent | Agent không có cách chuẩn để điều khiển trình duyệt | Playwright MCP cung cấp công cụ điều khiển qua accessibility snapshot | Xác định hơn so với định vị bằng ảnh; kém hiệu quả với Canvas/WebGL |

<p align="center" style="text-align: center;"><em>Bảng 5.4. Sự thay đổi công đoạn kiểm thử khi dùng AI của Playwright.</em></p>

### 5.3.3 Đánh giá mức độ đáp ứng kỳ vọng và giới hạn

- *Kỳ vọng và giới hạn*: AI đã giúp giảm đáng kể thời gian viết test ban đầu, tuy nhiên ở cấp độ kiểm thử chuyên sâu cho doanh nghiệp, việc kiểm soát trực tiếp bằng mã nguồn TypeScript/Python vẫn là yếu tố quyết định để đảm bảo tính xác định và ổn định của hệ thống CI/CD.

Điểm đặc biệt trong cách Playwright tích hợp AI là **AI chỉ tham gia ở giai đoạn tạo và bảo trì test, còn giai đoạn chạy test vẫn hoàn toàn xác định**. Kết quả đầu ra của planner, generator và healer đều là file Markdown hoặc code Playwright thông thường được commit vào repository, nên mỗi lần chạy CI không gọi mô hình, không phát sinh chi phí suy luận và không có yếu tố ngẫu nhiên. Đây là khác biệt lớn so với các công cụ self-healing ở runtime như testRigor hay mabl. Đổi lại, Playwright không tự giải thích lỗi trong báo cáo mà dựa vào trợ lý AI bên ngoài, và các Test Agents phụ thuộc vào môi trường coding agent mà nhóm đang dùng.

**Nhận định:**
- **Tích cực:** Mô hình "AI sinh code, code chạy xác định" giữ được độ ổn định của CI/CD; Playwright MCP đã trở thành một chuẩn phổ biến để agent điều khiển trình duyệt.
- **Tiêu cực:** Phải có kỹ năng lập trình để review code AI sinh ra; tính năng giải thích lỗi và tóm tắt không có sẵn trong report mà phải qua LLM bên ngoài.
- **Mức đáp ứng kỳ vọng:** Đạt tốt với đội ngũ kỹ sư muốn tăng tốc mà vẫn kiểm soát code; chưa phù hợp với QA không lập trình muốn tạo test hoàn toàn bằng ngôn ngữ tự nhiên.

---

## 5.4 TestRigor

### 5.4.1 Các tính năng AI hiện có

Là một nền tảng "AI-Native", testRigor tích hợp trí tuệ nhân tạo vào cốt lõi vận hành của toàn bộ hệ thống:
- **Studio AI sinh kịch bản tự động**: Chỉ cần cung cấp URL trang web và mô tả tổng quan, AI sẽ tự động phân tích cấu trúc ứng dụng và tạo ra các test case mẫu hoàn chỉnh mà không cần con người viết tay.
- **AI Computer Vision & OCR**: Phân tích và tương tác với các phần tử giao diện dựa trên hình ảnh thị giác thay vì bám vào mã nguồn HTML, giúp việc định vị không bị ảnh hưởng bởi thay đổi kỹ thuật bên dưới.
- **Tự động phục hồi kịch bản (Self-Healing)**: Khi ứng dụng thay đổi layout, đổi màu sắc, nhãn nút bấm hoặc cấu trúc thẻ, AI tự động thích ứng và sửa đổi bộ định vị để bài test tiếp tục vượt qua thành công, giảm thiểu tối đa các cảnh báo lỗi giả.
- **Hỗ trợ Cloud MCP (Model Context Protocol)**: testRigor là công cụ tiên phong hỗ trợ chuẩn giao thức MCP, cho phép các AI Coding Agents (như Claude Code, Antigravity) trực tiếp điều khiển, kích hoạt và quản lý các bài test trong quy trình phát triển phần mềm tự trị.

### 5.4.2 AI thay đổi quy trình kiểm thử từ A sang B

**Đánh giá sự chuyển dịch nhờ AI:**
- *Từ A (Kiểm thử bám vào DOM truyền thống)*: Phụ thuộc vào kỹ sư code, kịch bản liên tục đứt gãy khi dev sửa giao diện, mất 70% thời gian cho việc bảo trì kịch bản cũ.
- *Sang B (Kiểm thử AI-driven bằng ngôn ngữ tự nhiên)*: Kịch bản được viết bằng tiếng Anh tự nhiên, AI tự suy luận và tự sửa chữa, mở rộng kiểm thử cho toàn bộ thành viên trong nhóm dự án.

| Công đoạn | Trước khi có AI (A) | Khi có AI (B) | Tác động và giới hạn |
| --- | --- | --- | --- |
| Tạo test case | Kỹ sư automation viết code theo test case thủ công | AI sinh bộ test mẫu từ URL và mô tả ứng dụng | Tạo nhanh bộ test ban đầu; test sinh tự động thường chỉ phủ luồng phổ biến |
| Người viết test | Chỉ người biết lập trình | BA, PM, manual QA viết bằng Plain English | Mở rộng người tham gia; câu lệnh mơ hồ có thể bị diễn giải sai |
| Định vị phần tử | XPath/CSS gắn với cấu trúc DOM | Vision & OCR theo nội dung hiển thị và vị trí tương đối | Bền với refactor DOM; có thể nhầm khi nhiều phần tử giống nhau |
| Bảo trì | Sửa script mỗi khi giao diện đổi | Self-healing tự điều chỉnh khi nhãn, layout thay đổi | Giảm lỗi giả; có nguy cơ che đi thay đổi UI mà test đáng lẽ phải báo |
| Tích hợp quy trình | Chạy test qua CI và đọc kết quả thủ công | AI coding agent kích hoạt và quản lý test qua MCP | Gắn kiểm thử vào vòng lặp phát triển của agent; phụ thuộc nền tảng Cloud |

<p align="center" style="text-align: center;"><em>Bảng 5.5. Sự thay đổi công đoạn kiểm thử khi dùng AI của testRigor.</em></p>

### 5.4.3 Đánh giá mức độ đáp ứng kỳ vọng và giới hạn

- *Kỳ vọng và giới hạn*: AI của testRigor đã giải quyết xuất sắc bài toán bảo trì và đơn giản hóa kịch bản, tuy nhiên độ trễ từng bước trên Cloud sẽ cao hơn so với mã nguồn chạy trực tiếp trên máy trạm, và chi phí bản quyền SaaS là yếu tố doanh nghiệp cần cân nhắc.

Ngoài các giới hạn trên, cần lưu ý rằng khi AI đảm nhận cả việc định vị lẫn tự sửa kịch bản, người kiểm thử khó biết chính xác bài test đã thao tác trên phần tử nào nếu không xem lại ảnh chụp từng bước. Self-healing giúp giảm lỗi giả, nhưng nếu một nút quan trọng bị đổi nhãn sai do lỗi của lập trình viên, việc test vẫn PASS có thể bỏ sót lỗi thật. Ngoài ra, testRigor tập trung mạnh vào khâu tạo và duy trì test, còn khâu giải thích nguyên nhân lỗi chủ yếu dựa vào bằng chứng ảnh, video để con người tự phân tích, chưa có bản tóm tắt nguyên nhân bằng AI rõ ràng như Cypress hay mabl.

**Nhận định:**
- **Tích cực:** Thay đổi lớn nhất là ai cũng có thể viết test; chi phí bảo trì giảm rõ rệt nhờ định vị theo thị giác và self-healing.
- **Tiêu cực:** Mất một phần khả năng kiểm soát chi tiết, phụ thuộc Cloud và chi phí SaaS, tốc độ thực thi chậm hơn script cục bộ.
- **Mức đáp ứng kỳ vọng:** Đạt tốt ở mục tiêu giảm bảo trì và hạ rào cản kỹ thuật; còn hạn chế ở giải thích nguyên nhân lỗi và minh bạch quyết định của AI.

---

## 5.5 Stagehand

### 5.5.1 Các tính năng AI hiện có

Stagehand được thiết kế xoay quanh AI ngay từ đầu, nhưng tách bạch rõ phần việc của AI và phần việc của chương trình kiểm thử:
- **Thực thi bằng ngôn ngữ tự nhiên (`act()`)**: Diễn giải một chỉ dẫn như "Click Áp dụng beside the coupon input" thành thao tác trên trang.
- **Tìm kiếm và đề xuất hành động (`observe()`)**: Trả về danh sách Action kèm selector để chương trình kiểm tra trước khi thực hiện; đây là điểm giúp người viết test giữ quyền quyết định.
- **Trích xuất dữ liệu theo schema (`extract()`)**: Đọc nội dung trang và ánh xạ vào cấu trúc Zod có kiểu dữ liệu rõ ràng.
- **Self-heal, replay Action và cache**: Tái sử dụng Action đã lưu và suy luận lại khi selector không còn giải quyết được, giúp giảm số lần gọi mô hình.
- **Kết nối agent qua MCP và WebMCP**: Cung cấp công cụ cho agent framework hoặc coding agent bên ngoài.

Stagehand v4 bỏ `agent()` tích hợp. Người phát triển có thể viết script để gọi từng API hoặc kết nối công cụ với agent framework/coding agent qua tích hợp được tài liệu hỗ trợ. MCP trong trường hợp này là cách cung cấp công cụ cho agent bên ngoài; nó không tự bổ sung test oracle hoặc biến một phiên automation thành bài kiểm thử hoàn chỉnh.

WebMCP là giao diện để website cung cấp công cụ cho chương trình gọi. Nó có thể giúp thực hiện một tác vụ theo cấu trúc, nhưng việc gọi công cụ của trang không xác nhận các nút và biểu mẫu của UI hoạt động đúng. Khả năng xem phiên, log và metrics hỗ trợ phân tích; không nên mô tả thành hệ thống tự tìm nguyên nhân gốc hoặc tự kết luận chất lượng ứng dụng.

### 5.5.2 AI thay đổi quy trình kiểm thử từ A sang B

| Công đoạn | Automation truyền thống | Khi dùng AI của Stagehand | Tác động và giới hạn |
| --- | --- | --- | --- |
| Tìm mục tiêu | Người viết định nghĩa locator | `observe()` trả Action và selector theo mô tả | Giảm công tìm locator; chương trình phải chọn đúng kết quả. |
| Thực thi thao tác | Click/fill trên mục tiêu đã biết | `act()` diễn giải chỉ dẫn hoặc chạy Action | Dễ viết bước tự nhiên; thành công thao tác chưa phải pass nghiệp vụ. |
| Đọc dữ liệu | Chọn DOM và parse | `extract()` ánh xạ nội dung vào schema | Cấu trúc đầu ra rõ; nội dung vẫn cần đối chiếu. |
| UI thay đổi | Sửa selector khi cần | Self-heal suy luận lại trong điều kiện hỗ trợ | Có thể giảm gián đoạn nhưng che một số thay đổi UI cần báo. |
| Chạy lặp | Lặp lệnh xác định | Replay Action/cache có thể giảm suy luận | Cần theo dõi cache hit và tính phù hợp của Action đã lưu. |
| Kiểm chứng kết quả | Assertion đã lập trình | AI thu thập dữ liệu, assertion xác định so với kỳ vọng | Quy tắc nghiệp vụ vẫn phải được người viết test định nghĩa. |

<p align="center" style="text-align: center;"><em>Bảng 5.6. Phần việc AI hỗ trợ và phần việc chương trình kiểm thử giữ lại (Stagehand).</em></p>

`observe()` hữu ích khi muốn xem AI đã tìm gì trước khi thực hiện. Chẳng hạn, chương trình yêu cầu tìm ô mã giảm giá, kiểm tra tập Action, rồi dùng selector đã chọn để điền dữ liệu. Các bước ổn định như mở URL và so sánh tổng tiền tiếp tục dùng lệnh trực tiếp. Cách này làm rõ bước nào cần suy luận và bước nào có hành vi xác định.

Replay Action và cache có thể giảm số lần gọi mô hình. Khi self-heal hoạt động, người kiểm thử cần xem lý do: nếu nút “Thanh toán” bắt buộc phải có nhưng AI tìm một đường khác để hoàn tất đơn, test có thể bỏ qua lỗi trải nghiệm.

### 5.5.3 Đánh giá mức độ đáp ứng kỳ vọng và giới hạn

Stagehand cung cấp cách phối hợp AI với mã điều khiển browser, thuận lợi khi cần nhận diện trang có cấu trúc biến đổi. Mức tiết kiệm công sức cần đo trên cùng bộ test và cùng biến thể UI. Một lệnh ngắn vẫn có thể cần suy luận, phát sinh chi phí và trả kết quả không ổn định; số dòng script không phản ánh đầy đủ hiệu quả kiểm thử. Lần chạy EShop xác định đã kiểm tra cả UI và đơn hàng qua API, ghi nhận 5 assertion PASS và 2 FAIL. Chưa gọi mô hình nên chưa kết luận độ chính xác định vị hay chi phí AI thực tế.

**Nhận định:**
- **Tích cực:** Mô hình "AI tìm – chương trình quyết định" (`observe()` rồi mới thao tác) là cách kiểm soát rủi ro AI rõ ràng nhất trong nhóm SDK; cache và replay giúp hạn chế chi phí suy luận khi chạy lặp.
- **Tiêu cực:** Không có giải thích lỗi hay tóm tắt kết quả bằng AI; Stagehand không phải test runner nên nhóm phải tự bổ sung assertion và tổ chức test; self-heal có thể che lỗi trải nghiệm.
- **Mức đáp ứng kỳ vọng:** Đạt ở mục tiêu giảm công viết locator cho trang biến động; chưa có số liệu thực nghiệm về độ chính xác và chi phí AI trong phạm vi demo của nhóm.

---

## 5.6 Midscene

### 5.6.1 Các tính năng AI hiện có

Midscene đưa AI thị giác vào toàn bộ chu trình thao tác và kiểm tra giao diện:
- **Lập kế hoạch nhiều bước (`aiAct()`)**: Agent quan sát ảnh chụp màn hình, lập kế hoạch và thực hiện chuỗi thao tác theo một mục tiêu mô tả bằng ngôn ngữ tự nhiên.
- **Thao tác tức thời (`aiTap()`, `aiInput()`, `aiHover()`, `aiScroll()`...)**: AI chỉ cần định vị mục tiêu trên ảnh cho một hành động đã biết.
- **Trích xuất và hỏi đáp giao diện (`aiQuery()`, `aiNumber()`, `aiBoolean()`, `aiAsk()`)**: Đọc dữ liệu hiển thị và trả về kết quả có cấu trúc.
- **Assertion bằng ngôn ngữ tự nhiên (`aiAssert()`, `aiWaitFor()`)**: Kiểm tra điều kiện thị giác khó biểu đạt bằng DOM, ví dụ thông báo có bị modal che hay không.
- **Quan sát liên tục (`startObserving()`)** và **cache kế hoạch/định vị**: Ghi chuỗi khung hình để truy vấn trạng thái thoáng qua và tái sử dụng kết quả suy luận phù hợp.

Playground giúp thử prompt và xem khả năng tương tác/nhận diện trước khi đưa vào test. Skills và CLI cho phép coding agent bên ngoài điều khiển giao diện bằng Midscene. Custom Node trong Midscene Test giúp đưa thao tác nghiệp vụ do lập trình viên định nghĩa vào YAML. Các chức năng này hỗ trợ viết và thực thi test, không mặc định cung cấp hệ thống tự giải thích nguyên nhân gốc của mọi lỗi.

Midscene hiện đã ngừng cung cấp MCP server; 1.9.8 là phiên bản cuối có MCP. Với phiên bản khảo sát 1.17.2, hướng tích hợp coding agent là Skills/CLI theo tài liệu hiện hành.

### 5.6.2 AI thay đổi quy trình kiểm thử từ A sang B

| Công đoạn | Automation truyền thống | Khi dùng AI của Midscene | Tác động và giới hạn |
| --- | --- | --- | --- |
| Nhận diện mục tiêu | Người viết chọn locator | Mô hình định vị từ ảnh và mô tả | Giảm công viết bộ định vị; có thể nhận nhầm icon hoặc vùng giống nhau. |
| Chọn bước tiếp theo | Script quy định chuỗi bước | `aiAct()` quan sát và lập kế hoạch lại | Linh hoạt với UI biến động; cần điều kiện dừng và phạm vi rõ. |
| Đọc dữ liệu | Selector và quy tắc parse | Nhóm insight diễn giải nội dung UI | Hữu ích khi cấu trúc đổi; có rủi ro sai số, bỏ sót dòng. |
| Kiểm tra giao diện | Assertion text/thuộc tính/snapshot | `aiAssert()` đánh giá điều kiện thị giác | Biểu đạt được yêu cầu theo cách người dùng thấy; kết luận có thể sai. |
| Trạng thái thoáng qua | Chờ DOM hoặc bắt sự kiện | Ghi chuỗi khung hình rồi truy vấn | Có thể xem lại toast đã mất, nhưng phụ thuộc nhịp ghi. |
| UI thay đổi | Sửa locator khi hợp đồng định vị đổi | Định vị lại bằng ảnh, cache phù hợp được tái dùng | Có thể giảm công sửa; cũng có thể bỏ qua thay đổi đáng lẽ test phải báo. |

<p align="center" style="text-align: center;"><em>Bảng 5.7. Phần việc chuyển từ quy tắc tường minh sang suy luận thị giác (Midscene).</em></p>

Ví dụ, thông báo “thành công” có trong DOM nhưng bị modal che. Một assertion chỉ kiểm tra text chưa diễn đạt đủ yêu cầu người dùng phải nhìn thấy thông báo. Midscene có thể bổ sung kiểm tra thị giác về modal và vùng hiển thị. Số tiền vẫn cần phép so sánh chính xác; mô hình đọc đúng thông báo chưa chứng minh phép tính giảm giá đúng.

### 5.6.3 Đánh giá mức độ đáp ứng kỳ vọng và giới hạn

Midscene đã có API thực hiện và kiểm tra UI theo mô tả tự nhiên. Cần chạy cùng bộ test trên UI gốc, UI đổi bố cục và UI cố ý chứa lỗi để xác định lợi ích thực tế. Một lời gọi `aiAct()` có thể gồm nhiều lượt quan sát và suy luận; số dòng code không đại diện cho thời gian hoặc chất lượng phát hiện lỗi. Lần chạy EShop xác định đã kiểm tra cả UI và đơn hàng qua API, ghi nhận 5 assertion PASS và 2 FAIL. Chưa gọi mô hình AI nên chưa kết luận độ chính xác định vị hoặc mức tiết kiệm chi phí AI.

**Nhận định:**
- **Tích cực:** Là công cụ duy nhất trong nhóm kiểm tra được "những gì người dùng thực sự nhìn thấy", kể cả nội dung Canvas không có phần tử DOM; HTML report trực quan giúp xem lại từng bước AI đã làm.
- **Tiêu cực:** Kết quả phụ thuộc chất lượng mô hình thị giác và độ rõ của ảnh; `aiAssert()` có thể kết luận sai nên không thể thay thế phép so sánh số liệu chính xác; việc ngừng MCP cho thấy hướng tích hợp agent còn đang thay đổi.
- **Mức đáp ứng kỳ vọng:** Đạt ở khả năng biểu đạt yêu cầu kiểm thử theo góc nhìn người dùng; chưa đủ độ tin cậy để AI tự quyết định PASS/FAIL với các kiểm tra nghiệp vụ quan trọng.

---

## 5.7 Selenium

### 5.7.1 Các tính năng AI hiện có

Selenium **không tích hợp AI trong lõi**. WebDriver, Selenium Grid và Selenium IDE đều hoạt động theo cơ chế xác định: người kiểm thử viết hoặc ghi lại thao tác, chọn locator và tự viết assertion. Selenium IDE có chức năng ghi thao tác (record & playback) và lưu nhiều locator dự phòng cho một phần tử, nhưng đây là quy tắc cố định, không phải suy luận bằng mô hình AI. Bảng tổng kết trong báo cáo Selenium của nhóm cũng ghi nhận khả năng tích hợp AI của Selenium là "không có sẵn nhưng có thể tích hợp".

Tuy vậy, nhờ hệ sinh thái lớn và lâu đời, AI có thể được bổ sung vào Selenium thông qua các thành phần bên ngoài:
- **Self-healing qua thư viện bên thứ ba (Healenium)**: Healenium bọc WebDriver thành `SelfHealingDriver`, lưu thông tin phần tử ở các lần chạy thành công; khi locator không còn tìm thấy phần tử, thuật toán so sánh cây DOM chấm điểm các ứng viên trên trang hiện tại, chọn locator thay thế để test tiếp tục và ghi lại báo cáo kèm ảnh chụp [[AI-5]](#ai-ref-5).
- **Trợ lý AI lập trình (GitHub Copilot, ChatGPT, Gemini...)**: Sinh Page Object, locator, dữ liệu kiểm thử hoặc giải thích stack trace `NoSuchElementException`, `TimeoutException` từ log.
- **MCP server cộng đồng cho Selenium**: Một số dự án mã nguồn mở bọc WebDriver thành công cụ MCP để AI agent mở trình duyệt, tìm phần tử và thao tác; đây không phải sản phẩm chính thức của dự án Selenium.
- **WebDriver BiDi**: Giao thức hai chiều của Selenium 4 cho phép nhận sự kiện console, lỗi JavaScript và network theo thời gian thực [[AI-6]](#ai-ref-6). Bản thân BiDi không phải AI, nhưng cung cấp dữ liệu phong phú hơn để các công cụ AI phân tích lỗi.
- **Browser Use như một hướng thay thế**: Với các tác vụ cần AI tự ra quyết định, nhóm có thể dùng Browser Use (mục 5.8) thay vì cố gắng đưa AI vào Selenium.

### 5.7.2 AI thay đổi quy trình kiểm thử từ A sang B

- *Từ A (Selenium thuần)*: Kỹ sư tự chọn locator, tự viết wait và assertion; mỗi lần giao diện thay đổi, hàng loạt test báo `NoSuchElementException` và phải sửa thủ công; khi test fail, kỹ sư tự đọc log, screenshot để tìm nguyên nhân.
- *Sang B (Selenium kết hợp AI bên ngoài)*: Trợ lý AI sinh khung Page Object và locator, Healenium tự thay locator hỏng trong lúc chạy, LLM hỗ trợ đọc log và giải thích lỗi; tuy nhiên mọi thành phần AI đều do nhóm tự lắp ghép.

| Công đoạn | Trước khi có AI (A) | Khi kết hợp AI (B) | Tác động và giới hạn |
| --- | --- | --- | --- |
| Viết script | Viết tay toàn bộ code WebDriver | Trợ lý AI sinh Page Object, locator, test data | Giảm thời gian khởi tạo; code sinh ra có thể dùng API cũ hoặc locator yếu |
| Bảo trì locator | Sửa thủ công khi DOM thay đổi | Healenium chọn locator thay thế trong lúc chạy | Giảm test đỏ do thay đổi nhỏ; cần thêm backend lưu trữ và review báo cáo healing |
| Phân tích lỗi | Đọc stack trace, screenshot thủ công | LLM tóm tắt log và gợi ý nguyên nhân | Rút ngắn triage; có thể suy đoán sai nếu thiếu ngữ cảnh ứng dụng |
| Kết nối agent | Không có | MCP server cộng đồng cho agent điều khiển WebDriver | Mở rộng khả năng; độ trưởng thành và bảo mật phụ thuộc từng dự án |
| Kiểm thử thăm dò | Phải viết trước mọi bước | Chuyển sang công cụ agent như Browser Use | Linh hoạt hơn nhưng không còn là Selenium thuần |

<p align="center" style="text-align: center;"><em>Bảng 5.8. Sự thay đổi công đoạn kiểm thử khi kết hợp Selenium với AI bên ngoài.</em></p>

### 5.7.3 Đánh giá mức độ đáp ứng kỳ vọng và giới hạn

Với Selenium, AI chưa làm thay đổi bản chất công cụ mà chỉ **bổ sung các lớp hỗ trợ xung quanh**. Đây vừa là điểm yếu vừa là điểm mạnh. Điểm yếu là Selenium tụt lại so với Cypress, Playwright hay Katalon về trải nghiệm AI tích hợp sẵn: không có Studio AI, không có giải thích lỗi trong báo cáo, không có MCP chính thức. Điểm mạnh là cơ chế thực thi hoàn toàn xác định của WebDriver được giữ nguyên, phù hợp với regression và data-driven testing cần kết quả lặp lại chính xác qua hàng nghìn lần chạy. Self-healing kiểu Healenium cũng cần được dùng thận trọng: nếu không review báo cáo healing, test có thể PASS trên một phần tử khác với ý định ban đầu.

**Nhận định:**
- **Tích cực:** Giữ tính xác định và khả năng kiểm soát tuyệt đối; hệ sinh thái mở cho phép chọn bất kỳ giải pháp AI nào mà không bị khóa vào nhà cung cấp.
- **Tiêu cực:** Không có AI tích hợp sẵn; mọi lợi ích từ AI đều đòi hỏi công sức tích hợp, bảo trì và đánh giá bảo mật riêng.
- **Mức đáp ứng kỳ vọng:** Chưa đạt nếu kỳ vọng AI hỗ trợ ngay trong công cụ; đạt ở vai trò nền tảng ổn định để ghép thêm các lớp AI khi cần.

---

## 5.8 Browser Use

### 5.8.1 Các tính năng AI hiện có

Điểm đổi mới nổi bật của **Browser Use** so với các công cụ kiểm thử truyền thống như Selenium nằm ở việc **tích hợp trí tuệ nhân tạo (AI) trực tiếp vào quá trình điều khiển trình duyệt**. Trong khi Selenium hoạt động theo cơ chế *Script-based*, yêu cầu người kiểm thử xây dựng trước các kịch bản với thao tác, bộ định vị phần tử (Locator) và điều kiện kiểm tra cụ thể, Browser Use áp dụng cơ chế *Agent-based*, cho phép người dùng mô tả mục tiêu kiểm thử bằng ngôn ngữ tự nhiên. Thay vì chỉ thực hiện tuần tự các lệnh được lập trình sẵn, AI Agent có thể tự xác định những hành động cần thiết để hoàn thành mục tiêu.

Về mặt kỹ thuật, Browser Use tích hợp **mô hình ngôn ngữ lớn (LLM) làm thành phần xử lý và ra quyết định trung tâm của AI Agent**. Công cụ kết nối LLM với trình duyệt thông qua một lớp điều khiển, cung cấp cho mô hình thông tin về trạng thái trang web, các phần tử có thể tương tác, nội dung trang và ảnh chụp màn hình khi cần thiết. Dựa trên thông tin này cùng với mục tiêu ban đầu, LLM phân tích tình huống và lựa chọn hành động phù hợp như nhấp chuột, nhập dữ liệu hoặc điều hướng trang. Browser Use sau đó thực thi hành động trên trình duyệt, thu thập kết quả và tiếp tục cung cấp trạng thái mới cho LLM. Quá trình **Quan sát – Phân tích – Hành động (Observe – Reason – Act)** được lặp lại cho đến khi Agent hoàn thành tác vụ hoặc đạt giới hạn thực thi. Nhờ kiến trúc này, Browser Use có thể kết hợp với nhiều mô hình AI khác nhau mà không phụ thuộc hoàn toàn vào một nhà cung cấp LLM cụ thể.

Đối chiếu với các nhóm tác vụ AI của phần này, Browser Use hỗ trợ:
- **Đề xuất và thực thi**: Giao task bằng ngôn ngữ tự nhiên; agent tự lập kế hoạch và thao tác, có thể mở rộng bằng custom tool do lập trình viên định nghĩa.
- **Giải thích từng bước**: Ở mỗi bước, agent ghi lại đánh giá kết quả bước trước, bộ nhớ ngữ cảnh và mục tiêu kế tiếp trong lịch sử thực thi, giúp người kiểm thử hiểu vì sao agent chọn hành động đó. Đây là giải thích hành vi của agent, không phải phân tích nguyên nhân lỗi của ứng dụng.
- **Tóm tắt**: Kết quả cuối cùng do agent tổng hợp và có thể ép theo định dạng đầu ra có cấu trúc.
- **MCP**: Browser Use có thể chạy như một MCP server để các AI client (Claude Desktop, Cursor...) gọi công cụ điều khiển trình duyệt [[AI-7]](#ai-ref-7).

### 5.8.2 AI thay đổi quy trình kiểm thử từ A sang B

Sự đổi mới quan trọng của cách tiếp cận này là **chuyển từ tự động hóa dựa trên kịch bản cố định sang tự động hóa dựa trên mục tiêu**. Khi giao diện ứng dụng thay đổi hoặc xuất hiện tình huống chưa được dự đoán trước, Agent có thể quan sát lại và điều chỉnh phương án thực hiện thay vì nhất thiết phải sửa đổi test script như trong các kịch bản truyền thống. Điều này giúp giảm công sức xây dựng và bảo trì kịch bản đối với một số tác vụ, đồng thời mở rộng khả năng ứng dụng trong **Exploratory Testing và End-to-End Testing**, nơi các bước thực hiện có thể phức tạp hoặc khó xác định hoàn toàn từ đầu.

| Công đoạn | Trước khi có AI (A – Script-based) | Khi có AI (B – Agent-based) | Tác động và giới hạn |
| --- | --- | --- | --- |
| Đặc tả test | Viết từng bước, locator, wait | Mô tả mục tiêu bằng ngôn ngữ tự nhiên | Viết nhanh, dễ đọc; mục tiêu mơ hồ dẫn đến hành vi khó đoán |
| Điều hướng | Đường đi cố định trong script | Agent tự chọn đường đi theo trạng thái trang | Thích ứng với UI thay đổi; mỗi lần chạy có thể đi đường khác nhau |
| Xử lý tình huống bất ngờ | Test fail khi gặp popup, bước lạ | Agent quan sát lại và điều chỉnh | Giảm fail do môi trường; có thể "vượt qua" lỗi thật mà test nên báo |
| Kiểm thử thăm dò | Phải có người thao tác thủ công | Agent tự khám phá theo mục tiêu | Mở rộng độ phủ thăm dò; kết luận cần con người xác minh |
| Kiểm chứng | Assertion xác định | Agent tự đánh giá hoàn thành tác vụ | Không đủ tin cậy cho nghiệp vụ quan trọng; vẫn cần assertion độc lập |
| Chi phí vận hành | Gần như bằng 0 khi chạy lại | Mỗi bước gọi LLM | Phát sinh chi phí token và độ trễ |

<p align="center" style="text-align: center;"><em>Bảng 5.9. Sự thay đổi công đoạn kiểm thử khi chuyển từ Script-based sang Agent-based (Browser Use).</em></p>

### 5.8.3 Đánh giá mức độ đáp ứng kỳ vọng và giới hạn

Tuy nhiên, khả năng tự ra quyết định của AI cũng tạo ra những thách thức mới. Do phụ thuộc vào LLM, **kết quả thực thi có thể thiếu tính nhất quán và khó tái lập**, ngay cả khi sử dụng cùng một yêu cầu kiểm thử. Ngoài ra, việc liên tục trao đổi dữ liệu với mô hình có thể làm tăng thời gian xử lý, phát sinh chi phí và đặt ra yêu cầu bảo vệ dữ liệu khi sử dụng dịch vụ AI bên ngoài. Đặc biệt, Agent hoàn thành một tác vụ không đồng nghĩa với việc ứng dụng đã đáp ứng chính xác tất cả yêu cầu kiểm thử; những trường hợp cần độ tin cậy cao vẫn nên sử dụng các cơ chế xác minh độc lập như Assertions. Vì vậy, **Browser Use không đơn thuần thay thế Selenium mà mở ra một hướng tiếp cận bổ sung**, trong đó AI đảm nhận việc phân tích và điều phối hành động, còn các công cụ kiểm thử truyền thống tiếp tục có lợi thế về tính xác định, khả năng kiểm soát và độ ổn định.

**Nhận định:**
- **Tích cực:** Thay đổi mạnh nhất về tư duy trong nhóm khảo sát: từ "viết kịch bản" sang "giao mục tiêu"; rất phù hợp cho kiểm thử thăm dò và các luồng khó xác định trước.
- **Tiêu cực:** Thiếu tính tái lập, phát sinh chi phí LLM, và agent có xu hướng tìm cách hoàn thành tác vụ nên có thể bỏ qua lỗi trải nghiệm; chưa có báo cáo kiểm thử chuyên dụng.
- **Mức đáp ứng kỳ vọng:** Đạt ở khả năng tự động hóa linh hoạt bằng ngôn ngữ tự nhiên; chưa đạt kỳ vọng làm công cụ regression chính thức vì độ ổn định và khả năng kiểm chứng còn hạn chế.

---

## 5.9 Katalon Studio

### 5.9.1 Các tính năng AI hiện có

Katalon tích hợp sâu trí tuệ nhân tạo xuyên suốt vòng đời từ thiết kế kịch bản, thực thi tự phục hồi đến phân tích kết quả:
- **Katalon AI Assistant / StudioAssist (Đề xuất & Sinh mã)**: Trợ lý AI tích hợp trực tiếp trong IDE với hai chế độ *Ask mode* và *Agent mode*, hỗ trợ chuyển đổi mô tả ngôn ngữ tự nhiên (comment) thành mã kịch bản Groovy sử dụng đúng các Custom Keyword và Test Object có sẵn trong dự án. Người dùng có thể dùng dịch vụ AI tích hợp của gói Enterprise hoặc kết nối API Key cá nhân (OpenAI, Azure OpenAI, Google Gemini, AWS Bedrock). [6]
- **Giải thích kịch bản và chẩn đoán nguyên nhân lỗi**: StudioAssist có khả năng đọc đoạn mã Groovy phức tạp để sinh tài liệu tóm tắt cho thành viên mới, đồng thời phân tích stack trace trong Execution Log để giải thích nguyên nhân gốc rễ khiến bước kiểm thử thất bại và đề xuất hướng sửa mã.
- **Tích hợp máy chủ MCP (Model Context Protocol)**: Các phiên bản Katalon Studio mới tích hợp sẵn **Katalon Built-in MCP Servers** (bao gồm endpoint tài liệu `https://mcp.katalon.com/mcp` và kết nối ngữ cảnh dự án), cho phép trợ lý AI truy vấn chính xác tài liệu chuẩn cũng như cấu trúc project hiện hành thay vì suy đoán hàm không tồn tại. [7]
- **AI Self-healing & TrueTest**: Ở giai đoạn chạy, Self-healing tự động khôi phục các locator bị hỏng; ở cấp nền tảng doanh nghiệp, *Katalon TrueTest* còn ứng dụng AI phân tích hành vi người dùng thật trên production để tự động phát hiện luồng nghiệp vụ thiếu độ phủ và sinh kịch bản kiểm thử hồi quy.

### 5.9.2 AI thay đổi quy trình kiểm thử từ A sang B

**Đánh giá sự chuyển dịch nhờ AI:**
- *Từ A (Trước khi có AI)*: Manual QA bị giới hạn trong Manual View với các kịch bản tuyến tính đơn giản; khi cần xử lý điều kiện phức tạp phải nhờ lập trình viên viết Groovy, và mỗi đợt cập nhật giao diện lớn đều tốn hàng giờ rà soát lại hàng chục XPath bị lỗi trong Object Repository.
- *Sang B (Khi có AI hỗ trợ)*: Tester có thể mô tả ý định kiểm thử bằng lời để StudioAssist sinh khung mã Groovy hoàn chỉnh, hiểu nhanh code cũ nhờ tính năng giải thích mã, và giảm đáng kể công sức sửa vỡ giao diện nhờ Self-healing.

| Công đoạn | Trước khi có AI (A) | Khi có AI (B) | Tác động và giới hạn |
| --- | --- | --- | --- |
| Viết kịch bản phức tạp | Manual QA nhờ lập trình viên viết Groovy | StudioAssist sinh Groovy từ mô tả, dùng đúng Custom Keyword và Test Object của dự án | Hạ rào cản lập trình; code sinh ra vẫn cần người có kinh nghiệm review |
| Hiểu kịch bản cũ | Đọc từng dòng Groovy | StudioAssist giải thích và tóm tắt đoạn mã | Rút ngắn thời gian onboarding thành viên mới |
| Phân tích lỗi | Tự đọc stack trace trong Execution Log | AI giải thích nguyên nhân gốc và đề xuất hướng sửa | Triage nhanh hơn; chất lượng phụ thuộc mô hình LLM được cấu hình |
| Tra cứu API | Tìm tài liệu thủ công, dễ dùng sai hàm | Built-in MCP cung cấp tài liệu và ngữ cảnh dự án chính xác cho AI | Giảm hiện tượng AI "bịa" hàm không tồn tại |
| Bảo trì Object Repository | Rà soát XPath hỏng sau mỗi đợt đổi UI | Self-healing tự động dùng locator thay thế | Giảm công bảo trì; cần duyệt đề xuất để tránh khớp nhầm phần tử |
| Xác định phạm vi test | QA tự suy đoán luồng người dùng quan trọng | TrueTest phân tích hành vi người dùng thật trên production | Độ phủ bám sát thực tế; chỉ có ở gói doanh nghiệp |

<p align="center" style="text-align: center;"><em>Bảng 5.10. Sự thay đổi công đoạn kiểm thử khi dùng AI của Katalon Studio.</em></p>

### 5.9.3 Đánh giá mức độ đáp ứng kỳ vọng và giới hạn

- *Kỳ vọng và giới hạn*: AI trong Katalon đã đáp ứng tốt kỳ vọng tăng tốc viết script và giảm chi phí bảo trì định kỳ. Tuy nhiên, giới hạn hiện tại là các tính năng AI nâng cao (dịch vụ AI tích hợp sẵn, Self-healing không giới hạn, TrueTest) phụ thuộc vào bản quyền thương mại Enterprise hoặc yêu cầu tự cấp API Key LLM bên ngoài; đồng thời người kiểm thử vẫn bắt buộc phải kiểm duyệt lại các đề xuất *Self-healing* để tránh trường hợp hệ thống khớp nhầm sang một nút bấm khác có thuộc tính tương tự.

Điểm đáng chú ý của Katalon là AI được dùng để **thu hẹp khoảng cách giữa hai nhóm người dùng** của công cụ: tester dùng Manual View và kỹ sư dùng Script View. Trước đây, khi kịch bản vượt quá khả năng của bảng từ khóa, tester phải chờ lập trình viên; nay StudioAssist đóng vai trò "người phiên dịch" từ ý định sang Groovy. Việc tích hợp Built-in MCP Servers cũng là một hướng đi hợp lý: thay vì để mô hình tự suy đoán API, AI được cung cấp tài liệu và ngữ cảnh dự án chuẩn, giúp giảm sai sót của code sinh ra. Tuy nhiên, với người dùng bản Free, phần lớn lợi ích AI chỉ có khi tự cấu hình API Key và tự chịu chi phí mô hình.

**Nhận định:**
- **Tích cực:** AI phủ đủ bốn nhóm tác vụ (đề xuất, giải thích lỗi, tóm tắt mã, MCP) và gắn chặt với ngữ cảnh dự án; self-healing giảm rõ công bảo trì Object Repository.
- **Tiêu cực:** Tính năng AI mạnh nhất nằm sau bản quyền Enterprise; self-healing vẫn có nguy cơ khớp nhầm phần tử nếu không được duyệt.
- **Mức đáp ứng kỳ vọng:** Đạt tốt ở mục tiêu giúp tester ít kinh nghiệm lập trình tạo kịch bản phức tạp; còn giới hạn về chi phí và sự phụ thuộc vào nhà cung cấp LLM.

---

## 5.10 mabl

### 5.10.1 Các tính năng AI hiện có

Là nền tảng định hướng AI-native ngay từ kiến trúc gốc, mabl ứng dụng AI xuyên suốt cả bốn giai đoạn tạo mới, kiểm định, tự sửa lỗi và phân tích kết quả:
- **Agentic / GenAI Test Creation (Đề xuất & Sinh kịch bản từ ý định)**: Người dùng chỉ cần nhập mô tả luồng nghiệp vụ hoặc User Story bằng ngôn ngữ tự nhiên (ví dụ: *"Tạo bài kiểm thử hồi quy cho luồng thanh toán khách vãng lai..."*), tác nhân AI của mabl sẽ tự lập dàn ý kế hoạch, tương tác với ứng dụng để dựng thành chuỗi bước kiểm thử và Flow hoàn chỉnh cho tester tinh chỉnh lại. [5]
- **GenAI Assertions (Kiểm định ngữ nghĩa & Thị giác)**: Cho phép viết điều kiện kiểm tra bằng câu văn tự nhiên để đánh giá nội dung văn bản động, bản dịch đa ngôn ngữ hoặc bố cục hình ảnh mà không cần viết biểu thức chính quy phức tạp.
- **AI Failure Summary & Root Cause Agent Analysis (Giải thích và tóm tắt nguyên nhân lỗi)**: Khi một bài test thất bại, tác nhân phân tích của mabl tự động thu thập ảnh chụp các bước liên quan, console log, lịch sử các lần chạy gần nhất và định nghĩa bài test để viết bản tóm tắt **Agent analysis** chỉ rõ sự khác biệt *Expected vs actual*, phân loại lỗi mới phát sinh hay lỗi lặp lại (*New vs recurring*) và gợi ý cụ thể các bước khắc phục (*Next steps*).
- **mabl MCP Server (Kết nối Cloud MCP)**: mabl cung cấp máy chủ Model Context Protocol cho phép lập trình viên ngay trong các IDE AI (như Cursor, Claude Code, VS Code Copilot) truy vấn trực tiếp kết quả chạy trên mabl Cloud, hỏi nguyên nhân bài test bị đỏ ở bản build mới nhất và kích hoạt chạy kiểm thử mà không cần rời khỏi trình soạn thảo mã. [6]

<p align="center" style="text-align: center; margin: 16px 0; page-break-inside: avoid;">
<img src="images/mabl/mabl_auto_healing.png" alt="Giao diện Agent analysis tự động giải thích nguyên nhân lỗi và gợi ý hướng sửa trên mabl" style="max-width: 100%; height: auto;" /><br/>
<em>Hình 5.1. Tác nhân AI của mabl tự động giải thích nguyên nhân lỗi và đề xuất khắc phục.</em>
</p>

### 5.10.2 AI thay đổi quy trình kiểm thử từ A sang B

**Đánh giá sự chuyển dịch nhờ AI:**
- *Từ A (Trước khi có AI / Low-code thế hệ cũ)*: Các công cụ Record & Playback cổ điển ghi lại selector cứng nên cực kỳ giòn, dễ gãy ngay sau vài thay đổi CSS nhỏ; khi bài test trên Cloud báo đỏ, kỹ sư vẫn phải tự mở từng tab screenshot, DOM và network log để đoán xem lỗi do ứng dụng thật hay do kịch bản lỗi thời.
- *Sang B (Mô hình Agentic AI trên mabl)*: AI tham gia từ khâu dựng khung kịch bản ban đầu, tự động thích ứng khi UI thay đổi nhờ Adaptive Auto-healing và đóng vai trò "chuyên gia trực chiến" đọc toàn bộ log để tóm tắt ngay nguyên nhân gốc rễ kèm hướng xử lý.

| Công đoạn | Trước khi có AI (A) | Khi có AI (B) | Tác động và giới hạn |
| --- | --- | --- | --- |
| Tạo test | Ghi thao tác bằng Trainer từng bước | Agent sinh kịch bản và Flow từ User Story | Tạo test nhanh hơn; kịch bản cần tester tinh chỉnh trước khi dùng |
| Viết assertion | Biểu thức chính quy, so khớp text cứng | GenAI Assertions bằng câu văn tự nhiên | Kiểm tra được nội dung động, đa ngôn ngữ; kết quả mang tính xác suất |
| Bảo trì | Sửa selector sau mỗi thay đổi CSS | Adaptive Auto-healing dùng nhiều thuộc tính để tìm lại phần tử | Giảm test đỏ giả; cần theo dõi lịch sử healing |
| Phân tích lỗi | Tự mở screenshot, DOM, network log | Agent analysis tóm tắt Expected vs actual, New vs recurring, Next steps | Triage nhanh hơn đáng kể; vẫn cần người xác nhận trước khi chặn release |
| Kết nối IDE | Chuyển qua lại giữa IDE và dashboard | mabl MCP Server đưa kết quả Cloud vào IDE AI | Lập trình viên xử lý lỗi ngay trong trình soạn thảo; phụ thuộc kết nối Cloud |

<p align="center" style="text-align: center;"><em>Bảng 5.11. Sự thay đổi công đoạn kiểm thử khi dùng AI của mabl.</em></p>

### 5.10.3 Đánh giá mức độ đáp ứng kỳ vọng và giới hạn

- *Kỳ vọng và giới hạn*: Hệ thống Auto-healing và AI Failure Summary của mabl đã hoạt động rất chín muồi trong môi trường sản xuất thực tế. Tuy vậy, tính năng sinh kịch bản và kiểm định bằng GenAI vẫn có độ trễ suy luận nhất định, phụ thuộc hoàn toàn vào kết nối đám mây (đặt ra yêu cầu đánh giá kỹ chính sách bảo mật dữ liệu với hệ thống ngân hàng/y tế khép kín) và như chính mabl khuyến cáo trên giao diện, kết quả do AI tạo sinh vẫn cần con người rà soát trước khi đưa vào cổng chặn phát hành chính thức.

So với các công cụ khác, mabl là nền tảng mà AI can thiệp vào **nhiều công đoạn nhất**, đặc biệt ở khâu sau khi test thất bại. Trong khi phần lớn công cụ dừng lại ở việc cung cấp bằng chứng (ảnh, video, log) để con người tự phân tích, mabl dùng AI để đọc và tổng hợp chính những bằng chứng đó, phân biệt lỗi mới với lỗi lặp lại và đề xuất bước xử lý. Đây là sự dịch chuyển vai trò của kỹ sư QA từ "người đi tìm nguyên nhân" sang "người xác nhận kết luận của AI". Mặt trái là toàn bộ dữ liệu kiểm thử phải nằm trên mabl Cloud, và GenAI Assertions mang tính xác suất nên không phù hợp làm điều kiện duy nhất cho các kiểm tra số liệu chính xác.

**Nhận định:**
- **Tích cực:** AI phủ đầy đủ nhất cả bốn nhóm tác vụ; Agent analysis là tính năng giải thích lỗi trưởng thành nhất trong nhóm khảo sát.
- **Tiêu cực:** Phụ thuộc hoàn toàn vào Cloud và bản quyền thương mại; GenAI Assertions và kịch bản sinh tự động vẫn có thể sai, cần con người rà soát.
- **Mức đáp ứng kỳ vọng:** Đạt cao ở mục tiêu giảm bảo trì và rút ngắn thời gian phân tích lỗi; còn giới hạn với tổ chức có yêu cầu dữ liệu khép kín.

---

## 5.11 Tổng hợp và nhận xét chung

### 5.11.1 Xu hướng chuyển dịch từ A sang B

Qua khảo sát 10 công cụ, có thể thấy AI đang làm thay đổi kiểm thử web theo bốn hướng chung, tương ứng với bốn nhóm tác vụ đã nêu ở đầu phần:

```mermaid
flowchart LR
    subgraph A["A - Trước khi có AI"]
        A1["Tự tìm selector,<br/>viết từng lệnh"]
        A2["Sửa locator thủ công<br/>khi UI thay đổi"]
        A3["Đọc stack trace, log,<br/>screenshot để tìm lỗi"]
        A4["Công cụ kiểm thử<br/>tách rời IDE và agent"]
    end
    subgraph B["B - Khi có AI"]
        B1["Mô tả ý định,<br/>AI sinh lệnh / test"]
        B2["Self-healing tự<br/>phục hồi bộ định vị"]
        B3["AI giải thích và<br/>tóm tắt nguyên nhân lỗi"]
        B4["MCP kết nối kiểm thử<br/>với AI coding agent"]
    end
    A1 --> B1
    A2 --> B2
    A3 --> B3
    A4 --> B4
    B1 --> R["Con người vẫn định nghĩa<br/>oracle, review và quyết định PASS/FAIL"]
    B2 --> R
    B3 --> R
    B4 --> R
```

<p align="center" style="text-align: center;"><em>Hình 5.2. Bốn hướng chuyển dịch chính khi AI được tích hợp vào công cụ kiểm thử web.</em></p>

- **Từ viết selector sang mô tả ý định:** Cypress (`cy.prompt()`), testRigor, Stagehand, Midscene, Browser Use, Katalon (StudioAssist) và mabl đều cho phép mô tả bước kiểm thử bằng ngôn ngữ tự nhiên. Khác biệt nằm ở việc AI chỉ sinh code rồi rút lui (Playwright Test Agents, export của `cy.prompt()`, StudioAssist) hay tham gia trực tiếp ở mỗi lần chạy (testRigor, Midscene, Browser Use, mabl).
- **Từ sửa locator thủ công sang self-healing:** Đây là tính năng có giá trị thực tế rõ nhất, xuất hiện ở hầu hết công cụ thương mại. Tuy nhiên, mọi báo cáo đều chỉ ra cùng một rủi ro: self-healing có thể che đi thay đổi giao diện mà test đáng lẽ phải báo lỗi.
- **Từ đọc log thủ công sang AI giải thích lỗi:** Chỉ một số công cụ có tính năng này tích hợp sẵn (Cypress, Katalon, mabl); Playwright đi theo hướng chuẩn bị sẵn ngữ cảnh ("Copy prompt") cho LLM bên ngoài; các SDK như Stagehand, Midscene và framework như Selenium, Puppeteer để việc này cho con người.
- **Từ công cụ đơn lẻ sang hệ sinh thái agent qua MCP:** Cypress, Playwright, testRigor, Katalon, mabl và Browser Use đều có MCP. Điều này cho thấy công cụ kiểm thử đang trở thành "công cụ của agent" chứ không chỉ là công cụ của con người. Ngược lại, Midscene đã ngừng MCP để chuyển sang Skills/CLI, cho thấy chuẩn tích hợp này vẫn đang tiếp tục thay đổi.

### 5.11.2 Bảng tổng hợp đánh giá

| Công cụ | Nhóm tích hợp | Thay đổi chính từ A sang B | Tích cực | Tiêu cực | Mức đáp ứng kỳ vọng |
| --- | --- | --- | --- | --- | --- |
| Cypress | AI tích hợp vào framework | Viết command thủ công → mô tả ý định, AI tóm tắt lỗi | Bộ AI đầy đủ, code minh bạch, export được | Phụ thuộc Cypress Cloud; chỉ E2E, Chromium | Đạt phần lớn |
| Puppeteer | Không có AI trong lõi | Không đổi trong lõi; trở thành nền cho MCP/agent | Không khóa nhà cung cấp; nền tảng cho agent | Phải tự tích hợp toàn bộ | Chưa đạt (trong công cụ) |
| Playwright | AI tích hợp vào framework | Viết tay → agent lập kế hoạch, sinh và vá test | AI sinh code, CI vẫn xác định; MCP phổ biến | Cần kỹ năng lập trình; giải thích lỗi qua LLM ngoài | Đạt phần lớn |
| TestRigor | AI-native | Code bám DOM → Plain English, vision, self-healing | Ai cũng viết được test; giảm mạnh bảo trì | Phụ thuộc Cloud, chi phí SaaS, chậm hơn | Đạt phần lớn |
| Stagehand | AI-native SDK | Locator → `observe()`/`act()`/`extract()` | AI tìm, chương trình quyết định; có cache | Không giải thích lỗi; cần tự dựng test runner | Đạt một phần |
| Midscene | AI-native (thị giác) | Locator DOM → định vị và kiểm tra bằng ảnh | Kiểm tra đúng góc nhìn người dùng, cả Canvas | Phụ thuộc chất lượng mô hình; đã bỏ MCP | Đạt một phần |
| Selenium | Không có AI trong lõi | Không đổi trong lõi; AI qua Healenium, Copilot | Xác định, ổn định, hệ sinh thái mở | Không có AI tích hợp sẵn | Chưa đạt (trong công cụ) |
| Browser Use | AI-native agent | Kịch bản cố định → giao mục tiêu cho agent | Linh hoạt, mạnh cho kiểm thử thăm dò | Khó tái lập, tốn chi phí LLM | Đạt một phần |
| Katalon Studio | AI tích hợp vào nền tảng | Manual View giới hạn → StudioAssist sinh Groovy, self-healing | Hạ rào cản lập trình; MCP gắn ngữ cảnh dự án | Tính năng mạnh cần Enterprise | Đạt phần lớn |
| mabl | AI-native | Record & Playback giòn → agent tạo, tự sửa, tự phân tích lỗi | Giải thích lỗi trưởng thành nhất | Phụ thuộc Cloud và bản quyền | Đạt cao |

<p align="center" style="text-align: center;"><em>Bảng 5.12. Tổng hợp đánh giá tác động của AI và mức độ đáp ứng kỳ vọng của 10 công cụ.</em></p>

### 5.11.3 Nhận xét chung

AI đã đạt được kỳ vọng rõ nhất ở hai việc: **giảm thời gian tạo test ban đầu** và **giảm chi phí bảo trì khi giao diện thay đổi**. Ở khâu phân tích lỗi, AI đã bắt đầu thay đổi vai trò của kỹ sư QA từ người tự tìm nguyên nhân sang người kiểm tra lại kết luận của AI, nhưng tính năng này mới trưởng thành ở một số nền tảng thương mại như mabl, Cypress Cloud và Katalon.

Tuy nhiên, AI **chưa thay thế được phần cốt lõi của kiểm thử là test oracle**, tức là định nghĩa thế nào là đúng. Demo EShop của nhóm với Stagehand và Midscene minh họa rõ điều này: thông báo "áp dụng mã thành công" hiển thị đúng, nhưng thành tiền khi áp dụng SAVE10 lại sai, và giỏ hàng không được xóa sau khi checkout. Chỉ có assertion xác định so với đặc tả và đối chiếu dữ liệu qua API mới phát hiện được các lỗi này. Bên cạnh đó, các giới hạn chung vẫn còn: kết quả AI không hoàn toàn xác định, phát sinh chi phí suy luận và độ trễ, rủi ro lộ dữ liệu khi gửi ngữ cảnh lên dịch vụ AI bên ngoài, và self-healing có thể làm test PASS trong khi ứng dụng có lỗi thật.

Vì vậy, cách áp dụng hợp lý hiện nay là để **AI hỗ trợ ở các bước tốn công nhưng ít rủi ro** (tìm phần tử, sinh khung test, đọc log, tóm tắt kết quả), còn **con người và assertion xác định giữ quyền quyết định** ở các bước quan trọng (định nghĩa kỳ vọng nghiệp vụ, kiểm tra số liệu, duyệt self-healing và quyết định PASS/FAIL trước khi phát hành).


# 6. Video Demo

## 6.1 Demo cài đặt

### 6.1.1 Mục tiêu và mô tả nhiệm vụ

Nhiệm vụ cài đặt và thiết lập công cụ (Setup Repository) nhằm chuẩn hóa môi trường thực thi và liên kết mã nguồn kiểm thử tự động của từng công cụ với kho lưu trữ `demo-testing-program`. Mỗi nhóm phụ trách công cụ tiến hành thiết lập trên nhánh làm việc riêng (`branch`), cấu hình môi trường thực thi và chuẩn hóa các kịch bản kiểm thử theo quy chuẩn dự án.

**Quy chuẩn thực hiện video demo cài đặt:**
- **Thời lượng:** Giới hạn từ **3 đến 5 phút** (tập trung vào các bước cốt lõi, không kéo dài).
- **Hình thức:** Quay màn hình ở độ phân giải 1080p, lồng giọng thuyết minh thật rõ ràng, mạch lạc, bám sát phần hướng dẫn cài đặt lý thuyết tại Mục 2 của báo cáo.
- **Kịch bản phân bổ thời gian (Flow thực hiện):**
  1. *Giới thiệu công cụ (0:00 - 0:15 / 15 giây):* Nêu tên công cụ, phạm vi kiểm thử (Web UI, API, Mobile) và vai trò trong dự án.
  2. *Yêu cầu hệ thống và phiên bản khuyến nghị (0:15 - 0:45 / 30 giây):* Nêu rõ hệ điều hành (Windows/macOS/Linux), yêu cầu phần cứng tối thiểu, môi trường thực thi (Node.js, Java JDK, Python...) và phiên bản công cụ nên cài đặt.
  3. *Tải xuống và cài đặt (0:45 - 1:15 / 30 giây):* Truy cập trang chủ chính thức, tải bộ cài đặt hoặc chạy lệnh khởi tạo package; tua nhanh quá trình tải nhưng nêu rõ thời gian tải thực tế.
  4. *Khảo sát giao diện chính (1:15 - 1:45 / 30 giây):* Giới thiệu nhanh các vùng làm việc chính như thanh công cụ (Toolbar), cây thư mục dự án (Project Explorer), trình soạn thảo kịch bản và màn hình Console.
  5. *Khởi tạo project và kiểm tra điều kiện thành công (1:45 - 3:00 / ~1 phút 15 giây):* Tạo một dự án mới, kiểm tra các điều kiện môi trường hoặc chạy thử một kịch bản đơn giản để xác nhận trạng thái hoạt động bình thường.
  6. *Kết thúc (3:00 - 3:20 / 20 giây):* Xác nhận hoàn tất thiết lập môi trường.
- **Quy cách nộp bài:**
  - Hoàn tất cài đặt và thiết lập môi trường, thực hiện một commit xác nhận trên nhánh riêng với nội dung: `Demo: Set up Done`.
  - Video được đăng tải lên YouTube ở chế độ **Không công khai (Unlisted)** hoặc Google Drive mở quyền xem.
  - Cập nhật đầy đủ liên kết vào file `README.md` tại thư mục công cụ tương ứng và file `links.txt` của dự án.

### 6.1.2 Danh sách video demo cài đặt của 10 công cụ

Dưới đây là bảng tổng hợp liên kết video demo cài đặt của các công cụ kiểm thử trong dự án:

| STT | Công cụ | Định dạng / Nền tảng | Liên kết Video Demo Cài đặt | Trạng thái |
| :---: | :--- | :--- | :--- | :---: |
| 1 | **Cypress** | YouTube (Unlisted) | [Xem Video Demo](https://youtu.be/aCL3zg8R6J8) | Đã hoàn thành |
| 2 | **Puppeteer** | YouTube (Unlisted) | [Xem Video Demo](https://youtu.be/mUjdHkKioJo) | Đã hoàn thành |
| 3 | **Playwright** | YouTube (Unlisted) | [Xem Video Demo](https://www.youtube.com/watch?v=oaj5BZe5qu4) | Đã hoàn thành |
| 4 | **testRigor** | YouTube (Unlisted) | [Xem Video Demo](https://www.youtube.com/watch?v=fIPrAvGE5W4) | Đã hoàn thành |
| 5 | **Stagehand & Midscene** | Google Drive | [Xem Video Demo](https://drive.google.com/drive/folders/1OjPYxmbgwrKisg2cICAzGDrg87CqtuD3) | Đã hoàn thành |
| 6 | **Selenium** | YouTube (Unlisted) | [Xem Video Demo](https://www.youtube.com/watch?v=nB9v7bolzTw) | Đã hoàn thành |
| 7 | **Browser Use** | YouTube (Unlisted) | [Xem Video Demo](https://www.youtube.com/watch?v=5zfyfkAiPEw) | Đã hoàn thành |
| 8 | **Katalon Studio** | Google Drive | [Xem Video Demo](https://drive.google.com/file/d/1PsRV1bQdVUgYXbsY1yZrZ87T8rtX5wLd/view?usp=drive_link) | Đã hoàn thành |
| 9 | **mabl** | Google Drive | [Xem Video Demo](https://drive.google.com/file/d/1w9i9ilsgG1OfQyT46kkrn1WOMIb2sHuu/view?usp=drive_link) | Đã hoàn thành |

<p align="center" style="text-align: center;"><em>Bảng 6.1. Bảng tổng hợp liên kết video demo cài đặt của các công cụ kiểm thử.</em></p>

## 6.2 Demo luồng chức năng cơ bản

### 6.2.1 Quy trình nghiệp vụ chuẩn hóa của luồng cơ bản
Để bảo đảm tính khách quan, khoa học và nhất quán trong quá trình thực nghiệm, toàn bộ **10 công cụ kiểm thử tự động** trong báo cáo này đều được thiết lập và đánh giá trên **cùng một luồng nghiệp vụ cơ bản thống nhất** của ứng dụng thương mại điện tử EShop. Kịch bản cơ bản này đại diện cho chu trình tương tác người dùng chuẩn mực (Core User Journey), bao gồm 4 bước liên hoàn:

<p align="center" style="text-align: center;"><strong>Đăng nhập &rarr; Thêm sản phẩm vào giỏ hàng &rarr; Mở giỏ hàng kiểm tra &rarr; Đăng xuất</strong></p>

```mermaid
flowchart LR
    A["<b>Bước 1: Đăng nhập</b><br/>(/login)"] --> B["<b>Bước 2: Thêm giỏ hàng</b><br/>(Add to Cart)"]
    B --> C["<b>Bước 3: Mở giỏ hàng</b><br/>(/cart & Verify)"]
    C --> D["<b>Bước 4: Đăng xuất</b><br/>(Logout & Cleanup)"]
    
    A -. Checkpoint .-> A1["URL chuyển về /<br/>Navbar hiển thị tên User<br/>Token lưu vào localStorage"]
    B -. Checkpoint .-> B1["Toast thông báo thành công<br/>Huy hiệu giỏ hàng cập nhật (+1)"]
    C -. Checkpoint .-> C1["Bảng giỏ đúng sản phẩm, đơn giá<br/>Số lượng = 1<br/>Tổng tiền thanh toán chính xác"]
    D -. Checkpoint .-> D1["Token bị xóa khỏi localStorage<br/>Navbar trở về nút Đăng nhập"]
```

Chi tiết 4 bước thực hiện và các tiêu chí đánh giá trong luồng chuẩn như sau:

1. **Bước 1: Đăng nhập hệ thống (User Authentication):**
   - **Hành động:** Người kiểm thử hoặc kịch bản tự động điều hướng tới trang đăng nhập (`/login`), điền thông tin tài khoản hợp lệ (Email khởi tạo: `test@eshop.com`, Mật khẩu: `Test1234!`), sau đó nhấn nút xác nhận (**Sign In** / Đăng nhập). *(Lưu ý: trên giao diện EShop, do đặc thù thiết kế AUT, trang đăng nhập hiển thị tiêu đề là "Đăng Ký" và nhãn trường email là "Username")*.
   - **Trạng thái kỳ vọng (Expected State):** Ứng dụng điều hướng người dùng thành công về trang chủ (`/`), mã thông báo xác thực (JWT Token) được lưu trữ an toàn trong `localStorage`, thanh điều hướng (navbar) cập nhật từ trạng thái khách vãng lai sang trạng thái đã đăng nhập (hiển thị email `test@eshop.com` hoặc lời chào người dùng thay thế cho nút Đăng nhập).
2. **Bước 2: Thêm sản phẩm vào giỏ hàng (Add Product to Cart):**
   - **Hành động:** Tại giao diện trang chủ hoặc danh mục sản phẩm, người dùng tìm kiếm sản phẩm chỉ định (ví dụ: *Tai nghe AirPods Pro 2* với đơn giá `6.000.000 VND`), sau đó nhấn nút **Thêm vào giỏ** (Add to Cart) trên thẻ sản phẩm.
   - **Trạng thái kỳ vọng:** Hệ thống phát tín hiệu phản hồi tương tác người dùng (hiển thị Toast notification *"Đã thêm vào giỏ hàng thành công"*), huy hiệu số lượng trên biểu tượng giỏ hàng ở góc phải thanh điều hướng tăng thêm 1 đơn vị (Badge counter = `1`).
3. **Bước 3: Mở giỏ hàng và kiểm tra dữ liệu (Open Cart & Verification):**
   - **Hành động:** Người dùng nhấp vào biểu tượng giỏ hàng trên thanh điều hướng hoặc truy cập trực tiếp đường dẫn `/cart`.
   - **Trạng thái kỳ vọng:** Trang giỏ hàng được tải hoàn chỉnh; danh sách hiển thị đúng sản phẩm vừa chọn; các trường dữ liệu bao gồm tên sản phẩm, hình ảnh minh họa, đơn giá niêm yết, số lượng (`1`) và thành tiền đều hiển thị chính xác; tổng giá trị đơn hàng được tính toán trùng khớp với đơn giá của sản phẩm (`6.000.000 VND`).
4. **Bước 4: Đăng xuất khỏi hệ thống (User Logout & Cleanup):**
   - **Hành động:** Người dùng nhấp vào menu tài khoản hoặc nút **Đăng xuất** (Logout) trên thanh điều hướng để kết thúc phiên làm việc.
   - **Trạng thái kỳ vọng:** Phiên làm việc kết thúc an toàn, JWT token trong `localStorage` bị xóa bỏ hoàn toàn, thanh điều hướng quay trở lại trạng thái ban đầu (hiển thị lại nút Đăng nhập / Đăng ký), người dùng không còn quyền truy cập vào các tác vụ dành riêng cho tài khoản đã xác thực.

---

### 6.2.2 Ứng dụng các kỹ thuật kiểm thử cốt lõi vào luồng cơ bản
Mỗi công cụ kiểm thử được giao nhiệm vụ tự động hóa chuỗi 4 bước chuẩn trên thông qua các kỹ thuật kiểm thử phần mềm cốt lõi, từ đó làm nổi bật ưu - nhược điểm và phong cách kiểm thử của từng công cụ:

#### 1. Kỹ thuật Record & Playback (Ghi nhận & Tái hiện thao tác)
- **Mục tiêu:** Đánh giá khả năng sinh mã tự động, độ nhạy khi bắt phần tử DOM và tính ổn định khi chạy lại kịch bản mà không cần viết mã thủ công từ đầu.
- **Cách triển khai:** 
  - Khởi động công cụ ghi thao tác tích hợp sẵn (ví dụ: *Playwright Codegen*, *Cypress Studio*, *Chrome DevTools Recorder*, *Katalon Web Recorder*, *mabl Trainer*, *Selenium IDE*).
  - Người kiểm thử thực hiện bằng tay 4 bước chuẩn: điền thông tin đăng nhập, nhấn submit, bấm thêm sản phẩm, chuyển vào giỏ hàng và bấm đăng xuất.
  - Công cụ tự động lắng nghe các sự kiện trình duyệt (`click`, `input`, `navigation`), phân tích cây DOM để chọn locator tối ưu (theo ID, `data-testid`, Text, hoặc CSS Selector) và xuất ra kịch bản kiểm thử hoàn chỉnh.
  - Tiến hành phát lại (Playback) tự động kịch bản vừa ghi với tốc độ cao, xác minh kịch bản chạy thông suốt từ đầu đến cuối mà không gặp lỗi chờ phần tử (Element Not Found) hay timeout.

#### 2. Kỹ thuật Checkpoints & Assertions (Điểm kiểm định & Khẳng định)
- **Mục tiêu:** Chuyển đổi kịch bản thao tác đơn thuần thành kịch bản kiểm thử tự động có khả năng phát hiện lỗi nghiệp vụ và sai lệch giao diện.
- **Cách triển khai:** Thiết lập 4 chặng kiểm định nghiêm ngặt tương ứng với 4 bước của luồng:
  - *Checkpoint 1 (Xác thực đăng nhập):* Sử dụng lệnh khẳng định để kiểm tra URL chuyển đổi sang trang chủ (`expect(page).toHaveURL('/')`), phần tử thanh điều hướng hiển thị đúng văn bản email người dùng (`expect(navbarUser).toContainText('test@eshop.com')`), và token tồn tại trong bộ nhớ trình duyệt (`localStorage`).
  - *Checkpoint 2 (Xác thực phản hồi thêm giỏ hàng):* Khẳng định thông báo dạng Toast xuất hiện trên màn hình (`toBeVisible`) và số lượng hiển thị trên icon giỏ hàng là `1`.
  - *Checkpoint 3 (Xác thực dữ liệu bảng giỏ hàng):* Truy vấn dòng dữ liệu trong bảng `/cart`, kiểm tra tên sản phẩm khớp với chuỗi "Tai nghe AirPods Pro 2", đơn giá hiển thị đúng chuẩn định dạng tiền tệ (`6.000.000 VND`), số lượng bằng `1`, và tổng giá trị thanh toán không bị sai lệch số học.
  - *Checkpoint 4 (Xác thực đăng xuất):* Kiểm tra token đã bị xóa khỏi `localStorage` (`null`), nút Đăng nhập hiển thị trở lại trên thanh điều hướng, và nếu cố tình điều hướng vào trang quản lý tài khoản thì hệ thống phải tự động chuyển hướng ra trang đăng nhập.

#### 3. Kỹ thuật Data-Driven Testing (Kiểm thử hướng dữ liệu)
- **Mục tiêu:** Đánh giá khả năng tham số hóa kịch bản, tái sử dụng mã kiểm thử và kiểm tra tính toàn vẹn của luồng với nhiều bộ dữ liệu khác nhau mà không cần nhân bản mã nguồn.
- **Cách triển khai:** 
  - Tách dữ liệu kiểm thử ra khỏi script thành các tệp nguồn độc lập như JSON (`users.json`, `products.json`), CSV (`test_data.csv`), hoặc Data Table trên đám mây.
  - Kịch bản 4 bước chuẩn được viết dưới dạng tham số hóa (Parameterized Test). 
  - *Tham số hóa thông tin tài khoản:* Duyệt qua danh sách nhiều tài khoản kiểm thử khác nhau để kiểm tra quy trình đăng nhập - đăng xuất.
  - *Tham số hóa danh mục sản phẩm:* Thực hiện vòng lặp lặp lại kịch bản cho nhiều sản phẩm khác nhau trong cơ sở dữ liệu mẫu (ví dụ: Vòng lặp 1 chọn *iPhone 15 Pro Max* giá 30.000.000 VND; Vòng lặp 2 chọn *MacBook Pro M3* giá 45.000.000 VND; Vòng lặp 3 chọn *Bàn phím cơ Keychron Q1* giá 4.000.000 VND). Với mỗi vòng lặp, kịch bản tự động thêm sản phẩm, vào giỏ hàng so khớp chính xác tên và đơn giá tương ứng của sản phẩm đó, rồi đăng xuất.
  - Kết quả kiểm thử tạo ra báo cáo chi tiết cho từng bộ dữ liệu đầu vào riêng biệt.

#### 4. Kỹ thuật AI Testing / AI Assistant (Trợ lý kiểm thử thông minh)
- **Mục tiêu:** Thể hiện bước nhảy vọt từ kiểm thử dựa trên mã lệnh cứng (Hard-coded locators) sang kiểm thử dựa trên ngữ cảnh thị giác và ngôn ngữ tự nhiên.
- **Cách triển khai:** 
  - Áp dụng các công cụ có tích hợp AI chuyên sâu (*testRigor*, *Stagehand & Midscene*, *Browser Use*, *Katalon StudioAssist*, *mabl*):
    - **testRigor:** Luồng 4 bước được diễn đạt hoàn toàn bằng câu lệnh tiếng Anh đơn giản: `login as "test@eshop.com" with password "Test1234!"` &rarr; `click "Thêm vào giỏ" on "Tai nghe AirPods Pro 2"` &rarr; `click "Giỏ hàng"` &rarr; `check that cart total is "6.000.000 VND"` &rarr; `click "Đăng xuất"`.
    - **Stagehand & Midscene:** Sử dụng mô hình thị giác và suy luận (AI Multimodal) để định vị nút bấm và trường nhập liệu thông qua mô tả ngữ nghĩa (`page.act("đăng nhập với tài khoản test@eshop.com")`, `page.act("thêm tai nghe vào giỏ hàng")`, `page.extract("thông tin giỏ hàng")`, `page.act("đăng xuất khỏi tài khoản")`).
    - **Browser Use:** Định nghĩa prompt mục tiêu cho AI Agent tự động khám phá giao diện web, tự lập kế hoạch click form, thêm hàng, xác thực giỏ hàng và đăng xuất.
    - **Katalon & mabl:** Ứng dụng cơ chế **Self-healing** (tự phục hồi locator khi giao diện đổi class hoặc ID) và trợ lý GenAI sinh mã script tự động từ prompt.

---

### 6.2.3 Đặc điểm triển khai luồng cơ bản trên 10 công cụ kiểm thử

| STT | Công cụ | Cơ chế Record & Playback | Phương thức Checkpoints / Assertions | Cơ chế Data-Driven Testing | Ứng dụng AI trong luồng cơ bản |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Cypress** | Cypress Studio / Chrome DevTools Recorder | `cy.get().should('be.visible')`, `cy.url().should('eq', ...)` | `cy.fixture('products.json')` nạp mảng dữ liệu | Tích hợp plugin bên thứ ba / GitHub Copilot |
| 2 | **Puppeteer** | Chrome DevTools Recorder export JSON/Script | Jest / Chai `expect(elementText).toBe(...)` | Vòng lặp `for...of` đọc dữ liệu từ file JSON | Tự động hóa kết hợp Puppeteer Recorder |
| 3 | **Playwright** | Playwright Codegen (`npx playwright codegen`) | Web-first assertions `expect(locator).toHaveText()` | Parameterized tests với `test.describe('DDT', () => ...)` | Hỗ trợ Playwright CLI Agents, ZeroStep AI |
| 4 | **testRigor** | Chrome Extension Recorder sinh kịch bản tiếng Anh | Ngôn ngữ tự nhiên `check that page contains "..."` | Data Tables tích hợp sẵn trên nền tảng Cloud | Sinh test case từ prompt, tự phục hồi locator |
| 5 | **Stagehand** | Ghi nhận chuỗi thao tác tự động qua LLM Call Logs | `stagehand.extract()` so khớp dữ liệu theo schema Zod | Vòng lặp prompts với mảng JSON tham số đầu vào | Điều khiển trình duyệt bằng thị giác và AI Agents |
| 6 | **Midscene** | Ghi hình tương tác visual và xuất JSON Action Logs | Visual assertion `aiAssert("Giỏ hàng có tổng tiền đúng")` | Batch testing qua danh sách prompt kịch bản | Phân tích cấu trúc DOM và ngữ cảnh thị giác |
| 7 | **Selenium** | Selenium IDE (Trình duyệt Firefox / Chrome extension) | TestNG / JUnit `Assert.assertEquals()`, Explicit Waits | TestNG `@DataProvider` nạp file CSV hoặc Excel | Hỗ trợ Selenium Manager và trợ lý sinh mã |
| 8 | **Browser Use** | Ghi nhận hành trình tự hành của Agent qua video/logs | Tích hợp Pydantic / LLM Evaluation prompt | Batch Prompting duyệt qua danh sách tài khoản / mặt hàng | Tự động phân tích DOM và đưa ra hành động tối ưu |
| 9 | **Katalon Studio** | Katalon Web Recorder ghi nhận Object Repository | `WebUI.verifyElementPresent`, `WebUI.verifyMatch` | Data Files kết nối file Excel / CSV hoặc Database | StudioAssist sinh mã kịch bản từ chú thích (comment) |
| 10 | **mabl** | mabl Trainer (Browser Extension trên đám mây) | Mabl Trainer Assertions (Text, Visibility, Cookie) | mabl DataTables chạy theo kịch bản tham số | Tự động sửa lỗi locator (Auto-healing), GenAI |

<p align="center" style="text-align: center;"><em>Bảng 6.2. So sánh đặc điểm triển khai luồng cơ bản 4 bước trên 10 công cụ kiểm thử.</em></p>

---

### 6.2.4 Danh sách video demo luồng chức năng cơ bản

| STT | Công cụ | Record & Playback | Checkpoints & Assertions | Data-Driven Testing | Tổng hợp / Ghi chú |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 1 | **Cypress** | [Xem Video](https://youtu.be/fn-iB0vuXGU) | [Xem Video](https://youtu.be/0mTKGd4Rts4) | [Xem Video](https://youtu.be/ZN7fuhALpY0) | Đầy đủ 3 luồng |
| 2 | **Puppeteer** | [Xem Video](https://youtu.be/r6htZGw4x-U) | [Xem Video](https://youtu.be/VUT93LGoQ9g) | [Xem Video](https://youtu.be/9MM-k5MO8OA) | Đầy đủ 3 luồng |
| 3 | **Playwright** | [Xem Video](https://youtu.be/u15L_yxzcv8) | [Xem Video](https://youtu.be/EjBuXzOAlBI) | [Xem Video](https://youtu.be/yXdRM9kgGsU) | Đầy đủ 3 luồng |
| 4 | **testRigor** | [Xem Video](https://youtu.be/_msyN7INYHQ) | [Xem Video](https://youtu.be/5sYYpmk_lOk) | [Xem Video](https://youtu.be/wi1Q09FtmWw) | Đầy đủ 3 luồng |
| 5 | **Stagehand & Midscene** | — | — | — | [Xem Video EShop Flow](https://drive.google.com/file/d/1UO2fVv46yyMcF_2L_o_Xpe_WoRuMuJ01/view?usp=sharing) |
| 6 | **Selenium** | [Xem Video](https://youtu.be/0GxGxQp4OrY) | [Xem Video](https://youtu.be/Fvep0A5g69U) | [Xem Video](https://youtu.be/GKmPMkZSmpM) | Đầy đủ 3 luồng (IDE & WebDriver) |
| 7 | **Browser Use** | — | [Xem Video](https://youtu.be/pb858hoK9Q8) | [Xem Video](https://youtu.be/YqiCXjU28Lw) | Kịch bản Agent Task (Không có Record) |
| 8 | **Katalon Studio** | *Đang cập nhật* | *Đang cập nhật* | *Đang cập nhật* | Web Recorder, Manual View & Data Files |
| 9 | **mabl** | *Đang cập nhật* | *Đang cập nhật* | *Đang cập nhật* | mabl Trainer & DataTables |

<p align="center" style="text-align: center;"><em>Bảng 6.3. Bảng tổng hợp liên kết video demo các luồng chức năng cơ bản.</em></p>

## 6.3 Demo luồng phức tạp (Complex Flow)

### 6.3.1 Tổng quan và mục tiêu kiểm thử luồng phức tạp

Kiểm thử luồng nâng cao (**Complex Flow / End-to-End Testing**) nhằm đánh giá khả năng của công cụ kiểm thử tự động trong việc vận hành các chu trình nghiệp vụ hoàn chỉnh, mô phỏng chính xác hành vi thực tế của người dùng cuối. Yêu cầu cốt lõi của giai đoạn này là **kết hợp tối thiểu 2 trong 3 kỹ thuật cơ bản** đã giới thiệu ở mục trước: **Record & Playback, Checkpoints / Assertions và Data-Driven Testing**, đồng thời thực hiện nhiều bước kiểm tra liên hoàn, xử lý logic rẽ nhánh có điều kiện và phân tích sâu các sai lệch thực tế của hệ thống.

#### Ứng dụng kiểm thử (Application Under Test - AUT)
Môi trường thực nghiệm được triển khai trên hệ thống thương mại điện tử **EShop** (trong thư mục [`eshop-sut/`](eshop-sut/)):
- **Frontend Web:** Ứng dụng React chạy tại `http://localhost:5173`.
- **Backend API:** Máy chủ Node.js/Express kết hợp cơ sở dữ liệu SQLite chạy tại `http://localhost:3000`.
- **Khởi động môi trường:**
  ```powershell
  # Terminal 1: Khởi động Backend
  cd eshop-sut/backend
  npm ci
  node server.js

  # Terminal 2: Khởi động Frontend Web
  cd eshop-sut/frontend-web
  npm ci
  npm run dev -- --port 5173 --strictPort
  ```

#### Dữ liệu mẫu khởi tạo sau khi seed
Khi backend khởi động, cơ sở dữ liệu được tự động nạp lại trạng thái ban đầu với tài khoản chuẩn `test@eshop.com` / `Test1234!` và danh mục sản phẩm:

| STT | Tên sản phẩm | Đơn giá niêm yết (VND) | Ghi chú kỹ thuật |
| :---: | :--- | ---: | :--- |
| 1 | iPhone 15 Pro Max | 30.000.000 | Giá trị lưu trong DB: `30000000` |
| 2 | Samsung Galaxy S24 Ultra | 28.000.000 | Giá trị lưu trong DB: `28000000` |
| 3 | MacBook Pro M3 | 45.000.000 | Giá trị lưu trong DB: `45000000` |
| 4 | Tai nghe AirPods Pro 2 | 6.000.000 | ID sản phẩm: `4` |
| 5 | Bàn phím cơ Keychron Q1 | 4.000.000 | Giá trị lưu trong DB: `4000000` |

<p align="center" style="text-align: center;"><em>Bảng 6.4. Bảng dữ liệu sản phẩm mẫu sau khi seed trong ứng dụng EShop.</em></p>

#### Quy tắc đánh giá và xử lý lỗi cài cắm (Seeded Bugs)
Hệ thống EShop **cố ý chứa các lỗi nghiệp vụ và bảo mật** để đánh giá năng lực phát hiện lỗi của bộ công cụ. Người kiểm thử phải tuân thủ nghiêm ngặt các nguyên tắc:
1. **Bám sát đặc tả nghiệp vụ (SRS/FR):** Đặc tả đúng được quy định tại [`eshop-sut/README.md`](eshop-sut/README.md), bao gồm các yêu cầu FR-02, FR-06–FR-09 và FR-23–FR-24. Khi ứng dụng hoạt động trái đặc tả, bài kiểm thử phải ghi nhận kết quả **FAIL** và báo cáo lỗi AUT; **tuyệt đối không sửa giá trị kỳ vọng (expected result) cho khớp với hành vi sai của phần mềm**.
2. **Quy tắc Negative Test:** Bài kiểm tra tiêu cực được tính là **PASS** khi hệ thống từ chối dữ liệu không hợp lệ đúng theo quy định.
3. **Phân tách lỗi minh bạch:** Phân biệt rành mạch giữa lỗi chức năng của AUT, lỗi sai kịch bản/locator và lỗi gián đoạn môi trường. Sử dụng cơ chế *soft assertion* hoặc chia tách test case độc lập để khi một checkpoint phát hiện lỗi, các bước kiểm tra tiếp theo vẫn được thực thi đầy đủ.

---

### 6.3.2 Kịch bản chi tiết 3 bài kiểm thử nâng cao

#### Task 1: End-to-End Checkout Testing (Quy trình mua hàng hoàn chỉnh)
- **Mục tiêu:** Kiểm thử toàn bộ chu trình từ đăng nhập, duyệt sản phẩm, quản lý giỏ hàng, áp dụng mã giảm giá đến hoàn tất thanh toán và kiểm tra tính nhất quán dữ liệu ở backend.
- **Kỹ thuật kết hợp:** Record & Playback + Checkpoints / Assertions (hoặc Data-Driven + Assertions).
- **Trình tự 9 bước kiểm thử bắt buộc:**
  1. *Đăng nhập:* Bắt đầu với giỏ hàng trống, truy cập `/login`, nhập tài khoản seed `test@eshop.com` / `Test1234!`, bấm **Sign In**. Xác minh điều hướng về `/` và thanh navbar hiển thị lời chào người dùng (lưu ý giao diện hiện có khiếm khuyết hiển thị: ô email mang nhãn *Username* và tiêu đề trang mang nhãn *Đăng Ký*).
  2. *Thêm sản phẩm:* Tại trang chủ, nhấp nút **Thêm vào giỏ** trên thẻ sản phẩm cho **Tai nghe AirPods Pro 2** và **Bàn phím cơ Keychron Q1** (mỗi sản phẩm thêm 1 lần).
  3. *Kiểm tra giỏ hàng:* Mở `/cart`, đặt checkpoint xác minh: bảng có đúng 2 dòng, số lượng mỗi món là `1`, tổng số đơn vị sản phẩm là `2`, thành tiền từng dòng chính xác và tổng tiền hiển thị là `10.000.000 VND`.
  4. *Điều hướng thanh toán:* Nhấp **Tiến hành thanh toán**, xác minh điều hướng đến `/checkout` với tiêu đề *Xác Nhận Đơn Hàng*.
  5. *Xác thực trang Checkout:*
     - Kiểm tra danh sách sản phẩm và tổng tiền `sum(đơn giá × số lượng)` khớp giỏ hàng (`10.000.000 VND`).
     - **Checkpoint phát hiện lỗi FR-08:** Theo đặc tả, tổng tiền không được phép chỉnh sửa trực tiếp trên giao diện; hiện tại giao diện dùng thẻ `<input type="number">` cho phép người dùng nhập sửa tự do.
  6. *Áp dụng mã giảm giá:* Nhập mã `BIGBUY`, nhấp **Áp dụng**. Xác minh giảm `50.000 VND` và tổng thanh toán cập nhật còn `9.950.000 VND`.
  7. *Xác nhận thanh toán & Đối chiếu Backend:* Nhấp **Xác Nhận Thanh Toán**, xác minh xuất hiện thông báo *Thanh toán thành công!*. Mở trang cá nhân (`/profile`), lấy mã đơn hàng và đối chiếu: đơn hàng mới có tổng tiền `9.950.000 VND` và trạng thái `pending` (Chờ xác nhận).
  8. *Checkpoint giỏ hàng sau thanh toán (Lỗi FR-08):* Dùng liên kết nội bộ quay lại `/cart` (**không reload trang**). Theo đặc tả FR-08, giỏ hàng phải tự động làm sạch (`clearCart()`); hiện tại mã nguồn chưa gọi hàm này nên các sản phẩm vẫn còn nguyên trong giỏ $
ightarrow$ ghi nhận lỗi AUT.
  9. *Thử nghiệm bảo mật sửa giá (Case độc lập):* Tạo case độc lập cố tình sửa ô tổng tiền tại Checkout thành `1 VND`, thực hiện thanh toán và đọc đơn hàng trong `/profile`. Ứng dụng hiện chấp nhận lưu đơn giá `1 VND` do backend tin tưởng hoàn toàn dữ liệu client gửi lên $
ightarrow$ ghi nhận lỗi nghiêm trọng về toàn vẹn dữ liệu.

#### Task 2: Data-Driven Negative Testing & Validation (Kiểm thử dữ liệu không hợp lệ & Khóa tài khoản)
- **Mục tiêu:** Kiểm thử khả năng xác thực dữ liệu đầu vào, xử lý ngoại lệ và cơ chế bảo mật khóa tài khoản thông qua tập dữ liệu có cấu trúc.
- **Kỹ thuật kết hợp:** Data-Driven Testing + Assertions + Xử lý rẽ nhánh điều kiện.
- **Tập dữ liệu kiểm thử xác thực đăng nhập (Login Validation Dataset):**

| Mã Case | Dữ liệu Email | Dữ liệu Mật khẩu | Kết quả kỳ vọng (Expected Result) | Ghi chú kỹ thuật |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | `test@eshop.com` | `Test1234!` | Chuyển về `/`, hiển thị lời chào người dùng | Đăng nhập hợp lệ |
| **L02** | `test@eshop.com` | `SaiPassword999!` | Ở lại `/login`, hiển thị thông báo lỗi chung | Sai mật khẩu lần 1 |
| **L03** | `(để trống)` | `Test1234!` | HTML5 form validation chặn submit; không gửi HTTP POST | Kiểm tra tính hợp lệ của input |
| **L04** | `notfound@eshop.com` | `Test1234!` | Ở lại `/login`, hiển thị thông báo lỗi đăng nhập | Tài khoản không tồn tại |

<p align="center" style="text-align: center;"><em>Bảng 6.5. Tập dữ liệu kiểm thử xác thực đăng nhập.</em></p>

- **Kịch bản kiểm thử trạng thái khóa tài khoản (Account Lockout theo FR-02):**
  - *Đặc tả FR-02:* Tài khoản bị tạm khóa sau **3 lần đăng nhập sai liên tiếp trong vòng 30 giây**. Sau thời gian khóa 30 giây, đăng nhập với mật khẩu đúng phải thành công.
  - *Thực nghiệm phát hiện lỗi:* Backend thực tế tăng bộ đếm **2 lần cho mỗi lần sai** (dẫn đến bị khóa ngay sau lần sai thứ 2) và cấu hình thời gian khóa lên tới **180 giây**. Kịch bản tự động kiểm tra mốc thời gian 30 giây và ghi nhận kết quả **FAIL** do vi phạm đặc tả.
- **Tập dữ liệu kiểm thử mã giảm giá (Coupon Validation Dataset theo FR-09):**
  Khởi tạo giỏ hàng chuẩn gồm AirPods Pro 2 + Keychron Q1 (tổng `10.000.000 VND`):

| Mã Case | Mã Coupon | Đặc tả nghiệp vụ (FR-09) | Kết quả kỳ vọng | Kết quả thực tế & Sai lệch |
| :---: | :--- | :--- | ---: | :--- |
| **C01** | `BIGBUY` | Giảm cố định `50.000 VND` cho đơn từ `500.000 VND` | Còn `9.950.000 VND` | Khớp đặc tả (PASS) |
| **C02** | `SAVE10` | Giảm `10%` cho đơn từ `2.000.000 VND` | Còn `9.000.000 VND` | **Lỗi backend:** Công thức tính sai khiến tổng tiền vọt lên `60.000.000 VND` (FAIL) |
| **C03** | `EXPIRED` | Mã đã hết hạn hiệu lực | Báo lỗi hết hạn; giữ nguyên `10.000.000 VND` | Khớp đặc tả (PASS) |
| **C04** | `NOTFOUND` | Mã không tồn tại hoặc đã vô hiệu hóa | Báo lỗi không tồn tại; giữ nguyên `10.000.000 VND` | Khớp đặc tả (PASS) |

<p align="center" style="text-align: center;"><em>Bảng 6.6. Tập dữ liệu kiểm thử mã giảm giá tại trang Checkout.</em></p>

- **Kiểm thử giới hạn lượt dùng:** Áp dụng `BIGBUY` $
ightarrow$ thanh toán thành công $
ightarrow$ mở context mới với cùng tài khoản $
ightarrow$ thử áp dụng lại `BIGBUY`. Kết quả kỳ vọng: hệ thống từ chối áp dụng do mỗi tài khoản chỉ được dùng mã tối đa 1 lần.

#### Task 3: Shopping Cart State & Workflow Integrity Testing (Tính nhất quán trạng thái giỏ hàng)
- **Mục tiêu:** Đánh giá tính toàn vẹn dữ liệu của giỏ hàng khi người dùng liên tục thêm, xóa và chuyển đổi ngữ cảnh giữa nhiều trang khác nhau.
- **Kỹ thuật kết hợp:** Data-Driven Testing + Assertions + Điều hướng liên trang.
- **Tập dữ liệu thao tác giỏ hàng (Cart State Dataset theo FR-07):**

| Mã Case | Thao tác Thêm từ trang chủ | Thao tác Xóa tại `/cart` | Trạng thái kỳ vọng theo FR-07 | Điểm kiểm tra thực tế |
| :---: | :--- | :--- | :--- | :--- |
| **S01** | AirPods Pro 2 (1), Keychron Q1 (1) | Không | 2 dòng, 2 đơn vị, tổng `10.000.000 VND` | Giỏ hàng hiển thị chính xác |
| **S02** | AirPods (1), Keychron (1), iPhone 15 (1) | Keychron Q1 | Còn AirPods + iPhone; 2 dòng, 2 đơn vị, tổng `36.000.000 VND` | Xóa sản phẩm đơn lẻ |
| **S03** | AirPods Pro 2 (1), Keychron Q1 (1) | Xóa cả hai | Giỏ hàng trống; hiển thị thông báo *Giỏ hàng của bạn đang trống* | Làm rỗng giỏ hàng |
| **S04** | AirPods Pro 2 (thêm 2 lần liên tiếp) | Không | Đúng 1 dòng AirPods, số lượng là `2`, tổng tiền `12.000.000 VND` | **Lỗi AUT:** Ứng dụng tạo 2 dòng riêng biệt thay vì gộp số lượng (FAIL) |

<p align="center" style="text-align: center;"><em>Bảng 6.7. Tập dữ liệu kiểm thử trạng thái và tính nhất quán của giỏ hàng.</em></p>

- **Các khiếm khuyết khác được phát hiện trong quy trình:**
  1. *Lỗi bỏ qua lần nhấp đầu tiên tại trang chi tiết:* Khi mở `/product/4`, nhập số lượng `2` và nhấp nút **Thêm vào giỏ hàng**, lần nhấp đầu tiên bị ứng dụng bỏ qua do lỗi khởi tạo state trong `ProductDetail.jsx`; người dùng phải nhấp lần thứ hai mới thêm được hàng.
  2. *Lỗi thiếu Badge số lượng (FR-23):* Navbar không hiển thị con số đếm tổng sản phẩm trên biểu tượng giỏ hàng.
  3. *Lỗi thiếu Dialog xác nhận khi xóa (FR-07/FR-24):* Thao tác nhấp nút Xóa thực thi ngay lập tức mà không hiển thị hộp thoại xác nhận.
  4. *Giỏ hàng và cơ chế lưu trữ:* Dữ liệu giỏ hàng lưu hoàn toàn trong bộ nhớ React memory, không được đồng bộ xuống `localStorage` dẫn đến việc giỏ hàng bị xóa sạch khi người dùng nhấn F5 (Reload trang).

---

### 6.3.3 Quy chuẩn video demo và khung thời gian khuyến nghị

Để đảm bảo chất lượng truyền tải học thuật và tính thuyết phục của minh chứng kiểm thử, video demo luồng phức tạp phải đáp ứng các tiêu chuẩn kỹ thuật:

| Tiêu chí | Quy định kỹ thuật | Mục đích & Ý nghĩa |
| :--- | :--- | :--- |
| **Giao diện quay** | Light Theme, độ tương phản cao | Đảm bảo phần tử web và kết quả test hiển thị rõ nét trên video |
| **Cỡ chữ hiển thị** | Trình duyệt zoom 125% - 150%, trình soạn thảo code 16 - 18pt | Người xem dễ theo dõi mã kiểm thử và bảng log kết quả |
| **Độ phân giải** | Tối thiểu Full HD (1920 × 1080), tỉ lệ khung hình 16:9 | Tránh hiện tượng vỡ hình hoặc nhòe ký tự |
| **Thuyết minh giọng đọc** | Tiếng Việt rõ ràng, nói lưu loát, giải thích logic và nguyên nhân | Làm rõ lý do kiểm thử và phân tích kết quả Pass/Fail |
| **Thời lượng khuyến nghị** | **6 – 10 phút / kịch bản** | Đủ thời gian trình bày logic, chạy test và phân tích lỗi sâu |
| **Nền tảng đăng tải** | YouTube (chế độ **Không công khai - Unlisted**) hoặc Google Drive nhóm | Dễ dàng nhúng và truy cập từ báo cáo |

<p align="center" style="text-align: center;"><em>Bảng 6.8. Quy chuẩn kỹ thuật sản xuất video demo luồng phức tạp.</em></p>

#### Khung thời gian video khuyến nghị (Timeline 6 phân đoạn)

```mermaid
flowchart LR
    P1["0:00 - 0:45<br/><b>Giới thiệu</b><br/>Tool & Mục tiêu"] --> P2["0:45 - 1:30<br/><b>Phân tích</b><br/>Nghiệp vụ & Data"]
    P2 --> P3["1:30 - 4:30<br/><b>Xây dựng Test</b><br/>Script & Assertions"]
    P3 --> P4["4:30 - 6:30<br/><b>Thực thi</b><br/>Chạy trên Browser"]
    P4 --> P5["6:30 - 8:00<br/><b>Phân tích</b><br/>Báo cáo & Bug AUT"]
    P5 --> P6["8:00 - 9:00<br/><b>Kết luận</b><br/>Đánh giá công cụ"]
```

<p align="center" style="text-align: center;"><em>Hình 6.1. Khung thời gian khuyến nghị cho video demo luồng kiểm thử nâng cao.</em></p>

1. **0:00 – 0:45 (Giới thiệu):** Nêu tên công cụ kiểm thử, bài toán complex flow và các kỹ thuật kết hợp.
2. **0:45 – 1:30 (Phân tích kịch bản & Dữ liệu):** Trình bày quy trình nghiệp vụ EShop, cấu trúc file dataset (CSV/JSON) và giá trị kỳ vọng theo đặc tả FR.
3. **1:30 – 4:30 (Xây dựng kịch bản):** Minh họa thao tác Record kịch bản mẫu, viết câu lệnh Assertions kiểm tra nhiều điểm và cấu hình vòng lặp Data-Driven.
4. **4:30 – 6:30 (Thực thi kiểm thử):** Chạy bài test trên giao diện ứng dụng thực tế, quan sát các trường hợp Pass và các bước bị chặn lại do lỗi.
5. **6:30 – 8:00 (Phân tích kết quả thực thi):** Mở báo cáo HTML, Trace Viewer hoặc Execution Log; chỉ rõ nguyên nhân các bước bị Fail là do lỗi thực tế của ứng dụng AUT (như lỗi công thức `SAVE10` hoặc lỗi giỏ hàng không xóa).
6. **8:00 – 9:00 (Tổng kết):** Đánh giá ưu điểm, hạn chế và mức độ tin cậy của công cụ khi áp dụng vào các luồng kiểm thử phức tạp.

---

### 6.3.4 Chuẩn hóa bàn giao và Checklist hoàn thành bài nộp

Để đảm bảo khả năng tái lập (**Reproducibility**) và tính nhất quán khi đánh giá, toàn bộ mã nguồn kịch bản, dữ liệu kiểm thử và tài liệu hướng dẫn được hoàn thiện và bàn giao trực tiếp trên kho mã nguồn dự án theo checklist sau:

#### Checklist hoàn thành bài nộp
- [x] Cấu hình môi trường và khởi chạy thành công hai dịch vụ Backend và Frontend của EShop SUT.
- [x] Xây dựng đầy đủ 3 kịch bản kiểm thử nâng cao kết hợp ít nhất 2 kỹ thuật cơ bản.
- [x] Thu thập đầy đủ bằng chứng kiểm thử (logs, screenshots, HTML report) phân định rõ lỗi ứng dụng AUT và lỗi kịch bản.
- [x] Biên tập video demo đạt chuẩn 1080p, thuyết minh tiếng Việt rõ ràng, bám sát timeline khuyến nghị.
- [x] Đăng tải video lên YouTube ở chế độ **Không công khai (Unlisted)** hoặc Google Drive nhóm.
- [x] Cập nhật đầy đủ liên kết vào file `README.md` từng task, file `links.txt` và báo cáo tổng hợp.
- [x] Thực hiện commit đầy đủ mã nguồn lên nhánh làm việc riêng trên GitHub.

---

### 6.3.5 Bảng tổng hợp liên kết Video Demo Luồng phức tạp của 10 công cụ

Dưới đây là bảng tổng hợp các liên kết video minh chứng luồng kiểm thử phức tạp trên ứng dụng EShop của 10 công cụ:

| STT | Công cụ | Task 1: E2E Checkout | Task 2: Data-Driven Validation | Task 3: Cart Integrity | Video Tổng hợp / Ghi chú |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 1 | **Cypress** | *Đang cập nhật* | *Đang cập nhật* | *Đang cập nhật* | Kết hợp `cy.origin`, fixture JSON và UI checks |
| 2 | **Puppeteer** | *Đang cập nhật* | *Đang cập nhật* | *Đang cập nhật* | Script-based E2E kết hợp CSV dataset |
| 3 | **Playwright** | *Đang cập nhật* | *Đang cập nhật* | *Đang cập nhật* | Trình diễn Playwright Codegen, UI mode & Trace Viewer |
| 4 | **testRigor** | *Đang cập nhật* | *Đang cập nhật* | *Đang cập nhật* | Kịch bản Plain English & AI Computer Vision |
| 5 | **Stagehand & Midscene** | — | — | — |  |
| 6 | **Selenium** | *Đang cập nhật* | *Đang cập nhật* | *Đang cập nhật* | Selenium WebDriver kết hợp TestNG / PyTest DataProvider |
| 7 | **Browser Use** | *Đang cập nhật* | *Đang cập nhật* | *Đang cập nhật* | AI Agent tự động hóa điều hướng và đối chiếu API |
| 8 | **Katalon Studio** | *Đang cập nhật* | *Đang cập nhật* | *Đang cập nhật* | Web Recorder, Test Data Excel và StudioAssist |
| 9 | **mabl** | *Đang cập nhật* | *Đang cập nhật* | *Đang cập nhật* | mabl Trainer Flow, DataTable và Agent analysis |

<p align="center" style="text-align: center;"><em>Bảng 6.9. Bảng tổng hợp liên kết video demo luồng kiểm thử phức tạp của 10 công cụ kiểm thử.</em></p>


# 7. Tài liệu tham khảo

## Cypress

Tất cả nguồn dưới đây được kiểm tra truy cập ngày **28/10/2026**.

<a id="cy-ref-1"></a>
[1] Cypress Documentation, “Why Cypress?”  
https://docs.cypress.io/

<a id="cy-ref-2"></a>
[2] Cypress, “Our story: how Cypress began.”  
https://www.cypress.io/about-us/our-story

<a id="cy-ref-3"></a>
[3] GitHub, “Releases · cypress-io/cypress.”  
https://github.com/cypress-io/cypress/releases

<a id="cy-ref-4"></a>
[4] npm, “cypress.”  
https://www.npmjs.com/package/cypress

<a id="cy-ref-5"></a>
[5] GitHub, “cypress-io/cypress.”  
https://github.com/cypress-io/cypress

<a id="cy-ref-6"></a>
[6] Stack Overflow Developer Survey 2026, “Code Testing tools.”  
https://survey.stackoverflow.co/2026/technology/data/code-test

<a id="cy-ref-7"></a>
[7] Cypress Documentation, “How Cypress works.”  
https://docs.cypress.io/app/core-concepts/introduction-to-cypress

<a id="cy-ref-8"></a>
[8] Cypress Documentation, “Retry-ability.”  
https://docs.cypress.io/app/core-concepts/retry-ability

<a id="cy-ref-9"></a>
[9] Cypress Documentation, “Interacting with elements.”  
https://docs.cypress.io/app/core-concepts/interacting-with-elements

<a id="cy-ref-10"></a>
[10] Cypress Documentation, “Testing Types.”  
https://docs.cypress.io/app/core-concepts/testing-types

<a id="cy-ref-11"></a>
[11] Cypress Documentation, “Get started with component testing.”  
https://docs.cypress.io/app/component-testing/get-started

<a id="cy-ref-12"></a>
[12] Cypress Documentation, “API Testing.”  
https://docs.cypress.io/app/guides/api-testing

<a id="cy-ref-13"></a>
[13] Cypress API Documentation, “cy.intercept().”  
https://docs.cypress.io/api/commands/intercept

<a id="cy-ref-14"></a>
[14] Cypress Documentation, “Accessibility Testing.”  
https://docs.cypress.io/app/guides/accessibility-testing

<a id="cy-ref-15"></a>
[15] Cypress Cloud Documentation, “Parallelization.”  
https://docs.cypress.io/cloud/features/smart-orchestration/parallelization

<a id="cy-ref-16"></a>
[16] Cypress Documentation, “Browser launch options.”  
https://docs.cypress.io/app/references/launching-browsers

<a id="cy-ref-17"></a>
[17] Cypress Documentation, “Frequently asked questions: Cypress App.”  
https://docs.cypress.io/app/faq

<a id="cy-ref-18"></a>
[18] Cypress Documentation, “Open mode.”  
https://docs.cypress.io/app/core-concepts/open-mode

<a id="cy-ref-19"></a>
[19] Cypress Documentation, “Debugging.”  
https://docs.cypress.io/app/guides/debugging

<a id="cy-ref-20"></a>
[20] Cypress Documentation, “Screenshots and Videos.”  
https://docs.cypress.io/app/guides/screenshots-and-videos

<a id="cy-ref-21"></a>
[21] Cypress Cloud Documentation, “Test Replay.”  
https://docs.cypress.io/cloud/features/test-replay

<a id="cy-ref-22"></a>
[22] Cypress Documentation, “Reporters.”  
https://docs.cypress.io/app/tooling/reporters

<a id="cy-ref-23"></a>
[23] Cypress Cloud Documentation, “AI features in Cypress.”  
https://docs.cypress.io/cloud/features/cypress-ai-features

<a id="cy-ref-24"></a>
[24] Cypress Documentation, “Generate tests with cy.prompt.”  
https://docs.cypress.io/app/guides/ai-test-generation

<a id="cy-ref-25"></a>
[25] Cypress API Documentation, “cy.prompt().”  
https://docs.cypress.io/api/commands/prompt

<a id="cy-ref-26"></a>
[26] Cypress Documentation, “Installation.”  
https://docs.cypress.io/app/get-started/install-cypress

## Puppeteer

Tất cả nguồn dưới đây được kiểm tra truy cập ngày **29/10/2026**.

<a id="pptr-ref-1"></a>
[1] Puppeteer, “Installation.”  
https://pptr.dev/guides/installation

<a id="pptr-ref-2"></a>
[2] Chrome for Developers, “New in Chrome 59.”  
https://developer.chrome.com/blog/new-in-chrome-59/

<a id="pptr-ref-3"></a>
[3] Puppeteer, “What is Puppeteer?”  
https://pptr.dev/guides/what-is-puppeteer

<a id="pptr-ref-4"></a>
[4] Puppeteer, “Frequently Asked Questions.”  
https://pptr.dev/faq

<a id="pptr-ref-5"></a>
[5] Puppeteer GitHub, “Release puppeteer v25.16.0.”  
https://github.com/puppeteer/puppeteer/releases/tag/puppeteer-v25.16.0

<a id="pptr-ref-6"></a>
[6] Puppeteer, “Supported browsers.”  
https://pptr.dev/chromium-support

<a id="pptr-ref-7"></a>
[7] npm, “puppeteer package.”  
https://www.npmjs.com/package/puppeteer

<a id="pptr-ref-8"></a>
[8] Puppeteer, “Page interactions.”  
https://pptr.dev/guides/page-interactions

<a id="pptr-ref-9"></a>
[9] Puppeteer, “Request Interception.”  
https://pptr.dev/guides/network-interception

<a id="pptr-ref-10"></a>
[10] Puppeteer, “Browser management.”  
https://pptr.dev/guides/browser-management

<a id="pptr-ref-11"></a>
[11] Puppeteer API, “Page events.”  
https://pptr.dev/api/puppeteer.pageevents

<a id="pptr-ref-12"></a>
[12] Puppeteer API, “Frame class.”  
https://pptr.dev/api/puppeteer.frame

<a id="pptr-ref-13"></a>
[13] Puppeteer API, “Accessibility.snapshot().”  
https://pptr.dev/api/puppeteer.accessibility.snapshot

<a id="pptr-ref-14"></a>
[14] Puppeteer, “Screenshots.”  
https://pptr.dev/guides/screenshots

<a id="pptr-ref-15"></a>
[15] Puppeteer API, “TracingOptions.”  
https://pptr.dev/api/puppeteer.tracingoptions

<a id="pptr-ref-16"></a>
[16] Puppeteer, “Debugging.”  
https://pptr.dev/guides/debugging

<a id="pptr-ref-17"></a>
[17] Puppeteer, “Chrome Extensions.”  
https://pptr.dev/guides/chrome-extensions

<a id="pptr-ref-18"></a>
[18] Puppeteer, “System requirements.”  
https://pptr.dev/guides/system-requirements

<a id="pptr-ref-19"></a>
[19] Deque Labs, “@axe-core/puppeteer.”  
https://github.com/dequelabs/axe-core-npm/tree/develop/packages/puppeteer

## Selenium & Browser Use

<a id="sel-ref-1"></a>
[1] Selenium Project, “The Selenium Browser Automation Project,” *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/. [Accessed: Oct. 28, 2026].

<a id="sel-ref-2"></a>
[2] Selenium Project, “Selenium History,” *Selenium*. [Online]. Available: https://www.selenium.dev/history/. [Accessed: Oct. 28, 2026].

<a id="sel-ref-3"></a>
[3] Stack Exchange Inc., “Code Testing tools,” *Stack Overflow Developer Survey 2026*, 2026. [Online]. Available: https://survey.stackoverflow.co/2026/technology/data/code-test. [Accessed: Oct. 28, 2026].

<a id="sel-ref-4"></a>
[4] SeleniumHQ, “Selenium: A browser automation framework and ecosystem,” *GitHub*. [Online]. Available: https://github.com/SeleniumHQ/selenium. [Accessed: Oct. 28, 2026].

<a id="sel-ref-5"></a>
[5] Browser Use, “browser-use/browser-use,” *GitHub*. [Online]. Available: https://github.com/browser-use/browser-use. [Accessed: Oct. 28, 2026].

<a id="sel-ref-6"></a>
[6] Y Combinator, “Browser Use,” *Y Combinator*. [Online]. Available: https://www.ycombinator.com/companies/browser-use. [Accessed: Oct. 28, 2026].

<a id="sel-ref-7"></a>
[7] Browser Use, “Quick start,” *Browser Use Documentation*. [Online]. Available: https://docs.browser-use.com/cloud/quickstart. [Accessed: Oct. 28, 2026].

<a id="sel-ref-8"></a>
[8] Selenium Project, "Selenium Overview," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/overview/

<a id="sel-ref-9"></a>
[9] Selenium Project, "Selenium IDE," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/ide/

<a id="sel-ref-10"></a>
[10] Selenium Project, "Grid," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/grid/

<a id="sel-ref-11"></a>
[11] Selenium Project, "Organizing and Executing Selenium Code," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/webdriver/getting_started/using_selenium/

<a id="sel-ref-12"></a>
[12] Selenium Project, "Selenium Manager," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/selenium_manager/

<a id="sel-ref-13"></a>
[13] Selenium Project, "Locator Strategies," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/webdriver/elements/locators/

<a id="sel-ref-14"></a>
[14] Selenium Project, "Waiting Strategies," *Selenium Documentation*. [Online]. Available: https://www.selenium.dev/documentation/webdriver/waits/

<a id="sel-ref-15"></a>
[15] Browser Use, "Human Quickstart," *Browser Use Documentation*. [Online]. Available: https://docs.browser-use.com/open-source/quickstart

<a id="sel-ref-16"></a>
[16] Browser Use, "Output Format," *Browser Use Documentation*. [Online]. Available: https://docs.browser-use.com/open-source/customize/agent/output-format

<a id="sel-ref-17"></a>
[17] Browser Use, "Available Tools," *Browser Use Documentation*. [Online]. Available: https://docs.browser-use.com/open-source/customize/tools/available

<a id="sel-ref-18"></a>
[18] Browser Use, "Quick Start," *Browser Use Cloud Documentation*. [Online]. Available: https://docs.browser-use.com/cloud/quickstart

<a id="sel-ref-19"></a>
[19] Browser Use, "Agent System Prompt," *GitHub*. [Online]. Available: https://github.com/browser-use/browser-use/blob/main/browser_use/agent/system_prompts/system_prompt.md

<a id="sel-ref-20"></a>
[20] Browser Use, "Add Tools," *Browser Use Documentation*. [Online]. Available: https://docs.browser-use.com/open-source/customize/tools/add

## Katalon Studio

[1] Katalon, “Katalon Studio – Low-code Test Automation Platform.” https://katalon.com/katalon-studio

[2] Wikipedia, “Katalon Studio.” https://en.wikipedia.org/wiki/Katalon_Studio

[3] Katalon, “About Katalon & Industry Recognition.” https://katalon.com/about-us

[4] Katalon Documentation, “Self-healing Tests in Katalon Studio.” https://docs.katalon.com/katalon-studio/Maintain-tests/self-healing-tests

[5] Katalon Documentation, “View and customize execution log in Katalon Studio.” https://docs.katalon.com/katalon-studio/test-reports/view-test-reports/view-and-customize-execution-log-in-katalon-studio

[6] Katalon Documentation, “Katalon AI Assistant Overview.” https://docs.katalon.com/katalon-studio/studioassist/studioassist-overview

[7] Katalon Documentation, “Katalon built-in MCP servers.” https://docs.katalon.com/katalon-studio/studioassist/mcp-servers/katalons-built-in-mcp-servers

[8] Katalon Documentation, “Install Katalon Studio.” https://docs.katalon.com/katalon-studio/get-started/install-katalon-studio

[9] Katalon Documentation, “Activate Licenses.” https://docs.katalon.com/katalon-studio/get-started/activate-licenses

[10] Katalon Documentation, “Quick guide for testers.” https://docs.katalon.com/katalon-studio/get-started/quick-guide-for-testers

## mabl

[1] mabl, “Agentic Low-Code Test Automation Platform.” https://www.mabl.com/product

[2] Forbes, “Stackdriver Founders Launch mabl For Machine Learning Test Automation.” https://www.forbes.com

[3] mabl, “Low-Code Test Automation.” https://www.mabl.com/low-code-test-automation

[4] mabl, “Adaptive Auto-Healing Tests.” https://www.mabl.com/ai-test-automation

[5] mabl, “AI-Powered Test Automation & GenAI Assertions.” https://www.mabl.com/ai-test-automation

[6] mabl, “Agentic Testing & Model Context Protocol (MCP) Integration.” https://www.mabl.com

[7] npm, “@mablhq/mabl-cli – Official Command Line Interface for mabl.” https://www.npmjs.com/package/@mablhq/mabl-cli

## Playwright & TestRigor

[1] Microsoft Playwright, "Playwright Documentation," *Playwright*. [Online]. Available: https://playwright.dev/docs/intro. [Accessed: Oct. 28, 2026].
[2] testRigor, "AI-driven Automated Testing Documentation," *testRigor*. [Online]. Available: https://testrigor.com/docs/. [Accessed: Oct. 28, 2026].

## Stagehand & Midscene

[1] Browserbase, "Stagehand v4 Documentation," *Stagehand*. [Online]. Available: https://docs.stagehand.dev/v4/first-steps/introduction. [Accessed: Oct. 28, 2026].
[2] Midscene.js Team, "Midscene.js: AI-Powered UI Automation," *Midscene.js*. [Online]. Available: https://midscenejs.com/reference/. [Accessed: Oct. 28, 2026].

## AI Supporting & Công nghệ AI trong kiểm thử

<a id="ai-ref-1"></a>
[AI-1] Microsoft Playwright, "HTML Reporter & UI Mode: Copy prompt for AI debugging," *Playwright Documentation*, 2026. https://playwright.dev/docs/test-reporters#html-reporter

<a id="ai-ref-2"></a>
[AI-2] Microsoft Playwright, "Playwright Test Agents (planner, generator, healer)," *Playwright Documentation*, 2026. https://playwright.dev/docs/test-agents

<a id="ai-ref-3"></a>
[AI-3] Microsoft Playwright, "Playwright Model Context Protocol (MCP) Server (@playwright/mcp)," *GitHub*, 2026. https://github.com/microsoft/playwright-mcp

<a id="ai-ref-4"></a>
[AI-4] Google Chrome DevTools, "Chrome DevTools MCP Server with Puppeteer integration," *GitHub*, 2026. https://github.com/ChromeDevTools/chrome-devtools-mcp

<a id="ai-ref-5"></a>
[AI-5] Healenium Project, "Healenium: AI-powered self-healing framework for Selenium and Appium," *Healenium Documentation*, 2026. https://healenium.io

<a id="ai-ref-6"></a>
[AI-6] W3C & Selenium Project, "WebDriver BiDi: Bidirectional Browser Automation Specification," *W3C Working Draft*, 2026. https://w3c.github.io/webdriver-bidi/

<a id="ai-ref-7"></a>
[AI-7] Browser Use, "Model Context Protocol (MCP) Server for Browser Use," *Browser Use Documentation*, 2026. https://docs.browser-use.com/open-source/mcp

