# Bàn giao: hệ thống "Khám phá Hóa học" (cập nhật 27/10/2026)

Tài liệu này để mở một cuộc trò chuyện mới với Claude và làm tiếp đúng chỗ đã dừng.
Không ghi mã thật ở đây: mã thật chỉ nằm trong tab MA của file KHODEHOA (Drive của giáo viên).

## 1. Giáo viên và cách làm việc

- Giáo viên Hóa (bộ Kết nối tri thức). Các lớp: 10E01, 12G01, 12G02, 9D01, 9D03. Sổ điểm trường: vnEdu.
- In đen trắng. Số thập phân dùng **dấu chấm** (7.8).
- Khi giáo viên đề xuất tính năng: **nêu các hướng làm để giáo viên chọn trước, rồi mới làm**.
- Mỗi câu hỏi soạn ra phải gắn **Kiến thức (yêu cầu cần đạt)** và **Mức độ (Biết/Hiểu/Vận dụng)**, và có **lời giải chi tiết** (giải thích từng phương án; xem K1).
- Viết hướng dẫn từng bước, dễ hiểu, xưng "thầy/cô".

## 2. Kho mã nguồn (GitHub, người dùng Sau-rieng)

| Repo | Trang | Nội dung |
| --- | --- | --- |
| `Sau-rieng/LAM-BAI-KIEM-TRA` | https://sau-rieng.github.io/LAM-BAI-KIEM-TRA/ | Ứng dụng chính |
| `Sau-rieng/TRO--CHOI-IPAD` | https://sau-rieng.github.io/TRO--CHOI-IPAD/ | 11 trò chơi luyện tập |

Đẩy code: `git fetch origin main && git rebase FETCH_HEAD && git push origin HEAD:main`.
Commit kết thúc bằng 2 dòng ghi công (Co-Authored-By / Claude-Session) theo hướng dẫn của phiên.

### Các trang trong LAM-BAI-KIEM-TRA

- `GIAO-VIEN.html`: trang giáo viên. Đăng nhập bằng MaQuanLy. Thanh trên: Trang chủ · Kiểm tra · Trò chơi · Tài nguyên · Hồ sơ HS · Cài đặt, chuông tin nhắn (số đỏ), Mã QR.
  - Sơ đồ lớp (tab SO DO sổ lớp): xếp chỗ, in; ca thi nhiều mã đề (cột H CaThi trong CAU HINH, cấp mã theo chỗ, gv_dat truong 'ca'); thu bài vi phạm (gv_vipham, iPad hỏi `kiemthu`, cột M GhiChu BAI LAM, tab VI PHAM). gv_theodoi gộp cả ca (o.made).
  - Đề kiểm tra: mỗi nhóm 7/15/45 phút chia mục ✓ Đã thi / ○ Chưa thi (bấm để mở). Trong đề: 📄 Xem đề (PDF) – gv_xemde trả PDF có đáp án + lời giải, báo hình không mở được VÀ câu nhắc “Hình 2/sơ đồ…” mà cột Hinh trống (nhacHinh); 🖼 Hình của đề – gv_hinhde (liệt kê câu + file trong hinh/<mã>/), gv_hinh (đẩy file lên GitHub bằng GithubToken), gv_ganhinh (ghi URL vào cột H Hinh của từng câu; một hình gắn nhiều câu). Nạp đề: kiemHinhNap/veHinhNap CHẶN nút nạp khi có câu nhắc hình (RE_NHAC) mà chưa gắn hình hoặc hình không mở được; gắn hình ngay trên thẻ đề (chọn file có sẵn qua gv_hinhde chiDs, tải lên qua gv_hinh) hoặc chọn “Câu này không cần hình” (ghi '-' vào cột Hinh; docDe hiểu '-' = khongHinh). Nút 🔎 Rà hình tất cả đề chưa thi (gv_rahinh, fetchAll kiểm URL) ở màn Các đề. Khi soạn đề: câu nào nhắc hình thì cột Hinh của CHÍNH câu đó phải có URL (câu 9, 10 cùng dùng Hình 2 thì cả hai đều ghi).
  - Hồ sơ HS → 🧭 Kiến thức: chọn Tổng quát hoặc từng đợt, mức điểm (≤3.5…≥9), bảng HS × đợt (yếu nhất trước, bấm tên trải ngang từng đợt); 🪑 Sơ đồ lớp cũng mở từ Hồ sơ; khi sắp xếp, bấm ô xổ danh sách lớp chọn nhanh.
  - Kiểm tra: 📥 Nạp đề mới (chọn file KHO-DE-<mã đợt>.xlsx, xem trước rồi ghi vào kho), phòng chờ → bắt đầu → đóng đề, màn hình chiếu có QR riêng của đề, theo dõi nộp bài, phân tích câu sai, 🧭 đánh giá theo kiến thức (ngưỡng yếu 65%, AI nhận xét), xuất Excel, dán điểm vnEdu, sửa tên/thời gian/lớp của đề.
  - Trò chơi: mở/đóng, thời gian, lớp được chơi, QR, kết quả theo lớp/ngày, Excel.
  - Tài nguyên: lượt xem từng mô phỏng theo lớp, ai đã xem; tab khối ngang.
  - Tin nhắn: mỗi học sinh một cuộc trò chuyện, xem nội dung câu em hỏi, ✨ Gợi ý AI rồi giáo viên sửa và gửi.
  - Cài đặt: đổi MaGV, MaMoKhoa, MaLamLai, MaQuanLy, MaTroChoi, MaMoKhoaTroChoi (bản DEMO chỉ xem).
  - Kiểm tra → 🧮 Tách điểm Lý/Hóa/Sinh (scrTM, `tach-tnmaker.js`): đọc PDF "Bai cham_TN…" TNMaker đã chấm, chia điểm TN theo phân môn (cột PhanMon kho / ChuDe), sửa từng câu, Excel. Xem `tai-lieu-kenh/K-Cham-KHTN-phan-mon.md`. pdf.js tải từ cdnjs khi dùng.
- `LAM-BAI.html`: học sinh làm bài (chọn lớp + 2 số cuối SBD + mã giáo viên; QR riêng của đề tự điền).
- `XEM-LAI.html`: **Tài khoản học sinh** (SBD + mã xem bài) với 3 ô: Xem lại bài (mỗi câu có nút 💡 Giải thích nếu có lời giải và 💬 Hỏi thầy/cô câu này) · Tài nguyên (mô phỏng tải tạm vào khung, không lưu) · Hỏi thầy/cô (số đỏ khi có trả lời).
- `index.html`, `DUNG-THU.html` (trang cho Ban giám khảo, lớp DEMO), `GIAM-KHAO.html` (hướng dẫn Ban giám khảo: giao diện giống trang Dùng thử, 9 bước gồm Tài nguyên 3D và Hỏi thầy/cô; bản in A4 đen trắng 2 trang).
- `cau-hinh-lop.js`: danh sách lớp + link /exec của từng sổ; `?demo` chuyển sang lớp DEMO.
- `tai-nguyen/danh-muc.js` + `tai-nguyen/*.html` + `tai-nguyen/anh/*`: 10 mô phỏng (Hóa 10 Bài 12 ×5; Hóa 12 Bài 6, 15 ×3, 21). Thêm mục mới: đặt file vào `tai-nguyen/`, ảnh bìa 16:10 vào `tai-nguyen/anh/`, thêm 1 dòng vào `danh-muc.js` (ma, ten, khoi, bai, loai, kienthuc, mota, file, anh). Danh mục tải kèm `?v=thời gian` nên không bị bản cũ. **Từ 29/10** giáo viên tự tải tài nguyên lên ở trang giáo viên → Tài nguyên → 📥 Tải tài nguyên lên: sổ theo dõi đẩy lên GitHub bằng dòng `GithubToken` trong tab MA (gv_tn_nap, gv_tn_dat, gv_tn_xoa) vào `tai-nguyen/tai-len/<ma>.html`, `tai-nguyen/anh/<ma>.jpg` và danh sách `tai-nguyen/tai-len.js` (**máy chủ tự ghi, không sửa tay**; mọi trang nạp sau danh-muc.js, nhãn "Tải lên"). Repo nhận commit từ máy chủ nên luôn `git fetch` + rebase trước khi đẩy.
- `hinh/giao-dien/`: `nen-hoa.svg` (nền nét vẽ), `banner-ptn.svg` (banner phòng thí nghiệm), `bieu-tuong.js` (biểu tượng `window.BT`). Giao diện: nền xanh nhạt, ô/tab xanh nhạt nổi, chữ Be Vietnam Pro, màu ink #172033, hồng #b8235a, xanh #1f5fbf.
- `doc-excel.js`: đọc .xls/.xlsx (dán điểm vnEdu); `docExcelTatCa` đọc mọi tab .xlsx (Nạp đề). Excel xuất ra do trang tự tạo (không dùng thư viện ngoài).

### Máy chủ: `apps-script/SoTheoDoi.gs`

Mỗi lớp có 1 Google Sheet "SO THEO DOI <lớp>" (và "SO THEO DOI DEMO") chứa script này, triển khai dạng Web app.
Dòng 10 `KHO_DE_ID`: bản trên GitHub đã điền sẵn ID KHODEHOA thật (5 sổ lớp dán là dùng được); **sổ DEMO phải sửa dòng 10 thành ID kho DEMO** (bản sao riêng). **Mỗi lần sửa**: dán vào cả 5 sổ + DEMO → Triển khai → Quản lý → ✎ → Phiên bản mới.
Phần AI (hàm `goiAI`, menu 🤖 Phân tích AI, khóa GeminiKey trong tab MA) **đã gộp vào `SoTheoDoi.gs`**: mỗi sổ chỉ một tệp mã; sổ còn tệp `PhanTichAI` cũ thì xóa (quên xóa vẫn chạy vì hằng số AI đã đổi tên có hậu tố _AI).

- KHODEHOA: tab `CAU HINH` (MaDot | TenBai | ThoiGian_phut | TrangThai MO/CHO/DONG | ChoXemLai | Lop | BatDauLuc), `MA`, `KIEN THUC` (MaDot | Cau | KienThuc | MucDo), `GIAI THICH` (MaDot | Cau | GiaiThich – nút 💡 Giải thích ở trang xem lại), `TRO CHOI` (tự tạo), mỗi đề một tab.
- Sổ lớp: `DANHSACH` (MAHS, HO TEN, GHI CHU, MAXEM), `BAI LAM`, `BAT DAU`, `PHONG CHO`, `XEM LAI`, `VANG THI`, `HOAT DONG` (trò cá nhân), `TRO CHOI NHOM`, `NHOM`, `XEM TAI NGUYEN`, `TIN NHAN`, `BANG DIEM`.
- Hành động học sinh: batdau, nop, mokhoa, chobai, vaobai, xemlai (trả kèm tinMoi), daxem, xemtn, tn_gui, tn_xem, tc_vao, tc_mokhoa, loai=hoatdong / loai=nhom.
- Hành động giáo viên (cần MaQuanLy): gv_dot, gv_dat (trangthai/xemlai/ten/phut/lop), gv_theodoi, gv_hoso, gv_bangdiem, gv_vang, gv_dathi, gv_cau, gv_nhom, gv_kienthuc, gv_ainx, gv_trochoi, gv_tcdat, gv_tckq, gv_ma, gv_madat, gv_tainguyen, gv_tin, gv_tin_hs, gv_tin_gui, gv_tin_goiy, gv_napde, gv_sodo, gv_sodo_luu, gv_vipham (HS: kiemthu).

### Trò chơi (TRO--CHOI-IPAD)

- 11 trò nối hệ thống chung qua `noi-so-theo-doi.js`: SHEET_URL được thay bằng địa chỉ ảo, đăng nhập/mở khóa kiểm tra ở sổ lớp (tab TRO CHOI + mã trò chơi), kết quả vào HOAT DONG / TRO CHOI NHOM. Sổ chưa cập nhật thì tự dùng Sheet riêng cũ.
- Trò mới: thêm vào `TC_TRO` (noi-so-theo-doi.js) và `TC_MAC_DINH` (SoTheoDoi.gs).
- **Bảng đua trực tiếp** (trang Kết quả trò chơi, trò nhóm): mỗi trò nhóm gọi `TC.tienDo(buildReport())` lúc bắt đầu và sau mỗi câu → `tc_tiendo` lưu điểm hiện tại từng nhóm trong cache sổ lớp (6 giờ); trang giáo viên hỏi `gv_tctd` 3 giây/lần, `gv_tckq` 12 giây/lần, vẽ mỗi lớp một biểu đồ cột (lượt gần nhất hôm nay hoặc TB hôm nay), cột cập nhật tại chỗ nên mọc dần. `gv_tckq` trả thêm điểm và mã lượt của trò nhóm.
- **Chờ xuất phát** (6 trò đua xe F1, danh sách `XP_TRO` trong GIAO-VIEN.html): tab TRO CHOI có TrangThai MO/CHO/DONG và cột XuatPhatLuc. CHO: học sinh đăng nhập xong dừng ở vạch (`xuat-phat.js` trong TRO--CHOI-IPAD), hỏi `tc_tt` 2,5–4 giây/lần (cache 2 giây). Trang giáo viên hiện danh sách nhóm/học sinh đang ở vạch (`gv_tcvach`, mỗi sổ lớp giữ danh sách máy của lớp mình trong cache, máy im 15 giây thì bỏ). Giáo viên bấm Xuất phát → XuatPhatLuc = lúc bấm + 12 giây; mọi máy tính lệch đồng hồ theo `bayGio`, đếm 5 đèn đỏ, chạy cùng lúc, kết thúc ở XuatPhatLuc + ThoiGian_phut. Vào muộn: vẫn vào, cùng giờ kết thúc. Hết giờ hoặc bấm Lượt đua mới: chờ lệnh mới. MO: chơi tự do như cũ.

### Bản dùng thử (DEMO) – mã công khai cho Ban giám khảo

Lớp DEMO, SBD 26999901–10 · mã làm bài 1111 · mã mở khóa thoát màn hình 2222 · mã làm lại bài 3333 · mã đăng nhập (trang giáo viên) 4444 · mã xem bài 11+SBD · trò chơi 1111/2222.
Tên hiển thị các mã (từ 28/10): Mã làm bài (MaGV) · Mã mở khóa thoát màn hình (MaMoKhoa) · Mã làm lại bài (MaLamLai) · Mã đăng nhập (MaQuanLy); tên dòng tab MA giữ nguyên.
Thẻ "Dùng thử" trên trang giáo viên mở `GIAO-VIEN.html?demo` (tự đăng nhập 4444); `DUNG-THU.html` là trang dẫn đường cho Ban giám khảo (link/QR riêng).

## 3. Các Project (kênh) trên Claude

8 Project theo "Cách 1": K1 – RA DE CO HINH ANH (ra đề, trộn đề app QM) · TAI LIEU KHAO BAI · K2-KIEM TRA IPAD (hệ thống + nhận xét K8 + hồ sơ dự thi) · BT VÀ ÔN TAP (K7 phiếu củng cố, HSG) · MO PHONG 3D (K3–K4) · TAI LIEU HOA 9 / 10 / 12.
Tài liệu kênh nằm trong thư mục `tai-lieu-kenh/` của repo này (bản mới nhất). Mô phỏng làm ở MO PHONG 3D → tải HTML về → giáo viên tự tải lên ở trang giáo viên → Tài nguyên (hoặc gửi vào phiên có quyền sửa repo và nói "chuyển" để đưa vào GitHub).

## 4. Việc giáo viên còn phải làm

1. Dán `apps-script/SoTheoDoi.gs` bản mới nhất vào 5 sổ + DEMO và triển khai phiên bản mới (cần cho: trò chơi quản lý chung, tài nguyên, tin nhắn, **nút Nạp đề mới**).
2. Trang giáo viên → Cài đặt: đặt **Mã vào chơi** và **Mã mở khóa trò chơi** riêng.
3. Thêm dòng `GithubToken` vào tab MA của KHODEHOA (hướng dẫn tạo mã có trong khung Tải tài nguyên lên) để dùng nút tải tài nguyên.
4. Mỗi sổ sau khi dán bản mới: tải lại Sheet → 🤖 Phân tích AI → Kiểm tra kết nối AI để cấp quyền (cả sổ DEMO nếu muốn Ban giám khảo thử Gợi ý AI). KHO DE DEMO cần dòng GeminiKey riêng ở tab MA.
4. Mở thử trên iPad 9 mô phỏng 3D (dùng three.js từ CDN) vì phiên trước không chạy được hình 3D để kiểm tra.

## 5. Việc có thể làm tiếp (giáo viên chưa chọn)

- Thêm mục "Toán 6" vào Tài nguyên cho mô phỏng hai ca nô (bài 3.13); bổ sung kiến thức Hóa 10 Bài 12, Hóa 12 Bài 6/15/21 vào Danh mục kiến thức.
- Kênh K5 (gộp vào K1), mẫu K6, K9 chưa làm.

## 6. Kiểm thử

Phiên trước kiểm thử bằng máy chủ giả lập Node (chạy `SoTheoDoi.gs` với SpreadsheetApp giả) và Playwright (Chromium có sẵn). Dữ liệu đề thật **không** đưa lên repo; phiên mới tự dựng lại máy chủ giả với đề mẫu.

### Tài khoản HS → 🧭 Kiến thức cần ôn (05/11)
- XEM-LAI.html: ô thứ 4 trên trang tài khoản (#moKT → #scrKT). Chip Tổng hợp + từng đợt (nhãn = ngày thi, ca nhiều mã gộp 1 đợt). Kiến thức < 65% (đỏ, tăng dần) kèm “Câu em làm sai” – bấm được nếu đợt đó GV đã mở xem lại (moCau → mở bài, nháy đúng câu), viền đứt nếu chưa mở; “Đã vững” liệt kê bên dưới.
- Server: action hs_kienthuc (hsKienThuc) – xác thực SBD + mã xem, mọi đợt em đã nộp (không cần xem lại, không trả đáp án), gom theo c.ca, chỉ tính câu có nhãn trong tab KIEN THUC.
- Hồ sơ GV: ca thi nhiều mã gộp 1 cột (V() trong GIAO-VIEN.html; ghiBangDiem gộp theo ca), tiêu đề cột = ngày thi, điểm mã đề số lớn in nghiêng.

### Trò chơi dạng KHUNG + bộ câu (07/11)
- Bộ câu chuẩn: 30 TN · 15 Đ/S · 10 TLN; mỗi lượt bốc 6 + 3 + 2 = 10 điểm (TN 0.5; Đ/S 2đ: 1/2/3/4 ý = 0.3/0.7/1.2/2; TLN 0.5). Quy ước soạn: tai-lieu-kenh/K1-Bo-cau-tro-choi.md + MAU-BO-CAU-TRO-CHOI.xlsx.
- Kho: tab BO CAU (danh sách) + 1 tab/bộ (tên = mã TC-H10-…). Server: gv_bocau_nap/ds/xoa, docBoCau (cache 6h), TRO CHOI cột J BoCau, dòng F1-K9/10/11/12 (file KHUNG-F1.html, mặc định DONG), timTro/thongTinKhung (khung theo khối lớp; DEMO lấy dòng khung đang mở), gvTcDat 'bo' / 'kieu', kết quả matro = F1-K10:<mã bộ>.
- GIAO-VIEN: Trò chơi → 📥 Bộ câu trò chơi (scrTroBo: soát lỗi, xem câu, nạp, xóa); thẻ trò khung có chọn bộ câu + Cá nhân/Nhóm (đổi kiểu khi trò đóng).
- TRO--CHOI-IPAD: KHUNG-F1.html (PR #15), noi-so-theo-doi.js nhận KHUNG-*.html, TC.cauHinh(lop).
- (07/11 chiều) Mọi trò thành khung: TRO--CHOI-IPAD/khung-chung.js (window.KHUNG: khoiTao/hoiCau…) + KHUNG-MAU.html + HUONG-DAN-KHUNG.md (tải vào kênh Tạo trò chơi). GV tự thêm trò khung: Trò chơi → ➕ Thêm trò khung (gv_tc_themkhung tạo <TEN>-K9..K12; gv_tc_xoakhung gỡ). tenKQ = phần tên trò trước " – " + tên bộ.

### 📊 Số liệu tổng hợp (09/11)
- Hồ sơ HS → 📊 Số liệu tổng hợp (scrHoSoSL): chọn khoảng ngày, phút chấm/nhập 1 bài → gọi gv_solieu ở mọi lớp (bỏ DEMO), gộp đúng 7 chỉ số của bảng hồ sơ dự thi + bảng từng lớp + "Cách tính từng số" + Chép bảng.
- Server gvSoLieu: BAI LAM (đề, lượt nộp, lần sau cùng theo đợt/ca), XEM LAI, HOAT DONG, TRO CHOI NHOM, XEM TAI NGUYEN, TIN NHAN (Tu=HS) trong khoảng ngày. Bỏ hàm chuanDS trùng tên (bản đúng/sai của bộ câu dùng chung hàm cũ).

### 🗃 Ngân hàng câu hỏi + Ra đề tự động (27/12)
- Quy ước kênh: tai-lieu-kenh/K-Ngan-hang-cau-hoi.md + MAU-NGAN-HANG.xlsx (tab = khối, cột MaCau…TrangThai).
- Server (SoTheoDoi.gs, gọi qua goiBatKy = sổ đầu tiên): file Drive "NGAN HANG CAU HOI" (tự tìm/tạo cùng thư mục KHO DE, id nhớ ở ScriptProperties NH_ID), tab mỗi khối + tab DA DUNG. Actions gv_nh_nap (upsert theo MaCau, kiểm lỗi), gv_nh_ds (tabs + câu + lượt dùng), gv_nh_dung (ghi lượt dùng, d.ds), gv_nh_an (ẩn/hiện).
- ra-de.js (RD): docFile, KHUNG 7/15/45, boc (đơn vị câu/chùm, chia mức, rải bài, ưu tiên ít dùng), doi, tron (đảo câu trong phần, đảo PA TN trừ KhoaPA, đảo ý DS + Goc ':perm', đổi lời giải, KHTN xen môn), goi (payload gv_napde), inDe (A4 ngang 2 trang nhỏ/mặt, tự giảm cỡ chữ 11→9 để vừa 4 trang), inDapAn.
- GIAO-VIEN.html: scrNH (tab Ra đề / Kho / Nạp), nút 🗃 ở danh sách đề + ô trang chủ. Chốt → gv_napde (giấy: 2xx cùng ca, thang K10/K12) → gv_nh_dung → in qua cửa sổ mới. Mã đề <Khối>-B<bài>-P<phút>-1xx/2xx.
- Test: /home/claude/t/tnhq.js (mock), bộ thử /home/claude/nh/NH-thu.xlsx.
