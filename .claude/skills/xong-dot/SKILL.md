---
name: xong-dot
description: Hoàn tất một đợt sửa game Thị trấn Thợ Săn sau khi code đã xong — kiểm tra, chạy bộ test, commit, push, kiểm tra GitHub Pages (tự chạy lại nếu lỗi), đăng bản game lên Claude, ghi tài liệu thiết kế, báo cáo. Dùng khi người dùng gõ /xong-dot hoặc khi một đợt đã code xong và cần đưa lên.
---

# Hoàn tất một đợt

Làm lần lượt, dừng ngay nếu bước nào hỏng và báo người dùng.

1. **Kiểm tra nhanh**: `bash tools/ci/check.sh` phải in "cú pháp OK" và "không có hàm trùng".
2. **Test mới của đợt**: chạy `node tools/test/tNN.js` của đợt này; phải không có lỗi. Đảm bảo:
   - `README.md` có dòng `node tools/test/tNN.js # mô tả`;
   - tên `tNN` đã có trong danh sách `T` của `tools/ci/suite.sh`.
3. **Cập nhật phiên bản offline**: `python3 tools/pwa.py` (Windows: `source tools/ci/env.sh; $PY tools/pwa.py`).
4. **Bộ test hồi quy**: chạy nền `bash tools/ci/suite.sh` (~2–3 phút, chạy song song). Chỉ đi tiếp khi dòng cuối là "TẤT CẢ 0". Có bài "chập chờn" → vẫn đi tiếp được nhưng tìm nguyên nhân và ghi vào báo cáo. Có lỗi → chạy lại riêng bài đó để xem chi tiết, sửa, rồi chạy lại cả bộ. Trong lúc chờ, đừng commit.
5. **Commit và push** (lệnh riêng, không nối sau lệnh test bằng `;`):
   - `git add` đúng các file đã đổi (không thêm ảnh chụp màn hình lạc ở gốc repo);
   - commit message tiếng Việt, tóm tắt đợt;
   - `git -c push.negotiate=true push -q origin main`.
6. **GitHub Pages**: theo dõi `gh run list --workflow pages.yml -L 1` tới khi xong. Nếu `failure` (thường là lỗi tạm "No artifacts named github-pages") → `gh run rerun <id>` và theo dõi lại. Chỉ báo xong khi `success`.
7. **Đăng bản game lên Claude**: `get_artifact` slug `0bbe3ac8-307a-498d-aa3a-d4078512fb9e` để lấy version, rồi `publish_files` với `index.html`, `sw.js` và mọi file `.js` trong `game/` đã đổi trong đợt.
8. **Tài liệu thiết kế**: đọc cuối tài liệu (project `e0801862-0277-4499-82af-e04f457a71f1`, node `690cdc23-4972`) để lấy id khối cuối và version, rồi chèn mục `### Đợt <chữ tiếp theo> — <tên>` với vài gạch đầu dòng: đã làm gì, con số đã chốt, test nào.
9. **Báo cáo bằng tiếng Việt**, ngắn gọn:
   - Đã làm gì (theo góc nhìn người chơi);
   - Test: số bài, tất cả qua;
   - Có lỗi đưa lên Pages không, đã xử lý chưa;
   - Mục **"Những chỗ mình tự quyết; bạn muốn đổi thì cứ bảo"**;
   - Đề xuất còn treo (nếu có), hỏi ở đoạn cuối.
