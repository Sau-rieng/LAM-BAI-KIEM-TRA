# K1 – Ra đề có hình ảnh (đề giấy + đề iPad, một nguồn)

Tải file này vào kênh K1, cùng `Quy-uoc-chung.md`, `Mau-dinh-dang-de.md`, `Danh-muc-kien-thuc.md`.

## Mỗi đề Claude giao ra 3 thứ

| Thứ | Tên file | Dùng để |
| --- | --- | --- |
| Đề Word | `<mã đợt>.docx` (vd `H10-B10-101.docx`) | In cho học sinh (trang đề) + giữ trang ĐÁP ÁN, BẢNG KIẾN THỨC, LỜI GIẢI CHI TIẾT cho giáo viên |
| File nạp kho | `KHO-DE-<mã đợt>.xlsx` | Nạp trên trang giáo viên (📥 Nạp đề mới): tab đề + `CAU HINH THEM` + `KIEN THUC THEM` + `GIAI THICH THEM` |
| Hình | `hinh/<mã đợt>/image1.png…` trong repo LAM-BAI-KIEM-TRA | Hiện hình khi làm bài trên iPad (Claude tự đưa lên) |

Một đề soạn một lần dùng được cả giấy (app QM) lẫn iPad.

## Cấu trúc đề Word (bắt buộc)

1. Trang đề: tiêu đề, PHẦN I (TN) – PHẦN II (Đ/S, 4 ý a–d) – PHẦN III (trả lời ngắn), "Câu 1." in đậm, phương án "A." … "D." in đậm, ý "a)" … "d)" in đậm, hình dùng chung có chú thích nghiêng `Hình 1. …`, kết thúc `----- HẾT -----`.
2. Trang mới: ĐÁP ÁN (bảng Phần I, II, III như `Mau-dinh-dang-de.md`).
3. Trang mới: BẢNG KIẾN THỨC: Câu | Kiến thức (yêu cầu cần đạt) | Mức độ, cuối bảng ghi tổng số câu mỗi mức. Kiến thức chép đúng tên trong `Danh-muc-kien-thuc.md`; bài mới thì đặt 3–6 kiến thức và gửi kèm đoạn bổ sung danh mục.
4. Trang mới: LỜI GIẢI CHI TIẾT: mỗi câu một đoạn, cùng nội dung với tab `GIAI THICH THEM` (để giáo viên in hoặc chữa bài trên lớp).

## Lời giải chi tiết (bắt buộc, mọi câu)

Học sinh thấy khi xem lại bài (đề đã bật "Cho xem lại"): mỗi câu có nút **💡 Giải thích**, bấm mới hiện. Viết cho học sinh tự đọc hiểu, ngắn gọn, xưng "em" không cần thiết:

- **TN:** 1–2 dòng vì sao đáp án đúng, rồi **từng phương án sai sai ở đâu** (vd "A sai vì … B sai vì …"), chỉ ra lỗi hay nhầm.
- **Đ/S:** mỗi ý một dòng: `a) Đúng/Sai – vì …`.
- **TLN:** các bước tính có công thức, thay số, đơn vị, kết quả làm tròn như đáp án (dấu chấm thập phân).
- Xuống dòng bằng xuống dòng thường trong ô Excel; dùng `<sub>`, `<sup>` hoặc kí tự ₂ ³ như đề; có thể chèn hình `<img src="…">`.
- Không lặp lại nguyên đề; 2–8 dòng mỗi câu.

Tab `GIAI THICH THEM`: `MaDot | Cau | GiaiThich`, `Cau` trùng đúng cột Cau của tab đề (vd `I.3`, `II.1`). Thêm lời giải cho **đề cũ đã thi**: gửi file chỉ có tab `GIAI THICH THEM` (không có tab đề); nút Nạp hiện thẻ "chỉ thêm lời giải", đề và bài làm cũ giữ nguyên, nạp lại thì thay lời giải cũ.

Khi in cho học sinh: chỉ in trang đề (trang 1 đến trang có chữ HẾT).

## Điểm và thời gian (mặc định)

| Loại đề | Số câu | Điểm mỗi câu | Thời gian |
| --- | --- | --- | --- |
| Khảo bài ngắn (như đề Hóa 9 đang có) | 8: 4 TN · 2 Đ/S · 2 TLN | TN 0.5 · Đ/S 1 · TLN 0.25 (tự quy về thang 10) | 7–15 phút |
| Khảo bài | 20: 14 TN · 2 Đ/S · 4 TLN | TN 0.5 · Đ/S 1 · TLN 0.25 | 15 phút |
| Kiểm tra | 28: 18 TN · 4 Đ/S · 6 TLN | TN 0.25 · Đ/S 1 · TLN 0.25 | 45–50 phút |

Tỉ lệ mức độ gợi ý: kiểm tra ~40% Biết · 30% Hiểu · 30% Vận dụng; khảo bài có thể nhiều Hiểu, ít nhất 2–3 câu Vận dụng.

## Hình vẽ

- Đen trắng: nét liền, nét đứt, gạch chéo, kí hiệu; không dùng màu để phân biệt.
- Chữ trong hình đủ lớn khi in A4 (≥ 10 pt), không lộ đáp án.
- Hình là ảnh PNG chèn vào Word (không vẽ bằng Shapes).

## Kiểm tra trước khi giao

- Mỗi câu: đúng khoa học, một đáp án duy nhất; số liệu tính lại ra đúng đáp án.
- Đáp án Phần I phân bố đều A–D, không lặp quá 3 lần liền.
- Chạy thử tách đề (Word → kho): đủ số câu, đủ đáp án, đủ nhãn kiến thức, đủ lời giải mọi câu, không có kiến thức lạ ngoài danh mục.
- Lời giải khớp đáp án (đáp án TN trong lời giải trùng cột DapAn; Đ/S đúng thứ tự a–d; TLN ra đúng số).
- Mã đợt theo `Quy-uoc-chung.md`: `H<khối>-B<bài>-<mã đề>`; khảo bài và kiểm tra cùng phạm vi phân biệt bằng dãy mã đề (vd khảo bài 501, kiểm tra 101–104); phiếu ôn/bù đưa lên iPad dùng dãy 9xx.

## Ngân hàng câu hỏi (từ 27/12/2026)

Ngoài đề soạn sẵn, kênh có thể **chuẩn hóa tài liệu thành ngân hàng câu hỏi** để app tự ra đề 7/15/45 phút trên giấy hoặc trên máy. Xem `K-Ngan-hang-cau-hoi.md` và file mẫu `MAU-NGAN-HANG.xlsx`.

## Nạp đề vào kho (giáo viên)

1. Trang giáo viên → **Kiểm tra** → **📥 Nạp đề mới** → chọn file `KHO-DE-<mã đợt>.xlsx`.
2. Trang hiện bản xem trước từng đề: số câu theo loại, tổng điểm, số câu đã gắn kiến thức, mức độ, hình có mở được không; bấm **Xem đáp án, điểm, kiến thức từng câu** để soát. Sửa tên bài, thời gian, lớp nếu cần.
3. Bấm **📥 Nạp … đề vào kho**. Máy chủ tự tạo tab đề, thêm dòng CAU HINH (đề đóng, chưa cho xem lại) và thay các dòng KIEN THUC của đợt đó.

Quy tắc của nút Nạp: một file có thể chứa nhiều đề (mỗi đề một tab, tên tab = mã đợt). Đề có lỗi (đáp án TN không phải A–D, Đ/S không đủ 4 chữ, thiếu phương án, trùng số câu) không nạp được. Mã đợt đã có trong kho: chỉ thay được khi đề đang đóng và chưa lớp nào làm (phải tích "Thay đề cũ"); lớp đã làm thì đổi mã đợt. Cách cũ (Tệp → Nhập → chép dòng) vẫn dùng được khi sổ chưa cập nhật.

Định dạng file Claude giao (bắt buộc để nút Nạp đọc được): `.xlsx`; tab đề dòng 1 = `Cau | NoiDung | A | B | C | D | DapAn | Hinh | Loai | Diem`; tab `CAU HINH THEM` = `MaDot | TenBai | ThoiGian_phut | TrangThai | ChoXemLai | Lop`; tab `KIEN THUC THEM` = `MaDot | Cau | KienThuc | MucDo | ChuDe | NoiDung`; tab `GIAI THICH THEM` = `MaDot | Cau | GiaiThich`. Số câu (`Cau`) trong hai tab này phải trùng đúng cột Cau của tab đề. Đáp án TLN, điểm ghi dấu chấm. **Cột `Hinh`: mỗi câu có nhắc tới hình (Hình 1, sơ đồ, đồ thị…) phải ghi URL hình ở CHÍNH dòng câu đó** (`https://sau-rieng.github.io/LAM-BAI-KIEM-TRA/hinh/<mã đợt>/imageN.png`) – trên iPad mỗi câu hiện riêng, nên nhiều câu cùng dùng một hình thì dòng nào cũng ghi. Trước khi giao, rà: câu có chữ “Hình”/“sơ đồ” mà cột Hinh trống = lỗi (trang nạp đề sẽ chặn không cho nạp). Câu chỉ có chữ như “sơ đồ phản ứng sau: …” thì ghi `-` vào cột Hinh (= không cần hình).

## Đề giấy (in cho học sinh tô phiếu, máy quét chấm)

Khi giáo viên nói "đề giấy" / "đề in để quét phiếu":

- Kênh này soạn **đề gốc 1 mã**, mã đề `201`: `H<khối>-<bài>-201` (vd `H12-HK1-201`). **Không trộn đề** ở kênh này: giáo viên mang file sang kênh TRỘN ĐỀ để trộn 4 mã (`201`–`204`), làm đáp án và file nạp (`K1-Tron-de-giay.md`).
- Giao 2 file như đề thường, thêm:
  - `KHO-DE-<mã>-201.xlsx`: tab đề có thêm cột `Goc` (để trống) và, nếu có câu chùm, cột `Nhom` (cột L; các câu dùng chung một dữ kiện ghi cùng tên, vd `C1`). `CAU HINH THEM` thêm 2 cột `Kieu` = `GIAY`, `ThangDS` = `K10` hoặc `K12`.
  - `<mã>-201.docx`: đề Word đầy đủ; có tự luận thì là **PHẦN IV** đặt sau Phần III, trước `HẾT`; kèm trang hướng dẫn chấm tự luận.
  - Có tự luận thì file kho thêm tab **`TU LUAN THEM`** để học sinh xem lại lời giải từng câu tự luận (mục "Tự luận" bên dưới).
  - Hình đưa lên `hinh/<mã>-201/` như đề thường.
- Giới hạn phiếu: Phần I ≤ 40 câu, Phần II ≤ 8 câu, Phần III ≤ 6 câu; đáp án Phần III tô được trên phiếu (tối đa 4 kí tự: chữ số, "−", dấu phẩy).
- Lời giải TN ghi rõ chữ cái ("Chọn B", "A sai vì …", mỗi phương án sai một dòng) và Đ/S ghi `a) … b) … c) … d) …` để công cụ trộn đổi được theo mã mới.
- Phương án dạng "Cả A và B", "Tất cả đều đúng": được, công cụ giữ nguyên thứ tự phương án câu đó.

### Tự luận (Phần IV) – tab `TU LUAN THEM`

Học sinh xem lại bài đề giấy thấy mục **Phần IV · Tự luận**: bấm câu nào mới hiện đề và lời giải câu đó. Điểm tự luận giáo viên chấm tay.

Tab `TU LUAN THEM`, dòng 1 đúng thứ tự:

`MaDot | Cau | NoiDung | Hinh | Diem | LoiGiai`

- `MaDot`: mã đề gốc (`…-201`); kênh trộn đề tự chép sang các mã 202–204.
- `Cau`: `IV.1`, `IV.2`…
- `NoiDung`: nguyên văn câu hỏi như trong đề Word (cả các ý a, b…), xuống dòng bằng xuống dòng thường; dùng kí tự ₂ ³ hoặc `<sub>` `<sup>`.
- `Hinh`: hình của câu (nếu có): `hinh/<mã>-201/imageN.png` (đưa hình lên repo như đề thường), không có ghi trống.
- `Diem`: điểm câu, dấu chấm (vd `1`, `1.5`).
- `LoiGiai`: lời giải chi tiết **viết cho học sinh tự đọc** theo hướng dẫn chấm: từng ý a), b)…, phương trình, các bước tính, kết quả; ghi điểm từng bước ở cuối dòng (vd `– 0.25 điểm`).

### Hướng dẫn chấm tự luận – tab `RUBRIC THEM` (bắt buộc khi có tự luận, từ 21/11/2026)

Nạp xong là chấm được ngay (máy quét mặt sau → AI chấm nháp theo bước → giáo viên duyệt). Dòng 1 đúng thứ tự:

`MaDot | Cau | Buoc | NoiDung | Diem`

- `MaDot`: mã đề gốc (`…-201`); kênh trộn đề chép sang các mã còn lại (các mã cùng đợt dùng chung 1 hướng dẫn chấm).
- `Cau`: trùng `Cau` của `TU LUAN THEM` (`IV.1`, `IV.2`…). `Buoc`: 1, 2, 3… theo thứ tự chấm.
- `NoiDung`: một ý chấm cụ thể, kiểm tra được trên bài làm (vd "Viết đúng PTHH 2Na + 2H₂O → 2NaOH + H₂", "Tính đúng n(H₂) = 0.1 mol", "Kết luận %m Na = 46%"). Ý a), b) ghi rõ ở đầu (vd "a) …").
- `Diem`: **mỗi bước 0.25** (dấu chấm). Tổng các bước của một câu = `Diem` của câu đó trong `TU LUAN THEM`.

Có `TU LUAN THEM` thì vẫn giữ trang hướng dẫn chấm trong file Word cho giáo viên. Đề đã nạp rồi mà thiếu tự luận: gửi file chỉ có tab `TU LUAN THEM` (đủ 4 mã); trang nạp hiện "chỉ thêm tự luận", bài đã chấm giữ nguyên.

## Đề mẫu đã làm

`H10-B10-101` – Hóa 10 Bài 10 Quy tắc octet, khảo bài 15 phút, 20 câu (Biết 5 · Hiểu 12 · Vận dụng 3), 1 hình, lớp 10E01.


## Ma trận – Đặc tả (từ 11/2026)
- **Soạn ma trận trước, ra đề theo ma trận.** Trước khi viết câu hỏi, Claude lập ma trận theo khung Công văn 7991/BGDĐT-GDTrH. Hàng là Chủ đề/Chương → Nội dung/Đơn vị kiến thức. Cột là TNKQ nhiều lựa chọn · Đúng–Sai · Trả lời ngắn · Tự luận, mỗi dạng chia Biết/Hiểu/Vận dụng. Ma trận ghi số câu, số điểm và tỉ lệ %. Tỉ lệ mặc định theo điểm là Biết 40 – Hiểu 30 – Vận dụng 30, trừ khi giáo viên dặn khác. Gửi giáo viên duyệt ma trận rồi mới ra đề.
- Gửi kèm file `MA-TRAN-<mã đợt>.docx` (ma trận + bản đặc tả) làm minh chứng "AI xây dựng ma trận đề".
- Tab `KIEN THUC THEM` có thêm 2 cột **ChuDe** (Chủ đề/Chương, vd "Cấu tạo nguyên tử") và **NoiDung** (Nội dung/đơn vị kiến thức, vd "Cấu hình electron"). Cả hai lấy đúng tên trong ma trận. Câu tự luận (tab `TU LUAN THEM`) cũng có dòng trong `KIEN THUC THEM`, với Cau trùng số câu tự luận.
- Trang GV có nút **📐 Ma trận – Đặc tả** ở màn nạp đề và ở mỗi đề trong kho. Nút này tự lập lại ma trận từ các cột trên, cảnh báo khi lệch tỉ lệ hoặc có câu thiếu nhãn, và xuất Word/Excel. Vì vậy nhãn phải đủ và đúng.


> **Tạm thời (từ 17/11/2026): chỉ đề kiểm tra 45 phút mới có phần tự luận** (tab `TU LUAN THEM`, rubric). Đề 10–15 phút chỉ có trắc nghiệm (TN, Đúng/Sai, Trả lời ngắn). Nút ✍ Chấm tự luận chỉ hiện ở đề giấy 45 phút.
