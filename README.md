# DELIXI Landing Page

## Phát hành APK cho Android

Trang `/android.html` lấy bản được đánh dấu **Latest** từ [GitHub Releases](https://github.com/khoakimdev/landing-page/releases). Đính kèm một APK dùng chung cho các kiến trúc CPU và đánh dấu bản phát hành mới nhất. Nếu API không phản hồi, nút tải sẽ mở trang Latest để người dùng chọn tệp trong Assets.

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

## Đầu trang

Sửa logo, menu và nút điều hướng trong `header.js`. Cả bốn trang dùng chung tệp này.
