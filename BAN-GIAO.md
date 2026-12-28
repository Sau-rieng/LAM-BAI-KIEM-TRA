# BÀN GIAO – hệ thống "Khám phá Hóa học" (cập nhật 28/12/2026)

Dùng file này khi mở **một cuộc trò chuyện mới để sửa code**: tải file lên (hoặc cho Claude đọc trong repo), rồi nói yêu cầu.
Mã thật (mã GV, GitHub token, khóa AI) **không ghi ở đây**; chúng chỉ nằm trong tab `MA` của file KHO DE trên Drive giáo viên.

---

## 1. Cách làm việc với giáo viên (bắt buộc)

- **Ngôn ngữ:** trả lời tiếng Việt, ngắn gọn, xưng "thầy/cô". Hướng dẫn từng bước cho người mới.
- **Tính năng mới:** **nêu các hướng làm (AskUserQuestion) để giáo viên chọn trước**, rồi mới làm.
- **Quy ước nội dung:**
  - In đen trắng: hình dùng ký hiệu, gạch chéo, nét đứt, không dùng màu.
  - Số thập phân dùng **dấu chấm** (7.8).
- **Câu hỏi:**
  - Mỗi câu gắn Kiến thức (YCCĐ) + Mức độ (Biết/Hiểu/Vận dụng) + lời giải chi tiết.
  - Phần III (trả lời ngắn): đáp án ≤ 4 ký tự (tính cả dấu - và dấu .); đề ghi rõ cách làm tròn.
  - Chỉ đề 45 phút có tự luận.
- **Đề giấy:** mỗi mã đề cố gắng vừa 1 tờ A4 ngang in 2 mặt (4 trang nhỏ).
  - Đề KHTN trộn xen kẽ Lý/Hóa/Sinh.
  - Mỗi mã đề giao 1 file Word + 1 PDF.
- **Khảo bài điền khuyết:** chữ 9; không để mặt giấy trống.
  - Hai bài riêng ghép 1 tờ (mỗi bài 1 mặt). Ôn tập chương soạn đủ 2 mặt.
  - Thiếu chỗ thì bỏ phần luyện tập, không bỏ nội dung khảo bài.
- **Kiểm tra giao diện:** ở cỡ **điện thoại (400px)** và **máy tính (1300px)**. Học sinh dùng điện thoại/máy tính ở nhà; iPad chỉ dùng thi ở trường.
- **Gemini:** khi việc hợp với Gemini, viết sẵn yêu cầu để giáo viên dán, rồi kiểm tra lại kết quả giáo viên dán về.
  - Không bao giờ dán vào Gemini: tên/SBD/điểm/email/mật khẩu học sinh, mã GV, GitHub token, khóa AI, nội dung KHO DE và NGAN HANG.

## 2. Bảo mật (không được vi phạm)

- **Repo công khai:**
  - Không đưa lên GitHub: điểm, thông tin học sinh, đáp án đề chính thức, ảnh quét bài, file email học sinh, file xls vnEdu, Excel điểm.
  - Mọi thứ đưa lên GitHub phải có bản gốc trên Drive (luồng một chiều Drive → GitHub).
- **GitHub token:** chỉ ở tab `MA` của KHO DE. Không đọc/chép file KHO DE, không in lại khóa AI. Không hỏi mã thật của giáo viên.
- **DEMO:** bản DEMO (`?demo`, mã 4444) không chứa đề thật. Ban giám khảo chỉ dùng DEMO.
- **AI:** gọi AI không gửi tên học sinh.
- **Tin nhắn:** Gmail đã tắt gửi tin, chỉ nhắn trong app; email đặt lại mật khẩu vẫn giữ.
- **Hạn chế của Claude:** không ghi được vào Google Sheet/Drive của giáo viên. Mọi thay đổi sổ là do giáo viên dán code.

## 3. Repo và cách đẩy code

| Repo | Trang | Cách đẩy |
| --- | --- | --- |
| `Sau-rieng/LAM-BAI-KIEM-TRA` | https://sau-rieng.github.io/LAM-BAI-KIEM-TRA/ | Đẩy thẳng `main`: `git fetch -q origin main && git rebase -q FETCH_HEAD && git push -q origin HEAD:main` |
| `Sau-rieng/TRO--CHOI-IPAD` | https://sau-rieng.github.io/TRO--CHOI-IPAD/ | Nhánh → PR → squash-merge |

Commit kết thúc bằng 2 dòng ghi công (Co-Authored-By / Claude-Session) theo hướng dẫn của phiên.

**Sau khi sửa, nhắc giáo viên:**
- **Chỉ sửa HTML/JS:** không cần dán sổ, chỉ cần **Ctrl+F5**. Trên iPhone: tắt hẳn app rồi mở lại.
- **Có sửa `apps-script/SoTheoDoi.gs`:**
  1. Dán vào **một sổ trước: 10E01**. Đây là sổ app gọi cho kho đề, nạp đề, khảo bài, ngân hàng.
  2. Triển khai → Quản lý → ✎ → **Phiên bản mới**, rồi Ctrl+F5 và thử.
  3. Chạy ổn mới dán vào mọi sổ: **10E01, 12G01, 12G02, 12CLB, 12AFTER, 9D01, 9D03, DEMO**.

## 4. Bản đồ mã nguồn

### Trang (GitHub Pages)

| File | Vai trò |
| --- | --- |
| `GIAO-VIEN.html` (~11.7k dòng) | Trang giáo viên (xem mục 5) |
| `XEM-LAI.html` | **Tài khoản học sinh** (SBD + mật khẩu): xem lại bài, khảo bài, tài nguyên, bảng điểm, điểm TX, kiến thức, luyện lại, hỏi thầy/cô, in |
| `LAM-BAI.html` | Học sinh làm bài trên iPad/máy (phòng chờ, bắt đầu cùng lúc, khóa màn hình) |
| `index.html`, `CAI-APP.html` | Trang vào, cài app (manifest-gv.json / manifest-hs.json) |
| `DUNG-THU.html`, `GIAM-KHAO.html` | Dùng thử cho Ban giám khảo (lớp DEMO) |
| `PHONG-THI-NGHIEM.html`, `PTN-H12-*.html`, `ptn-chuong.js` | Phòng thí nghiệm ảo Hóa 12 theo chương |
| `tai-nguyen/` | Mô phỏng HTML + `danh-muc.js` + ảnh bìa |
| `hinh/app/` | `logo.svg` (viên gạch ôm điện thoại), `icon-*.png`, `sau-rieng.jpg` (ảnh chìm sau lời chào GV / tên HS) |
| `hinh/<mã đề>/`, `hinh/NH-<khối>/` | Hình của đề / của ngân hàng câu hỏi (tải qua gv_hinh) |
| `cau-hinh-lop.js` | Danh sách lớp + link /exec từng sổ; `?demo` → lớp DEMO |

### Thư viện JS dùng chung

| File | Biến | Việc |
| --- | --- | --- |
| `doc-excel.js` | `docExcel`, `docExcelTatCa` | Đọc .xls/.xlsx (mọi tab) |
| `phieu-omr.js` / `quet-omr.js` | | In / quét phiếu trắc nghiệm có QR bằng camera |
| `tach-tnmaker.js` | `TM` | Đọc PDF bài chấm TNMaker, tách điểm Lý/Hóa/Sinh (KHTN 8, 9), đọc SBD từ ô tô |
| `khao-bai.js` | `KB` | Khảo bài điền khuyết: soạn, `chiaMat` (1 mặt bài riêng / 2 mặt chương, bỏ luyện tập để giữ chữ 9), `LA_MAT` |
| `muc-tieu.js` | `MT` | Bảng mục tiêu điểm (chỉ tiêu ĐTB), `MT.mot` |
| `ra-de.js` | `RD` | Ngân hàng câu hỏi + ra đề tự động: docFile, KHUNG 7/15/45, boc, doi, tron, goi, inDe, inDapAn |
| `sua-bai.js`, `danh-dau.js`, `khao-sat.js`, `tra-loi-tin.js` | | Chấm tay/sửa điểm, đánh dấu, khảo sát, gợi ý trả lời tin |

### Máy chủ: `apps-script/SoTheoDoi.gs` (~7.2k dòng)

- **Cấu trúc:** mỗi lớp 1 Google Sheet "SO THEO DOI <lớp>" chứa đúng script này, triển khai Web app. Dòng `KHO_DE_ID` trỏ file KHO DE (sổ DEMO trỏ kho DEMO riêng).
- **KHO DE:**
  - Tab `CAU HINH` (MaDot | Ten | Phut | TrangThai | XemLai | Lop | Kieu | Ca/ThangDS…).
  - Tab `MA`.
  - Tab `KIEN THUC` (cột 7 PhanMon), `GIAI THICH`, `TU LUAN`, `RUBRIC`, `TRO CHOI`, `BO CAU`.
  - Mỗi đề một tab.
- **NGAN HANG CAU HOI** (từ 27/12): file Drive riêng cùng thư mục KHO DE.
  - Tự tạo khi gọi lần đầu; id lưu ở ScriptProperties `NH_ID`.
  - Mỗi khối một tab (H10, H12, KHTN9…), cộng tab `DA DUNG`.
- **Sổ lớp:** DANHSACH, BAI LAM, PHONG CHO, XEM LAI, BANG DIEM, TIN NHAN, HOAT DONG, TRO CHOI NHOM, SO DO, KHAO BAI, TX…
- **Thêm hành động GV:** thêm `case 'gv_x':` vào danh sách case **và** dòng `if (d.action === 'gv_x') return json(gvX(d));`. Hành động HS: thêm vào switch + danh sách cho phép.
- **Lưu ý:** tham số `d.ma` là **mã đăng nhập GV**, đừng dùng `ma` cho dữ liệu khác. MEMO có thể null.
- **Hành động GV hiện có:**
  - Đề/kho: gv_dot, gv_dat, gv_napde, gv_degiay, gv_dechuan, gv_tronde, gv_matrande, gv_xemde, gv_hinhde, gv_hinh, gv_suadapan, gv_chamlai
  - Ngân hàng: gv_nh_nap / ds / dung / an
  - Giấy: gv_giay_*
  - Tự luận: gv_tl_*, gv_rubric*
  - Khảo bài: gv_kb
  - Điểm: gv_tx*, gv_bangdiem, gv_vnedu, gv_sua_diem, gv_thi (điểm thi giữa/cuối HK 4 môn: tab `DIEM THI HK` trong sổ lớp; HS xem ở Bảng điểm)
  - Hồ sơ: gv_hoso, gv_kienthuc, gv_nhanxet*, gv_solieu
  - Trò chơi: gv_trochoi, gv_tc*, gv_bocau_*
  - Tài nguyên: gv_tn_*, gv_tainguyen, gv_ptn
  - Tin nhắn: gv_tin*
  - Luyện tập: gv_luyen*, gv_xb_luyen
  - Vở/nhiệm vụ: gv_vo_*, gv_nv_*
  - Lớp: gv_sodo*, gv_vipham, gv_ds_lop, gv_capmk, gv_lamlai_lop
  - Mã: gv_ma, gv_madat, gv_baomat*
  - Khảo sát: gv_ks_*
  - AI: gv_ainx, gv_nx_diem (cột ✨ Nhận xét trong Sổ vnEdu, không gửi tên), gv_aide, gv_ks_ai, gv_tl_ai, gv_tx_ai, gv_rubric_ai, gv_luyen_ai
- **Hành động HS:** batdau, nop, vaobai, xemlai, chobai, mokhoa, kiemthu, hs_bai, hs_kienthuc, hs_kb_nop, hs_luyen*, hs_nv_*, hs_datmk, hs_quenmk, tn_*, tc_*.

## 5. Trang giáo viên – các khu chính

- **Khung:** thanh bên trái (≥900px) / nút ☰ menu trượt (điện thoại). Mục: Trang chủ · Kiểm tra · Trò chơi · Tài nguyên · Hồ sơ HS · Cài đặt; cuối thanh là Tin nhắn học sinh · Mã QR · Thoát.
- **Trang chủ:** chỉ còn thẻ "Xem như học sinh", rồi các ô nhóm Kiểm tra / Trò chơi… (mỗi ô một màu, mảng `MAU_O`). Đã bỏ 3 thẻ Mã QR / Đề đang mở / Trò chơi đang mở (CSS `#oQR,#homeMo,#homeTroThe{display:none}`).
- **Kiểm tra:** 3 mục tab:
  - 🖨 **Kiểm tra giấy:** đề giấy 2xx, quét phiếu, 🧮 Tách điểm KHTN (khối 8, 9).
  - 💻 **Kiểm tra trên máy:** 45′ / 15′ / 7′; phòng chờ, theo dõi, phân tích đề, sửa đáp án và chấm lại.
  - 📝 **Khảo bài** (cặp bài, `boIn`).
  - Nút 📥 Nạp đề, 🗃 **Ngân hàng & Ra đề** (`scrNH`), 🖨 Bộ in giấy.
- **Ngân hàng & Ra đề** (`scrNH`):
  - Tab Ra đề: chọn khối/bài/thời gian/giấy-máy/số mã → Bốc đề → ↻ Đổi câu → Chốt.
  - Chốt gọi gv_napde, rồi gv_nh_dung, rồi mở cửa sổ in A4.
  - Tab Kho: thống kê bài × loại × mức, tìm, ẩn câu.
  - Tab Nạp: file NH-…xlsx + hình → gv_hinh → gv_nh_nap.
  - Mã đề: `<Khối>-B<bài>-P<phút>-1xx` (máy) / `-2xx` (giấy, cùng ca).
- **Hồ sơ HS:** bảng điểm, kiến thức yếu, sơ đồ lớp, 🎯 Mục tiêu điểm (chỉ GV xem, không ghi đè điểm thật, không xuất ra vnEdu), số liệu tổng hợp.

## 6. Tài khoản học sinh (`XEM-LAI.html`)

- **Khung:** sidebar (máy tính) / ☰ (điện thoại), dựng bởi `veThanh()` từ các nút `#scrHome .thuMuc`. Trang chủ: ô màu, emoji. Lịch sử quay lại: `quayLai()`.
- **In (`moIn`):**
  - Trên **iPhone/iPad** không tự gọi `print()` vì Safari chặn; trang hiện nút 🖨 In ngay.
  - Khảo bài ngang được **xoay 90° vào A4 dọc** (`.kbXoay`) vì Safari bỏ qua khổ ngang.
  - Có hướng dẫn riêng cho trình duyệt trong Zalo/FB.
- **Khảo bài:** danh sách tờ (cặp 2 bài hoặc chương); bấm tên để mở chi tiết; nút In 1 tờ 2 mặt / In 1 mặt.

## 7. Công cụ

`tools/tron-de-giay/tron.py`: trộn đề giấy từ file Word/Excel kênh giao. Giữ cột PhanMon/Nhom; dùng `--ma-dau 229`.

## 8. Kiểm thử (phiên mới tự dựng lại)

- **Cú pháp:**
  - `node -e "new (require('vm').Script)(require('fs').readFileSync('apps-script/SoTheoDoi.gs','utf8'))"`
  - Hàm trùng tên: `grep -o "^function [A-Za-z0-9_]*" apps-script/SoTheoDoi.gs | sort | uniq -d`
  - Script trong HTML: trích các `<script>` ra `/tmp/z.js` rồi `node --check`.
- **Playwright** (Chromium có sẵn):
  - Mở `file:///…/GIAO-VIEN.html`, `page.route('**/*')`: chặn mọi URL `script.google` và trả JSON giả theo `action`. Ví dụ: gv_dot → `{ok:true,dot:[]}`.
  - Đăng nhập: `#ma` = 1234 rồi bấm `#btnVao`.
  - Trang HS cần server tĩnh: `python3 -m http.server 8765` trong thư mục repo.
  - Giả lập iPhone bằng userAgent iPhone. Chụp ở 400 và 1300px.
- **pdf.js:** cdnjs bị chặn trong sandbox. Cài `pdfjs-dist@3.11.174` và route URL cdnjs về bản cài.
- **Dữ liệu:** đề thật, điểm, file học sinh **không có trong repo**; tự tạo dữ liệu giả để thử.

## 9. Tài liệu kênh (`tai-lieu-kenh/`)

| File | Dùng cho kênh |
| --- | --- |
| `Quy-uoc-chung.md`, `Danh-muc-kien-thuc.md`, `Mau-dinh-dang-de.md` | Mọi kênh soạn đề |
| `K1-Ra-de.md`, `K1-Tron-de-giay.md`, `Kenh-Tron-de.md` | K1 – ra đề, trộn đề giấy |
| `K-Ngan-hang-cau-hoi.md` + `MAU-NGAN-HANG.xlsx` | Mọi kênh tài liệu: chuẩn hóa vào ngân hàng câu hỏi |
| `K-Khao-bai-dien-khuyet.md`, `K-Khao-bai-5-phut.md` | TAI LIEU KHAO BAI |
| `K-Cham-KHTN-phan-mon.md` | Tách điểm KHTN 8, 9 |
| `K1-Bo-cau-tro-choi.md` + `MAU-BO-CAU-TRO-CHOI.xlsx`, `K3-K4-Mo-phong-tro-choi.md` | Trò chơi, mô phỏng |
| `K2-He-thong-kiem-tra-iPad.md`, `K7-…`, `K8-…`, `Kenh-Diem-TX.md` | Hệ thống, phân hóa, hồ sơ, điểm TX |
| `Mau-yeu-cau-sua-code.md` | **Mọi kênh**: cách gói yêu cầu sửa app gửi sang cuộc trò chuyện sửa code |

## 10. Việc còn treo

- **Giáo viên cần làm:**
  - Dán SoTheoDoi.gs mới có 🎓 Điểm thi HK (10E01 thử trước, rồi 12G01 và các sổ còn lại).
  - Dán SoTheoDoi.gs mới (ngân hàng câu hỏi, khảo bài cặp/boIn, PhanMon) vào 10E01 trước, rồi các sổ còn lại.
  - Mở Bài 15/16 trên trang GV một lần để tính boIn.
- **Đã đề xuất, chưa làm:**
  - Chụp/chấm cả 2 mặt khảo bài.
  - Tải PDF thay cho in nếu Chrome xem trước chậm.
  - Đổi "Hóa 9" thành "KHTN 9".
  - Hàng điểm ngang trong tài khoản HS.
  - Đổi mã đề ngân hàng về dạng `H12-B15-201` nếu giáo viên muốn.
- **Chưa thử thật** (mới thử bằng mock): ngân hàng câu hỏi trên Drive thật; in trên iPhone thật; tách điểm TNMaker với dữ liệu ngoài 3 phòng đã thử.
