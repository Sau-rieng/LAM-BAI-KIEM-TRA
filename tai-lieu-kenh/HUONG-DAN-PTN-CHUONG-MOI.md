# Hướng dẫn viết Phòng thí nghiệm ảo cho chương mới (gửi kèm cho AI khác, ví dụ Gemini)

Gửi cho AI **3 thứ**: file này, file mẫu `PHONG-THI-NGHIEM.html` (chương Pin điện và điện phân, đã chạy thật) và `Danh-muc-kien-thuc.md`. Yêu cầu AI trả về **một file HTML duy nhất**.

## 1. Tên file và chỗ đặt
- Mỗi chương một file, đặt ở thư mục gốc repo `LAM-BAI-KIEM-TRA`: `PTN-H12-C1-ESTER.html`, `PTN-H12-C2-CARBOHYDRATE.html`, `PTN-H12-C3-AMINE.html`, `PTN-H12-C4-POLYMER.html`, `PTN-H12-C6-KIM-LOAI.html`…
- Mỗi file tự chứa toàn bộ (không tải thư viện ngoài, không CDN). 2D SVG như file mẫu; chỉ dùng 3D nếu nhẹ.

## 2. Giữ nguyên, KHÔNG sửa (copy y hệt từ file mẫu)
| Phần trong file mẫu | Vì sao giữ |
| --- | --- |
| Toàn bộ `<style>` | giao diện thống nhất, in đen trắng |
| `so, soG, hs, gcd, lcm, esc, el, txt, pick, rnd, tron, mauDD` | tiện ích |
| `veDT` (đồ thị), `timGay` (tìm điểm gãy), `noiSuy`, `nice`, `kyHieu` | đồ thị in đen trắng: nét liền/đứt/chấm + ký hiệu, con trỏ đọc số |
| `CoChe` (hoạt hình cơ chế từng bước) | dùng lại, chỉ đổi danh sách bước |
| `taoCtl`, `chip`, `ThanhTG`, `ganVid` | thanh trượt, nút chạy, link YouTube |
| Khối **HỌC SINH** (`HS`, `LUU_DUOC`, `guiSo`) | đăng nhập qua `sessionStorage['ptn_hs']`, gửi `hs_ptn_nop` về sổ lớp |
| `chamCau`, `vePhieuChon`, `batDauPhieu`, `nopPhieu`, `moTram`, vòng `vong` | phiếu nhiệm vụ, chấm, gửi sổ |

## 3. Phần viết mới cho chương
1. **Dữ liệu soạn sẵn theo SGK KNTT** (như `KL`, `DP`, `DD`, `OXH` của file mẫu): mọi phản ứng phải nằm trong bảng dữ liệu. Cặp chất không có trong dữ liệu thì báo "không phản ứng" kèm lý do. Không để máy tự suy đoán.
2. **Engine tính toán** (như `tinhPin`, `dpAt`, `onTinh`): hàm thuần, nhận số liệu, trả kết quả. Phiếu nhiệm vụ phải gọi lại chính engine này để tính đáp án.
3. **2–3 trạm thí nghiệm SGK + 1 trạm phòng mở** (HS tự chọn chất, điều kiện, lượng chất, dùng chung kho chất). Mỗi trạm có: hình thí nghiệm SVG + thanh thời gian ▶, ô chọn/thanh trượt, Kết quả (phương trình, chất hết/dư, số liệu), Đồ thị, Cơ chế từng bước, nút "▶ Xem thí nghiệm thật" (+ "Clip khác", "🔎 Tìm thêm"), ô "Chỗ đơn giản hóa".
4. **Đồ thị bắt buộc** (dùng `veDT`):
   - lượng chất tham gia hoặc sản phẩm theo thời gian;
   - lượng sản phẩm theo lượng chất đem dùng, có điểm gãy khi một chất hết (dùng `timGay`);
   - ảnh hưởng điều kiện (nhiệt độ, nồng độ, bột/lá, xúc tác): nút "📌 Lưu đường để so sánh", chồng 2–3 lần chạy;
   - chương có điện phân: m hoặc V theo I·t, có điểm gãy.
5. **`PHIEU`**: mỗi trạm 3–4 câu, số liệu ngẫu nhiên. Mỗi câu là object:
   `{kt, md, de, loai:'tn'|'so', pa (4 phương án, câu tn), da, lam (2 hoặc 3), dv, giai}`
   - `kt`: **chép nguyên văn** tên kiến thức trong `Danh-muc-kien-thuc.md`; `md`: Biết / Hiểu / Vận dụng.
   - Câu điền số phải ghi cách làm tròn ngay trong đề ("làm tròn đến hàng phần trăm"); chấm sai số 2 %.
   - `giai`: lời giải chi tiết từng bước.
6. **Mã trạm** (`tram` gửi về sổ): chữ thường không dấu, có tiền tố chương để không trùng, ví dụ `c1-thuyphan`, `c1-xaphong`, `c1-mo`. Trang giáo viên tự thêm cột cho mã trạm mới, không cần sửa sổ.
7. Đổi `TEN_TRAM`, `VID`, tiêu đề trang, các tab trạm (`data-t` và `id="t-…"`).

## 4. Quy ước bắt buộc
- Xem tốt trên **điện thoại** (Android/iOS) và máy tính; không cuộn ngang ở màn 390 px.
- Số thập phân dấu **chấm**. Khí đkc **24.79 L/mol**. **F = 96500 C/mol**. Tên chất theo IUPAC như sách KNTT.
- Không có nút hỏi AI; chỉ giải thích soạn sẵn.
- Đồ thị in đen trắng được (không phân biệt đường chỉ bằng màu).
- Ghi rõ chỗ đơn giản hóa; đúng mức chương trình.
- Repo công khai: không đưa mã GV, khóa AI, tên học sinh thật vào code.
- Không sửa `XEM-LAI.html`, `GIAO-VIEN.html`, `SoTheoDoi.gs`: phần nối đã có sẵn.

## 5. Kiểm tra trước khi nộp file
- Mở file trên điện thoại: đủ 4 tab, kéo thanh trượt không lỗi, đồ thị có điểm gãy đúng.
- Bảng điều khiển trình duyệt (F12 → Console) không có lỗi đỏ.
- Làm thử mỗi phiếu vài lần: đáp án khớp với kết quả trạm cùng số liệu.

## 6. Sau khi có file
Gửi file cho Claude ở kênh Mô phỏng 3D để: kiểm tra số liệu, đưa lên repo, thêm 1 dòng vào `DS_PTN` trong `XEM-LAI.html` (menu chọn chương) và thêm tên cột vào `PTN_TRAM` trong `GIAO-VIEN.html`. Chỉ sửa HTML thì **không** cần dán lại sổ.

**Lỗi Gemini hay mắc (đã gặp ở Chương 1):** bịa mã video YouTube (phải là clip có thật, nếu không thì để trống `ds: []` cho nút tìm kiếm); cho hiệu suất cân bằng thay đổi theo nhiệt độ một cách tùy tiện; bỏ sót phản ứng có trong SGK; câu phiếu cố định (cần số liệu ngẫu nhiên, đáp án tính bằng engine).
