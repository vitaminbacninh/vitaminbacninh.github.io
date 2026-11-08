# Kho tài liệu (CONTEXT)

Chỉ giữ thông tin nền ít đổi. **Số liệu thay đổi thường xuyên (giá, follower, gói, khách hàng) nằm duy nhất trong `gen.py`, không chép lại ở đây** để khỏi lệch nhau.

## Doanh nghiệp
- Công ty Cổ phần Vitamin Bắc Ninh, MST 0111272601.
- Địa chỉ: Số 118 Phương Vỹ, phường Vũ Ninh, tỉnh Bắc Ninh.
- Hotline/Zalo: 0389 799 192. Email nhận hồ sơ ứng tuyển: thodia.bn99@gmail.com.
- Hệ thống 18 kênh review TikTok, Facebook, YouTube tại Bắc Ninh.
- Dịch vụ: booking review quán ăn/cửa hàng (theo gói hoặc lẻ từng kênh), booking KOL/KOC, xây kênh TikTok, sản xuất video quảng cáo (TVC).
- Domain hiện tại: https://vitaminbacninh.github.io (có tên miền riêng thì đổi `DOMAIN` trong `gen.py`).

## Số liệu nằm ở đâu trong `gen.py`
| Cần sửa | Biến |
|---|---|
| 4 gói booking, view cam kết | `PACKAGES` |
| Giá lẻ 18 kênh, nhóm kênh | `CHANNELS` |
| Follower TikTok/Facebook/YouTube, link, ảnh đại diện | `PROFILES` |
| Khách hàng theo ngành | `CLIENTS` |
| Logo đối tác (lưới logo) | `PARTNERS`, `HOME_PARTNERS`, file `img/doitac/<slug>.png` |
| Câu hỏi thường gặp | `FAQ` |
| Vị trí tuyển dụng | `JOBS` |
| Ngày "Cập nhật" ở chân trang, `lastmod` sitemap, `datePosted` | `TODAY` |

## Cấu trúc repo
- `gen.py`: sinh 6 trang (`index`, `bang-gia`, `he-thong-kenh`, `khach-hang`, `tuyen-dung`, `lien-he`) cùng `sitemap.xml`, `robots.txt`, `llms.txt`. Chạy: `python3 gen.py <thư mục ra>`.
- `style.css`: giao diện. `img/kenh/`: ảnh đại diện từng kênh.
- `google31f8569ee7c830d8.html`: file xác minh Google Search Console, giữ nguyên.
- `.nojekyll`: bắt buộc cho GitHub Pages, giữ nguyên.

## Còn thiếu (chưa có dữ liệu, đừng tự điền)
- Chưa có link/follower Facebook hoặc YouTube cho một số kênh (xem `PROFILES`, kênh nào thiếu `fb`/`yt`).
- Chưa có logo đối tác trong `img/doitac/`. Ô nào chưa có logo thì hiện tên chữ.
