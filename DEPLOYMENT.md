# An – Mầm Xanh · Triển khai và quản trị

**[Mở website đang chạy](https://an-mam-xanh.t-h-ch-1372.chatgpt.site/)**

Địa chỉ chia sẻ với bạn bè là **https://an-mam-xanh.t-h-ch-1372.chatgpt.site/**

Bản đối chiếu ngày **29/12/2026** · An **4.0** · ChatGPT Sites **v24** · Truy cập công khai · Firebase **Spark**.

Khách có thể đọc sách và thiền ngay. An yêu cầu đăng nhập Google khi mở Sổ tay, đánh dấu bài hoặc lưu tiến độ cá nhân. Chia sẻ đường dẫn website không chia sẻ phiên đăng nhập hay nhật ký.

## 1. Mở đúng nơi cần quản lý

| Việc cần làm | Mở ở đâu |
| --- | --- |
| Xem website, đăng nhập hoặc sao lưu ghi chú của mình | [An – Mầm Xanh](https://an-mam-xanh.t-h-ch-1372.chatgpt.site/) → Sổ tay |
| Quản lý bản phát hành | Mở ChatGPT Sites trong workspace đã xuất bản An. Chọn dự án có đúng địa chỉ ở trên và kiểm tra phiên bản đang phát hành. |
| Xem mã nguồn ứng dụng | [GitHub](https://github.com/hachitubg/an-mam-xanh) · [Nhánh phát triển](https://github.com/hachitubg/an-mam-xanh/tree/feature/initial-mvp) · [PR #2](https://github.com/hachitubg/an-mam-xanh/pull/2) |
| Xem kết quả kiểm thử | [GitHub Actions](https://github.com/hachitubg/an-mam-xanh/actions/workflows/an.yml) |
| Quản lý tài khoản và xem mã người dùng (UID) | [Firebase Authentication → Users](https://console.firebase.google.com/project/an-mam-xanh/authentication/users) |
| Xem dữ liệu theo UID | [Firestore → Data](https://console.firebase.google.com/project/an-mam-xanh/firestore/databases/-default-/data) |
| Kiểm tra quyền đọc, ghi | [Firestore → Rules](https://console.firebase.google.com/project/an-mam-xanh/firestore/databases/-default-/security/rules) |
| Theo dõi số lần đọc, ghi, xóa | [Firestore → Usage](https://console.firebase.google.com/project/an-mam-xanh/firestore/databases/-default-/usage/prev-24h) |
| Xem gói dịch vụ và quyền quản trị | [Firebase Console](https://console.firebase.google.com/project/an-mam-xanh/overview) → Project settings → Usage and billing hoặc Users and permissions |

Đăng nhập Firebase bằng tài khoản Google có quyền quản trị dự án `an-mam-xanh`. Người đăng nhập vào website không tự có quyền quản trị Firebase.

## 2. Website hoạt động thế nào?

- **ChatGPT Sites** phát hành website tĩnh trên hạ tầng **Cloudflare**. Trình duyệt tải giao diện, nội dung đọc cài sẵn và bài tập từ đây. Website vẫn hoạt động khi máy của người quản trị tắt.
- **GitHub** lưu mã nguồn. [Quy trình GitHub Actions](.github/workflows/an.yml) chạy kiểm thử khi đẩy mã lên `feature/initial-mvp`. **Đẩy mã hoặc gộp PR không tự cập nhật website.** Bản phát hành được quản lý riêng trong Sites.
- **Firebase Authentication** xác thực Google và cấp một UID cho mỗi tài khoản. **Cloud Firestore Standard** lưu dữ liệu cá nhân trong cơ sở dữ liệu `(default)`, vùng `asia-southeast1` (Singapore). Ứng dụng gọi Firebase trực tiếp từ trình duyệt.
- **Trình duyệt** lưu cỡ chữ, giao diện sáng tối, âm thanh, vị trí đọc và tùy chọn lời hỏi thăm. [Service worker](src/sw.js) lưu bản sao các tệp tĩnh để đọc và tập ngoại tuyến sau lần tải thành công. Đăng nhập và đồng bộ cần mạng.

### Mốc đối chiếu khi cần tìm lại bản 4.0

| Thành phần | Định danh |
| --- | --- |
| Dự án ChatGPT Sites | `appgprj_6b29db27fec88191b324d19f2977c78e` |
| Bản phát hành Sites | v24 · `247db8e3d4035ebff37ca1fb9871094491b63472` |
| Mã ứng dụng 4.0 | [bb97bf3](https://github.com/hachitubg/an-mam-xanh/commit/bb97bf3ba872f2d56758124aaeef49620c7c483f) · [Kiểm thử GitHub Actions](https://github.com/hachitubg/an-mam-xanh/actions/runs/52492824977) |
| Bản 3.6.4 trước đó | v23 · `697001cf7f7768eeb2d843aedd1e0e8b88c84caf` |
| Mã ứng dụng 3.6.4 | [49a8921](https://github.com/hachitubg/an-mam-xanh/commit/49a8921cde5e0969546f15d15d15080343130164) · [Kiểm thử GitHub Actions](https://github.com/hachitubg/an-mam-xanh/actions/runs/52314327104) |
| Bản 3.6.3 trước đó | v22 · `672654397b71f3eda1c916902c71f165ea9e3eca` |
| Mã ứng dụng 3.6.3 | [04e3551](https://github.com/hachitubg/an-mam-xanh/commit/04e3551bfb580d22e95e6c4e577b57d384a93394) · [Kiểm thử GitHub Actions](https://github.com/hachitubg/an-mam-xanh/actions/runs/52310383458) |
| Bản 3.6.2 trước đó | v21 · `e99249068bf3718c8081e7306a344a8fb784b954` |
| Mã ứng dụng 3.6.2 | [75f7c61](https://github.com/hachitubg/an-mam-xanh/commit/75f7c61d07fd03a23e53817523a5a39f6b28b09a) · [Kiểm thử GitHub Actions](https://github.com/hachitubg/an-mam-xanh/actions/runs/52275130199) |
| Bản 3.6.1 trước đó | v20 · `bc9f0f60d5dc51c6adbddc6ef9a930e42daa2a35` |
| Mã ứng dụng 3.6.1 | [2759c3a](https://github.com/hachitubg/an-mam-xanh/commit/2759c3a838e3e27dbb335b39b327f3d1ae9f04bd) · [Kiểm thử GitHub Actions](https://github.com/hachitubg/an-mam-xanh/actions/runs/52268398680) |
| Bản 3.6 trước đó | v19 · `3feb64342d8c9ea1b61c8e934667c8dbfa2c1a0b` |
| Mã ứng dụng 3.6 | [635b08d](https://github.com/hachitubg/an-mam-xanh/commit/635b08dcb4cbcbf14729d00cc6c19ab24b571315) · [Kiểm thử GitHub Actions](https://github.com/hachitubg/an-mam-xanh/actions/runs/52264676583) |
| Bản 3.5 trước đó | v18 · `68b7ecee801244f5f86fa34ef34533f7ed8cd646` |
| Mã ứng dụng 3.0–3.5 | [933dae6](https://github.com/hachitubg/an-mam-xanh/commit/933dae693f959b578a595730e319d1e40a742453) · [Kiểm thử GitHub Actions](https://github.com/hachitubg/an-mam-xanh/actions/runs/52260260774) |
| Bản 2.9 trước đó | v17 · `6d57da0eab3fdba3546b59a3b0746b162238a9ec` |
| Mã ứng dụng 2.6–2.9 | [a32ff5d](https://github.com/hachitubg/an-mam-xanh/commit/a32ff5dc240e45480d89c108567ca715548cf3ac) · 58 kiểm thử Node đạt. Kiểm tra giao diện trong Chrome trên khung mô phỏng 320×640, 390×844 và 430×932 với tài khoản thử. |
| Bản 2.5 trước đó | v16 · `c7c26319d879c70f37f17e848edc54071f1f6b33` |
| Mã ứng dụng 2.5 | [580395d](https://github.com/hachitubg/an-mam-xanh/commit/580395dc2a3a224882e51c4af36f490cba426dfc) · Đạt 53 kiểm thử Node. Đã chạy riêng bộ kiểm thử giao diện trong Chrome trên ba màn hình mô phỏng 320×640, 390×844 và 430×932 với tài khoản thử. |
| Bản 2.4 trước đó | v15 · `0ecfed2320bf4935efb2de1328f0976ac85e1563` |
| Mã ứng dụng 2.4 | [d851063](https://github.com/hachitubg/an-mam-xanh/commit/d85106381bf76cf68b03d375b6baee63df22ff02) · Đạt 49 kiểm thử Node. Chạy riêng bộ kiểm thử giao diện trên Chrome với ba màn hình mô phỏng 320×640, 390×844 và 430×932. |
| Bản 2.3 trước đó | v14 · `5370d44b5321f944f832577b7c64c2ffab732109` |
| Mã ứng dụng 2.3 | [56afc13](https://github.com/hachitubg/an-mam-xanh/commit/56afc13390f914c12b05202cd56274b1f86e7309) · Đạt 49 kiểm thử Node. Bộ kiểm thử giao diện chạy riêng trong Chrome xem trước tại 320×640, 390×844 và 430×932, dùng sự kiện chạm mô phỏng và tài khoản thử. |
| Bản 2.2 trước đó | v13 · `03b30be7a713459973c6b580a9d91291c60e6d1d` |
| Mã ứng dụng 2.2 | [2d7c2bc](https://github.com/hachitubg/an-mam-xanh/commit/2d7c2bcd04e0662964a34eca6287c3d67bfa6898) · 43 kiểm thử Node đạt, kiểm tra trình duyệt đạt tại 320×640, 390×844 và 430×932 trên bản xem trước với tài khoản giả lập. |
| Bản 2.1 trước đó | v12 · commit trong kho nguồn riêng của Sites `c4ec82440a24eef3e6370953a2e41eea128c70ef` |
| Mã ứng dụng 2.1 | [21a1748](https://github.com/hachitubg/an-mam-xanh/commit/21a1748d4bfe2752adfc15b3ea4af18a2891b211) · [Kết quả kiểm thử](https://github.com/hachitubg/an-mam-xanh/actions/runs/51709575525) |
| Mốc trước khi tuyển chọn nội dung | Sites v11 (`0434e4fb55abd0227f0a81537edbaff97d256323`) · [An 2.0 có câu hỏi](https://github.com/hachitubg/an-mam-xanh/commit/00e8763b9c868c6b12dbcb5ad40cdbb8fa905bc9) |
| Mốc An 2.0 trước khi thêm câu hỏi | Sites v10 (`b238fa2d33af2c2f58b7197e74dee84dc9be0cf3`) · [17183e1](https://github.com/hachitubg/an-mam-xanh/commit/17183e16e15e8312dd3f1d573887bee1055d68e0) · [Kết quả kiểm thử](https://github.com/hachitubg/an-mam-xanh/actions/runs/51034204198) |
| Firebase | Dự án `an-mam-xanh` · ứng dụng web **An – Mầm Xanh Web** · đăng nhập Google |

Mã GitHub và mã Sites thuộc hai kho khác nhau. Trước An 2.0, bản ổn định là Sites v9 (`749e5850ecd633c3a7cfdb84ae969af9420fbc0c`) và [mã GitHub 1.7](https://github.com/hachitubg/an-mam-xanh/commit/093eb6417b28e2afbcaa96227bc0fc5ec43879de). Khi cập nhật tài liệu này, kiểm tra bản đang phục vụ người dùng trong Sites trước khi thay các mốc trên.

## 3. Dữ liệu riêng, đồng bộ và sao lưu

An lưu ghi chú, lịch sử tập, ngày tập và bài đã lưu theo UID. An 2.0 giữ các trường dữ liệu về cây, chương đã đọc và tô sáng cũ để tương thích với bản sao lưu. Cấu hình Firebase và quy tắc truy cập giữ nguyên. Sau khi đăng nhập, hoàn tất buổi tập sẽ cập nhật tiến độ. Cảm xúc và phần viết trong bài chỉ được đưa vào Sổ tay khi người dùng chọn lưu.

**Trước khi đổi thiết bị**, chờ dòng **Đã đồng bộ**. Đăng nhập cùng tài khoản Google trên thiết bị mới. An theo dõi thay đổi phiên bản hồ sơ trên Firestore và tải dữ liệu mới khi có mạng. Chỉ nội dung đã lưu mới đồng bộ. Bản nháp đang gõ nằm trong trang. Tránh sửa cùng lúc trên hai thiết bị.

### Bài hằng ngày từ An 3.0

- **Khám phá → logo An → Hôm nay → Khám phá 8 chủ đề** hiển thị số bài và ngày của bài mới nhất. **Kiểm tra bài mới** tải lại ngay. Trong luồng vuốt, các bài này được xếp chung với bài tuyển chọn. Kho mở Wikiquote và Wikisource vẫn riêng.
- Trong ChatGPT, tìm lịch **An · Chọn bài mới mỗi sáng** gắn với website. Lịch chạy lúc **05 giờ 15 theo giờ Việt Nam**. Mã lịch là `Automation_f5d925f5cc448191bfa092a87e55c17c`. Muốn tạm dừng, đổi giờ hay sửa yêu cầu, chỉnh lịch hiện có để tránh chạy trùng. Lượt đầu dự kiến ngày 29/12/2026. Lịch dùng hạn mức ChatGPT sẵn có và quyền ghi GitHub. Không cấu hình khóa API trả phí.
- [Quy trình biên tập](https://github.com/hachitubg/an-mam-xanh/blob/an-daily/DAILY.md) yêu cầu kiểm tra nguồn gốc, tự viết tiếng Việt, loại trùng và chấm tối thiểu 85/100. Đây là điểm do tác vụ tự đánh giá. Mỗi lượt chọn tối đa 5 bài, có thể không đăng nếu thiếu bài tốt. Người quản trị nên kiểm tra lại nguồn và giọng văn định kỳ.
- Tác vụ chỉ nối bài vào [src/daily.json trên nhánh an-daily](https://github.com/hachitubg/an-mam-xanh/blob/an-daily/src/daily.json). [Lịch sử cập nhật](https://github.com/hachitubg/an-mam-xanh/commits/an-daily/src/daily.json) là nơi kiểm tra và phục hồi khi có lỗi. Nhánh này tách khỏi mã website, không merge vào main. Không đưa thông tin riêng vào tệp. Giữ nguyên ID vì dấu trang dùng ID. Khi sắp đến 2.000 bài hoặc 3.500.000 ký tự cần chia kho trước khi tiếp tục.
- [Mã tải dữ liệu](src/daily.js) kiểm tra khi mở trang, mở Hôm nay, trở lại trang hoặc có mạng. Sau lần tải tốt, An bỏ qua những lần tự kiểm tra tiếp trong cùng khung giờ Việt Nam (trước 6 giờ, từ 6 giờ đến trước 12 giờ, từ 12 giờ trở đi). GitHub có thể lưu đệm vài phút. Máy lưu bản công khai trong `anPublicEditions1`. Lỗi mạng hoặc dữ liệu không hợp lệ sẽ giữ kho hiện tại. Bản dựng chứa sẵn 8 bài. Các bài đã nạp giữ nguyên trong phiên, cần tải lại trang sau khi sửa kho.
- Lựa chọn chủ đề lưu trên trình duyệt. Mốc ôn 1, 7, 30 ngày của dấu trang mới nằm trong hồ sơ tài khoản cùng Sổ tay. Đây là gợi ý trong Hôm nay. An không gửi thông báo đẩy.
- Trình duyệt tạo ảnh PNG ngay trên máy. Chế độ nghe dùng giọng Việt do thiết bị cung cấp, có thể cần mạng và tạm dừng khi khóa máy. Hai tính năng chỉ lấy nội dung công khai của bài đọc.
- Ngày 28/12/2026 đã kiểm tra 62 bài kiểm thử Node cùng Chrome mô phỏng 320 × 640, 390 × 844 và 430 × 932. Giọng đọc được mô phỏng trong kiểm thử. Trên bản công khai, đã xác nhận bộ nhớ ngoại tuyến có dữ liệu và bài thứ 9 xuất hiện sau khi cập nhật riêng kho bài. Chưa thử trên điện thoại vật lý.

### Kho mở từ An 1.7

Mở **Khám phá → Dành cho bạn → Kho mở** để xem số mục và giờ tải gần nhất của từng nguồn. Cả hai dùng MediaWiki Action API trực tiếp trên trình duyệt, không cần khóa API. Chỉ gửi danh sách chủ đề, tên thể loại hoặc mã trang công khai. Máy chủ Wikimedia nhận địa chỉ IP khi kết nối. Yêu cầu bỏ cookie và trang giới thiệu, không có UID, tâm trạng hay nội dung sổ tay.

- [Wikiquote](https://vi.wikiquote.org/) trả các phiên bản mới nhất theo danh sách 50 chủ đề, tác giả và bộ tục ngữ trong [src/open.js](src/open.js). An lọc dòng ngắn, loại trùng, bỏ mã đánh dấu, gắn liên kết tới phiên bản nguồn. Tên chủ đề không xác thực tác giả. Nội dung cộng đồng có thể có sai sót.
- [Wikisource](https://vi.wikisource.org/) trả tối đa 500 mục trong thể loại **Truyện ngụ ngôn La Fontaine**. Khi người đọc mở một truyện, An tải văn bản theo mã trang, lọc định dạng và giữ trong bộ nhớ của phiên. Có thể xem nguyên bản nếu cấu trúc trang không phù hợp.
- Sau 24 giờ kể từ lần tải thành công, An kiểm tra từng nguồn khi vào Kho mở hoặc duyệt nội dung trong kho. Luồng chính dùng bản tuyển chọn có sẵn, không chèn bài tự động từ API. Không có tác vụ chạy khi đóng ứng dụng. Dùng **Kiểm tra lại** để làm mới sớm, tối thiểu 30 giây giữa các lần gọi thủ công. Thay đổi trên các trang hoặc trong thể loại sẽ được lấy theo chu kỳ. Thêm chủ đề mới ngoài phạm vi này cần sửa mã rồi phát hành lại.
- Trình duyệt lưu riêng hai bản công khai `anOpenV1words` và `anOpenV1tales` nếu được phép. Khi nguồn lỗi hoặc dữ liệu rỗng, An giữ bộ gần nhất, vẫn có thể đọc các bài 1.6. Nếu bài đã lưu biến mất ở nguồn, định danh vẫn còn trong hồ sơ để người dùng tự bỏ. Không lưu văn bản của kho mở vào Firestore khi yêu thích hoặc đánh dấu.

### Nội dung và minh họa từ An 2.2

- [src/discovery.js](src/discovery.js) bổ sung 15 câu dân gian, 12 chuyện thật, hai danh ngôn và ba phần bình thơ. Các câu dân gian có liên kết đối chiếu, các chuyện được kể lại theo nguồn công khai. Toàn văn bài thơ mở qua Wikisource khi có mạng. Sáu truyện ngụ ngôn cũ trong [src/wisdom.js](src/wisdom.js) vẫn mở được từ Sổ tay.
- [src/feed.js](src/feed.js) phối hợp 15 câu dân gian, 22 danh ngôn, 12 chuyện thật, 18 bài triết lý, 24 câu hỏi và 3 thẻ thơ. Từ An 2.3, phản hồi và lịch sử làm thay đổi thứ tự, tần suất gợi ý. Trích sách xuất hiện trong luồng chung và có bộ lọc riêng. Kho tuyển chọn được cập nhật khi phát hành bản mới.

### Gợi ý cục bộ trong An 2.4

- [src/preferences.js](src/preferences.js) chọn ngẫu nhiên từng bài dựa trên phản hồi về thể loại và chủ đề. Luồng chung tránh 59 thẻ vừa xem. An chọn lại khi mở trang hoặc quay lại luồng Khám phá từ ứng dụng khác. An giữ nguyên bộ lọc, các hộp thoại đang mở, bài đọc chi tiết, buổi thiền và ghi chú đang viết. Các bài mới thêm hoặc sửa so với danh mục đã thấy được ưu tiên. Bài cộng đồng mới chỉ xuất hiện trong Kho mở. Không có lịch tự động tìm bài, API gợi ý hoặc dịch vụ mới.
- An đã ngừng dùng khóa `anMixPosition` từ bản 2.4. `anDiscoveryV1` lưu ngày theo giờ thiết bị, dấu nhận biết phiên bản nội dung, mã bài vừa thay đổi, tối đa 120 mã gần đây và 300 phản hồi. Các khóa này dùng chung trong cùng hồ sơ trình duyệt, không đồng bộ vào Firebase hoặc bản sao Sổ tay. Nếu trình duyệt chặn lưu trữ, phản hồi chỉ có hiệu lực trong phiên.
- Chọn tên chủ đề → **Gợi ý trên thiết bị này → Đặt lại gợi ý** để xóa phản hồi và lịch sử gần đây. Dấu trang và nhật ký vẫn giữ nguyên.
- Khi biên tập, giữ nguyên mã định danh để các bài đã lưu vẫn mở đúng. Đối chiếu từng câu với tác phẩm, ghi rõ vị trí, nguồn và người dịch. Tách lời bình khỏi câu trích. Chạy lại kiểm thử và thử các bộ lọc trong **Dành cho bạn**, bao gồm **Đọc tiếp**, **Suy ngẫm**, **Viết suy nghĩ** và **Thở 30 giây**.

- [src/guide.js](src/guide.js) ghép từng bước với một minh họa theo mã bài. Thêm bước cần cập nhật cả `cueMap` và tiêu đề tương ứng. [src/guide.css](src/guide.css) quản lý chuyển động, tạm dừng và chế độ tĩnh. `src/covers.webp.b64` là một bộ sáu tranh tạo cho An, nhúng khi dựng. Không cần tải ảnh hay dùng API tạo hình khi chạy.
- Các thay đổi trong bản này giữ nguyên Firebase, quy tắc Firestore và định dạng sao lưu.

### Thiền và Sổ tay từ An 4.0

- [Vào thẳng Thiền](https://an-mam-xanh.t-h-ch-1372.chatgpt.site/#thien) bằng dấu trang hoặc lối tắt trên thiết bị hỗ trợ. Chọn thời lượng để bắt đầu ngay. Mở **Ghim bài** hoặc **Tìm trong 52 bài tập** để thử tìm “nghi doi vai”. Tên bài khớp chính xác hiện trước các bài chỉ chứa những từ đó trong hướng dẫn.
- [Tùy chọn luyện tập](src/practice-space.js) nằm ở `anPracticeSpace1` trong `localStorage`. Tối đa 6 mã bài ghim, thời lượng đã chọn cho từng bài hẹn giờ và lựa chọn mở rộng màn hình dùng chung trong trình duyệt. Xóa dữ liệu trang sẽ mất các lựa chọn này. Khi trang đã lưu đủ tệp tĩnh, khách có thể tập bằng hình ảnh khi mất mạng.
- [Sổ tay](src/recovery.js) giữ một nháp ở `sessionStorage` với khóa `anJournalTab1`, gắn với UID. Tải lại thẻ rồi đăng nhập cùng tài khoản để **Viết tiếp**. Lưu, bỏ nháp hoặc đăng xuất sẽ xóa nháp. Nếu trình duyệt chặn lưu, An cảnh báo ngay dưới ô viết. Nháp không được mã hóa riêng, không gửi đến Firebase và không nằm trong bản sao.
- **Đã xóa gần đây** lưu các ghi chú đã xóa trong `trash` của hồ sơ riêng và bản sao. Mỗi mục giữ thời điểm xóa, nội dung, cảm xúc và dấu ghim. **Khôi phục** giữ ngày viết. **Xóa hẳn** cần xác nhận và không sửa các tệp sao lưu trước đó. Sau 30 ngày, An loại mục hết hạn khi đọc hoặc tạo bản sao. Firestore nhận danh sách đã lọc trong lần ghi hồ sơ thành công tiếp theo. Không có tác vụ xóa chạy trên máy chủ.
- [Nhìn lại tuần này](src/journey.js) dùng lịch sử tập và lựa chọn cảm xúc trong tài khoản. Trường `period` là khung giờ kết thúc theo giờ thiết bị. Các giá trị 0, 1, 2 và 3 lần lượt tương ứng sáng, chiều, tối và đêm. Lịch sử cũ không bị gán khung giờ. An chỉ so sánh cảm xúc khi có ít nhất hai cặp trước và sau.
- Kiểm thử ngày 29/12/2026 gồm 79 kiểm thử Node, quy tắc trên trình mô phỏng Firestore và Chrome ở 320 × 640, 390 × 844, 430 × 932, 1366 × 768, 1871 × 1071. Hai khung PC tập trung vào chữ và bố cục. Đã thử thao tác với nháp, khôi phục ghi chú và bài tập trên khung điện thoại bằng dữ liệu giả. Chưa thử trên điện thoại vật lý.
- Trước khi chuyển phiên bản trên nhiều máy, hãy lưu nháp, đợi đồng bộ và tải lại An trên từng máy. Bản cũ có thể làm mất trường mới khi ghi lại toàn bộ hồ sơ. Cấu hình Firebase và quy tắc Firestore giữ nguyên.

### Sổ tay từ An 2.5

- [src/notebook.js](src/notebook.js) giữ định dạng ghi chú cũ và bổ sung `pinned`, danh sách vị trí ghi chú đã ghim trong dữ liệu riêng của tài khoản và tệp sao lưu. Tệp cũ không có trường này vẫn mở được. Việc ghim không cần đổi quy tắc Firestore. Cập nhật ứng dụng trên các thiết bị trước khi chỉnh sửa vì phiên bản cũ có thể làm mất trạng thái ghim khi đồng bộ.
- Tìm kiếm và lọc ngay trong trình duyệt. Từ 4.0, nếu trình duyệt hỗ trợ, bản nháp trong Sổ tay được giữ qua lần tải lại trong cùng một thẻ cho cùng tài khoản. Tìm kiếm, bộ lọc và bản nháp không ghi vào Firestore hay tệp sao lưu.
- Khi mở ghi chú đang sửa, An giữ một bản đối chiếu trong phiên. Nếu đã nhận dữ liệu mới làm thay đổi vị trí hoặc nội dung, An đề nghị lưu thành ghi chú khác. Nếu máy chủ từ chối do xung đột phiên bản, hãy xử lý theo hướng dẫn đồng bộ bên dưới.

### Lời dẫn tiếng Việt 3.6.4

Vào **Thiền → Âm thanh thiền → Nghe thử lời dẫn** để kiểm tra loa. Bật **Lời dẫn tiếng Việt** rồi chọn **Xong** để nghe hướng dẫn trong bài. Thử **Thở 30 giây** và bài thở nhịp 4–6. Khi tạm dừng, câu đang đọc phải dừng theo.

An tải từng tệp MP3 từ chính website khi cần. Lần đầu nghe mỗi câu cần có mạng. Trình duyệt có thể giữ các câu đã nghe trong bộ nhớ đệm. Nếu không tải được tệp, An thử giọng Việt của thiết bị. Bản HTML mở trực tiếp và tính năng **Nghe cùng An** ở Khám phá vẫn cần giọng Việt trên máy. Chỉ các câu thiền công khai trong [danh sách lời dẫn](src/cues.js) được tạo thành âm thanh. Quy trình này không đọc sổ tay hay dữ liệu Firebase.

**Dựng lại âm thanh**

- Khi chỉ thay giao diện, giữ nguyên thư mục `dist/guidance/` từ bản Sites trước. GitHub lưu mã tạo giọng. Lệnh `node build.cjs` không tạo MP3.
- Khi thay lời dẫn, chạy theo [quy trình tạo giọng](.github/workflows/guidance.yml) với Python 3.11, Piper 1.3.0 và FFmpeg. Sau khi tải và kiểm tra mô hình theo quy trình, chạy `node scripts/cues.cjs | python scripts/render-vi.py`, rồi `node scripts/prepare-guidance.cjs guidance`. Cũng có thể giải nén gói `an-vi` từ [lần tạo giọng](https://github.com/hachitubg/an-mam-xanh/actions/runs/52313017052) vào `guidance/` và chỉ chạy lệnh cuối. Gói trên Actions tồn tại 3 ngày. Bản đã xử lý được lưu lâu dài cùng mã nguồn Sites v23.
- Đối chiếu các tên tệp với kết quả `node scripts/cues.cjs` và cập nhật số lượng trong kiểm thử nếu thêm hoặc bớt câu. Bản 3.6.4 có 221 tệp. Trước khi phát hành, thử nghe trên web với thiết bị không cài sẵn giọng Việt.
- Âm thanh tổng hợp bằng [Piper vi_VN-vais1000-medium](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/vi/vi_VN/vais1000/medium/MODEL_CARD), bộ dữ liệu VAIS1000 theo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). An điều chỉnh khoảng nghỉ, tốc độ và âm lượng cho bài thiền.

### Phông chữ tiếng Việt 3.6.3

Bản dựng nhúng Noto Serif Regular từ `src/noto-serif-vi.woff.b64` dưới tên `AnSerif` vào cả trang chính và bản mở ngoại tuyến. Phông chứa chữ tiếng Việt dựng sẵn và các dấu tổ hợp. Giấy phép SIL OFL 1.1 nằm trong `src/shell.html`. Trang đọc và thiệp chia sẻ cùng dùng biến `--prose`.

Khi thay phông, chạy kiểm thử trên hai khung PC 1366 × 768 và 1871 × 1071 cùng ba khung điện thoại. Đối chiếu câu “Trong chuyện vừa rồi, điều gì khiến bạn thấy mình chưa được hiểu?” và dòng “Thử bắt đầu bằng…” trên nền sáng và tối. Dấu phải nằm đúng trên nguyên âm.

### Miền ký ức 3.6.2

Trong **Khám phá**, vuốt tới bài thứ tư để kiểm tra chuyển cảnh, sau đó vuốt ngược để xem lại tranh trước. Chạm vào hình nền rồi chọn **Bộ tranh** để kiểm tra 25 hình. Chạm hai lần để ẩn hoặc hiện các nút. Chạm logo An để mở **Hôm nay**. Mục **Nghe cùng An** nằm trong **Không gian**. Nếu nền đứng yên, kiểm tra tùy chọn **Tự đổi tranh sau mỗi 3 bài**.

Trình duyệt chỉ lưu lựa chọn cố định và mã bức tranh vừa xem trong `anVillagePin` và `anVillageLast`. Hai tùy chọn này không đồng bộ qua Firebase. Bộ nhớ đệm của ứng dụng giữ bản sao các tranh tải được để xem khi mất mạng. Khi thay tranh, dựng lại ứng dụng để cập nhật tên tệp và bộ nhớ đệm.

### Sổ tay 3.6

- Hình minh họa nằm trong `src/paper.webp.b64` và được nhúng khi dựng. Không cần tải thêm tài nguyên bên ngoài để mở trang viết.
- Tiêu đề tùy chọn được lưu cùng nội dung, cách nhau bằng một dòng trống. Ghi chú cũ có dòng đầu ngắn tối đa 90 ký tự rồi đến dòng trống cũng hiển thị dòng đầu như tiêu đề. Không cần chuyển đổi dữ liệu. Sửa cảm xúc giữ ngày viết và đánh giá sau khi thiền.
- Dùng **Để sau** rồi **Viết tiếp** trong cùng thẻ. Chỉ nhấn lưu mới đưa tiêu đề và nội dung vào hồ sơ. Các câu hỏi gợi ý không chèn vào nhật ký. Nên đợi **Đã đồng bộ** trước khi đóng trang.
- Kiểm thử ngày 28/12/2026 gồm 66 bài kiểm thử Node và Chrome ở 320 × 640, 390 × 844 và 430 × 932. Dùng hồ sơ thử để gắn thẻ, lọc, chuyển trang, đổi cảm xúc, giữ nháp và mô phỏng xung đột. Cần kiểm tra thêm bàn phím ảo trên iOS và Android thật.

### Phạm vi An 2.6–2.9

- [Không gian](src/daylight.js) đổi sáng tối theo giờ địa phương. Chế độ nền và tùy chọn tắt [nhắc nghỉ](src/rescue.js) nằm trên trình duyệt. Bộ đếm 10 thẻ khác nhau hoặc 5 phút chỉ chạy khi đang xem luồng, không ghi lịch sử thời gian lên máy chủ.
- [Bài thiền tương tác](src/scenes.js) dùng mã từ 45 đến 51 cho lịch sử tập, tách khỏi 45 bài gốc. Không đổi thứ tự mã. Ô viết trên lá và hoa không lưu vào nhật ký hay đọc thành tiếng. Kiểm tra cả khi bật giảm chuyển động.
- [Kỷ niệm và thư](src/memories.js) dùng ngày tại thiết bị. Thư đã hẹn nằm trong mảng `letters` của dữ liệu Firestore theo UID và trong tệp sao lưu. Tệp cũ không có trường này vẫn mở được. Thư chưa đến ngày không hiện nội dung ở giao diện, nhưng ngày hẹn không bảo vệ nội dung khỏi người có quyền đọc bản sao. Không có tác vụ gửi email. Nháp thư chỉ nằm trong bộ nhớ của thẻ.
- Cập nhật các thẻ đang mở trước khi dùng thư hoặc bài mới trên nhiều thiết bị. Ứng dụng cũ có thể bỏ các trường mới khi ghi lại dữ liệu. Lưu bản sao hiện tại trước khi khôi phục dữ liệu cũ.

### Kiểm tra giao diện An 2.9 sau phát hành

1. Tải lại trang khi có mạng. Nếu còn giao diện cũ, lưu bản nháp trước khi đóng thẻ và mở lại. Không cần xóa dữ liệu trang.
2. Mở **Khám phá → Dành cho bạn → Chuyện thật**. Kiểm tra cách chia đoạn, đổi cỡ chữ bằng **Aa**, chạm **×** để ở lại bài. Mở lại và chọn **Tiếp tục khám phá** để sang đúng một bài kế tiếp.
3. Trong **Thơ Việt**, thử lưu cả bài bằng dấu trang. Chọn vài dòng trong bài và nhấn **Lưu đoạn**. Kiểm tra cả bài ở **Sổ tay → Đã lưu** và phần đã chọn trong nhật ký. Đoạn người dùng chọn lưu vào nhật ký được đồng bộ cùng ghi chú.
4. Vào **Thiền → Thở 30 giây**, thử tạm dừng và quay lại. Thử **Tập trung → Xem trước 6 bước**, chọn bước 5, bắt đầu rồi dừng và tiếp tục. Thử cả chế độ giảm chuyển động. Dùng **Tìm thêm bài tập** để lọc theo thời lượng. Bật âm thanh bằng nút sóng âm nếu muốn. Giọng đọc phụ thuộc vào thiết bị.
5. Dùng tài khoản thử để viết nháp, chuyển sang Thiền, quay lại viết tiếp, lưu, ghim, sửa và tìm không dấu. Thử lọc Nhật ký theo tháng và cảm xúc, mở bài trong Đã lưu rồi quay lại bộ lọc cũ. Kiểm tra **Sổ tay → Hoạt động thiền** và **Tài khoản và sao lưu**. Không dùng nhật ký thật trong kiểm thử.
6. Chọn **Dành cho bạn → Câu hỏi**. Kiểm tra khách có thể vuốt tiếp. Dùng tài khoản thử để chọn **Viết vài dòng**, lưu câu trả lời, kiểm tra vị trí đọc được giữ nguyên và nhật ký có cả câu hỏi lẫn câu trả lời. Các câu hỏi nằm trong `src/feed.js`. Giữ nguyên thứ tự mã `q0` đến `q23` để dấu trang cũ luôn đúng.

7. Kiểm tra khi vào ứng dụng và mỗi lần vuốt lên đều gặp bài ngẫu nhiên, vuốt xuống đọc lại bài trước. Chọn một chủ đề, chuyển sang ứng dụng khác rồi quay lại. Kiểm tra bài đã đổi và chủ đề vẫn giữ nguyên. Trên điện thoại, màn hình đọc không có nút **Vuốt lên** hay **Ngẫu nhiên**. Bấm thích, đổi sang ít hiển thị và bấm lại để hủy. Kiểm tra bài hiện tại, bộ lọc và dấu trang vẫn đúng.

### Sao lưu và xử lý lỗi

| Tình huống | Cách xử lý trong Sổ tay |
| --- | --- |
| Đã dùng An trước khi có đăng nhập | Trên đúng máy và trình duyệt cũ, chọn **Chuyển dữ liệu cũ**. Kiểm tra email rồi mới xác nhận gộp. Dữ liệu cũ trong `anBook` vẫn còn trên máy. |
| Lỡ xóa một ghi chú | Trong 30 ngày, vào **Đã xóa gần đây** và chọn **Khôi phục** ở đúng ghi chú. |
| Muốn giữ một bản riêng | Chọn **Lưu bản sao**. Cất tệp `An-so-tay.json` ở nơi riêng tư. Tệp chưa mã hóa, không đẩy lên GitHub. |
| Muốn khôi phục từ tệp | Sao lưu hiện trạng trước, chọn **Khôi phục** rồi kiểm tra email. Thao tác này **thay thế** dữ liệu tài khoản hiện tại sau khi xác nhận. |
| Báo chưa đồng bộ | Giữ trang mở, kiểm tra mạng và chọn **Thử đồng bộ lại**. Nếu vẫn lỗi, lưu bản sao trước khi rời trang. |
| Có thay đổi trên thiết bị khác | Lưu bản sao phần đang làm, đăng nhập lại để lấy bản mới nhất rồi đối chiếu. Tránh khôi phục đè lên bản mới hơn. |

**Trên máy dùng chung**, chỉ chuyển dữ liệu khi chắc chắn đó là dữ liệu của mình. Bản cũ không lưu danh tính. Lần xác nhận đầu tiên gắn thao tác chuyển trên trình duyệt đó với UID đã chọn. Đăng xuất An khi dùng xong.

### Dành cho người quản trị

1. Tìm UID trong **Authentication → Users**. Một tài khoản mới có thể chưa có tài liệu Firestore cho tới khi có thay đổi cần lưu.
2. Trong **Firestore → Data**, tìm `members/{uid}`. Tài liệu này giữ phiên bản và số phần. Nội dung nằm ở `members/{uid}/parts/{index}` dưới dạng các khối byte UTF-8. Dùng giao diện An để quản lý từng ghi chú của mình. Sửa tay một khối có thể làm hỏng cả hồ sơ.
3. [Quy tắc Firestore](firestore.rules) yêu cầu đăng nhập Google, email đã xác minh và UID trùng chủ dữ liệu. Không cấp quyền liệt kê mọi người dùng cho ứng dụng. Dữ liệu **chưa mã hóa đầu cuối** nên người có đủ quyền quản trị vẫn có thể truy cập.
4. Xóa tài khoản Authentication và xóa hồ sơ Firestore là hai việc riêng. An chưa có quy trình tự động xóa dữ liệu liên quan khi xóa tài khoản. Kiểm tra cả tài liệu gốc và các phần con khi xử lý yêu cầu xóa.

## 4. Hạn mức miễn phí

Tại lần đối chiếu, dự án dùng **Spark**, chưa liên kết thanh toán. Hạn mức Firestore Standard dưới đây dùng chung cho toàn dự án, không tính riêng cho từng tài khoản.

| Tài nguyên | Hạn mức miễn phí |
| --- | ---: |
| Cơ sở dữ liệu | 1 |
| Dung lượng lưu trữ | 1 GiB |
| Đọc tài liệu | 50.000 lượt/ngày |
| Ghi tài liệu | 20.000 lượt/ngày |
| Xóa tài liệu | 20.000 lượt/ngày |
| Dữ liệu truyền ra | 10 GiB/tháng |

Hạn mức ngày được làm mới khoảng nửa đêm theo giờ Thái Bình Dương của Hoa Kỳ. Khi hết hạn mức, thao tác liên quan có thể bị từ chối cho đến khi hạn mức được làm mới. Spark không tự chuyển sang gói trả phí. Các con số trên không phải hạn mức truy cập website của Cloudflare.

**Cách ước lượng tải:** Với hồ sơ vừa một phần, mỗi lần đồng bộ thành công thường ghi hai tài liệu gồm phần nội dung và tài liệu phiên bản. Hồ sơ lớn hơn cần nhiều lượt ghi vì An ghi lại toàn bộ các phần. [Mã ứng dụng](src/account.js) giới hạn mỗi hồ sơ ở 12 phần × 600.000 byte, tức 7,2 MB. Đây là giới hạn của An. Từ 1.1, An theo dõi tài liệu phiên bản và đọc lại hồ sơ khi có bản mới. Theo dõi cả lượt đọc và ghi trong **Usage** trước khi mở rộng số người dùng.

Đối chiếu khi cần thay đổi gói tại [hạn mức Firestore](https://firebase.google.com/docs/firestore/quotas), [gói dịch vụ Firebase](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans) và [hạn mức Authentication](https://firebase.google.com/docs/auth/limits).

## 5. Phát hành một bản mới

### Chuẩn bị bản dựng

1. Chọn commit GitHub cần phát hành và kiểm tra hai nhóm kiểm thử `check`, `firestore` trên Actions. Nếu nhánh khác không kích hoạt workflow, chạy kiểm thử trước khi phát hành.
2. Vào Firebase Console → **Project settings → General → Your apps → An – Mầm Xanh Web → SDK setup and configuration**. Lấy đúng bốn trường cấu hình web công khai trong ví dụ dưới đây.
3. Chạy từ thư mục gốc với Node.js 22 trở lên. Thay hai giá trị mẫu trước khi chạy. Không đưa mật khẩu, OAuth client secret, khóa tài khoản dịch vụ hoặc bản sao nhật ký vào kho mã.

```bash
export AN_FIREBASE_WEB='{"apiKey":"THAY_API_KEY_WEB","authDomain":"an-mam-xanh.firebaseapp.com","projectId":"an-mam-xanh","appId":"THAY_APP_ID_WEB"}'
node build.cjs
node --test tests/*.test.cjs
node tests/browser.cjs
```

Bước cuối cần Google Chrome. Có thể đặt biến `CHROME` trỏ tới trình duyệt. Quy trình kiểm thử Firestore bằng trình giả lập nằm trong [an.yml](.github/workflows/an.yml).

**Nếu thiếu `AN_FIREBASE_WEB`**, [build.cjs](build.cjs) vẫn tạo được trang nhưng chức năng đăng nhập bị khóa. Biến này được đọc lúc dựng bản web. Chỉ đặt biến sau khi dựng sẽ không cập nhật HTML.

### Đưa bản dựng lên đúng website

1. Trong ChatGPT Sites, mở dự án đã ghi ở mục 2. Ghi lại phiên bản đang chạy để có thể quay lại. Giữ nguyên tên miền và quyền truy cập công khai.
2. Trong kho nguồn của Sites, giữ `.openai/hosting.json` trỏ tới thư mục tĩnh `dist`. Cập nhật 221 tệp MP3 trong `dist/guidance/` cùng 31 tệp ở thư mục gốc của bản dựng gồm `index.html`, `sw.js`, `icon.svg`, `icon192.png`, `icon512.png`, `manifest.webmanifest` và 25 tranh `que-*.webp` trong `dist/`. Tệp `An.html` dùng để mở riêng, không phải trang chủ của website.
3. Nếu sửa quyền truy cập, kiểm thử [firestore.rules](firestore.rules) rồi cập nhật riêng ở **Firestore → Rules**. Nếu đổi tên miền, thêm tên miền mới tại **Authentication → Settings → Authorized domains** và kiểm tra đăng nhập trước khi chuyển người dùng.
4. Lưu phiên bản mới trong Sites, phát hành và kiểm tra trạng thái thành công cùng URL trả về. Không cần tạo một website Firebase Hosting thứ hai.
5. Mở website trên điện thoại. Thử đọc và thiền khi chưa đăng nhập, kiểm tra Sổ tay và thao tác lưu yêu cầu Google. Dùng tài khoản thử để lưu một ghi chú mẫu, đợi đồng bộ rồi đăng nhập lại trên thiết bị khác. Kiểm tra tài khoản thử thứ hai không thấy ghi chú đó.
6. Ghi lại ngày, phiên bản Sites, commit GitHub, kết quả kiểm thử và thay đổi cấu hình trong tài liệu này.

### Khi cần quay lại bản cũ

Chọn bản đã chạy ổn định trong cùng dự án Sites và phát hành lại. Kiểm tra URL công khai, tải lại trang khi có mạng để cập nhật bộ nhớ đệm rồi thử đăng nhập. **Quay lại bản web không khôi phục dữ liệu hoặc quy tắc Firebase.** Nếu lỗi nằm ở quyền truy cập, đối chiếu quy tắc đã phát hành với commit tương ứng và kiểm thử trước khi áp dụng lại. Không mở quyền đọc ghi công khai để chữa lỗi đăng nhập.
