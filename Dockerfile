# Sử dụng image Nginx Alpine siêu nhẹ
FROM nginx:alpine

# Xóa các file mặc định của Nginx
RUN rm -rf /usr/share/nginx/html/*

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY *.html *.css *.js /usr/share/nginx/html/
COPY img/ /usr/share/nginx/html/img/
COPY img_1/ /usr/share/nginx/html/img_1/
COPY apk/ /usr/share/nginx/html/apk/

# Mở cổng 80 cho web server
EXPOSE 80

# Chạy Nginx ở chế độ foreground
CMD ["nginx", "-g", "daemon off;"]
