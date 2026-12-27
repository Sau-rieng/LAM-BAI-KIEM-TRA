# Quy ước: chuẩn hóa tài liệu thành Ngân hàng câu hỏi (để app tự ra đề)

Tải file này vào **mọi kênh soạn tài liệu / soạn đề**: TAI LIEU HOA 9, TAI LIEU HOA 10, TAI LIEU HOA 12, K1 – Ra đề, BT VÀ ÔN TẬP (và kênh KHTN 8, 9 nếu có), kèm `Danh-muc-kien-thuc.md`, `Quy-uoc-chung.md` và file mẫu `MAU-NGAN-HANG.xlsx`.

## Luồng làm việc

1. Giáo viên đưa tài liệu lên kênh (SGK, sách tham khảo, đề cũ, phiếu bài tập…) và nói: **"Chuẩn hóa vào ngân hàng: Hóa 12, Bài 15–16"**.
2. Kênh tách tài liệu thành **từng câu hỏi**. Mỗi câu có mã riêng, gắn bài, kiến thức, mức độ, loại câu, đáp án, lời giải chi tiết và hình (nếu có). Kênh giao ra:
   - file **`NH-<Khối>-<Bài>.xlsx`** (vd `NH-H12-B15-16.xlsx`), đúng mẫu bên dưới;
   - các file hình PNG kèm theo, nếu có (tên file = tên ghi ở cột `Hinh`);
   - một bảng tóm tắt số câu theo **bài × loại × mức độ**, ghi ngay trong khung chat.
3. Giáo viên mở **Trang giáo viên → Kiểm tra → 🗃 Ngân hàng & Ra đề → 📥 Nạp file từ kênh**, chọn file Excel và các hình. App kiểm lỗi rồi nạp vào file **NGAN HANG CAU HOI** trên Google Drive.
   - Chỉ giáo viên xem được file này.
   - File không bao giờ đưa lên GitHub. Chỉ hình được đưa lên, vào thư mục `hinh/NH-<Khối>/`, giống hình của các đề hiện nay.
4. Khi cần đề, giáo viên vào tab **🎲 Ra đề** và chọn khối, bài, **7 / 15 / 45 phút**, **trên giấy** hay **trên máy**, rồi bấm **Bốc đề**.
   - App bốc câu theo khung, ưu tiên câu ít dùng. Giáo viên xem trước, bấm ↻ để đổi câu nào không ưng, rồi bấm **Chốt**.
   - **Đề trên máy:** app nạp 1 đề vào kho đề. Đề đang đóng; giáo viên mở phòng chờ khi lên lớp.
   - **Đề trên giấy:** app trộn thành 4 mã đề (2xx) và nạp vào kho đề giấy, kèm đáp án để quét phiếu chấm. App mở bản in A4 ngang gập đôi (4 trang nhỏ) cho từng mã, cùng trang đáp án và hướng dẫn chấm.

Lần nạp sau mà trùng `MaCau` thì câu cũ được **cập nhật**. Câu mới được thêm vào. Muốn bỏ một câu thì bấm 🚫 Ẩn ở tab Kho câu hỏi; câu ẩn không bị xóa.

## File Excel giao ra

- Mỗi **khối** là một tab, tên tab là mã khối: `H10`, `H11`, `H12`, `KHTN8`, `KHTN9`.
- Dòng 1 là tên cột, ghi **đúng chữ** như bảng dưới. Mỗi dòng sau là **một câu**.
- Có thể thêm tab `HUONG DAN`; app bỏ qua tab không có cột `MaCau`.

| Cột | Bắt buộc | Ghi gì |
| --- | --- | --- |
| `MaCau` | ✔ | `<Khối>-<Bài>-<Loại>-<3 số>`, vd `H12-B15-TN-001`, `H12-B16-DS-004`, `KHTN9-B20-TLN-012`. Đề ôn chương dùng `C<số chương>` thay cho `B<số bài>`. **Không đổi mã của câu đã nạp.** Câu mới thì lấy số tiếp theo. |
| `Bai` | ✔ | Mã bài: `B15`, `B16`… (ôn chương: `C6`). Giáo viên chọn bài theo cột này khi ra đề. |
| `ChuDe` | nên có | Tên chương/chủ đề trong ma trận, vd `Pin điện và điện phân`. |
| `KienThuc` | ✔ | Một yêu cầu cần đạt, **lấy đúng tên trong `Danh-muc-kien-thuc.md`**. |
| `MucDo` | ✔ | Một trong ba chữ: `Biết`, `Hiểu`, `Vận dụng`. |
| `Loai` | ✔ | `TN` (4 phương án), `DS` (đúng/sai 4 ý), `TLN` (trả lời ngắn), `TL` (tự luận). |
| `NoiDung` | ✔ | Đề bài. Với `DS` thì đây là phần dẫn. Xuống dòng bình thường. |
| `A` `B` `C` `D` | TN, DS | `TN`: 4 phương án (không ghi "A."). `DS`: 4 ý a) b) c) d) (không ghi "a)"). |
| `DapAn` | ✔ (trừ TL) | `TN`: một chữ A–D. `DS`: 4 chữ Đ/S theo thứ tự a–d, vd `ĐSĐS`. `TLN`: số dùng **dấu chấm**; nhiều cách ghi đúng thì ngăn bằng `;`. |
| `Hinh` | khi có hình | Tên file hình, vd `H12-B15-TN-004.png` (gửi kèm), hoặc URL. Câu chỉ có chữ "sơ đồ phản ứng: …" thì ghi `-`. |
| `GiaiThich` | ✔ | Lời giải chi tiết (xem mục dưới). |
| `Diem` | TL | Điểm của câu tự luận, vd `1.5`. Câu loại khác để trống, app tính theo khung đề. |
| `HuongDanCham` | TL | Mỗi dòng một bước, viết `điểm: nội dung`, vd `0.5: Viết đúng quá trình ở cathode`. Mỗi bước 0.25 hoặc 0.5. Tổng các bước bằng `Diem`. |
| `Nhom` | câu chùm | Các câu dùng chung một dữ kiện ghi cùng một tên, vd `C1`. Các câu này phải **cùng bài, cùng loại**. App luôn bốc và xếp cả chùm liền nhau, giữ thứ tự gốc. |
| `KhoaPA` | khi cần | Ghi `X` nếu **không được đảo phương án** (vd "Cả A và B đều đúng"). App cũng tự nhận các câu dạng "cả A và B", "tất cả". |
| `DungCho` | khi cần | `GIAY` = chỉ dùng cho đề giấy; `MAY` = chỉ dùng trên máy; để trống = cả hai. |
| `PhanMon` | KHTN | `LY`, `HOA`, `SINH`. Đề KHTN trộn xen kẽ, không để nhiều câu cùng môn liền nhau. |
| `Nguon` | nên có | Nguồn câu: tên sách + trang, vd `MOON Hóa 12 – tr.45`, `SGK KNTT Bài 15`, `Tự soạn`. Câu lấy từ sách thì **giữ nguyên văn**. |
| `TrangThai` | – | Để trống. Ghi `AN` để ẩn câu. |

## Quy tắc từng loại câu

- **TN**: 4 phương án dài tương đương nhau. Phương án nhiễu phải hợp lí (là lỗi sai học sinh hay mắc), không đặt phương án "vô lí".
- **DS**: 4 ý độc lập, có cả ý Đúng lẫn ý Sai. Không viết ý phủ định kép.
- **TLN**:
  - Đáp án phải ghi được trên phiếu **trong 4 ô**, tính cả dấu `-` và dấu `.`. Vd `−1.66` không vừa nên ghi `−1.7`.
  - Đề phải nói rõ cách làm tròn, vd "(làm tròn đến hàng phần mười)". Đáp án ghi sẵn đã làm tròn đúng như vậy.
  - Câu không thể rút về 4 ký tự thì ghi `DungCho = MAY`.
- **TL** (tự luận): chỉ dùng cho đề 45 phút. Bắt buộc có `Diem`, `GiaiThich` (đáp án đầy đủ) và `HuongDanCham`.
- **Số thập phân:** dùng **dấu chấm** ở mọi cột (7.8; 0.25; 24.79).
- **Công thức:** gõ chỉ số dưới/trên bằng ký tự (H₂O, Fe³⁺, 1s²), mũi tên →, không dùng Equation.
- **Thể tích khí** ở điều kiện chuẩn (đkc): 24.79 L/mol, theo SGK mới.

## Lời giải chi tiết (bắt buộc mọi câu)

Học sinh bấm **💡 Giải thích** khi xem lại bài, nên lời giải phải nói được **vì sao đúng, vì sao sai**:

- **TN**:
  - Dòng đầu: `Chọn B. <giải thích>`.
  - Mỗi phương án sai một dòng: `A sai vì …`, `C sai vì …`, `D sai vì …`.
  - App tự đổi các chữ cái này khi trộn mã, nên **phải viết đúng dạng `Chọn X` và `X sai vì`**.
- **DS**: mỗi ý một dòng: `a) Đúng vì …`, `b) Sai vì …`, `c) …`, `d) …`. App đảo các ý khi trộn và giữ đúng lời giải của từng ý.
- **TLN, TL**: viết các bước tính, mỗi bước một dòng, có đơn vị.

## Hình

- PNG nền trắng, **đen trắng**: phân biệt bằng ký hiệu, gạch chéo, nét đứt, **không dùng màu**.
- Khổ nhỏ, chiều ngang khoảng 600–900 px, vì đề giấy gập 4 trang và hình in nhỏ.
- Tên file = mã câu, vd `H12-B15-TN-004.png`. Hình dùng chung cho cả chùm thì đặt tên theo câu đầu chùm, và ghi tên đó ở mọi câu trong chùm.

## Số câu nên có mỗi bài

App bốc theo khung, ưu tiên câu ít dùng. Mỗi bài nên có **ít nhất gấp 3 lần** số câu của một đề, để các đề (và 2 ca thi) ít trùng nhau:

| Loại | Tối thiểu mỗi bài | Gợi ý Biết · Hiểu · Vận dụng |
| --- | --- | --- |
| TN | 24 | 10 · 8 · 6 |
| DS | 6 | 2 · 2 · 2 |
| TLN | 6 | 1 · 2 · 3 |
| TL | 3 (bài trọng tâm của đề 45 phút) | 0 · 1 · 2 |

## Khung đề mặc định trong app (giáo viên sửa được mỗi lần ra đề)

| Đề | Phần I – TN | Phần II – Đ/S | Phần III – TLN | Phần IV – Tự luận | Biết · Hiểu · Vận dụng |
| --- | --- | --- | --- | --- | --- |
| 7 phút | 6 câu × 1 đ | 1 câu × 4 đ | – | – | 50 · 30 · 20 % |
| 15 phút | 8 câu × 0.5 đ | 2 câu × 2 đ | 2 câu × 1 đ | – | 40 · 30 · 30 % |
| 45 phút | 12 câu × 0.25 đ | 2 câu × 1 đ | 4 câu × 0.5 đ | 2 câu × 1.5 đ | 40 · 30 · 30 % |

Điểm câu Đ/S chia theo số ý đúng: thang K10 cho khối 10, thang K12 cho các khối khác.

Mã đề app tự đặt theo dạng `<Khối>-B<bài>-P<phút>-<số>`, vd `H12-B15-16-P15-101` cho đề trên máy, và `…-201` đến `…-204` cho đề giấy. Đề giấy đã có sẵn trong mục **Chấm phiếu giấy** để quét.

## Kiểm tra trước khi giao file

- [ ] Mọi dòng đủ cột bắt buộc. `MucDo` chỉ là Biết / Hiểu / Vận dụng. `Loai` chỉ là TN / DS / TLN / TL.
- [ ] `KienThuc` khớp **đúng chữ** với `Danh-muc-kien-thuc.md`.
- [ ] Không trùng `MaCau`. Câu đã nạp trước đây giữ nguyên mã.
- [ ] Đáp án TN là một chữ A–D. Đáp án DS đủ 4 chữ Đ/S. TLN vừa 4 ký tự (hoặc ghi `DungCho = MAY`) và đề có ghi cách làm tròn.
- [ ] Mọi câu có lời giải đúng dạng (`Chọn X` / `X sai vì` / `a) Đúng vì`).
- [ ] Câu nhắc "Hình", "sơ đồ", "đồ thị" thì cột `Hinh` có tên file, và file hình được gửi kèm.
- [ ] Đã tự giải lại toàn bộ câu tính toán để chắc đáp án đúng.
- [ ] Tóm tắt số câu theo bài × loại × mức ở cuối câu trả lời. Bài nào chưa đủ số câu tối thiểu thì nói rõ.

## Bảo mật

- File ngân hàng **chỉ nằm trên Drive** của giáo viên. Không đưa câu hỏi, đáp án hay lời giải lên GitHub; chỉ hình được đưa lên.
- Không ghi tên, SBD hay điểm học sinh vào file ngân hàng.
- Nhờ Gemini soạn câu thì chỉ dán tài liệu và yêu cầu. Không dán mã GV, mã GitHub, khóa AI, hay nội dung file KHO DE và NGAN HANG.
