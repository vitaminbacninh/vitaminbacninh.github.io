---
name: cap-nhat-site
description: Cập nhật website Vitamin Bắc Ninh rồi build lại và commit. Dùng khi anh muốn đổi giá, gói booking, follower, khách hàng, logo đối tác, tuyển dụng, FAQ hoặc nội dung bất kỳ trên site.
---

# Cập nhật site Vitamin Bắc Ninh

Quy trình cố định. Làm đúng thứ tự, không bỏ bước.

1. **Xác định đúng chỗ sửa** trong `gen.py` theo bảng ở `CONTEXT.md`. Không sửa tay `*.html`, `sitemap.xml`, `robots.txt`, `llms.txt`.
2. **Sửa dữ liệu.** Thiếu số liệu thì hỏi anh, không tự điền. Nếu sửa follower thì cập nhật luôn ngày ở comment đầu `PROFILES`.
3. **Đổi `TODAY`** thành ngày hôm nay (định dạng `YYYY-MM-DD`).
4. **Nếu đổi giá hoặc view cam kết:** rà lại `FAQ`, vì đó là chữ viết tay, không tự cập nhật.
5. **Build vào chính thư mục repo:** `python3 gen.py .`
6. **Xoá file tạm:** `rm -f _preview_index.html` (`gen.py` luôn tạo file này, không được commit).
7. **Kiểm tra:** `git status` và `git diff --stat`. Chỉ được thay đổi `gen.py` cùng các file sinh ra liên quan. File nào lạ thì dừng lại và báo anh.
8. **Commit** một dòng tiếng Việt, nói rõ đã đổi gì (ví dụ: `Cập nhật follower 18 kênh ngày 08/11`). Push lên nhánh đang làm việc.
9. **Báo lại** anh: đã đổi gì, mấy file thay đổi, còn mục nào chưa có dữ liệu.
