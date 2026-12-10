# Bàn giao sang khung chat mới – hệ thống "Khám phá Hóa học" (cập nhật 09/12/2026)

Dán file này vào đầu khung chat mới (hoặc đính kèm) để Claude nắm bối cảnh.

## 1. Kho mã (GitHub)
- **Sau-rieng/LAM-BAI-KIEM-TRA** (GitHub Pages): GIAO-VIEN.html (trang GV), XEM-LAI.html (= **Tài khoản HS**), LAM-BAI.html (làm bài iPad), GIAM-KHAO.html, cau-hinh-lop.js (`{ten, tiento, url}` từng lớp), khao-sat.js (15 câu khảo sát), vendor/jsQR.js, tai-lieu-kenh/*.md, apps-script/SoTheoDoi.gs.
  - Đẩy thẳng lên main: `git fetch -q origin main && git rebase -q FETCH_HEAD && git push -q origin HEAD:main`.
- **Sau-rieng/TRO--CHOI-IPAD**: trò chơi (Đua xe F1…). Làm trên nhánh → PR → squash merge.
- Mỗi commit kết thúc bằng dòng Co-Authored-By/Claude-Session; PR kết thúc bằng "🤖 Generated with Claude Code".

## 2. Máy chủ (Apps Script `SoTheoDoi.gs`)
- Mỗi lớp 1 **sổ** (Google Sheet, tên `SO THEO DOI <lớp>`; từ bản 19/11 nhận cả "SOTHEODOI-12CLB", "Sổ theo dõi_…") + 1 **KHO** dùng chung (đề, kiến thức, giải thích, bộ câu trò chơi, LUYEN THEM, RUBRIC, KHAO SAT DOT).
- Thêm action mới: thêm vào **cả** danh sách `case` **và** chuỗi `if (d.action === ...)`.
- **Sau mỗi lần sửa server luôn nhắc GV**: dán SoTheoDoi.gs mới vào TẤT CẢ sổ (10E01, 12G01, 12G02, 12CLB, 12AFTER, 9D01, 9D03, DEMO) → Triển khai → Quản lý → ✎ → Phiên bản mới.
- AI: `goiAI(yeuCau, tep, nhietDo, {he, thuLai})` dùng GeminiKey trong tab MA của kho. Không gửi tên HS cho AI.

## 3. Lớp
10E01 · 12G01 · 12G02 · 12CLB (SBD 261200xx) · 12AFTER (SBD 26120701–55) · 9D01 · 9D03 · DEMO (dùng KHO_DE_ID của DEMO, không đưa đề thật lên DEMO).

## 4. Quy ước của thầy/cô
- Trả lời tiếng Việt ngắn gọn; số thập phân dùng dấu chấm (7.8).
- Tính năng mới: **đưa phương án (AskUserQuestion) cho GV chọn trước rồi mới làm**.
- Đề: gắn kiến thức (YCCĐ) + mức độ cho mọi câu; có lời giải chi tiết; chỉ bài 45 phút có tự luận; in trắng đen.
- Bảo mật: không xin mã GV thật, không đọc/chép file KHO DE (có mã + khóa AI), token GitHub chỉ ở tab MA.

## 5. Tính năng đã có (đến 19/11/2026)
- **Kiểm tra**: iPad + phiếu giấy quét điện thoại; nạp nhiều file Excel; đổi mã đề khi trùng (tab DOI MA); M1 Phân tích đề (sửa đáp án, chấm lại); M2 Ma trận – Đặc tả (CV 7991); M5 chấm tự luận theo rubric (chỉ đề ≥45 phút): quét mặt trước xong bấm 📷 Chụp mặt sau → ghép vào bài em, AI chấm nháp, GV ✓ Duyệt mới cộng điểm/HS thấy (tab TU LUAN DIEM cột TT: DUYET/NHAP, _ANH). File nạp có tab `RUBRIC THEM` (MaDot|Cau|Buoc|NoiDung|Diem, mỗi bước 0.25) → rubric ghi thẳng vào kho RUBRIC theo ca, chấm được ngay; chưa có rubric vẫn mở từng em xem ảnh TL.
- **Trò chơi**: cá nhân/nhóm, xuất phát chung, kết quả theo buổi, nút "Cho HS xem lại" (mặc định tắt).
- **Điểm TX**: chụp ảnh/PDF/Excel/dán (Claude đọc)/nhập tay; **📗 Quét nộp vở** bằng QR nhãn vở (`VO<SBD>`, nhãn cũ `KPHH-VO <SBD>` vẫn nhận; nhãn hỏng gõ 2 số cuối SBD): chọn lớp, chế độ Đúng hạn (X, +1) / Trễ (X nền vàng, +0.5), Xong → chốt Không nộp (KN, −1); cột "Điểm vở" chỉ hiển thị, không vào TB TX.
- **Tài khoản HS**: Xem lại bài + 💡, Kiến thức cần ôn, Luyện lại phần yếu (10 câu, không tính điểm), Bảng điểm của em, Điểm TX, Nhãn vở (QR), Hỏi thầy/cô, Tài nguyên, **Khảo sát** (khi GV mở đợt).
- **Hồ sơ HS**: từng em (kiến thức, **🔁 Rèn luyện phần yếu**: đã/chưa luyện, tiến bộ trước→luyện→sau, câu vẫn sai, nút Nhắc gửi vào Hỏi thầy/cô kèm nút "Luyện ngay"), nhận xét AI (M4), Luyện tập cả lớp, **📋 Khảo sát** (đợt có giờ mở/đóng, ẩn danh – chỉ biết ai đã/chưa làm, biểu đồ, so sánh lớp/đợt, AI tóm tắt, chép sang Claude, Excel).
- **Số liệu minh chứng (M6)** cho cuộc thi đổi mới sáng tạo (chấm 5/12, dùng thật trước 30/11): có thêm số phiếu khảo sát, mức đồng ý TB, % HS tự thấy tiến bộ.

## 5a. Quét nhanh lưu trong máy (21/11)
- Chấm phiếu giấy → chọn bài, lớp → **⚡ Quét nhanh · lưu trong máy**: không chờ tải danh sách, chỉ đọc SBD + mã đề để gắn nhãn ⚠ (tô sai, mã đề không có, SBD lạ, quét lại), ảnh phiếu lưu IndexedDB `kphh_quet` (store `to`: id, ca, lop, luc, sbd, made, anh, canh, gui, anhId).
- Đề ≥45 phút: sau mỗi tờ có nút 📷 Chụp mặt sau, lưu cùng tờ (trường `sau`, `guiSau`); ☁ Gửi tải luôn mặt sau qua `gv_tl_anh`.
- Mục **📦 Bài quét trong máy**: ☁ Gửi lên Drive (`gv_giay_anh`, ảnh CHO) → 🗂 Chấm tất cả bài đã gửi (chế độ `cham`, tờ lỗi dừng cho GV sửa) → 🗑 Xóa tờ đã gửi khỏi máy. Trang chọn bài nhắc nếu còn tờ chưa gửi.
- Bỏ vuốt ngang để thoát màn quét (chỉ nút ✕ Thoát); chạm ô báo trên camera để tắt.

- **Phiếu 2 mặt (21/11)**: `PHIEU.veSau()` mặt sau tự luận: 4 ô góc + 1 hàng (họ tên, lớp, tô 2 SỐ CUỐI SBD `P.o.sbd2`) + khung viết 2 cột; nhận dạng bằng vạch giữa mép trên `P.vachSau` + 8 ô nhỏ mép trên/dưới `P.mocSau`. `OMR.docSau(a)` đọc 2 số cuối, `timEm2` tìm em trong lớp đang quét (trùng đuôi → ưu tiên em vừa quét mặt trước, không thì báo ⚠); khi quét (mọi chế độ trừ chấm ảnh Drive) máy thử mặt sau trước → `xuLySau` → `ghepSau` ghép đúng em (quét nhanh: lưu cùng tờ, chưa có mặt trước thì giữ chờ ghép). In ở thẻ đề giấy: "📝 In phiếu 2 mặt". Ảnh ghép nhầm: ✍ Chấm tự luận → "↔ Chuyển ảnh" (`gv_tl_chuyen`, đổi chỗ nếu em kia có ảnh, xóa bản AI nháp).

- **Quên mật khẩu qua email (23/11)**: Hồ sơ HS → 📧 Email HS nạp file Excel (Họ và tên + Email, có SBD càng tốt) → `gv_email_nap` ghép theo họ tên vào cột E `EMAIL` của DANHSACH; kho TAI KHOAN cột 8 `Email` (lớp chính đẩy lên cho lớp phụ). Trang đăng nhập Tài khoản HS → 🔑 Quên mật khẩu? → `hs_quenmk` gửi mã 6 số (MailApp, 10 phút, ≤3 lần/giờ) → `hs_datmk` đặt mật khẩu mới (mở luôn khóa sai mã). Không đưa email HS lên GitHub.
- **HS tự đổi mật khẩu (23/11)**: Tài khoản HS → 🔑 Đổi mật khẩu (`hs_doima`, 6–20 ký tự có chữ + số). `ghiMatKhau` ghi DANHSACH sổ đó + kho TAI KHOAN (cột 7 `HSDoi` = dấu đổi); `timHS` ưu tiên mật khẩu kho khi có dấu; `dongBoTK` chép về DANHSACH, lớp chính chép xong xóa dấu. GV: Hồ sơ em → "Cấp lại mật khẩu" (`gv_capmk`, 2 chữ + 4 số). Ô mật khẩu đăng nhập không còn bàn phím số.
- **Điểm lẻ từng bước (22/11)**: TU LUAN DIEM cột LyDo JSON thêm `d` (điểm từng bước khi có bước cho một phần); `tlDiemBuoc(buoc, dat, dB)`; gv_tl_luu nhận `diemB`; AI trả `mot_phan` {bước: điểm}; HS thấy ◐ 0.15/0.25 + lý do (GV sửa được ô lý do). AI chấm cả bài 0 điểm (để trắng `bo_trong` hoặc sai hết) → `gvTLAI` tự gọi `gvTLLuu(..., tu: true)` duyệt 0, LyDo JSON có `tu:1` = 🔵 "máy tự chấm, chưa xem"; GV mở em → `gv_tl_daxem` bỏ dấu. Bấm 🌙 cũng đổi các nháp 0 điểm cũ thành tự duyệt.
- **Chấm tự luận ngầm (22/11)**: ✍ Chấm tự luận → 🌙 Chấm ngầm cả lớp (`gv_tl_nen`): hàng đợi Script Property `tl_nen`, trình kích hoạt `tlNenChay` mỗi phút (≤4.5 phút/lượt, gọi `gvTLAI`, lỗi thử lại 3 lần, xong tự xóa trình kích hoạt). Kết quả NHÁP; nút ✓ Duyệt tất cả. Trang chủ có băng `#tlBan` (từ `gv_dathi.tlNen`), Ẩn → `gv_tl_nen_ok`. Mỗi sổ phải chạy hàm `capQuyen` 1 lần để cấp quyền chạy ngầm.

## 5b. Bảo mật (19/11)
- Mã xem bài sai 5 lần/15 phút → khóa SBD 15 phút; sai mã quản lý 8 lần/10 phút → chặn thao tác GV 30 phút trừ máy đã đăng nhập đúng (thiết bị `tb` lưu localStorage `gv_tb`, danh sách Script Properties `may_tin`); dò mã mở khóa → báo.
- Sự việc ghi tab **BAO MAT** (kho); Nhật ký điểm tab **NHAT KY DIEM** (mỗi sổ) + hoàn tác; kiểm tra điểm sửa ngoài trang GV (ảnh chụp tab KIEM TRA DIEM, mỗi 3 giờ). Xem ở Cài đặt → 🛡 Bảo mật; trang chủ hiện băng ⚠ khi có sự việc mới.
- Mọi thao tác ghi điểm mới phải gọi `nkGhi(...)` với khóa `TX|id|ma` hoặc `BL|madot|ma|lan`, nếu không sẽ bị báo nhầm là sửa ngoài hệ thống.

## 5c. Tài khoản chung nhiều lớp (20/11)
- Em học nhiều lớp (12G01 + 12CLB + 12AFTER) dùng 1 SBD: GV ghi SBD lớp chính (tiền tố trùng lớp chính) vào DANHSACH lớp phụ. Mật khẩu (mã xem bài) lấy theo lớp chính, kho tab **TAI KHOAN** (MaHS, MaXem, LopChinh, CacLop) đồng bộ khi GV mở trang (≤30 phút/lần, `dongBoTK`), lớp phụ tự chép mật khẩu. Đổi mật khẩu ở sổ lớp chính.
- Từ 21/11: TAI KHOAN thêm cột HoTen (lớp chính gửi tên); lớp phụ chỉ cần cột MAHS, tự điền HO TEN + MAXEM (còn thiếu thì thử lại sau 3 phút, Script Property `tk_thieu`). Tiền tố lớp lấy từ trang GV gửi kèm `tt` (Script Property `tiento_gv`), không đoán theo số đông nữa. Trang GV gửi thêm `tts` (tiền tố mọi lớp có sổ, Script Property `tiento_ds`): em có tiền tố ngoài danh sách (VD 261203, 261206 ở 12AFTER) thì lớp đang giữ là lớp chính, tự cấp mã 4 số nếu trống.
- Ô SBD ở XEM-LAI, LAM-BAI, các trò chơi nhận 2 số cuối hoặc đủ 8 số. Tài khoản HS gộp bài/bảng điểm/TX/khảo sát các lớp (nhãn lớp); Kiến thức cần ôn có nút chọn lớp. Quét nộp vở: sổ lớp đang quét tự kiểm tra em có trong danh sách.

## 5d. Tài khoản GV đóng vai HS (20/11)
- Mỗi lớp tự có SBD `<tiền tố lớp>00` (VD 26100100), tên GV, mật khẩu = dòng MaXemGV ở tab MA kho (đặt ở Cài đặt → Mã; chưa đặt = 0000) – không thêm vào DANHSACH, không vào sĩ số.
- Trang chủ GV có thẻ "👁 Xem như học sinh" (chọn lớp, SBD 00, mật khẩu → mở XEM-LAI tự đăng nhập, truyền qua localStorage `gv_xemhs` hết hạn 2 phút). Chỉ mở được trên máy đã đăng nhập trang GV (XEM-LAI gửi kèm `gv_tb`, server so `may_tin` của sổ đó); máy lạ nhập đúng 0000 → chặn + cảnh báo THU_TK_GV.
- Bài/điểm/trò chơi/luyện tập của SBD …00 bị ẩn khỏi mọi thống kê trang GV (cờ `AN_GV` + `boGV(rows, cột MaHS)`); khảo sát của GV không lưu phiếu; quét vở không nhận …00. Hàm đọc dữ liệu mới cho trang GV phải lọc bằng `boGV`.

## 5e. Tính năng 24/11 → 09/12/2026
(Chi tiết từng việc: `git log` của repo. Dưới đây là chỗ cần biết khi sửa tiếp.)
- **Làm lại câu sai** (BAI LAM SoLanLam; Biết 14 · Hiểu 7 · khác 3, đổi ở Cài đặt) + **🔁 Thống kê làm lại**: đề giấy ở 📋 Kết quả; đề iPad/khảo bài ở nút trên thẻ đề (`theoDoiLL`, `veLL` dùng chung, `gv_ll_ct` trả kèm tên HS).
- **🎯 Nhiệm vụ luyện tập** (tab NV LUYEN, CAU HINH cột L hạn): mỗi câu sai làm đúng câu tương tự cùng YCCĐ (Biết 3 · Hiểu 2 · VD 1) rồi KT lại 5 câu; GV giao hạn + 📊 Theo dõi nhiệm vụ (`gv_nv_ct`). HS: `hs_nv_lay/nop/ktl/ktl_nop`, thẻ #nvBox ở XEM-LAI.
- **Luyện câu tương tự trong trò chơi** (tab LUYEN TUONG TU, TT_CAN=2).
- **Lớp gộp** (12AFTER, 12CLB): gõ 2 số cuối → `hsTheoDuoi` tìm bạn trùng đuôi, chọn tên (`j.chon`); kết quả gộp bài làm ở sổ lớp chính.
- **CAI-APP.html** + manifest-hs.json: cài app HS trên iPhone/Android/máy tính.
- **⚡ Khảo bài** (CAU HINH cột I Kieu = `KHAOBAI`, gv_dat truong `khaobai`): LAM-BAI từng câu có giờ riêng (tổng phút chia theo trọng số TN 1 · Đ/S 2 · TLN 2, ≥10 giây), không quay lại; `nopBai` gọi `ghiTxKhao` ghi 1 cột Điểm TX/đề/ngày (khóa Script Property `kb|ca|ngày`). Quy ước ra đề: `K-Khao-bai-5-phut.md` (dãy mã 7xx).
- **Nộp vở**: thêm trạng thái `D` Thiếu bài (X−, −0.3; VO_TT = /^[VTRKD]$/), ô "Lần này nộp bài gì?" trước khi quét = ghi chú cột (HS thấy ở Nội dung).
- **🖨 Trộn đề giấy trong app** (`gvTronDe`, action `gv_tronde`; xem trước `xem:true`): từ đề iPad trong kho → mã `<tiền tố>-2xx` liên tiếp từ số GV chọn (201–299; ca = mã đầu) hoặc trộn thêm từ đề giấy 1 mã. Trộn câu trong từng phần (nhóm ↳ đi liền), phương án A–D (trừ "cả A và B…" – `TRON_KHOA`), ý a–d tùy chọn; cột Goc, lời giải đổi chữ (`doiGtTN/doiGtDS`), kiến thức theo câu, hình trỏ về `hinh/<mã gốc>/` (`hinhGoc`); nạp qua `gvNapDe` (Kieu GIAY). **Tiêu đề in riêng từng bài**: kho tab `TIEU DE` (Ca|TieuDe), `gv_tieude`, `gv_degiay` trả `tieude`.
- **Thẻ đề giấy**: 🖨 In đề các mã · 🔑 Đáp án các mã · ✎ Tiêu đề in (hàm `mo('de'|'da')`, `htmlDeGiay`, `htmlDapAnGiay`).
- **Chấm phiếu (09/12)**: tô sai/thiếu mã đề mà đúng em → `ganKhongMa` lưu 0 điểm phần tô, ghi "Tô sai mã đề" (chế độ chấm ảnh không dừng hỏi). 📦 Bài quét trong máy: `ghepMS` ghép tờ mặt trước tô sai SBD với tờ chỉ có mặt sau; nút 📷 Chụp mặt sau từng tờ, ✎ Sửa SBD; lỗi "Khong co SBD" → `z.loiGui`, thôi tự gửi lại. Băng gửi nền (`gnBao`) có ✕ đóng (`GN.an`).

- **Lộ trình luyện tập HS yếu (11/12)** – nâng cấp 🎯 Nhiệm vụ: ① thẻ lý thuyết (kho tab `LY THUYET`: Khoi|KienThuc|LyThuyet|Sgk|Hoi|A–D|DapAn|GiaiThich; `docLyThuyet`, `gvNapLT`/`gv_nap_lt`, nạp qua 📥 Nạp đề tab LY THUYET; HS `hs_nv_lt`, dòng NV LUYEN Loai `LT`) → ② câu tương tự → ③ KT lại 5 câu từng câu có giờ (TN 30s, Đ/S–TLN 60s) ở XEM-LAI (nhà hoặc iPad). **👥 Chọn em phải làm**: gợi ý điểm < ngưỡng hoặc kiến thức đúng ≤ %, lưu theo sổ (Script Property `nvchon|<ca>`, `gv_nv_chon`; không có = mọi em có câu sai). 📊 Theo dõi: từng kiến thức trước → sau, quá hạn/nộp trễ, kiến thức thiếu thẻ. Quy ước soạn thẻ: `The-ly-thuyet.md`.

## 5f. Chia kênh (09/12)
- **Kênh phát triển app** (phiên có repo `Sau-rieng/LAM-BAI-KIEM-TRA`, và `TRO--CHOI-IPAD` khi sửa trò chơi): sửa lỗi, tính năng mới, máy chủ. Mở chat mới bằng file này; Claude tự đọc code trong repo nên không mất gì khi sang chat mới.
- **Kênh nội dung** (không sửa code): ra đề/khảo bài/trộn đề (K1, K-Khao-bai-5-phut, Mau-dinh-dang-de, Danh-muc-kien-thuc), bộ câu trò chơi (K1-Bo-cau), mô phỏng (K3–K4), hồ sơ/báo cáo thi (K8, slide), Điểm TX (Kenh-Diem-TX). Các kênh này tải kèm file này để biết app làm được gì; cần sửa app thì chuyển sang kênh phát triển.
- Mở rộng cho cả tổ: xem `Mo-rong-cho-to.md` (chưa chọn hướng).

## 6. Việc còn treo / nhắc GV
- (09/12) Dán SoTheoDoi.gs bản mới (khảo bài, nhiệm vụ luyện tập, thống kê làm lại iPad, nộp vở thiếu bài, trộn đề, tiêu đề in) vào tất cả sổ.
- Slide báo cáo: số khảo sát trên slide (104 phiếu) chưa khớp ảnh mới (107); chờ GV gửi Excel.
- Kho DEMO chưa có trò khung Đại dương/Vũ trụ (GV thêm bằng ➕ Thêm trò khung).
- Dán SoTheoDoi.gs mới vào tất cả sổ (nhiều thay đổi từ 17–19/11 chưa chắc đã triển khai).
- Đổi tên file sổ 12CLB thành `SO THEO DOI 12CLB` nếu chưa triển khai bản mới.
- Tải các md đã cập nhật lên kênh (Kenh-Diem-TX.md, K1-Ra-de.md, K1-Tron-de-giay.md, Quy-uoc-chung.md).
- Tạo dữ liệu mẫu DEMO cho M1–M5; kiểm tra GeminiKey có trong tab MA.
- Mở đợt khảo sát đầu tiên (Hồ sơ HS → 📋 Khảo sát).
