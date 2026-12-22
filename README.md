# An · Mầm Xanh

Sổ học và thực hành thiền tiếng Việt dành cho điện thoại. Nội dung do An biên soạn dựa trên chủ đề của chín chương *Search Inside Yourself* (Chade-Meng Tan, 2012). Có thể đọc song song với sách. Ví dụ, câu hỏi, thời lượng và lộ trình do An thiết kế. Tham khảo liên kết trong **Đọc sách → Thuật ngữ & tài liệu**.

## An 1.4 · 22/12/2026

- **1.1** · Tùy chọn ghi nhớ Google trên thiết bị riêng, nhận thay đổi khi mở An trên máy khác, khóa giao diện bằng PIN.
- **1.2** · Chạm biểu tượng sóng âm để thử Mưa trên lá, Suối đá, Vườn đêm, chỉnh âm lượng, chuông và ba tốc độ đọc. Âm nền do trình duyệt tạo. Giọng tiếng Việt tùy thiết bị. Khi chỉnh âm thanh giữa bài, chọn **Tiếp tục** để tập tiếp.
- **1.3** · Mầm Xanh đáp lại khi được chào. Vườn đổi theo giờ trên máy, có đom đóm ban đêm và các lựa chọn thời tiết minh họa. An không hỏi vị trí. Tùy chọn giảm chuyển động ở Sổ tay.
- **1.4** · Mở **Trang chủ → Điều chỉnh**, chọn mục tiêu và 3, 5, 10 hoặc 15 phút. Mỗi ngày có một gợi ý đọc và tập. Sau khi đăng nhập, chọn **Nhìn lại tuần này** để xem lịch sử, biểu đồ và thư từ Mầm Xanh. Thư dùng mẫu viết sẵn dựa trên thống kê, không đọc nội dung ghi chú.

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

Google xác thực qua Firebase Authentication. Mặc định, phiên được giữ trong thẻ trình duyệt nếu thiết bị hỗ trợ. Chỉ chọn **Ghi nhớ trên thiết bị riêng** trên máy cá nhân. Trên máy dùng chung, hãy đăng xuất trước khi rời máy. Vào **Sổ tay → Tài khoản** để kiểm tra đồng bộ và đặt PIN sáu số. PIN chỉ khóa giao diện cho tài khoản trên trình duyệt này, không mã hóa dữ liệu. Có thể xác minh lại bằng Google nếu quên PIN.

Khi có mạng, An theo dõi phiên bản trên Firestore và tải lại hồ sơ khi có thay đổi. Khi có xung đột, An giữ bản đang làm trong bộ nhớ và báo lỗi. Lưu bản sao trước khi rời trang, rồi đối chiếu với máy kia. Chờ **Đã đồng bộ** trước khi đổi máy.

Firestore lưu mục tiêu, thời lượng đã chọn, thời gian từng buổi từ 1.4, ghi chú, ngày tập, bài đã hoàn thành, chương đã đọc, cây, đánh dấu và tô sáng theo UID. Chỉ gửi câu trả lời và cảm xúc khi chủ động lưu ghi chú. Quy tắc chặn khách và tài khoản khác. Quản trị viên dự án có quyền quản lý dữ liệu. Nội dung và tệp sao lưu chưa mã hóa đầu cuối. Chế độ sáng tối, cỡ chữ, vị trí đọc, âm thanh và tùy chọn lời hỏi thăm ở trên trình duyệt.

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

Trong src, book.js và practices.js chứa nội dung. account.js và privacy.js quản lý kết nối và khóa giao diện. journey.js gợi ý bài và tổng hợp tuần. sounds.js tạo âm nền. app.js điều hướng và quản lý dữ liệu. checkin.js quản lý lời hỏi thăm và các gợi ý. session.js và breath.html điều khiển buổi tập. growth.js và art.js vẽ vườn và linh vật. shell.html, theme.css và sw.js cung cấp giao diện và chức năng ngoại tuyến. Thư mục docs chứa hình tham khảo. Chỉnh mã nguồn rồi dựng lại thay vì sửa dist.
