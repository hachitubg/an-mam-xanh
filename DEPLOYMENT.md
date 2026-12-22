# An – Mầm Xanh · Triển khai và quản trị

**[Mở website đang chạy](https://an-mam-xanh.t-h-ch-1372.chatgpt.site/)**

Địa chỉ chia sẻ với bạn bè là **https://an-mam-xanh.t-h-ch-1372.chatgpt.site/**

Bản đối chiếu ngày **22/12/2026** · ChatGPT Sites **v5** · Truy cập công khai · Firebase **Spark**.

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

### Mốc đối chiếu khi cần tìm lại v5

| Thành phần | Định danh |
| --- | --- |
| Dự án ChatGPT Sites | `appgprj_6b29db27fec88191b324d19f2977c78e` |
| Bản phát hành Sites | v5 · commit trong kho nguồn riêng của Sites `585ba94865def867b8957ed588639ec85550a8d1` |
| Mã ứng dụng trên GitHub | [fb1cbb7](https://github.com/hachitubg/an-mam-xanh/commit/fb1cbb79357223e760800de7bb6b45b51da5bef0) · [Kết quả kiểm thử](https://github.com/hachitubg/an-mam-xanh/actions/runs/50970110294) |
| Firebase | Dự án `an-mam-xanh` · ứng dụng web **An – Mầm Xanh Web** · đăng nhập Google |

Hai mã commit thuộc hai kho khác nhau. Khi cập nhật tài liệu này, kiểm tra bản đang phục vụ người dùng trong Sites trước khi thay các mốc trên.

## 3. Dữ liệu riêng, đồng bộ và sao lưu

An lưu ghi chú, lịch sử tập, ngày tập, các cây, chương đã đọc, đánh dấu và tô sáng theo UID. Sau khi đăng nhập, hoàn tất buổi tập sẽ cập nhật tiến độ. Cảm xúc và phần viết trong bài chỉ được đưa vào Sổ tay khi người dùng chọn lưu.

**Trước khi đổi thiết bị**, chờ dòng **Đã đồng bộ**. Đăng nhập cùng tài khoản Google trên thiết bị mới. Phiên của An chỉ nằm trong bộ nhớ trang, nên đóng hoặc tải lại trang sẽ cần đăng nhập lại. Hai phiên đang mở không cập nhật trực tiếp cho nhau.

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

**Cách ước lượng tải:** Với hồ sơ vừa một phần, mỗi lần đồng bộ thành công thường ghi hai tài liệu gồm phần nội dung và tài liệu phiên bản. Hồ sơ lớn hơn cần nhiều lượt ghi vì An ghi lại toàn bộ các phần. [Mã ứng dụng](src/account.js) giới hạn mỗi hồ sơ ở 12 phần × 600.000 byte, tức 7,2 MB. Đây là giới hạn của An. Theo dõi **Usage** trước khi mở rộng số người dùng.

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
