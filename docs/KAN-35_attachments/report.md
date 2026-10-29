# Mẫu template report 

## Giới thiệu 

- Đoạn 1 (6-10 câu): Giới thiệu tool

- Đoạn 2 (3-5 câu): Nguồn gốc ý tưởng phát triển và độ thịnh hành


## Nguyên lý
- Đoạn 3 (>=10 câu): Nguyên lí của tool bao gồm:
  - Ý tưởng chính của kiến trúc tool (tức là tool được xây dựng nhằm mục tiêu, tối đa, tối ưu điều gì ?)
  - Trình bày kiến trúc trong tool đó (Phải có hình ảnh các thành phần tương tác với nhau, chỉ rõ xem mỗi thành phần thực hiện chức năng gì, luồng như nào một cách tổng quan). Phần này đánh mạnh vào cơ chế hoạt động của tool, nhằm bật ra cái điểm đặc biệt/khác biệt giữa các tool với nhau.

## Chức năng
- Đoạn 4: Phần trình bày này mọi người sẽ tập trung vào 2 vấn đề chính 1-Các chức năng chính và 2-các thành phần được tác động.
  Đối với phần 1, mọi người cần phải nêu được đầy đủ các chức năng chính và chức năng phụ. Để làm phần này tốt mọi người cần gom nhóm lại và diễn giải câu từ, khái niệm và phân tích tầm quan trọng của chức năng này. Đặc biệt là các tool thường liên quan đến rất nhiều khái niệm, mọi người không cần giải thích hết nhưng cần thiết giải thích khái niệm tối thiểu để người khác hiểu chức năng đó thật sự sẽ làm gì, một cách để làm cái này hiệu quả là ví dụ. Sau khi viết xong, lập một cái bảng tổng hợp, cột ngang tính năng và mô tả + lợi ích.

  Đối với phần 2 các thành phần được kiểm thử, mọi người trước mắt vẫn liệt kê các thành phần được kiểm thử một cách chung chung trước (gạch đầu dòng và hai chấm ví dụ). Sau đó mọi người phân tích bắt đầu bằng những điểm nổi trội của tool đó khi kiểm thử cái component đó, liệu cái tool đó cho kết quả tốt cỡ nào (có thể so sánh với tool khác). Tiếp theo là các component khác nó cũng tạm tốt và chưa tốt so với các tool khác. Đặc biệt là phải có một đoạn hoặc một phân tích vào các thành phần được tác động bởi AI, ví dụ như class item, bình thường hồi xưa muốn kiểm thử thành phần đó thì làm query thủ công, giờ có AI rồi thì thành phân đó hoặc cách tiếp cận kiểm thử thành phần đó có gì đã thay đổi, AI làm hộ được bước nào.

## Các quy trình kiểm thử
Vẽ bằng mermaid toàn bộ các quy trình kiểm thửu của tool đó, bao gồm (có thể một số cái không có, cái này không nằm trong đây mà có thì cũng phải vẽ)

- End-to-End Testing (E2E): kiểm thử toàn bộ luồng từ giao diện browser đến backend và các tích hợp
bên thứ ba.

- Component Testing: mount một component riêng biệt và kiểm thử độc lập.

- API Testing

- Accessibility Testing
....

## Reporting
Phần này nói về khả năng hỗ trợ report, sinh báo cáo, debugging. Kì vọng của phần này sẽ phải làm nổi bật lên phần quản lí và trực quan báo cáo nhưu nào (nên bắt buộc có ảnh).

## AI Supporting (bắt buộc với các công cụ có tích hợp AI)
Hiện nay công cụ đang tích hợp AI cho các tác vụ như thế nào, ví dụ như:
- Studio AI: Đề xuất
- Giải thích nguyên nhân lỗi
- Tóm tắt 
- Cloud MCP

Kì vọng của phần này ngoài việc liệt kê ra, thì cần đánh trọng tâm vào việc AI đã thay đổi từ A sang B như thế nào, tích cực hay tiêu cực và nó đã đạt được kì vọng chưa hay vẫn còn giới hạn gì đó.

## Tổng kết
Lập bảng tổng hợp (có thể chép bảng cũ):
- Nguyên lí hoạt động
- Cài đặt (độ phức tạp)
- Cộng đồng tài liệu
- Hỗ trợ các dạng kiểm thử
- Hỗ trợ hệ điều hành
- Ngôn ngữ LT
- Chi phí
- Khả năng tích hợp AI (mô tả AI được sử dụng bước nào).

## Cài đặt
Làm lại phần cài đặt (có ảnh)


Báo cáo tới đây là hết
# Yêu cầu chung 
- Ảnh có caption
- Ảnh phải liên quan đến nội dung đang trình bày
- Ảnh, bảng không được quá trình hoặc cắt qua 1 trang
- Code chạy phần cài đặt phải được đặt ở trong block code.