# DELIXI Landing Page

## Phát hành APK cho Android

Trang `/android.html` đọc các bản phát hành công khai của [khoakimdev/landing-page](https://github.com/khoakimdev/landing-page/releases) qua GitHub API. Trang chỉ hiển thị tệp APK đã tải lên thành công, bỏ qua bản nháp và bản thử nghiệm, sắp theo ngày phát hành mới nhất trước. Nếu API gặp lỗi hoặc giới hạn lượt gọi, khách có thể mở GitHub Releases từ liên kết dự phòng.

1. Đặt APK đã ký trong thư mục `apk/` trên máy. Ghi phiên bản vào tên tệp để khách dễ nhận biết. Git và Docker bỏ qua các APK trong thư mục này.
2. Vào **Releases → Draft a new release**, tạo tag mới (ví dụ `v1.1.1`), đính kèm APK và chọn **Publish release**. Hoặc dùng GitHub CLI từ thư mục dự án.

```sh
gh release create v1.1.1 apk/app-release-v1.1.1.apk --title "DELIXI Mobile 1.1.1" --notes "Bản Android 1.1.1"
```

3. Tải lại `/android.html` và kiểm tra nút tải. Các lần phát hành APK sau không cần build lại image hoặc gắn thư mục APK vào Nginx.

## Chạy bằng Docker

```sh
docker build -t delixi-landing .
docker run --rm -p 3063:80 delixi-landing
```

Mở [trang Android](http://localhost:3063/android.html).
