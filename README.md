# An · Mầm Xanh

Sổ học và thực hành thiền tiếng Việt dành cho điện thoại. Nội dung do An biên soạn dựa trên chủ đề của chín chương *Search Inside Yourself* (Chade-Meng Tan, 2012). Có thể đọc song song với sách. Ví dụ, câu hỏi, thời lượng và lộ trình do An thiết kế. Tham khảo liên kết trong **Đọc sách → Thuật ngữ & tài liệu**.

## Dùng thử

- Dựng bằng Node.js 22 trở lên với `node build.cjs`. Không cần cài thư viện.
- Mở `dist/An.html` trong trình duyệt cho phép chạy JavaScript. Tệp này có sẵn chữ, phông và hình minh họa. Trên Android, tải xuống rồi mở bằng Chrome. Một số trình xem tệp chỉ hiển thị trang tĩnh.
- Để thử bản web, phục vụ thư mục `dist` bằng máy chủ tĩnh cục bộ, ví dụ `python3 -m http.server 8080 --directory dist --bind 127.0.0.1` rồi mở http://localhost:8080/. Bản này có manifest và bộ nhớ đệm ngoại tuyến khi chạy trên localhost hoặc HTTPS. Cần tải xong lần đầu. Không có bước tự động xuất bản.
- Lúc mở trang, bạn có thể chọn một trong sáu cảm xúc, thử bài khác, viết ngay hoặc để sau. Mở lại lời hỏi thăm bằng **Hôm nay bạn thấy thế nào?** ở trang chủ. Tùy chọn **Hôm nay đừng hỏi lại** chỉ lưu ngày trên trình duyệt.
- Mỗi bài có mục tiêu, lời dẫn cụ thể và một câu hỏi kết thúc riêng. Trong **Nhận ra xao nhãng**, nút **Mình vừa xao nhãng** tạm dừng đồng hồ để bạn chọn tình huống và làm theo gợi ý. Trở lại bài giữ nguyên bước và trạng thái tạm dừng trước đó.
- Bạn có thể lưu cảm xúc trước và sau khi tập, câu trả lời cùng ghi chú vào sổ tay hoặc khép lại mà không lưu. Khi hoàn thành bài, lịch sử tập và ngày tưới cây vẫn được cập nhật.
- Nhấn **Bắt đầu** trên trang chủ để thở tự nhiên hai phút. Trong **Thực hành → Hơi thở và cánh bướm**, chọn thở tự nhiên hoặc nhịp 4 giây vào, 6 giây ra. Hãy chọn nhịp thoải mái và dừng nếu khó chịu. Chạm màn hình để hiện nút tạm dừng.
- **Đọc sách** có 46 mục, tìm kiếm không dấu, cỡ chữ, đánh dấu, tô sáng, ghi chú, đọc thành tiếng và 9 câu hỏi tình huống có giải thích. **Thực hành** có 45 bài trong 10 nhóm và lịch gợi ý 12 tuần. Có thể tự chuyển bước, viết hoặc tập theo thời gian. Lời dẫn chữ luôn dùng được. Âm thanh, giọng tiếng Việt, toàn màn hình và giữ màn hình sáng phụ thuộc thiết bị, trình duyệt và quyền.
- Đọc xong một chương để nhận hạt. Chạm dấu cộng trong **Khu vườn** để trồng thêm tối đa năm cây bên cạnh Mầm Xanh. Mỗi ngày địa phương có buổi hoàn tất tính một lần. Sáu giai đoạn bắt đầu ở mốc 0, 3, 7, 14, 30 và 60 ngày. Nghỉ một ngày vẫn giữ tiến độ.

## Sổ tay và quyền riêng tư

An không có tài khoản, máy chủ nhận ghi chú hoặc đồng bộ đám mây. Phần viết trong bài tập chỉ vào sổ khi bạn chọn lưu. Đọc thành tiếng dùng chức năng giọng nói của trình duyệt cho bài học và lời hướng dẫn. Nhật ký không được gửi đi.

Tiến độ và nhật ký dùng localStorage nếu được phép. Chế độ riêng tư, xóa dữ liệu trình duyệt, mở tệp từ đường dẫn khác hoặc chuyển giữa bản tệp và bản web có thể khiến dữ liệu cũ không còn hiện. Trước khi chuyển máy hay nâng cấp, chọn **Sổ tay → Lưu bản sao**. Giữ tệp JSON ở nơi riêng tư vì nội dung chưa mã hóa. **Khôi phục** sẽ hỏi trước khi thay thế dữ liệu hiện tại. Phiên bản cũ thiếu ngày tập vẫn giữ lịch sử buổi tập nhưng không suy ra được ngày.

## Kiểm thử

```sh
node build.cjs
node --test tests/*.test.cjs
node tests/browser.cjs
```

Bước cuối cần Google Chrome, có thể đặt biến môi trường CHROME trỏ đến trình duyệt. GitHub Actions chạy các bước trên cho nhánh feature/initial-mvp. Có thể chạy cả hai bộ bằng `node --test tests/*.cjs` trên máy có Chrome.

- Kiểm tra logic ngày, dữ liệu, tất cả bài tập, bài đọc, câu hỏi, hẹn giờ và bản sao.
- Kiểm tra bằng Chrome headless trong khung 320×640, 390×844 và 430×932. Bao gồm đọc, làm bài, ghi chú, khôi phục, tưới cây và quay lại từ màn hình thở. Các khung này mô phỏng kích thước hiển thị. Cần thử trực tiếp trên Safari iOS và Chrome Android để xác nhận bàn phím, giọng nói, phát âm thanh, lưu tệp và hành vi khi khóa màn hình.

## Mã nguồn

Trong src, book.js và practices.js chứa nội dung. app.js điều hướng và quản lý dữ liệu. checkin.js quản lý lời hỏi thăm và các gợi ý. session.js và breath.html điều khiển buổi tập. growth.js và art.js vẽ vườn và linh vật. shell.html, theme.css và sw.js cung cấp giao diện và chức năng ngoại tuyến. Thư mục docs chứa hình tham khảo. Chỉnh mã nguồn rồi dựng lại thay vì sửa dist.
