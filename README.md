# An · Mầm Xanh

Bản thử nghiệm cá nhân ưu tiên điện thoại. Mở dist/index.html trong trình duyệt sau khi dựng. Dùng Node.js 22 trở lên, không cần cài thư viện.

```sh
node build.cjs
node --test tests/*.cjs
```

Chỉnh src/app.js cho giao diện, src/breath.html cho bài thở, src/growth.js cho quy tắc lớn lên và src/shell.html cho bố cục. Thư mục docs lưu bản thiết kế tham khảo.

Mỗi ngày địa phương có buổi tập hoàn tất được tính một lần. Cây bắt đầu ở Gieo hạt rồi chuyển mốc vào ngày tập thứ 3, 7, 14, 30 và 60. Dữ liệu lưu trên trình duyệt nếu được phép. Bản mẫu cũ không lưu ngày nên không thể tính lại ngày từ các buổi cũ.

## Việc tiếp theo

- Kiểm tra trên Chrome Android và Safari iOS, gồm lưu cục bộ, âm thanh, phông chữ và thao tác quay về.
- Mở rộng Khu vườn từ một cây sang nhiều chậu theo docs/garden-concept.png.
- Biên soạn nội dung gốc có nguồn cho 9 chương, thay các đoạn mẫu và hoàn thiện hướng dẫn bài tập.
- Kiểm tra khả năng truy cập, PWA và sao lưu nhật ký trước khi đưa vào sử dụng dài hạn.
