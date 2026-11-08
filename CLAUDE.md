# Sổ tay làm việc (AGENT)

Repo này là website tĩnh của Vitamin Bắc Ninh, chạy trên GitHub Pages. Claude Code tự đọc file này mỗi phiên (đây là "AGENT.md" của repo; Claude Code chỉ nạp đúng tên `CLAUDE.md`).

@CONTEXT.md
@MEMORY.md

## Luật làm việc

1. **Chỉ sửa `gen.py`.** Toàn bộ `*.html`, `sitemap.xml`, `robots.txt`, `llms.txt` là file sinh ra từ `gen.py`. Sửa tay sẽ bị ghi đè lần chạy sau. `style.css` và `img/` thì sửa trực tiếp.
2. **Sau khi sửa, build lại:** quy trình đầy đủ ở skill `cap-nhat-site` (`.claude/skills/cap-nhat-site/SKILL.md`).
3. **Không bịa số liệu.** Follower, view, tên khách hàng, link fanpage: chưa có nguồn thì để `None`/bỏ trống, không đoán. Số lấy trực tiếp thì ghi ngày lấy vào comment trong `gen.py`.
4. **Bảng giá luôn "chưa VAT".** Đổi giá ở `PACKAGES` và `CHANNELS` rồi để `gen.py` tự sinh lại `llms.txt` và FAQ, không sửa riêng từng chỗ. FAQ trong `gen.py` có chép số tay (giá, view cam kết), nên đổi giá xong phải rà lại `FAQ`.
5. **Repo công khai.** Coi mọi thứ trong repo là public: không đưa hợp đồng, giá nội bộ, thông tin cá nhân khách hay nhân sự vào.
6. **Commit bằng tiếng Việt, một dòng, nói rõ đã đổi gì** (theo `git log`).

## Cách trả lời anh

Ngắn gọn, đủ ý, thẳng thắn. Không nịnh. Nếu anh nói chưa đúng thì nói rõ là chưa đúng, không chiều theo.
