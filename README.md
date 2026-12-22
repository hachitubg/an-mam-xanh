# An · Mầm Xanh

Sổ học và thực hành thiền tiếng Việt dành cho điện thoại. Nội dung do An biên soạn dựa trên chủ đề của chín chương *Search Inside Yourself* (Chade-Meng Tan, 2012). Có thể đọc song song với sách. Ví dụ, câu hỏi, thời lượng và lộ trình do An thiết kế. Tham khảo liên kết trong **Đọc sách → Thuật ngữ & tài liệu**.

## Dùng thử

- Dựng bằng Node.js 22 trở lên với `node build.cjs`. Không cần cài thư viện.
- Mở `dist/An.html` trong trình duyệt cho phép chạy JavaScript. Tệp này có sẵn chữ, phông và hình minh họa. Trên Android, tải xuống rồi mở bằng Chrome. Một số trình xem tệp chỉ hiển thị trang tĩnh.
- Để thử bản web, phục vụ thư mục `dist` bằng máy chủ tĩnh cục bộ, ví dụ `python3 -m http.server 8080 --directory dist --bind 127.0.0.1` rồi mở http://localhost:8080/. Bản này có manifest và bộ nhớ đệm ngoại tuyến khi chạy trên localhost hoặc HTTPS. Cần tải xong lần đầu. Không có bước tự động xuất bản.
- Lúc mở trang, bạn có thể chọn một trong sáu cảm xúc, thử bài khác, đăng nhập để viết hoặc để sau. Mở lại lời hỏi thăm bằng **Hôm nay bạn thấy thế nào?** ở trang chủ. Tùy chọn **Hôm nay đừng hỏi lại** chỉ lưu ngày trên trình duyệt.
- Mỗi bài có mục tiêu, lời dẫn cụ thể và một câu hỏi kết thúc riêng. Trong **Nhận ra xao nhãng**, nút **Mình vừa xao nhãng** tạm dừng đồng hồ để bạn chọn tình huống và làm theo gợi ý. Trở lại bài giữ nguyên bước và trạng thái tạm dừng trước đó.
- Bạn có thể lưu cảm xúc trước và sau khi tập, câu trả lời cùng ghi chú vào sổ tay hoặc khép lại mà không lưu. Khi đăng nhập, lịch sử tập và ngày tưới cây được cập nhật khi hoàn tất bài.
- Nhấn **Bắt đầu** trên trang chủ để thở tự nhiên hai phút. Trong **Thực hành → Hơi thở và cánh bướm**, chọn thở tự nhiên hoặc nhịp 4 giây vào, 6 giây ra. Hãy chọn nhịp thoải mái và dừng nếu khó chịu. Chạm màn hình để hiện nút tạm dừng.
- **Đọc sách** có 46 mục, tìm kiếm không dấu, cỡ chữ, đánh dấu, tô sáng, ghi chú, đọc thành tiếng và 9 câu hỏi tình huống có giải thích. **Thực hành** có 45 bài trong 10 nhóm và lịch gợi ý 12 tuần. Có thể tự chuyển bước, viết hoặc tập theo thời gian. Lời dẫn chữ luôn dùng được. Âm thanh, giọng tiếng Việt, toàn màn hình và giữ màn hình sáng phụ thuộc thiết bị, trình duyệt và quyền.
- Sau khi đăng nhập, đánh dấu đọc xong một chương để nhận hạt. Chạm dấu cộng trong **Khu vườn** để trồng thêm tối đa năm cây bên cạnh Mầm Xanh. Mỗi ngày địa phương có buổi hoàn tất tính một lần. Sáu giai đoạn bắt đầu ở mốc 0, 3, 7, 14, 30 và 60 ngày. Nghỉ một ngày vẫn giữ tiến độ.

## Sổ tay và quyền riêng tư

Bạn có thể đọc, nghe và thực hành khi chưa đăng nhập. Ghi chú, đánh dấu, tô sáng và chăm vườn yêu cầu tài khoản Google. Sau khi hoàn tất một buổi tập với tư cách khách, bạn có thể đăng nhập để ghi nhận buổi đó hoặc rời đi mà không lưu.

Google xác thực qua Firebase Authentication. Phiên đăng nhập nằm trong bộ nhớ của trang. Đăng xuất, đóng hoặc tải lại trang sẽ kết thúc phiên. Firestore Lite đọc dữ liệu khi đăng nhập. Đăng nhập lại để tải thay đổi từ thiết bị khác. Mỗi lần lưu dùng giao dịch kiểm tra phiên bản để tránh ghi đè dữ liệu mới hơn. Nếu thấy cảnh báo chưa đồng bộ, hãy thử lại hoặc tải bản sao trước khi rời trang.

Firestore lưu ghi chú, ngày tập, bài đã hoàn thành, chương đã đọc, cây, đánh dấu và tô sáng theo UID. Chỉ gửi câu trả lời và cảm xúc khi chủ động lưu ghi chú. Quy tắc chặn khách và tài khoản khác. Quản trị viên dự án có quyền quản lý dữ liệu. Nội dung và tệp sao lưu chưa mã hóa đầu cuối. Chế độ sáng tối, cỡ chữ, vị trí đọc, âm thanh và tùy chọn lời hỏi thăm ở trên trình duyệt.

Dữ liệu cũ trong `anBook` vẫn nằm nguyên trên máy. Sau khi đăng nhập trên trình duyệt cũ, chọn **Sổ tay → Chuyển dữ liệu cũ** và kiểm tra email trước khi xác nhận. An gộp các mục và giữ số lượt tập cao hơn của từng bài để tránh đếm hai lần khi thử lại. Lần xác nhận đầu tiên gắn thao tác chuyển trên trình duyệt này với UID đã chọn. Bản cũ không có danh tính nên không thể chứng minh chủ sở hữu trên máy dùng chung. Giữ trình duyệt riêng tư. Nếu đã có tệp JSON, **Khôi phục** sẽ hỏi trước khi thay dữ liệu hiện có trong tài khoản.

## Cấu hình Firebase trước khi phát hành

1. Dùng dự án Firebase riêng cho An, gói Spark, không liên kết thanh toán. Đăng ký ứng dụng web. Bật phương thức Google trong Authentication và thêm tên miền thực của An vào Authorized domains.
2. Tạo Cloud Firestore mặc định trong chế độ production. Áp dụng `firestore.rules` từ kho mã. Kiểm tra quy tắc trên emulator bằng job firestore. Không áp dụng các quy tắc này lên dự án dùng chung.
3. Đặt biến môi trường dựng `AN_FIREBASE_WEB` là JSON chỉ gồm bốn trường web công khai `apiKey`, `projectId`, `authDomain` và `appId`. Không đưa khóa tài khoản dịch vụ hoặc OAuth client secret vào ứng dụng. Dựng bằng `node build.cjs`. Khi thiếu cấu hình, phần riêng tư bị khóa. Không xuất bản bản dựng đó thay bản đang dùng.
4. Kiểm tra đăng nhập thật trên tên miền đã khai báo bằng hai tài khoản thử, lưu và đăng xuất, đọc lại trên thiết bị thứ hai, kiểm tra chuyển tài khoản trước khi phát hành. Không chuyển ghi chú thật vào môi trường thử.

Mỗi hồ sơ dùng `members/{uid}` cho phiên bản và số phần, cùng `members/{uid}/parts/{index}` cho nội dung UTF-8 chia thành tối đa 12 phần, mỗi phần 600.000 byte. Nếu vượt giới hạn, bản cũ vẫn còn và giao diện báo lỗi. Đây là đồng bộ theo lần đăng nhập và lần ghi, chưa có cập nhật trực tiếp giữa hai phiên đang mở.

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
