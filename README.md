# An · Mầm Xanh 4.0

[Mở An](https://an-mam-xanh.t-h-ch-1372.chatgpt.site/) · [Triển khai, quản trị và sao lưu](DEPLOYMENT.md)

Mở An để đọc vài dòng, lấy lại sự tập trung hoặc ghi lại điều đang nghĩ. Có ba mục ở cuối màn hình.

- **Khám phá** mở ngay khi vào An. Chạm **Dành cho bạn** để chọn chủ đề hoặc thể loại. Vuốt lên để đổi bài. Trong bài, **Aa** chỉnh cỡ chữ, **×** trở về thẻ hiện tại và **Tiếp tục khám phá** chuyển sang thẻ kế tiếp. An chỉ gợi ý viết hoặc thở khi có liên quan đến nội dung.
- **[Thiền](https://an-mam-xanh.t-h-ch-1372.chatgpt.site/#thien)** có 45 bài thực hành theo chủ đề của *Search Inside Yourself* và 7 bài tương tác mở rộng. Gõ tên hoặc cảm xúc có dấu hay không dấu, lọc theo chủ đề và thời lượng.
- **Sổ tay** dành cho nhật ký và các bài đã lưu. Trong Khám phá, chạm dấu trang để lưu cả bài. Để lưu vài dòng vào nhật ký, chọn văn bản trong bài rồi nhấn **Lưu đoạn**. An kèm tên bài và tác giả nếu có.

## Dừng lại một chút

- Từ **Thiền**, chọn **30 giây** để thở, **1 phút** để tập trung vào ngọn nến, **3 phút** để thả lá trôi hoặc **5 phút** để thả lỏng cơ thể. Bạn cũng có thể chọn **Theo cảm xúc**. Kết thúc bằng **Mình sẵn sàng rồi** để dừng lại bên một bức tranh.
- **Ghim bài** giữ tối đa 6 bài trong trình duyệt này. Người dùng chung máy có thể thấy các bài ghim. An ghi nhớ thời lượng bạn chọn cho các bài có hẹn giờ và chế độ mở rộng khung tập. Chạm vào khoảng trống để gọi lại các nút. Hai bài thở có màn hình riêng.
- Trong **Sổ tay → Nhìn lại tuần này**, chạm từng ngày để xem thời lượng. An chỉ nêu khung giờ tập phổ biến khi có ít nhất 3 lần ghi giờ và một khung chiếm hơn nửa. So sánh cảm xúc cần ít nhất 2 lần có cả trước và sau. Phần này không phân tích văn bản nhật ký.

## Miền ký ức · Khám phá

An xáo trộn 25 bức tranh tuổi thơ làng quê Việt Nam. Cứ 3 bài, nền chuyển sang một cảnh khác. Vuốt ngược để gặp lại khung cảnh vừa qua. Chạm trực tiếp vào tranh rồi vuốt ngang để xem trọn từng bức, hoặc chọn **Bộ tranh** để xem cả bộ.

Bạn có thể giữ một bức làm nền. Muốn An tự đổi cảnh như trước, chạm vào tranh rồi chọn **Bật lại tự đổi tranh**. Tùy chọn này được lưu riêng trong trình duyệt.

Bộ tranh được tạo bằng AI cho An. Nguồn ảnh ở `src/landscapes/`, tên và lời đề từ ở `src/village.js`. Khi dựng web, `build.cjs` xuất các tệp WebP có mã nội dung trong tên. Bản HTML mở riêng nhúng sẵn cả bộ.

## Điểm mới trong Sổ tay 3.6

Mở **Sổ tay → Viết ghi chú**. Tiêu đề tùy chọn nằm trên phần giấy kẻ dòng. Chạm **Gợi ý** khi chưa biết viết gì, hoặc chọn cảm xúc để xem câu hỏi phù hợp. Câu hỏi chỉ hiện trên màn hình. Chạm **# Thẻ** để chèn dấu # tại vị trí đang viết.

Trong Nhật ký, chạm vào thẻ như **#gia_đình** để xem các trang liên quan. Chạm lần nữa để bỏ lọc. Khi đọc, dùng hai mũi tên cuối trang để chuyển ghi chú theo đúng thứ tự đang xem. Bộ lọc vẫn được giữ khi trở lại danh sách.

## Điểm mới từ 3.0 đến 3.5

- Chạm **logo An** ở góc trên bên trái để mở **Hôm nay**. Bạn cũng có thể mở mục này trong menu chủ đề. Để nghe bài đọc, chọn **Không gian → Nghe cùng An**.
- **Hôm nay** giới thiệu một ý tưởng và một việc nhỏ để thử. Chọn **Khám phá 8 chủ đề** để xem nguồn và các bài mới. Kho công khai ở [an-daily](https://github.com/hachitubg/an-mam-xanh/tree/an-daily) độc lập với dữ liệu tài khoản.
- **Sở thích đọc** điều chỉnh xác suất xuất hiện của từng chủ đề. Những bài mới lưu được gợi ôn trong **Hôm nay** sau 1, 7 và 30 ngày. Bỏ lưu sẽ dừng gợi ôn.
- **Chạm hai lần** vào nền Khám phá để ẩn hoặc hiện nút. Vuốt lên vẫn chuyển bài ngẫu nhiên.
- **Thiền → Âm thanh thiền** cho phép nghe thử và bật lời dẫn tiếng Việt có sẵn trên website. Lần đầu nghe từng câu cần có mạng. Khi tự dựng website, nhớ [chuẩn bị thư mục âm thanh](DEPLOYMENT.md#lời-dẫn-tiếng-việt-364).
- **Nghe cùng An** mở chế độ đọc liên tục 5, 10 hoặc 15 phút, có tốc độ và âm nền. Máy cần có giọng Việt. Chuyển ứng dụng hoặc khóa màn hình sẽ tạm dừng đọc. Thời gian hẹn tắt vẫn chạy.
- **Chia sẻ ảnh** trong bài tạo thiệp PNG từ nội dung công khai. Bạn có thể tải ảnh hoặc dùng trình chia sẻ của máy. Nội dung sổ tay không được đưa vào giọng đọc Khám phá hoặc thiệp.
- **Dành cho bạn → Cài An trên điện thoại** có hướng dẫn cài và trạng thái lưu ngoại tuyến. Đăng nhập, đồng bộ và nhận bài mới cần mạng.

## Điểm mới từ 2.6 đến 2.9

- **2.6 · Không gian** nằm ở biểu tượng mặt trời hoặc mặt trăng trong Khám phá. An tự đổi cảnh theo giờ trên máy vào 05h, 08h, 16h, 18h và 22h. Bạn có thể chọn một cảnh cố định, giảm chuyển động hoặc bật âm thanh thiên nhiên cho lần đọc hiện tại.
- **2.7 · Thiền tương tác** có lá trôi, mặt hồ, ngọn nến, hoa biết ơn, đêm xuống và ngôi nhà ấm. Chạm thẻ để bắt đầu. Khi gõ lên lá hoặc viết lời biết ơn, đồng hồ tạm dừng. Chạm **Thả lá** hoặc **Cho hoa nở** để tiếp tục. Chữ ở bước này không được lưu. Hơi thở và cánh bướm vẫn có trong phần bài tập.
- **2.8 · Theo cảm xúc** mở từ biểu tượng mặt cười trong Khám phá hoặc tại Thiền. Chọn một trong sáu cảm giác để tập ngay 30 giây đến 3 phút. Bài Nghỉ đôi vai nằm trong lựa chọn Mệt mỏi. Trên luồng Khám phá, sau 10 thẻ khác nhau hoặc 5 phút, bạn có thể nghỉ thở hoặc đọc tiếp. Tắt lời nhắc trong Không gian nếu muốn.
- **2.9 · Sổ tay** thêm Nhìn lại tháng, Kỷ niệm và Hộp thư. Thêm thẻ như `#bình_yên` trong ghi chú rồi chọn thẻ ở Bộ lọc. Kỷ niệm đưa bạn về đúng ngày năm trước và gợi lại một bài đã lưu. Nhìn lại chỉ tổng hợp thời gian tập và thông tin bạn đã chủ động ghi.
- **Thư gửi tương lai** được lưu trong tài khoản. Đến ngày hẹn, mở Hộp thư trên An để đọc. Ngày theo thiết bị, không gửi email hay thông báo đẩy. Đây là hẹn ngày hiển thị, người có bản sao dữ liệu vẫn đọc được nội dung. Nháp thư chỉ giữ trong bộ nhớ của thẻ trình duyệt.

## Chọn đọc và thực hành

Mỗi lần mở An hoặc quay lại màn hình **Khám phá** từ ứng dụng khác, bạn sẽ gặp một bài ngẫu nhiên. Vuốt lên để gặp một bài khác, vuốt xuống để đọc lại bài trước. An giữ bộ lọc chủ đề hoặc tâm trạng khi bạn chuyển ứng dụng. Nếu bạn đang đọc chi tiết, viết hoặc thiền, An giữ nguyên màn hình đó.

Trong **Dành cho bạn**, An tránh lặp 59 bài vừa xem và ưu tiên bài mới thêm hoặc vừa cập nhật.

- Chạm **👍** để gặp thêm bài cùng chủ đề hoặc thể loại, **👎** để giảm gợi ý tương tự. Chạm lại để bỏ chọn. Không cần đăng nhập để phản hồi.
- **Dành cho bạn → Gợi ý trên thiết bị này → Đặt lại gợi ý** xóa phản hồi và lịch sử gợi ý cục bộ, giữ nguyên Sổ tay. Người dùng chung trình duyệt có cùng gợi ý.
- **Lời ông bà** có 15 câu dân gian với lời bình của An và liên kết đối chiếu. **Chuyện thật** có 12 câu chuyện ngắn dựa trên bài phát biểu, phỏng vấn và tư liệu công khai.
- **Thơ Việt** có hai câu trích và góc đọc của An cho mỗi bài. Nhấn **Đọc toàn bài** khi có mạng. **Trích sách** vẫn có bộ lọc riêng.
- **Kho mở** lấy thêm nội dung từ Wikiquote và Wikisource. Các mục lưu từ phiên bản trước vẫn giữ mã cũ.

**Thiền** có sáu bài chính, từ thở tự nhiên, nhận ra xao nhãng, quét cơ thể đến xử lý cơn giận, tâm từ và thiền đi bộ. Chạm vào tranh để xem mục tiêu, mở **Xem trước** và chạm số bước để xem minh họa. Khi bắt đầu, hình và lời dẫn đổi cùng bước. Bài tự chuyển có thể tạm dừng. Bài thủ công chờ bạn bấm **Tiếp**. Khi đi bộ, xem trước ở nơi an toàn, cất điện thoại rồi mới đi.

Chọn **Thở 30 giây** nếu muốn bắt đầu ngay. Chọn **Tìm thêm bài tập** để tra 45 bài trong chương trình. Thiết bị bật giảm chuyển động sẽ thấy hình tĩnh theo bước.

## Câu hỏi trong Khám phá

**Dành cho bạn** đan xen câu hỏi với bài đọc. Tần suất có thể thay đổi theo phản hồi. Chọn **Dành cho bạn → Câu hỏi** để xem riêng 24 câu hoặc chọn một tâm trạng để gặp câu hỏi phù hợp. Các mục riêng như **Thơ Việt** và **Chuyện thật** chỉ hiện đúng thể loại đã chọn.

Bạn có thể nghĩ thầm rồi vuốt tiếp. Chạm dấu trang để giữ câu hỏi, hoặc chọn **Viết vài dòng** để trả lời. Sau khi bạn nhấn **Lưu vào sổ tay**, An ghi câu hỏi cùng câu trả lời vào nhật ký và giữ nguyên vị trí đang đọc.

## Chạy thử

```sh
node build.cjs
python3 -m http.server 8000 --directory dist --bind 127.0.0.1
```

Mở [localhost](http://localhost:8000/). Sau lần tải thành công, có thể dùng nội dung cài sẵn và bài thiền ngoại tuyến nếu trình duyệt hỗ trợ service worker. Kho mở lấy thêm nội dung từ Wikiquote và Wikisource khi có mạng. Các bản dịch và nhận xét được phân biệt với nguyên văn. Xem nguồn, chu kỳ cập nhật và giới hạn trong [hướng dẫn vận hành](DEPLOYMENT.md). Giao diện đã bỏ phần đọc theo chương và khu vườn. Hồ sơ cũ vẫn giữ dữ liệu tương ứng.

## Tìm và viết trong Sổ tay

- **Nhật ký** chia theo tháng. Tìm có dấu hoặc không dấu, lọc theo tháng và cảm xúc hoặc xem từ cũ đến mới. Mở ghi chú để đổi cỡ chữ, ghim lên đầu, sửa hoặc xóa. Ngày viết được giữ lại. Bạn có thể sửa cảm xúc mà vẫn giữ đánh giá sau buổi tập.
- **Viết ghi chú** cho phép chọn thêm cảm xúc. Chọn **Để sau** để chuyển mục rồi **Viết tiếp** trong cùng thẻ. An tự giữ một nháp qua lần tải lại nếu trình duyệt cho phép lưu theo thẻ. Hãy lưu trước khi đóng thẻ hoặc đăng xuất. Nháp không đồng bộ và không nằm trong bản sao.
- **Đã xóa gần đây** cho phép khôi phục từng ghi chú trong 30 ngày hoặc xóa hẳn sau khi xác nhận. Ghi chú được khôi phục kèm cảm xúc, ngày viết và dấu ghim. Bản sao lưu chứa cả mục còn hạn trong thùng rác. Hãy giữ tệp này ở nơi riêng tư.
- **Đã lưu** cho phép tìm bài theo tên hoặc tác giả và lọc thể loại. Chạm dấu trang bên phải để bỏ lưu. Mục **Yêu thích** xuất hiện nếu tài khoản có dữ liệu yêu thích cũ.
- Nếu An đã nhận được thay đổi từ thiết bị khác trong lúc sửa, bạn có thể lưu nội dung đang viết thành ghi chú mới. Kiểm tra trạng thái đồng bộ trước khi rời ứng dụng.

## Sổ tay và quyền riêng tư

Bạn có thể đọc, nghe và thực hành khi chưa đăng nhập. Ghi chú, lưu đoạn và đánh dấu bài yêu cầu tài khoản Google. Sau khi hoàn tất một buổi tập với tư cách khách, bạn có thể đăng nhập để ghi nhận buổi đó hoặc rời đi mà không lưu.

Google xác thực qua Firebase Authentication. Mặc định, phiên được giữ trong thẻ trình duyệt nếu thiết bị hỗ trợ. Chỉ chọn **Ghi nhớ trên thiết bị riêng** trên máy cá nhân. Trên máy dùng chung, hãy đăng xuất trước khi rời máy. Vào **Sổ tay → Tài khoản và sao lưu → Tài khoản** để kiểm tra đồng bộ và đặt PIN sáu số. PIN chỉ khóa giao diện cho tài khoản trên trình duyệt này, không mã hóa dữ liệu. Có thể xác minh lại bằng Google nếu quên PIN.

Khi có mạng, An theo dõi phiên bản trên Firestore và tải lại hồ sơ khi có thay đổi. Khi có xung đột, An giữ bản đang làm trong bộ nhớ và báo lỗi. Lưu bản sao trước khi rời trang, rồi đối chiếu với máy kia. Chờ **Đã đồng bộ** trước khi đổi máy.

Firestore lưu mục tiêu, quỹ thời gian tập, thời lượng buổi tập, khung giờ hoàn thành từ 4.0 (sáng, chiều, tối hoặc đêm), thùng rác, bài yêu thích và đã lưu, ghi chú, ngày tập, bài đã hoàn thành, các trường cũ về chương đã đọc, cây, đánh dấu và tô sáng theo UID. Chỉ gửi câu trả lời và cảm xúc khi chủ động lưu ghi chú. Quy tắc chặn khách và tài khoản khác. Quản trị viên dự án có quyền quản lý dữ liệu. Nội dung và tệp sao lưu chưa mã hóa đầu cuối. Chế độ sáng tối, cỡ chữ, vị trí đọc, âm thanh và tùy chọn lời hỏi thăm ở trên trình duyệt.

Dữ liệu cũ trong `anBook` vẫn nằm nguyên trên máy. Sau khi đăng nhập trên trình duyệt cũ, chọn **Sổ tay → Chuyển dữ liệu cũ** và kiểm tra email trước khi xác nhận. An gộp các mục và giữ số lượt tập cao hơn của từng bài để tránh đếm hai lần khi thử lại. Lần xác nhận đầu tiên gắn thao tác chuyển trên trình duyệt này với UID đã chọn. Bản cũ không có danh tính nên không thể chứng minh chủ sở hữu trên máy dùng chung. Giữ trình duyệt riêng tư. Nếu đã có tệp JSON, **Khôi phục** sẽ hỏi trước khi thay dữ liệu hiện có trong tài khoản.

## Cấu hình Firebase trước khi phát hành

1. Dùng dự án Firebase riêng cho An, gói Spark, không liên kết thanh toán. Đăng ký ứng dụng web. Bật phương thức Google trong Authentication và thêm tên miền thực của An vào Authorized domains.
2. Tạo Cloud Firestore mặc định trong chế độ production. Áp dụng `firestore.rules` từ kho mã. Kiểm tra quy tắc trên emulator bằng job firestore. Không áp dụng các quy tắc này lên dự án dùng chung.
3. Đặt biến môi trường dựng `AN_FIREBASE_WEB` là JSON chỉ gồm bốn trường web công khai `apiKey`, `projectId`, `authDomain` và `appId`. Không đưa khóa tài khoản dịch vụ hoặc OAuth client secret vào ứng dụng. Dựng bằng `node build.cjs`. Khi thiếu cấu hình, phần riêng tư bị khóa. Không xuất bản bản dựng đó thay bản đang dùng.
4. Kiểm tra đăng nhập thật trên tên miền đã khai báo bằng hai tài khoản thử, lưu và đăng xuất, đọc lại trên thiết bị thứ hai, kiểm tra chuyển tài khoản trước khi phát hành. Không chuyển ghi chú thật vào môi trường thử.

Mỗi hồ sơ dùng `members/{uid}` cho phiên bản và số phần, cùng `members/{uid}/parts/{index}` cho nội dung UTF-8 chia thành tối đa 12 phần, mỗi phần 600.000 byte. Nếu vượt giới hạn, bản cũ vẫn còn và giao diện báo lỗi.

## Kiểm thử

```sh
node build.cjs
node --test tests/*.test.cjs
node tests/browser.cjs
```

Bước cuối cần Google Chrome, có thể đặt biến môi trường CHROME trỏ đến trình duyệt. GitHub Actions chạy các bước trên cho nhánh feature/initial-mvp. Có thể chạy cả hai bộ bằng `node --test tests/*.cjs` trên máy có Chrome.

- Kiểm tra logic ngày, dữ liệu, tất cả bài tập, bài đọc, lọc chủ đề, hẹn giờ và bản sao.
- Kiểm tra bằng Chrome headless trong khung 320×640, 390×844 và 430×932. Bao gồm đọc, chuyển sang bài kế tiếp, lưu đoạn, mở bài thiền và quay lại từ màn hình thở. Các khung này mô phỏng kích thước hiển thị. Cần thử trực tiếp trên Safari iOS và Chrome Android để xác nhận bàn phím, giọng nói, phát âm thanh, lưu tệp và hành vi khi khóa màn hình.

## Mã nguồn

Trong `src/`, `feed.js`, `reader.js`, `discovery.js`, `preferences.js`, `wisdom.js` và `open.js` phụ trách trải nghiệm đọc và nguồn mở. `practices.js`, `guide.js`, `guide.css`, `session.js`, `breath.html` và `sounds.js` điều khiển bài thiền. `app.js` quản lý điều hướng và sổ tay. `account.js` và `privacy.js` quản lý đồng bộ và khóa giao diện. `shell.html`, `theme.css` và `feed.css` định hình giao diện. Khi chỉnh sửa, thay đổi mã nguồn rồi dựng lại bản trong `dist/`.
