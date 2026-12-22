# An – Mầm Xanh · Triển khai và quản trị

**[Mở website đang chạy](https://an-mam-xanh.t-h-ch-1372.chatgpt.site/)**

Địa chỉ chia sẻ với bạn bè là **https://an-mam-xanh.t-h-ch-1372.chatgpt.site/**

Bản đối chiếu ngày **22/12/2026** · An **1.7** · ChatGPT Sites **v9** · Truy cập công khai · Firebase **Spark**.

Khách có thể đọc sách và thiền ngay. An yêu cầu đăng nhập Google khi mở Sổ tay, chăm Khu vườn hoặc lưu tiến độ cá nhân. Chia sẻ đường dẫn website không chia sẻ phiên đăng nhập hay nhật ký.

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

- **ChatGPT Sites** phát hành website tĩnh trên hạ tầng **Cloudflare**. Trình duyệt tải giao diện, nội dung sách và bài tập từ đây. Website vẫn hoạt động khi máy của người quản trị tắt.
- **GitHub** lưu mã nguồn. [Quy trình GitHub Actions](.github/workflows/an.yml) chạy kiểm thử khi đẩy mã lên `feature/initial-mvp`. **Đẩy mã hoặc gộp PR không tự cập nhật website.** Bản phát hành được quản lý riêng trong Sites.
- **Firebase Authentication** xác thực Google và cấp một UID cho mỗi tài khoản. **Cloud Firestore Standard** lưu dữ liệu cá nhân trong cơ sở dữ liệu `(default)`, vùng `asia-southeast1` (Singapore). Ứng dụng gọi Firebase trực tiếp từ trình duyệt.
- **Trình duyệt** lưu cỡ chữ, giao diện sáng tối, âm thanh, vị trí đọc và tùy chọn lời hỏi thăm. [Service worker](src/sw.js) lưu bản sao các tệp tĩnh để đọc và tập ngoại tuyến sau lần tải thành công. Đăng nhập và đồng bộ cần mạng.

### Mốc đối chiếu khi cần tìm lại bản 1.7

| Thành phần | Định danh |
| --- | --- |
| Dự án ChatGPT Sites | `appgprj_6b29db27fec88191b324d19f2977c78e` |
| Bản phát hành Sites | v9 · commit trong kho nguồn riêng của Sites `749e5850ecd633c3a7cfdb84ae969af9420fbc0c` |
| Mã ứng dụng trên GitHub | [093eb64](https://github.com/hachitubg/an-mam-xanh/commit/093eb6417b28e2afbcaa96227bc0fc5ec43879de) · [Kết quả kiểm thử](https://github.com/hachitubg/an-mam-xanh/actions/runs/51013733735) |
| Firebase | Dự án `an-mam-xanh` · ứng dụng web **An – Mầm Xanh Web** · đăng nhập Google |

Hai mã commit thuộc hai kho khác nhau. Mốc trước khi nâng cấp là Sites v8 (`ddde26d8058689b7e807dda50ed6a96c9dae416d`) và [mã GitHub 1.6](https://github.com/hachitubg/an-mam-xanh/commit/5779e54e1bbc9b5a509c16626a8c505c9ed4110f). Khi cập nhật tài liệu này, kiểm tra bản đang phục vụ người dùng trong Sites trước khi thay các mốc trên.

## 3. Dữ liệu riêng, đồng bộ và sao lưu

An lưu ghi chú, lịch sử tập, ngày tập, các cây, chương đã đọc, đánh dấu và tô sáng theo UID. Sau khi đăng nhập, hoàn tất buổi tập sẽ cập nhật tiến độ. Cảm xúc và phần viết trong bài chỉ được đưa vào Sổ tay khi người dùng chọn lưu.

**Trước khi đổi thiết bị**, chờ dòng **Đã đồng bộ**. Đăng nhập cùng tài khoản Google trên thiết bị mới. An theo dõi thay đổi phiên bản hồ sơ trên Firestore và tải dữ liệu mới khi có mạng. Chỉ nội dung đã lưu mới đồng bộ. Bản nháp đang gõ nằm trong trang. Tránh sửa cùng lúc trên hai thiết bị.

### Kho mở từ An 1.7

Mở **Thư viện → Kho mở** để xem số mục và giờ tải gần nhất của từng nguồn. Cả hai dùng MediaWiki Action API trực tiếp trên trình duyệt, không cần khóa API. Chỉ gửi danh sách chủ đề, tên thể loại hoặc mã trang công khai. Máy chủ Wikimedia nhận địa chỉ IP khi kết nối. Yêu cầu bỏ cookie và trang giới thiệu, không có UID, tâm trạng hay nội dung sổ tay.

- [Wikiquote](https://vi.wikiquote.org/) trả các phiên bản mới nhất theo danh sách 50 chủ đề, tác giả và bộ tục ngữ trong [src/open.js](src/open.js). An lọc dòng ngắn, loại trùng, bỏ mã đánh dấu, gắn liên kết tới phiên bản nguồn. Tên chủ đề không xác thực tác giả. Nội dung cộng đồng có thể có sai sót.
- [Wikisource](https://vi.wikisource.org/) trả tối đa 500 mục trong thể loại **Truyện ngụ ngôn La Fontaine**. Khi người đọc mở một truyện, An tải văn bản theo mã trang, lọc định dạng và giữ trong bộ nhớ của phiên. Có thể xem nguyên bản nếu cấu trúc trang không phù hợp.
- Sau 24 giờ kể từ lần tải thành công, An kiểm tra từng nguồn khi vuốt luồng chung, mở danh ngôn hoặc vào Kho mở. Không có tác vụ chạy khi đóng ứng dụng. Dùng **Kiểm tra lại** để làm mới sớm, tối thiểu 30 giây giữa các lần gọi thủ công. Thay đổi trên các trang hoặc trong thể loại sẽ được lấy theo chu kỳ. Thêm chủ đề mới ngoài phạm vi này cần sửa mã rồi phát hành lại.
- Trình duyệt lưu riêng hai bản công khai `anOpenV1words` và `anOpenV1tales` nếu được phép. Khi nguồn lỗi hoặc dữ liệu rỗng, An giữ bộ gần nhất, vẫn có thể đọc các bài 1.6. Nếu bài đã lưu biến mất ở nguồn, định danh vẫn còn trong hồ sơ để người dùng tự bỏ. Không lưu văn bản của kho mở vào Firestore khi yêu thích hoặc đánh dấu.

### Nội dung đọc từ An 1.6

- [src/wisdom.js](src/wisdom.js) chứa 20 danh ngôn, 12 trích đoạn và 18 bài triết lý. Các thẻ được đóng gói cùng trang. Mở **Xem nguồn** mới đi tới trang của bên thứ ba. Không cần dịch vụ mới, khóa API hay thay đổi Firestore.
- Khi biên tập, giữ nguyên mã định danh để các bài đã lưu vẫn mở đúng. Đối chiếu từng câu với tác phẩm, ghi rõ vị trí, nguồn và người dịch. Tách lời bình khỏi câu trích. Chạy lại kiểm thử và thử cả ba bộ lọc trong **Dành cho bạn**, bao gồm **Đọc tiếp**, **Suy ngẫm**, **Viết suy nghĩ** và **Thở 30 giây**.

### Khám phá từ An 1.5

- Trang mở vào luồng vuốt. Chạm mặt cười để chọn cảm xúc. Trong **Thực hành** có lịch và mục tiêu. Sổ học chín chương, **Đã lưu** và **Yêu thích** nằm trong **Thư viện**. Chỉ định danh bài đã lưu và yêu thích được thêm vào hồ sơ (`kept`, `hearts`). Không lưu lịch sử vuốt hay gửi cảm xúc đến dịch vụ thơ.
- Các mục tiếng Việt do An biên soạn nằm trong gói tĩnh. Thơ lấy khi người đọc chủ động mở, qua `https://vi.wikisource.org/w/api.php`. Trình duyệt kết nối trực tiếp, gửi tên tác phẩm, bỏ cookie và thông tin trang giới thiệu. Không cần khóa API hoặc máy chủ bổ sung. Khi đổi tác phẩm trong `src/feed.js`, kiểm tra nguồn, quyền sử dụng và định dạng văn bản. Luồng vẫn dùng được nếu nguồn thơ gián đoạn.
- Kiểm tra sau cập nhật bằng cách tải lại khi có mạng. Nếu vẫn thấy màn hình cũ, đóng thẻ cũ sau khi đã lưu và mở lại. Không cần xóa dữ liệu trang. Kiểm tra **Khám phá → mặt cười → Bực bội → Khám phá theo cảm xúc**, chuyển sang bài thở 30 giây và mở một bài trong **Thư viện → Thơ Việt**.

### Những thay đổi từ 1.1 đến 1.4

- **Đăng nhập và khóa** · Mặc định phiên theo thẻ trình duyệt. Chọn **Ghi nhớ trên thiết bị riêng** để giữ phiên qua các lần mở lại nếu trình duyệt cho phép. Trên máy dùng chung, đăng xuất khi dùng xong. Mở **Sổ tay → Tài khoản** để kiểm tra đồng bộ, đặt PIN sáu số hoặc khóa ngay. An tự khóa khi trang bị ẩn nếu đã đặt PIN. Nếu quên, xác minh lại đúng tài khoản Google để tắt PIN trên máy này.
- **Phạm vi bảo vệ** · Mỗi trình duyệt lưu dữ liệu xác minh PIN riêng theo UID. Mã này chỉ khóa giao diện. Người có quyền quản trị dữ liệu vẫn có thể đọc hồ sơ. PIN không mã hóa nhật ký và không nằm trong bản sao JSON. Không dùng PIN thay khóa thiết bị.
- **Âm thanh và khu vườn** · Mưa, suối và âm thanh vườn đêm được tạo trên máy. Lời dẫn dùng giọng đọc do thiết bị cung cấp. Thời tiết là hình minh họa theo đồng hồ hoặc lựa chọn cá nhân. Không thu thập vị trí.
- **Hành trình** · Sau khi đăng nhập, mục tiêu, thời lượng mong muốn và lịch sử buổi tập đồng bộ theo UID. Từ 1.4, An ghi ngày, mã bài và số giây tập khi hoàn thành. Thời gian tạm dừng được loại trừ. Trang tổng kết tính từ thứ Hai đến Chủ nhật. Những ngày cũ vẫn được giữ, không ước tính số phút. Thư dùng mẫu trong `src/journey.js` và thống kê cảm xúc đã lưu. An không gửi nhật ký cho AI.
- **Chuyển phiên bản** · Đợi đồng bộ, đóng các thẻ An cũ và mở lại khi có mạng trước khi ghi trên thiết bị khác. Bản cũ không biết các trường thống kê mới. Trước khi quay về bản cũ cần sao lưu hồ sơ, tránh thao tác ghi bằng bản cũ.

**Kiểm tra khi phát hành** · 34 kiểm thử logic đạt, gồm kiểm tra PIN bằng Web Crypto. Chrome chạy ở 320×640, 390×844, 430×932 với tài khoản mô phỏng. Firestore Emulator kiểm tra nhận cập nhật giữa hai phiên, xung đột và phân quyền. Đã mở URL công khai, thử gợi ý, bài tập và kiểm tra yêu cầu đăng nhập. Chưa xác minh hai điện thoại thật hay giọng đọc từng thiết bị. Không thay đổi dự án, gói hoặc quy tắc Firebase ở lần cập nhật này.

### Sao lưu và xử lý lỗi

| Tình huống | Cách xử lý trong Sổ tay |
| --- | --- |
| Đã dùng An trước khi có đăng nhập | Trên đúng máy và trình duyệt cũ, chọn **Chuyển dữ liệu cũ**. Kiểm tra email rồi mới xác nhận gộp. Dữ liệu cũ trong `anBook` vẫn còn trên máy. |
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
2. Trong kho nguồn của Sites, giữ `.openai/hosting.json` trỏ tới thư mục tĩnh `dist`. Cập nhật cùng lúc bốn tệp từ bản dựng vừa kiểm thử gồm `index.html`, `sw.js`, `icon.svg` và `manifest.webmanifest`. Tệp `An.html` dùng để mở riêng, không phải trang chủ của website.
3. Nếu sửa quyền truy cập, kiểm thử [firestore.rules](firestore.rules) rồi cập nhật riêng ở **Firestore → Rules**. Nếu đổi tên miền, thêm tên miền mới tại **Authentication → Settings → Authorized domains** và kiểm tra đăng nhập trước khi chuyển người dùng.
4. Lưu phiên bản mới trong Sites, phát hành và kiểm tra trạng thái thành công cùng URL trả về. Không cần tạo một website Firebase Hosting thứ hai.
5. Mở website trên điện thoại. Thử đọc và thiền khi chưa đăng nhập, kiểm tra Sổ tay và Khu vườn yêu cầu Google. Dùng tài khoản thử để lưu một ghi chú mẫu, đợi đồng bộ rồi đăng nhập lại trên thiết bị khác. Kiểm tra tài khoản thử thứ hai không thấy ghi chú đó.
6. Ghi lại ngày, phiên bản Sites, commit GitHub, kết quả kiểm thử và thay đổi cấu hình trong tài liệu này.

### Khi cần quay lại bản cũ

Chọn bản đã chạy ổn định trong cùng dự án Sites và phát hành lại. Kiểm tra URL công khai, tải lại trang khi có mạng để cập nhật bộ nhớ đệm rồi thử đăng nhập. **Quay lại bản web không khôi phục dữ liệu hoặc quy tắc Firebase.** Nếu lỗi nằm ở quyền truy cập, đối chiếu quy tắc đã phát hành với commit tương ứng và kiểm thử trước khi áp dụng lại. Không mở quyền đọc ghi công khai để chữa lỗi đăng nhập.
