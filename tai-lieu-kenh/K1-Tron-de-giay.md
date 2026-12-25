# Quy ước ĐỀ GIẤY và TRỘN ĐỀ

**Phân việc:**

- **Kênh ra đề (K9, K10, K12)** chỉ soạn **đề gốc 1 mã** (mã `…-201`) theo `K1-Ra-de.md`, mục "Đề giấy". Kênh ra đề **không trộn**.
- **Kênh TRỘN ĐỀ** (project riêng) nhận đề gốc, trộn thành 4 mã, làm đáp án và file nạp bằng công cụ `tron.py` (tải sẵn vào kênh). Giáo viên tải file về rồi nạp lên trang giáo viên.

Giáo viên nạp file Excel ở trang giáo viên (**Kiểm tra → 📥 Nạp đề mới**), in đề, học sinh tô phiếu trả lời, giáo viên quét phiếu bằng điện thoại để chấm.

## 0. Giáo viên mang đến kênh TRỘN ĐỀ

1. `KHO-DE-<khối>-<bài>-201.xlsx` (đề gốc: tab đề có cột Goc trống cũng được, `CAU HINH THEM`, `KIEN THUC THEM`, `GIAI THICH THEM`, và `TU LUAN THEM` nếu đề có tự luận).
2. `<khối>-<bài>-201.docx` (đề Word gốc; có PHẦN IV tự luận thì để ở cuối, trước dòng HẾT).
3. Hình: công cụ tự lấy hình trong file Word gốc (hình đặt tên image1.png… theo đúng thứ tự trong Word). Hình trên iPad vẫn do kênh ra đề đưa lên `hinh/<mã>-201/`.
4. Một câu dặn: số mã (mặc định 4), lớp, trường/kỳ thi in ở đầu đề, mã 201 giữ nguyên thứ tự gốc hay trộn luôn.

Chạy: `python3 tron.py --kho KHO-DE-….xlsx --word ….docx --so-ma 4 --truong "TRƯỜNG THPT …" --lop "12G01, 12G02" --ra ra/`. Công cụ in ra cảnh báo (lời giải không đổi được chữ cái, thiếu hình, thiếu kiến thức…): xử lý hết cảnh báo rồi mới gửi.

## 1. Cấu trúc đề (theo phiếu trả lời)

| Phần | Dạng | Tối đa (sức chứa phiếu) |
|---|---|---|
| I | Trắc nghiệm 4 phương án A–D | 40 câu |
| II | Đúng/Sai, mỗi câu 4 ý a b c d | 8 câu |
| III | Trả lời ngắn, đáp án là **số** | 6 câu |

- Số câu mỗi phần theo yêu cầu giáo viên. Điểm ghi theo mặc định; giáo viên tự chỉnh lại trên trang giáo viên (🎯 Điểm từng phần). Tổng điểm **không bắt buộc** bằng 10 (ví dụ đề có thêm phần tự luận chấm tay).
- Thang câu đúng/sai (cột `ThangDS`):
  - `K10`: đúng 1/2/3/4 ý được 0.2 / 0.4 / 0.7 / 1 × điểm câu.
  - `K12` (thang Bộ): đúng 1/2/3/4 ý được 0.1 / 0.25 / 0.5 / 1 × điểm câu.
  - Hoặc ghi 4 số tự chọn, ví dụ `0.2;0.4;0.7;1`.
- Đáp án Phần III viết số, **dấu chấm** thập phân. Số phải tô được trên phiếu: tối đa 4 kí tự gồm chữ số, dấu "−" và dấu phẩy.

## 2. Mã đề

- Thường trộn **4 mã**: `201`, `202`, `203`, `204` (dãy 2xx dành riêng cho đề giấy).
- Tên tab = mã đợt: `H<khối>-B<bài>-2xx`, ví dụ `H10-B18-201` … `H10-B18-204`. Các mã cùng phần trước `-2xx` là **một đợt**.

## 3. Cách trộn

- **Trộn thứ tự câu trong từng phần**, không đưa câu sang phần khác.
- **Phần I**: trộn thứ tự 4 phương án, rồi sửa cột `DapAn` cho đúng chữ cái mới.
- **Phần II**: trộn thứ tự 4 ý a–d, rồi sửa `DapAn` (4 chữ Đ/S) theo thứ tự ý mới.
- **Phần III**: chỉ trộn thứ tự câu.
- **Không** trộn phương án ở câu có (công cụ tự nhận ra) "Cả A và B", "Tất cả các phương án trên", "A và C"…: giữ nguyên thứ tự phương án của câu đó.
- **Câu chùm** (nhiều câu dùng chung một dữ kiện): giữ các câu đó liền nhau, đúng thứ tự gốc; chỉ di chuyển cả chùm. Kênh ra đề đánh dấu bằng cột `Nhom` (cột L, cùng tên chùm, vd `C1`) ở đề gốc.
- Đề KHTN tích hợp: sau khi trộn, các môn Lý – Hóa – Sinh phải **xen kẽ**, không để nhiều câu cùng môn liền nhau (xem lại thứ tự sau khi chạy công cụ).
- Mã `201` mặc định **giữ nguyên thứ tự gốc**; `202`… trộn.

## 4. File Excel

Tab mỗi mã đề, dòng 1 đúng thứ tự (như đề thường, thêm cột K):

`Cau | NoiDung | A | B | C | D | DapAn | Hinh | Loai | Diem | Goc`

- `Cau`: số câu **trong mã đề này**: `I.1`, `I.2`… `II.1`… `III.1`…, xếp Phần I → II → III.
- `Goc`: câu gốc (câu trong đề trước khi trộn), **bắt buộc**:
  - Phần I, III: `I.7`, `III.2`.
  - Phần II: thêm thứ tự ý sau dấu `:`. Ví dụ `II.2:cadb` nghĩa là ý a của câu trộn là ý c của câu gốc, ý b là ý a gốc, ý c là ý d gốc, ý d là ý b gốc. Không trộn ý thì ghi `II.2:abcd` hoặc `II.2`.
- `Hinh`: như đề thường (URL hoặc tên file). Câu có hình thì mã nào cũng ghi hình ở đúng dòng câu đó.

Tab `CAU HINH THEM`:

`MaDot | TenBai | ThoiGian_phut | TrangThai | ChoXemLai | Lop | Kieu | ThangDS`

- Mỗi mã một dòng. `Kieu` = `GIAY`. `ThangDS` = `K10` hoặc `K12` (các mã cùng đợt giống nhau). `TrangThai` = `DONG`, `ChoXemLai` = `KHONG`.

Tab `TU LUAN THEM` (`MaDot | Cau | NoiDung | Hinh | Diem | LoiGiai`, xem `K1-Ra-de.md`): tự luận giống nhau ở mọi mã, **mỗi mã một bộ dòng** (công cụ trộn tự chép). Thiếu tab này thì học sinh không xem được lời giải tự luận; công cụ báo cảnh báo.

Tab `RUBRIC THEM` (`MaDot | Cau | Buoc | NoiDung | Diem`, xem `K1-Ra-de.md`): hướng dẫn chấm tự luận theo bước, **mỗi bước 0.25**, tổng bước = điểm câu. Nạp xong là chấm được ngay, không cần bấm AI soạn.

Tab `KIEN THUC THEM` (`MaDot | Cau | KienThuc | MucDo | ChuDe | NoiDung`) và `GIAI THICH THEM` (`MaDot | Cau | GiaiThich`): **mỗi mã đề đủ mọi câu**, `Cau` theo số câu của mã đó. Lời giải Phần I viết theo **chữ cái của mã đó** (đã đổi sau khi trộn).

Đề **KHTN giữa kì / cuối kì** (chỉ đề GHK, CHK gộp Lý – Hóa – Sinh chung 1 đề): thêm cột **`PhanMon`** (cột M, sau `Nhom`) ở tab mỗi mã đề, giá trị `LY`, `HOA`, `SINH`; cùng câu gốc thì cùng phân môn ở mọi mã (trang nạp kiểm). Kho thiếu cột này thì app suy từ `ChuDe` của `KIEN THUC THEM` (bắt đầu bằng `Vật lí –`, `Hóa học –`, `Sinh học –`). Dùng cho 🧮 Tách điểm Lý/Hóa/Sinh, xem `K-Cham-KHTN-phan-mon.md`.

## 5. Trang nạp tự kiểm (lỗi thì không cho nạp)

- Mã đề phải là 2xx; mỗi phần không vượt 40 · 8 · 6 câu; thứ tự phần I → II → III.
- Câu nào cũng có `Goc` đúng dạng; không hai câu cùng câu gốc; mã nào cũng đủ các câu gốc.
- Cùng câu gốc ở các mã phải: cùng nội dung câu dẫn, cùng bộ phương án, đáp án trỏ cùng phương án đúng; ý Đ/S khớp thứ tự ghi ở `Goc`; cùng đáp án Phần III, cùng điểm, cùng kiến thức.

## 6. File gửi giáo viên

Ngoài file Excel nạp kho, gửi kèm để in:

- **Mỗi mã đề 1 file Word và 1 file PDF**: `DE-<mã đợt>.docx` và `DE-<mã đợt>.pdf` (vd `DE-H12-HK1-202.docx`, `DE-H12-HK1-202.pdf`).
  - Khổ A4, chữ Times New Roman, in đen trắng; đầu đề như đề của Bộ, ô "Mã đề 2xx" bên phải, dòng họ tên, số báo danh.
  - Đủ Phần I, II, III theo thứ tự đã trộn, phần tự luận (nếu có) giống nhau ở mọi mã, có hình và bảng.
  - Chân trang "Mã đề 2xx – Trang n", số trang đánh từ 1 ở mỗi mã.
- **1 file đáp án** Word và PDF: đáp án mọi mã theo từng phần, kèm bảng đối chiếu câu của từng mã về câu gốc.

## 7. Claude (kênh TRỘN ĐỀ) tự soát trước khi gửi file

- [ ] Đủ 4 mã (hoặc số mã giáo viên yêu cầu), tên tab đúng `…-201` … `…-204`.
- [ ] Đã sửa `DapAn` sau khi trộn phương án/ý; đối chiếu lại từng mã với đề gốc.
- [ ] Cột `Goc` có ở mọi câu; câu Đ/S ghi đúng thứ tự ý.
- [ ] Điểm từng câu đúng yêu cầu giáo viên; `ThangDS` đúng khối giáo viên yêu cầu.
- [ ] Mỗi mã đủ kiến thức, mức độ, lời giải cho mọi câu.
- [ ] Đủ file Word + PDF cho từng mã và file đáp án; mở file PDF xem lại hình, bảng, số trang.
- [ ] Đề có tự luận thì file nạp có tab `TU LUAN THEM` và `RUBRIC THEM` (mỗi bước 0.25, tổng = điểm câu).
- [ ] Công cụ không còn cảnh báo (hoặc đã sửa tay phần cảnh báo).
- [ ] Đề KHTN GHK/CHK: mọi câu có `PhanMon`; mã đề trùng mã nhập TNMaker (`--ma-dau`); `ThangDS` = `K10`.

## Chấm tự luận theo rubric (từ 11/2026)
- Lời giải câu tự luận (cột LoiGiai của `TU LUAN THEM`) viết **theo bước, có điểm từng bước**, ví dụ "Viết đúng PTHH … (0.25) – Tính n(CO2) = 0.15 mol (0.25) – Kết luận … (0.5)". Tổng điểm các bước phải bằng cột Diem của câu.
- File nạp có tab `RUBRIC THEM` thì hướng dẫn chấm có sẵn ngay sau khi nạp. Không có thì trên trang GV, ở thẻ đề giấy bấm **✍ Chấm tự luận** → **✨ AI soạn từ lời giải**. AI tách lời giải thành hướng dẫn chấm theo bước. Giáo viên sửa rồi lưu (lưu vào tab `RUBRIC` của kho).
- Đề 45 phút in **phiếu 2 mặt** (trang GV → thẻ đề giấy → 📝 In phiếu 2 mặt): mặt sau là phiếu tự luận 2 cột, chỉ tô 2 số cuối SBD; máy quét mặt sau tự ghép bài tự luận đúng em.
- Khi chấm, giáo viên chụp bài tự luận của từng em và tích các bước đạt. Máy cộng điểm vào điểm đề giấy. Học sinh xem lại thấy bước nào ✓, bước nào ✗ mất điểm, cùng lời giải.


> **Tạm thời (từ 17/11/2026): chỉ đề kiểm tra 45 phút mới có phần tự luận** (tab `TU LUAN THEM`, rubric). Đề 10–15 phút chỉ có trắc nghiệm (TN, Đúng/Sai, Trả lời ngắn). Nút ✍ Chấm tự luận chỉ hiện ở đề giấy 45 phút.

## Tự luận mặt sau (đề 45 phút)
- Quét phiếu: lưu xong mặt trước, máy hiện nút **📷 Chụp mặt sau · <tên em>** → lật tờ, bấm → ảnh tự ghép vào bài em đó, AI chấm nháp theo hướng dẫn chấm (rubric).
- Kiểm tra → đề giấy → **✍ Chấm tự luận**: AI đã tích sẵn bước + lý do; GV so ảnh, sửa, ghi nhận xét, bấm **✓ Duyệt** mới cộng điểm và HS mới thấy. Có nút AI chấm hàng loạt các em đã có ảnh.
- HS xem lại: ảnh phiếu mặt trước, ảnh mặt sau, từng bước ✓/✗ kèm lý do, nhận xét, lời giải chi tiết.
