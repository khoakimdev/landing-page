# DELIXI Landing Page

## Tải ứng dụng Android

Trang `/android.html` đọc danh sách tệp từ `/apk/` qua Nginx. Đặt tệp APK trực tiếp trong thư mục `apk/` và ghi số phiên bản trong tên tệp, ví dụ `DELIXI-1.2.3.apk`. Trang hiển thị tên tệp và xếp theo thời gian cập nhật, mới nhất trước.

## Chạy bằng Docker

Chạy hai lệnh sau từ thư mục dự án.

```sh
docker build -t delixi-landing .
docker run --rm -p 3063:80 -v "${PWD}/apk:/usr/share/nginx/html/apk:ro" delixi-landing
```

Mở [trang Android](http://localhost:3063/android.html). Khi đã gắn thư mục như trên, chỉ cần thêm hoặc xóa tệp rồi tải lại trang. Mở trực tiếp tệp HTML sẽ không có dịch vụ liệt kê tệp của Nginx.

## Triển khai bằng Docker Compose

Dùng image được build từ phiên bản này. Để cập nhật APK độc lập với image, thêm cấu hình sau vào service `app`.

```yaml
volumes:
  - ${APK_DIR:-./apk}:/usr/share/nginx/html/apk:ro
```

Trên TrueNAS, đặt `APK_DIR` thành đường dẫn tuyệt đối đến thư mục chứa APK trên máy chủ. Nếu bỏ qua biến này, Compose dùng thư mục `apk/` cạnh tệp Compose. Thư mục được gắn sẽ thay thế nội dung `apk/` có sẵn trong image.

Chỉ lưu tệp công khai trong thư mục này. Nginx trả về tên và thông tin của các mục trong thư mục, còn giao diện chỉ hiển thị tệp có đuôi `.apk`.
