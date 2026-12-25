# K-Cham-KHTN-phan-mon — Tách điểm Lý / Hóa / Sinh từ PDF TNMaker

Bản 25/12/2026. Dùng cho đề **giữa kì, cuối kì KHTN 8, 9** (chỉ 2 kì này gộp Lý – Hóa – Sinh chung 1 đề). GV vẫn chấm trắc nghiệm bằng **TNMaker**. App không đọc phiếu thô: chỉ đọc file PDF **"Bai cham_TNxxx"** TNMaker xuất ra (đã chấm) và chia điểm về từng phân môn.
(Bản đầy đủ có đáp án và SBD kiểm thử nằm ở Drive của GV, **không đưa lên repo**.)

## Dùng
Trang GV → **Kiểm tra → khối 9 (hoặc khối của đề KHTN) → 🖨 Kiểm tra giấy → 🧮 Tách điểm Lý/Hóa/Sinh – KHTN** (hoặc trong 📷 Chấm phiếu giấy, sau khi chọn đề và lớp).
1. Chọn đề giấy trong kho (kho phải có phân môn từng câu: cột `PhanMon` ở tab mã đề, hoặc `ChuDe` ở `KIEN THUC THEM`).
2. Chọn một hay nhiều file PDF (mỗi phòng một file). File chỉ đọc trên máy, không gửi lên đâu.
3. Bảng mỗi phòng: SBD, họ tên (nếu SBD có trong danh sách lớp), mã, điểm TN từng phân môn, Tổng TN, Tổng TNMaker, 3 ô tự luận (cam) để GV nhập, cờ.
4. Bấm một dòng: ảnh trang + từng câu theo phân môn; bấm câu để đổi đúng ↔ sai, Đ/S chọn số ý; nút cho điểm lỗi tô; "✓ Đã xem". Sửa lưu trên máy (localStorage), ghi "GV sửa: … (giờ ngày)" vào ghi chú.
5. **⬇ Xuất Excel**: `STT | SBD | Họ và tên | Mã đề | Lý TN | Hóa TN | Sinh TN | Tổng TN | TL Lý C1 | TL Hóa C2 | TL Sinh C3 | LÝ | HÓA | SINH | TỔNG | Câu sai – … | Ghi chú cho GV`, dòng cuối trung bình. Cột cộng là công thức **có sẵn giá trị**.

## Cách máy đọc (tach-tnmaker.js)
- Chữ: `SỐ BÁO DANH`, `MÃ ÐỀ` (Ð U+00D0), `P1: a/16`, `P2: b/4;c/4`, `P3: d/3`, `Tổng` – tìm theo nhãn, bỏ khoảng trắng pdf.js chèn giữa chữ.
- Ảnh: vẽ trang ra canvas (pdf.js, tỉ lệ 2), tìm ô vuông đen mốc, khớp mẫu phiếu `Phieu_TLTN_SBD8_MaDe4_A4` (mm) bằng RANSAC (tỉ lệ ngang/dọc riêng vì TNMaker kéo giãn ảnh, thử xoay ±6°), rồi tinh chỉnh từng khối theo viền ô in sẵn.
- Mỗi ô: màu vòng TNMaker khoanh (xanh = tô đúng, đỏ = tô sai, vàng = đáp án không tô) xét trên vành 0,75–2,45 mm, đủ 6/8 cung mới tính.
- Phần I đúng khi hàng có vòng xanh; Phần II số ý lấy từ chữ `P2`, thang K10 (0,2/0,4/0,7/1); Phần III đúng khi có xanh và không có đỏ/vàng.
- Đối chiếu từng trang: số câu đúng P1, P3 = chữ; Tổng = TNMaker; không vượt tối đa; SBD đủ 8 số, không trùng trong file và giữa các file đang mở; mã có trong đề. GV sửa được SBD (em tô nhầm). Trang lệch → ⚠ chờ GV.
- Lỗi tô (giữ điểm TNMaker, chờ GV): Phần III đúng số nhưng lệch cột (`TLN_LECH_COT`, có nút cho điểm); tô Phần II sang câu không có (`DS_NGOAI_DE`); tô ngoài số câu (`NGOAI_DE`).

## Kiểm thử
Phòng 913 (24 em): điểm Lý/Hóa/Sinh, câu sai và mã đề khớp 24/24 bảng tách tay; mọi trang qua đối chiếu; 1 cờ `DS_NGOAI_DE` đúng em tô nhầm cột Câu 3. Ảnh xoay ±6°, thu nhỏ 0,7, phối cảnh nhẹ vẫn khớp. Phòng 911, 912 (bản TNMaker có lưới trắng, dấu xanh giữa ô mốc): 48/48 trang khớp TNMaker; cờ đúng 2 em lệch cột Phần III, 1 em tô câu 17, 1 SBD tô nhầm (trùng SBD giữa 2 phòng – GV sửa SBD ngay trong app). Phòng 807, 808 (KHTN 8, TNMaker đọc thiếu SBD "00169-"): 48/48 trang khớp TNMaker; app đọc lại SBD từ ô tô (đọc đúng 47/48, 1 trang đoán cột mờ theo cả phòng, gắn cờ); cờ đúng 1 em tô Phần II sang Câu 3, 1 em lệch cột Phần III, 2 em tô trùng SBD. Các phòng 812–814, 909, 914, 915: chưa chạy.
