# Thị trấn Thợ Săn

Game idle quản lý thị trấn thợ săn, chạy trên trình duyệt (HTML5 canvas, JavaScript thuần, không cần build).
Mở `game/index.html` là chơi được.

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `game/` | Game hoàn chỉnh: `index.html` (code + giao diện), `sprites.js` (quái), `bgart.js` (nền, công trình), `gear.js` (trang bị, icon). |
| `tools/art/` | Script Python/JS dựng các atlas hình ảnh (công trình, nền pixel, lớp trang bị LPC, icon). |
| `tools/art/src/` | Tài nguyên gốc tải từ OpenGameArt (xem `CREDITS.md`). |
| `tools/test/` | Bài test Playwright và công cụ mô phỏng cân bằng. |
| `tools/code.html` | Trang tạo code quà tặng. |

## Kiểm tra

Cần Node.js và Playwright (Chromium).

Cài một lần trên máy mới (Windows dùng Git Bash, và gõ `python` thay cho `python3`):

```bash
npm i -g playwright && playwright install chromium
source tools/ci/env.sh   # tìm Node/Python và thư viện Playwright, chạy trước khi gọi lẻ node tools/test/tNN.js
```

```bash
node tools/test/t21.js   # các cảnh + ghi nguồn, máy tính và điện thoại
node tools/test/t12.js   # boss
node tools/test/t16.js   # lưu dữ liệu, trang bị
node tools/test/t22.js   # hiển thị trang bị trên thợ săn
node tools/test/t24.js   # thành tựu
node tools/test/t26.js   # cường hóa trang bị
node tools/test/t27.js   # bản đồ liền mạch: toàn cảnh và 4 cổng
node tools/test/t28.js 20 1   # Ngục Sâu: đội vào hang, đánh tầng (đối số: phút, có tank, cấp, sao đồ; env D, SHOT)
node tools/test/t29.js   # Ngục Sâu: phần thưởng, bộ, chìa khóa, buff
node tools/test/t30.js   # Ngục Sâu: ảnh 5 cảnh, xuống tầng, Chúa Ngục, cửa hang; phân rã (env OUT)
node tools/test/t31.js 1 80 1   # Ngục Sâu: dò độ khó (đội, cấp, sao đồ; env D, SEED, PRM)
node tools/test/t32.js 45 1 6     # Quái công thành: gọi, 3 đợt, thủ cổng, tháp canh, thưởng (env D, TW, SHOT)
node tools/test/t33.js              # Boss: máu boss, đệ tử, số lần chết (env OUT, SEED, PRM, LV, GT, NH)
node tools/test/t34.js              # Bí Pháp: nhận khi mời, cộng bù, hiệu quả cấp 100, Sách Tối thượng, gift code (env OUT)
node tools/test/t35.js              # Bí Pháp: tab trong thẻ thợ săn, đi Học viện học (env OUT)
node tools/test/t36.js              # Nghề 2: Hắc Linh, chọn hướng ở Học viện, nâng cấp, Lệnh Hoàn Nghề, né tránh quái (env OUT)
node tools/test/t37.js              # Nghề 2: 15 kỹ năng đánh ngoài bãi, sát thương mỗi nghề, ảnh hiệu ứng (env OUT, L, MIN, BASE, SEED, GT, LV)
node tools/test/t38.js              # Nghề 2: kiểm tra từng hiệu ứng (Thánh Ân, Thiết Kỵ, choáng boss, hóa đá, Khiêu khích, bỏ qua DEF...)
node tools/test/t39.js              # Nghề 2: đo sát thương từng hướng, đánh một mình 1 mục tiêu / cụm 6 quái, so với chưa có nghề 2 (env L, T, GT)
node tools/test/t40.js              # Chế tạo: 2 loại thường + 1 hiếm, công thức tăng theo bậc, gỡ dòng Bỏ qua DEF khỏi đồ cũ (env OUT)
node tools/test/t41.js              # Nâng cấp sao, Đá Bóng Tối, đổi chất lượng, Rương Kho Báu, Cửa hàng, phân rã ra Đá Nâng Cấp (env OUT)
node tools/test/t42.js              # Tiềm ẩn: Nước Mắt Hư Không, Đá Hy Vọng, 5 Nghi thức và thuộc tính bộ, đổi chất lượng tỉ lệ đều (env OUT)
node tools/test/t43.js              # Thu nhập Đá Nâng Cấp, Đá Hy Vọng, Nước Mắt, vàng, đá quý mỗi giờ ngoài bãi (env D, MIN, GT, N)
node tools/test/t44.js              # Thế giới tới bậc 50: hệ số quái, Tinh anh/Thủ lĩnh theo bậc, nguyên liệu hiếm tối đa 25%, dừng ở bậc 50 (env OUT)
node tools/test/t45.js              # Đội mạnh nhất ngoài bãi ở bậc cao: quái hạ/phút, số lần chết (env W, MIN, RT, EN)
node tools/test/t46.js              # Cường hóa tới +20, cường hóa nhanh, Cường hóa Thần 5 cấp, Đá Thần (env OUT)
node tools/test/t47.js              # Nghề 3 đợt 1: Ấn Ký, Cổ Thư, chọn nhánh và nâng ở Học viện, Lệnh Hoàn Nghề 3, Lữ Thương (env OUT)
# mô phỏng 60 phút, 6 thợ săn, seed 111:
node tools/test/t5m.js 60 6 file://$PWD/game/index.html 111
# mô phỏng có trang bị sẵn (8 món 1★), báo thêm cấp cường hóa và đá cường hóa:
GEAR=1 node tools/test/t5e.js 60 6 file://$PWD/game/index.html 111
```

Ảnh chụp màn hình của test được lưu ở thư mục đang đứng.

## Ghi chú

- Dữ liệu lưu trong `localStorage` với khóa `thitran-thosan-v2`.
- Script trong `tools/art/` còn đường dẫn tuyệt đối của máy dựng cũ; cần sửa lại đường dẫn trước khi chạy lại.
- Repo LPC Character Generator (dùng cho lớp trang bị) không được kèm theo; tải từ
  https://github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator.
- Nguồn và giấy phép hình ảnh: `CREDITS.md`.
node tools/test/t48.js # Nghề 3 đợt 2: 15 kỹ năng chiến đấu, sát thương từng nhánh, hiệu ứng (env W, MIN, IMM, J3=0, OUT ảnh)
node tools/test/t49.js # Cân bằng nghề 3: tỉ lệ sát thương lên boss bất tử của 15 nhánh so với không có nghề 3 (env SEED, SEC, J3L, W)
node tools/test/t50.js # Tối ưu đồ họa: không shadowBlur mỗi khung, Tiết kiệm pin 30 FPS, tiền vắng mặt khi quay lại tab, giải phóng ảnh nền
node tools/test/t51.js # PWA: service worker lưu file, chơi offline, font cục bộ, sao lưu/khôi phục, banner bản mới
node tools/test/t52.js # Phòng chờ dạng lưới, sắp xếp, Thông tin chỉ xem, trục xuất dưới bậc X; Học viện về ngay học xong ngay
node tools/test/t53.js # Lò rèn: chọn theo bậc, số món chế được mỗi bậc, rèn xong ngay
node tools/test/t54.js # Bảng chi tiết trang bị nền tối, số La Mã Thần, khoảng [min~max], khóa dòng + roll giá trị bằng Đá quý
node tools/test/t55.js # Khung trang bị gọn hơn, chân dung thợ săn có hoạt ảnh đứng chờ ở thẻ và danh sách
node tools/test/t56.js # Lưu/tải: Bí Pháp, nghề 2, nghề 3, điểm thức tỉnh còn nguyên sau khi mở lại game
node tools/test/t57.js # Roll chất lượng trong bảng chi tiết: ra tệ hơn thì chọn Giữ cũ / Lấy mới
node tools/test/t58.js # Thuốc tính cách: nút Dùng ở Kho và Tiệm thuốc, chọn thợ săn để uống
node tools/test/t59.js # Kho Vật phẩm dạng lưới, ẩn món số lượng 0, bấm icon hiện mô tả ngắn; Sách triệu hồi và Tiệm thuốc dạng lưới
node tools/test/t60.js # Thợ săn tự đến mỗi 10 phút (nhận Bí Pháp, tự cho đi dưới bậc Phòng chờ, bật/tắt trong Cài đặt), tích lũy khi vắng tối đa 24
node tools/test/t61.js # Chào mừng trở lại: theo dõi tốc độ quái/EXP/nguyên liệu, khi vắng nhận 50% (trần 8 giờ), bảng tóm tắt
node tools/test/t62.js # Nhiệm vụ ngày (5 nhiệm vụ, nhận thưởng, rương, chuỗi 7 ngày) và thành tựu mới (bậc, nghề 3, thế giới)
node tools/test/t63.js # Sự kiện tuần luân phiên (Vàng ×2, Săn Báu ×2 rơi, Học Giả −50% phí kỹ năng, Rèn +10%), banner HUD
node tools/test/t64.js # Chống lỗi thợ săn đứng yên: không trùng tên hàm, sau 17 phút giả lập vẫn đi săn và hạ quái
node tools/test/t65.js # Tắt/mở lại game giữ vị trí và trạng thái thợ săn (trong công trình, đang tái sinh, đang săn)
node tools/test/t66.js # Xong ngay bằng đá quý ở Khu tập luyện và Cây Thế Giới (1 💎/phút, bấm 2 lần, thẻ thợ săn, danh sách, xong tất cả)
node tools/test/t67.js # Hệ số thế giới lũy thừa 3 giảm dần (W2 ×3 … sàn ×1,1; W31≈564, W51≈3800)
node tools/test/t68.js # Lưu bền + nhắc sao lưu 7 ngày; 3 đội hình Ngục Sâu đặt sẵn; ghim thợ săn, sắp xếp theo Sát thương
node tools/test/t69.js # Ngày đêm (đêm quái ×1,2, rơi đồ ×1,3, lớp tối + đèn) và quan hệ thợ săn (500 điểm = bạn, +5% công mỗi bạn cùng bãi, tối đa 3)
node tools/test/t70.js # Tự học kỹ năng, mưa, Bảng vinh danh top 10 theo % cống hiến, Tổng buff ở tab Thợ săn
node tools/test/t71.js # Tổng buff trong thẻ thợ săn (trang bị + thị trấn), tổng trang bị cả đội, buff thêm top 1–3 bảng vinh danh
node tools/test/t72.js # Bảng vinh danh cập nhật mỗi giờ (giữ xếp hạng trong giờ, lưu lại khi tắt game)
node tools/test/t73.js # Thời tiết: giông 10%, mưa 30%, sương 20% (mỗi ngày tối đa 1); sương mù tầm cung/pháp −25%; giông chậm 15%, trượt +8%, thể lực +30%, sét −5% HP
node tools/test/t74.js # Bảng tin làng: 3 yêu cầu, số lượng ngẫu nhiên (nguyên liệu 10–40, quái 30–80, Tinh anh 2–6 hoặc Thủ lĩnh 1–2), thưởng 300×hệ số vàng + 10–30 đá (20% vật phẩm), chỗ trống 10 phút, bỏ miễn phí 1 lần/giờ, 10 Uy tín = rương
node tools/test/t75.js # Thú cưng: trứng chỉ ở Ngục (2%/tầng, Chúa Ngục 100%), ấp 30 phút (xong ngay 1💎/phút), 5 loài × Thường/Hiếm/Huyền thoại 70/25/5, mỗi thợ săn 1 con, ghép 3 lên 1 bậc, thú đi theo trên bản đồ
node tools/test/t76.js # Boss tuần: mở ở thế giới 6+, máu 300× Kẻ Giữ Cửa giữ cả tuần; thợ săn rảnh tự mời đồng đội (4 người, ưu tiên bạn, có Hiệp sĩ), lượt 3 phút rồi nghỉ 30 phút; đòn đập AoE 6 giây ×3; mỗi 10% máu 1 rương (15% Lõi), hạ boss 100💎+📙+trứng+3 rương; hạng nhất +1% vàng tuần sau
node tools/test/t77.js # Vũ khí bậc 6: 4 Lõi Boss cùng loại + gấp đôi nguyên liệu vũ khí bậc 5 (Núi Lửa), công gấp đôi bậc 5; 20 dòng độc nhất (5 nghề × 4 lõi), giá trị theo phẩm chất
node tools/test/t78.js # Vũ khí bậc 6: 10% ra thêm dòng Bỏ qua DEF (35–50%, roll như dòng phụ), cường hóa không tăng, không tính vào dòng độc nhất/số dòng phụ; tổng bỏ qua DEF tối đa 75%; tải save giữ dòng này trên đồ bậc 6
node tools/test/t79.js # Rương boss: 5% ra thêm 1 lõi boss khác; Sổ tay vũ khí bậc 6 (20 ô): mở ô lần đầu +20 💎, đủ 4 ô một nghề +3% công nghề đó; save cũ tự ghi vũ khí bậc 6 đang có
node tools/test/t80.js # Danh hiệu: top 1–3 bảng vinh danh (🥇🥈🥉 Đệ Nhất/Nhị/Tam Thị Trấn), top 1 sát thương boss tuần trước (🌟 Huyền Thoại Diệt Boss); hiện trên bản đồ, thẻ, chi tiết, bảng vinh danh; chỉ để trưng
node tools/test/t81.js # Kỹ năng thú Huyền thoại: Sói 10% cắn thêm 50%; Rùa chặn 1 đòn mỗi 20 giây; Cú −50% sát thương đòn đập/chiêu diện rộng; Mèo hạ quái 10% +1 nguyên liệu; Thỏ hạ quái +30% tốc đánh 3 giây
node tools/test/t82.js # Chuyện dân làng: mỗi người 3 phần (yêu cầu 📖, loại theo truyện, số lượng ×1,5, vẫn có thưởng thường); xong 3 phần +150 💎, +1 Pha lê, +1 Bùa bảo hộ; không có 2 phần cùng lúc của một người
node tools/test/t83.js # Cây thị trấn (🏅 Danh vọng): 9 nút / 3 nhánh, cấp n tốn n×5 🏅, nút sau mở khi nút trước cấp 3; vàng, giá nâng công trình, thuế, công, thủ, kinh nghiệm, hồi thể lực, hao no đủ/tâm trạng, ô Phòng chờ; nguồn 🏅
node tools/test/t84.js # Lò rèn tốn vàng của thợ săn đang mặc (Thần, nâng cấp, tiềm ẩn; cường hóa chỉ tốn đá); đồ trong Kho phải trang bị trước (trừ cường hóa); thiếu vàng không lấy vàng thị trấn; nút Thu hồi về kho
node tools/test/t85.js # Quyên góp 1.000/10.000/100.000/1.000.000 + "Góp đủ cho Lò rèn" (thẻ thợ săn và ngay trong Lò rèn, tab Nâng cấp); Lò rèn mở đúng tab (bản đồ/Kho → Chế tạo, nút trên món đồ → đúng tab, Rèn vũ khí/giáp/trang sức từ thẻ thợ săn → đúng loại) và cuộn lên đầu
node tools/test/t86.js              # EXP 1% khi thức tỉnh ≥ cấp thế giới (mọi nguồn), offline EXP 25%, Ngục Sâu không cho EXP, xong ngục còn 1/10 thể lực và đi nghỉ
node tools/test/t87.js # Quay lại game thì hỏi bản mới ngay (cách nhau ít nhất 1 phút), bản mới luôn tải từ máy chủ; thẻ "Cài game vào máy" trong Cài đặt (điện thoại, iPad, PC)
node tools/test/t88.js # Gọi thợ săn tới Học viện/Lò rèn: đứng yên hiện biểu tượng, bấm mở khung, khung mở thì không đi đâu, quên 60 giây thì đi tiếp; Bí Pháp +1/+5/+10/Tối đa, Reset hoàn 100%; Lò rèn mở đúng loại từ Kho
node tools/test/t89.js    # bản đồ 4 ô hình thoi: cổng nối liền, đường đi, quái/thợ săn ở trong ô, Hư Không là map riêng, bản đồ nhỏ, công thành 4 cổng, bản lưu cũ
node tools/test/t90.js    # ra vào bằng cổng làng: người mới đi bộ từ cổng vào, người bị trục xuất đi ra rồi biến mất, phòng chờ không hiện trên bản đồ
node tools/test/t91.js # Đợt BF: trang bị trong thẻ, mua đồ, Kho, các tab Lò rèn dạng lưới (390px + iPad)
node tools/test/t92.js # Đợt BG: Bí pháp, Kỹ năng, Nghề 2–3, Công trình, Thành tựu, Cây thị trấn, đội Ngục Sâu, thuốc tính cách, bố trí bãi săn dạng lưới
node tools/test/t93.js # Đợt BH: ảnh nền cắt mảnh 512px, bỏ mảnh trống, bộ nhớ ảnh nền ≤ 80 MB (iPad, điện thoại)
node tools/test/t94.js # Đợt BI: Kho lọc theo từng loại đồ, sắp xếp, khóa đồ, chọn nhiều để phân rã, nhãn Mới + chấm đỏ Kho; Lò rèn lọc theo loại
node tools/test/t95.js # Đợt BJ: Bảng tin làng, Nhiệm vụ ngày, Thú cưng dạng lưới; nút ≥ 34px, chữ ≥ 10,5px; hiệu ứng mở bảng (tắt khi máy bật giảm chuyển động)
node tools/test/t96.js # Đợt BK: Kho lọc theo dòng phụ (chọn loại + có ít nhất N dòng); nút Kiểm tra máy trong Cài đặt (~40 giây)
node tools/test/t97.js # Đợt BL: kỷ lục thị trấn + danh hiệu; trang trí theo mùa (Giáng sinh, Tết, Trung thu) + nút tắt
node tools/test/t98.js # Đợt BM: quái Biến dị (máu ×5, nguyên liệu ×3, Tinh chất) + nhuộm tóc; đội hình bãi săn +10% công
node tools/test/t99.js # Đợt BN: thám hiểm ở Hội quán (2–4 người, 30 phút/2 giờ/8 giờ → 1/2/4 rương, 5% đồ Hiếm), đo tốc độ hạ quái
node tools/test/t100.js # Đợt BO: nhà riêng (cấp 30, giá 10 × nâng Nhà trọ cấp 5, nghỉ hồi Thể lực ×1,5)
node tools/test/t101.js # Đợt BP: Thử thách tuần ở Ngục Sâu (4 luật xoay theo tuần, từ tầng 1, huy hiệu, đổi rương đồ Hiếm)
node tools/test/t102.js # Đợt BQ–BR: sự kiện theo mùa (hình quái riêng, quái sự kiện 1/100 máu ×3 rơi quà, quầy đổi quà giới hạn mỗi mùa, mũ theo mùa, danh hiệu 50 con)
node tools/test/t103.js # Đợt BS: Sổ tay quái vật (đếm theo loại, bóng đen khi chưa gặp, hình động, chuyển lưu cũ)
node tools/test/t104.js # Đợt BT: nhật ký thám hiểm (dòng chuyện, rương tìm dần, đồ Hiếm định lúc đi, bảng tổng kết khi về)
node tools/test/t105.js # Đợt BU: Thống kê thị trấn (vàng/giờ 24 giờ, quái/ngày 14 ngày, top 7 ngày, bấm cột, dạng bảng, dọn số cũ)
node tools/test/t106.js # Đợt BV: Dễ nhìn (cỡ chữ Vừa/To/Rất to không tràn 10 tab + hộp thoại, tương phản cao, giảm hiệu ứng)
node tools/test/t107.js # Đợt BW: thú cưng theo mùa ở Quầy quà (80 quà, 1/mùa, Hiếm, không rơi từ trứng, không ghép, hình riêng)
node tools/test/t108.js # Đợt BX: nhiệm vụ người mới (10 bước, thẻ đầu tab Thợ săn, nhận gộp, thị trấn cũ được tính bước đã đạt)
node tools/test/t109.js              # Nền thị trấn trung cổ - tận thế: tường chắp vá (đá, cọc gỗ, chỗ sập), lều, lửa trại, mộ, tông u ám mức 2 (env OUT)
node tools/test/t111.js              # Nền tự nhiên + đường liền mạch (ground: vùng loang, đường đá cuội uốn lượn chỉ ở thị trấn, hồ mép tan dần), hình mới (cây cỏ, mộ, xương, thùng hòm, tháp tròn) + ghi nguồn, 4 cảnh + Ngục dựng được, thời gian dựng (env OUT)
node tools/test/t112.js              # Nhà mới trong làng (Hội quán/Điện thờ/Học viện kiểu lâu đài, nhà mái rạ khung gỗ, lò rèn lò nón, chợ có hàng, lều tập luyện) + công trình phụ (cối xay gió, kho lúa, giàn mỏ) được đặt + ghi nguồn (env OUT)
node tools/test/t110.js              # Nền 3 khu săn trung cổ - tận thế: Rừng tàn tích + sương, Đầm chiến trường ngập, Núi Lửa pháo đài cháy; ghi nguồn Jungle Ruins (env OUT)
node tools/test/t113.js # Đợt CC: tái thiết tường thành (6 đoạn, giá tăng dần, đoạn sửa vẽ thành tường đá, chặn 5%/đoạn quái công thành)
node tools/test/t114.js # Đợt CD: đoàn người tị nạn (3 giờ/đoàn, nhận 1.000 × thế giới vàng, +2% vàng công trình chọn, tối đa 10, lều + xe kéo)
node tools/test/t115.js # Đợt CE: hiệu ứng kỹ năng pixel từ pixelfx (ảnh ghép fxart.js, mọi khóa có khung, Giảm hiệu ứng vẫn tắt, hiệu ứng chưa đổi vẽ như cũ)
node tools/test/t116.js # Đợt CF: hiệu ứng diện rộng kiểu pixel (mây độc, nện đất, Du Ca, nền băng), vòng ring qua bộ đệm, Long Viêm xiên 0,8 giây
node tools/test/t117.js              # Bảng không nháy khi tự vẽ lại (hiệu ứng hiện dần chỉ lúc mở/chuyển tab), chữ thẻ Nhiệm vụ người mới đọc được cả giao diện tối, danh hiệu căn giữa trên tên (env OUT)
node tools/test/t118.js # Công thành không làm đứng game: chữ "Ra giữ thành"/"Giữ thành" ở tab Thợ săn, thẻ thợ săn, tab Ngục; lưới an toàn giữ vòng lặp chạy khi có lỗi, báo một lần (env OUT)
node tools/test/t119.js # Né vòng đỏ trong Ngục: cung thủ/pháp sư bị vòng đặt đúng chỗ đứng chạy ra trước khi nổ, kể cả sát góc tường (env OUT)
node tools/test/t120.js # Bỏ bộ đồ Ngục Sâu, chỉ giữ Đai: Cai/Chúa Ngục chỉ rơi Đai, rương 5 huy hiệu cho Đai Ngục Sâu Hiếm+, đồ cũ giữ bonus bộ (env OUT)
node tools/test/t121.js # Cường hóa chỉ tốn đá cường hóa (không vàng, không nguyên liệu) cho mọi đồ kể cả đồ Ngục Sâu; khung chỉ còn ô đá; thợ săn tự cường hóa bằng đá trong túi (env OUT)
node tools/test/t122.js # Gọi boss: cứ 5 giây gọi thêm thợ săn đủ điều kiện (kể cả đang săn trong Hư Không) về chuẩn bị đánh boss; người trong Ngục không bị gọi (env OUT)
node tools/test/t123.js             # Code quà tặng: trang tạo code có thêm Đá cường hóa, Bùa bảo hộ, Chìa khóa Ngục, Huy hiệu, Tinh chất biến dị, đá nâng cấp/Thần...; khớp danh sách với game, code cũ vẫn dùng được (env OUT)
node tools/test/t124.js             # Dòng phụ mới (hồi chiêu, sát thương kỹ năng, quái thường, bỏ qua DEF, hồi HP, phản sát thương, giảm sát thương boss, vàng, kinh nghiệm): rơi đúng ô, có tác dụng; Đổi 1 dòng ở chi tiết đồ (env OUT)
node tools/test/t125.js             # Đấu Trường (đấu nhanh 3 đấu 3 với đội AI): thẻ Hội quán, gợi ý đội, Dễ/Ngang tài/Khó, mọi nghề 2/3 chạy không lỗi, 5 lượt/ngày + mua lượt, điểm, quầy, danh hiệu Đấu Sĩ, rương tuần (env OUT)
