# Thị trấn Thợ Săn — hướng dẫn cho Claude

Game idle quản lý thị trấn thợ săn, lấy cảm hứng từ thể loại "tycoon thợ săn" nhưng **phải hoàn toàn nguyên bản**: không sao chép tên, hình, chữ, cốt truyện của game nào. Người chơi chính chơi trên **iPad** (kiểm tra cả màn điện thoại và iPad). Trả lời người dùng bằng **tiếng Việt**.

## Quy tắc làm việc (bắt buộc)

- **Bàn trước, làm sau.** Chỉ sửa code khi người dùng nói "làm" hoặc tương đương; trả lời các câu hỏi lựa chọn trong đề xuất cũng tính là đồng ý.
- **Không tự ý đổi cân bằng**: tỉ lệ, chỉ số, giá, phần thưởng. Muốn đổi thì đề xuất con số và chờ xác nhận.
- Chi tiết người dùng chưa nói mà mình phải tự chọn → ghi vào báo cáo dưới mục **"Những chỗ mình tự quyết; bạn muốn đổi thì cứ bảo"**.
- **Làm theo đợt**, mỗi đợt kiểm tra xong mới sang đợt sau. Cuối đợt dùng skill `/xong-dot`.
- Tài nguyên hình/âm/font (game làm để chơi riêng, không thương mại): dùng được CC0, CC-BY, CC-BY-SA, CC-BY-NC(-SA), OGA-BY, GPL, MIT, OFL và hình "free for non-commercial / personal use" nếu tác giả cho phép chia sẻ. Luôn ghi nguồn **kèm giấy phép từng bộ** trong `CREDITS.md`. Không dùng hình không ghi giấy phép hoặc lấy từ game/phim khác.
- Số trong chữ tiếng Việt dùng dấu phẩy thập phân ("1,5") và dấu chấm hàng nghìn ("1.000").

## Cấu trúc

- `game/index.html` — gần như toàn bộ code + giao diện (một file, JS thuần, không build).
- `game/sprites.js` quái, `bgart.js` nền/công trình, `fxart.js` hiệu ứng kỹ năng (tạo bằng `node tools/fxart.mjs`, không sửa tay), `gear.js` trang bị/icon, `skills.js` kỹ năng, `pets.js` thú. File lớn: đọc từng phần bằng grep, đừng đọc cả file.
- `game/sw.js` tạo tự động bằng `python3 tools/pwa.py` (đổi phiên bản → người chơi thấy thông báo cập nhật). Không sửa tay.
- `tools/test/tNN.js` — test Playwright; `README.md` có một dòng mô tả cho mỗi test.
- `tools/ci/check.sh` — kiểm tra cú pháp + hàm trùng tên. `tools/ci/suite.sh` — bộ test hồi quy, chạy song song (~2–3 phút; `J=3` để giảm số bài cùng lúc, thêm tên bài để chỉ chạy vài bài). Test không được ghi vào `game/` hay gốc repo.
- `.github/workflows/pages.yml` — đưa `game/` lên GitHub Pages khi push lên `main`.

## Bản đồ code (index.html)

- Trạng thái lưu: object `S`, lưu localStorage khóa `thitran-thosan-v2`. Trường trên `S` tự lưu; **trường của thợ săn chỉ lưu nếu có trong `SAVEK`**. Đổi cấu trúc dữ liệu cũ → thêm đoạn chuyển đổi lúc load.
- Hook test: `window.__game={ev,S,mod,tick,doAct,recalc,mons,setScene,cam,openTab,...}`; đọc biến nội bộ bằng `g.ev('expr')`.
- Giao diện: `doAct(a,v)` xử lý mọi nút (`data-act`/`data-v`); `openTab(t)` + `renderTab` (đặt `tabH=''` để vẽ lại); hộp thoại dùng `mod`/`modH`. Thẻ thợ săn có `ctab`: `info, skill, eq, bp, mng`.
- Chỉ số thợ săn: `calc` → cuối hàm `petApply(h);w6Apply(h);tgApply(h);h.dps=...`.
- Sát thương: `atk*1000/(1000+DEF quái)`; DEF quái nhân theo thế giới `dm()` (`hi()` = thế giới ≥ 6).
- Vàng: `gain(h,g)` vàng thợ săn; `earn` vàng thị trấn; thuế gom vào `S.taxAcc`. Lò rèn trả bằng vàng thợ săn (`fChk/fPay`).
- Lò rèn: `ftab` (craft/enh/up/than), `fcat` (wpn/armor/jew), `ftier`, `fOpen(cat)` mở đúng tab và cuộn lên đầu.
- Gọi thợ săn (Đợt BC): `callGo(h,'bp'|'sk'|'fg')` → `h.st='call'` đứng chờ → `svOpen(h)` mở khung (`mod='svc'`, biến `sv`) → `svEnd()`. Học/rèn đồ đang mặc chỉ làm trong khung này; `acaDo(h)` áp dụng ngay.
- Bản đồ (Đợt BD): cảnh `sc` 0 thị trấn (trên), 1 Rừng (trái), 2 Đầm (dưới), 3 Núi Lửa (phải) là ô hình thoi nửa ngang `DA`, nửa dọc `DB`; tọa độ trong cảnh tính từ góc khung bao, cộng `OFF[sc]` ra tọa độ bản đồ. `dqL(x,y)` ≤ 1 là trong ô, `zcl` giữ quái trong vùng. Cổng `GT/GTi/GZ/GZi` (4 = cổng làng phía thị trấn). `DVW` = 0 bản đồ chính, 4 Hư Không, 5 Ngục Sâu (`setDV`). Ảnh nền (Đợt BH): `mkBG` dựng cả cảnh rồi `bgCut` cắt mảnh `BGT`=512px, bỏ mảnh trong suốt; `bgs[K]={tl:[[x,y,canvas]],mem,mg,bs}`; tổng `bgMem()` ≤ `BGM`=72 MB (bỏ cảnh lâu không xem trước), thấy >2 cảnh thì dùng bản nhẹ (`bgMany`). Tốc độ đi bộ từng cảnh `TM` đã chỉnh để số quái/phút như bản đồ cũ, đổi bố cục thì phải đo lại.
- Ra vào (Đợt BE): thợ săn mới vào thị trấn dùng `joinG(h)` (đặt ở cổng làng, đi bộ vào, cờ `h.jn`); trục xuất thì `leaveG(h)` đưa vào `outs` (đã rời `S.hunters`, không lưu) để vẽ cảnh đi ra.
- Lưới (Đợt BF–BG): `.gg` = ô nhỏ (3 cột điện thoại), `.gv` = ô vừa (2 cột), `.full`/`.gx` = chiếm cả hàng. Chỉ Cài đặt, Nhật ký, Bảng vinh danh, Thuế, Quái công thành giữ dạng dòng. danh sách trang bị dùng `itemTile(it,nút,dòng thêm)` trong `.gg` (ô `.gt`, bấm vùng `.gti` mở chi tiết); `itemCard` (dạng dòng) chỉ còn cho món đang chọn ở Lò rèn (`.enp`). Chế tạo: ô `.fi`, biến `fcs` = ô đang mở bảng nguyên liệu `.gx`. Thành tựu: `acO` = ô đang mở bảng mốc.
- Kho (Đợt BI): lọc `sfil` (= khóa `CAT` hoặc ô `SLOTS`, `slotOk/slotCat/slotChips`), Lò rèn lọc `ffil`; sắp xếp `S.ksort` theo `KSK`; khóa đồ `it.lock` (không phân rã được); chọn nhiều `kSel` (Set id); đồ mới = `id >= S.kSeen` (`kOpenT` lúc mở Kho), chấm đỏ `#nStore`. Lọc dòng phụ `S.kSf={k:[loại],n}` (`kSfOk`, bảng `kSfHTML`, mở/đóng `kSfO`).
- Kiểm tra máy (Đợt BK): Cài đặt → `perfRun()` đi 4 cảnh + thu nhỏ 15 giây, `perfEnd` → `mod='perf'` (`perfHTML`); `bgBT` = thời gian dựng ảnh nền gần đây.
- Kỷ lục (Đợt BL): bảng `REC` (trường thợ săn `kills,kE,kL,dgD,lfB,cg`), `recTop()` (đệm 2 giây), `recCard()` ở Hội quán; người giữ kỷ lục có danh hiệu trong `ttls(h)`. Trang trí theo mùa: `seaAt(date)`/`seaK()` (bảng ngày Tết `TET`, Trung thu `TTH` tới 2032; `S.seaOff` tắt, `S.seaF` ép mùa khi test), vẽ `seaTree/seaStr/seaSnow` trong `drawSc(0)`.
- Chiến đấu (Đợt BM): quái Biến dị `m.vr` (tỉ lệ `VRP`, máu `VRHP`, nguyên liệu `VRD`, rơi `S.it.vd` để nhuộm tóc `h.hc`, act `dye`); đội hình `fmTick()` (gọi trong `frTick`) đặt `h.fmB`, `fmZ` = bãi đang có đội hình, cộng `FMB` vào `atkE`.
- Thám hiểm (Đợt BN): `S.ex={hs:[strip(h)],z,d,t0,end,n}` (thợ săn rời `S.hunters`, giờ thật), `exGo/exEnd/exTick` (gọi trong `frTick`), `exCard()` ở Hội quán, chọn `exSel`/`exD`; hằng `EXD,EXN,EXM,EXR`. Rương = `EXM` phút × `S.kpm` (số quái thường/phút/người, đo trong `exTick`). `makeItem({...,qm})` = chất lượng tối thiểu.
- Nhà riêng (Đợt BO): trường `h.hm` (trong `SAVEK`), giá `hmC()`, cấp `HML`, hồi nhanh `HMS` áp vào `svcT` của `inn`; act `hmb`, thẻ `.hmc` ở Quản lý.
- Thử thách tuần (Đợt BP): luật `WKR[wkR()]` (tuần `wkId()` bắt đầu thứ Hai), `S.wk={w,best,got}` (`wkS()` đặt lại khi sang tuần); `dgStart(ch)` → `S.dg.run.ch` (từ tầng 1, không đổi `best/cp/won`, không đá quý lần đầu); luật áp trong `dgSpawn`/`dgClear`. Huy hiệu `S.it.bdg`, `wkChest()` đổi `WKN` lấy đồ Hiếm; thẻ `wkCard` trong `dgTab`.
- Sự kiện theo mùa (Đợt BQ): `seaE()` = mùa đang có (không phụ thuộc `S.seaOff`), `evSid()` = mùa+năm; quái `m.ev` (`EVP`, `EVHP`, bảng `EVT`), quà `S.it.evx/evt/evm` (`evBal/evPay`, trả quà mùa hiện tại trước), quầy `evCard()` + `EVSH` (giới hạn `S.evB[sid]`), mũ `h.hats/h.hat` (`hatCard`, `hatDraw`), đếm `h.evK[sid]` → danh hiệu ở `ttls`.
- Hình quái sự kiện (Đợt BR): `SPR.m.snowman/lion/rabbit` ở cuối `sprites.js`, tự vẽ bằng `node tools/evspr.js [thư mục xem thử]` (chạy lại sẽ thay khối cũ); `EVT[k].n/s` = tên/hình.
- Sổ tay quái vật (Đợt BS): `S.bk[khóa]={n,e,l,v}` ghi bằng `bkI(k,t)` trong `kill/sgKill/dgKill/bossDown/wbKill` (khóa `z{vùng}-{mi}`, `ev-{mùa}`, `dg-0/1/w/b`, `gate`, `wb-{i}`); danh sách `bkList()`, hộp thoại `mod='bk'` (`bkHTML`, tab `bkG`, ô mở `bkO`), vẽ hình `canvas[data-m]` bằng `mPaint` (cắt viền trống `d.bb`, `data-u` = bóng đen).
- Nhật ký thám hiểm (Đợt BT): lúc đi `S.ex.ri` (rương nào có đồ Hiếm) + `S.ex.lg=[[tỉ lệ thời gian,chữ]]` từ `exLog` (mẫu `EXT`, nơi `EXP`, số dòng `EXLN`); về thì `S.exL.per` (từng người) + `lg`, hộp thoại `mod='exr'` (`exrHTML`, tự mở nếu không có hộp thoại khác).
- Thống kê (Đợt BU): `S.st={h:{giờ:[vàng,quái]},d:{ngày:[vàng,quái]},p:{ngày:{id:[quái,vàng,tên]}}}`; vàng thị trấn ghi trong `earn`, vàng thợ săn trong `gain`, quái lấy chênh lệch `S.kills`/`h.kills` trong `stTick` (gọi từ `frTick`, dọn >48 giờ / >14 ngày / >7 ngày). Hộp thoại `mod='stat'` (`stHTML`, cột chọn `stSel`, dạng bảng `stTb`).
- Dễ nhìn (Đợt BV): `S.fz` (0/1/2 → lớp `body.fz1/fz2` = `zoom` cho `#tab` và nội dung hộp thoại; chữ trên bản đồ dùng `fzp(n)`), `S.hc` (`body.hcm`, `nmT` viền tên, `bar` dày, đêm nhạt nửa), `S.rm` (`body.rm`, bỏ hiệu ứng `RMK`, vòng sáng, tuyết). `a11y()` gọi trong `hud()`.
- Thú cưng theo mùa (Đợt BW): loài `pen/lxc/dth` trong `PETS`, mùa → loài `PSEA`, chỉ số mượn loài gốc `PEB` (dùng trong `petApply`); không có trong `petRoll`, không ghép (`petMerge`). Hình `window.PETX` ở cuối `pets.js` (tạo bằng `tools/evspr.js`), `drawPet` chọn ảnh `PETX` nếu có. Đổi ở Quầy quà: ô `pet` trong `EVSH`, tên/biểu tượng qua `evIt(x)`.
- Nhiệm vụ người mới (Đợt BX): bảng `NQ` (chữ, gợi ý, hàm giá trị, mốc, loại quà `g/o/gb/khóa S.it`, số), `S.nq` = số bước đã nhận; `nqClaim()` (act `nq`) nhận gộp các bước liên tiếp đã xong; `nqCard()` đầu `hunterList`. Đếm mới trong `S.ac.c`: `sm` (triệu hồi), `cf` (rèn xong), `dgE` (vào Ngục); thị trấn cũ (`o.nq==null`) được suy ra lúc load.
- Nền trung cổ - tận thế (Đợt BY): thị trấn (`buildPix` cảnh 0) — tường `wall` chia đoạn `wallS` (đá) / `pal` (cọc gỗ) / `brk` (đá vụn + rào chắn `sbar`); nhuộm tông `TGL[TGRD]` (mức 2: giảm bão hòa + nhân màu, giữ alpha). Hình mới thêm vào atlas `game/bgart.js` bằng `python3 tools/art/py2/addbga.py` (bảng `ADD`, `--redo` để cắt lại). Ba khu săn (Đợt BZ): Rừng = tàn tích Jungle Ruins (`RU`, sàn `jfl*`, cổng `jarch`) + sương; Đầm = chiến trường ngập (`RV`: cọc `pal`, rào `sbar`, mộ; cọc chìm ở hồ `PL`) + sương xanh; Núi Lửa = pháo đài cháy (`RV`: `rw1/rw2`, cột `jcol`) + vết cháy, nhuộm rồi thắp lại dung nham (`PL` sáng `lighter`, nứt `crk()` vẽ sau `tgr()`). `tgr()` = nhuộm dùng chung. Nền tự nhiên (Đợt CA): `ground(sets,pick)` trong `buildPix` vẽ cả mặt đất một lượt bằng JS ở độ phân giải điểm ảnh gốc — mỗi lớp `{t:vân f_,f(x,y),th,sf}` (lớp trên cùng có giá trị > ngưỡng thắng, mép rải chấm), `NZ(fr)` = vùng loang bằng nhiễu, `RD(L,hw,E)(ex)` = đường uốn lượn + khoảng bầu dục (quảng trường, hồ), lớp `{m,mt}` = chỉ hiện trong mặt nạ (vệt mòn trên đường); `pebs` = sỏi mép đường. Chỉ thị trấn có đường; 3 khu săn không vẽ đường (người chơi chọn), `RDS` chỉ còn dùng để chừa lối trống. Không dùng `bl2/patch/road` cho mặt đất nữa (chậm, lộ mảng vuông). Hình thêm (Đợt CA): `p_*` cây cỏ, `g_*` mộ, `d_*` xương/mạng nhện, `c_*` thùng hòm, `k_tw/k_twb` tháp tròn (thay `tow` vẽ tay), `f_Cob` đá cuội.
- Nhà trong làng (Đợt CB): hình `b_*` + `BGA.fx[k]` (`a` chân nhà, `glow/fire/smoke/flag`) tạo bằng `python3 tools/art/py2/bld3.py [thư mục xem thử]` — cắt nhà dựng sẵn từ ảnh mẫu (`key()` xóa nền nối viền theo bảng màu đất/cỏ lấy mẫu), ghép đồ, thay hình cũ cùng tên trong atlas (chạy lại an toàn). `b_train` có `fx` nên `drawPixB` vẽ hình thay cho đồ vẽ lẻ. Nhãn tên nhà là ent riêng `y+234` để nằm trên nhà phía trước. Công trình phụ `k_mill/k_silo/k_crane/k_mine` đặt ngẫu nhiên bằng `ok()` trong thị trấn; `ok()` chừa chỗ theo bề ngang hình `b_*`.
- Tái thiết tường (Đợt CC): `S.wr` = 6 cờ đoạn (`WRN` tên, `WRZ` khu săn lấy nguyên liệu); `wrCost/wrOk/wrDo` (act `wrd`), `wrCard()` sau `sgCard()` ở Xây dựng; `wrB()` = tỉ lệ chặn trong `sgLeak`. Vẽ: `wall(a,b,t0,t1,đoạn)` — đoạn đã sửa vẫn chạy `wall0` lên canvas giả `WRDC()` để tiêu đúng số ngẫu nhiên (bố cục khác không đổi), rồi vẽ `wallS(...,nh=1)` bằng `rnd` riêng; `W.wr` truyền qua `mkBG0`; sửa xong thì `bgFree('0'/'0L')`.
- Tị nạn (Đợt CD): `S.rf={a:{công trình:số đoàn},p:số người đang chờ (0 = không),nx:giờ đoàn tới}`; `rfTick` (trong `frTick`), `rfYes(k)`/`rfNo()` (act `rfy`/`rfn`), `rfCard()` đầu tab Xây dựng; hằng `RFK` (công trình nhận), `RFT/RF0/RFC/RFB/RFM`. Thưởng vàng: `pay(h,c,x,y,k)` gọi `rfE(k,c)` (Cửa hàng gọi `rfE('shop',…)` riêng). Vẽ `rfDraw(T)` trong `drawSc(0)`: lều ở `RFP`, xe kéo chờ ở `GTi[4]`, `rfMv` = xe đang chạy vào trại (`RFW`).
- Hiệu ứng kỹ năng pixel (Đợt CE): `game/fxart.js` = `window.FXA={src,f:{khóa:[x,y,w,h,số khung,cột,tâm x,tâm y,fps,lặp]}}` dựng từ pixelfx (MIT, mã nguồn chép ở `tools/art/src/pixelfx`) bằng `node tools/fxart.mjs` (bảng `FX` = khóa, hiệu ứng, fps, số khung tối đa; `--dry` xem kích thước, giữ ảnh ghép ≤ 16 MB khi giải nén). Trong game: `FXM` (khóa sfx → [khóa FXA, tỉ lệ, 1 = vẽ thêm hình cũ]), `fxI()` nạp ảnh, `fxDraw`/`fxSfx` gọi đầu `drawSfx`; một lần thì kéo theo `s.d`, lặp thì chuyển mềm giữa 2 khung. Có ảnh thì bỏ `boom` và thiên thạch kéo dài 1,3 giây. Hiệu ứng có hình nhân vật thay thế (status/*) không dùng được.
- Hiệu ứng pixel vẽ tay (Đợt CF): `pxDo(s,fn)` vẽ `fn` vào bộ đệm `pxC` ở 1/`PXU` (=2) độ phân giải rồi phóng to không làm mịn; `drawSfx` → `sfxV(s,T)` (nhánh vẽ tay) qua `pxDo`, `FXM[k][2]=1` = vẽ cả hai (storm, coil, snipe, dash); `ring` cũng qua `pxDo`. Mây độc/nện đất/Du Ca vẽ tay hình bầu dục trên mặt đất (không dùng pixelfx). Long Viêm: góc kẹp ±0,75 rad, tỉ lệ 1,6, `d=.8`.
- Lưới an toàn vòng lặp: `frame(t)` gọi `frame0` trong try/catch; lỗi → `fErr(e)` (vẫn hẹn khung sau, báo toast + Nhật ký một lần mỗi lỗi, ném lại qua `setTimeout` để test vẫn bắt được `pageerror`). Thợ săn giữ thành có `zone==-1` (`zname(-1)` = 'tường thành').
- Tìm đồ: `findIt(id)` → `[it,h]` (tìm trong `S.inv` và thợ săn).

## Cách sửa code

- Sửa `index.html` bằng script Python thay chuỗi có **kiểm tra số lần xuất hiện** (assert đúng 1 lần), tránh thay nhầm chỗ.
- Sau mỗi lần sửa: `bash tools/ci/check.sh`.
- Máy Windows: chạy trong Git Bash, `source tools/ci/env.sh` trước khi gọi lẻ `node tools/test/tNN.js`; dùng `$PY` thay cho `python3`. File luôn giữ xuống dòng LF (`.gitattributes`).
- Mỗi tính năng mới: viết `tools/test/tNN.js` mới (kiểm tra cả điện thoại 390px và iPad), thêm dòng vào `README.md` và thêm tên vào danh sách `T` trong `tools/ci/suite.sh`.

## Nơi đăng

- Game trên Claude (artifact): slug `0bbe3ac8-307a-498d-aa3a-d4078512fb9e` — đăng `index.html`, `sw.js` (và file .js nào đã đổi) bằng `publish_files`.
- Tài liệu thiết kế (Claude Docs): project `e0801862-0277-4499-82af-e04f457a71f1`, node `690cdc23-4972`. Mỗi đợt thêm một mục "Đợt …" ở cuối.
- Git: nhánh `main`, push bằng `git -c push.negotiate=true push -q origin main`.
