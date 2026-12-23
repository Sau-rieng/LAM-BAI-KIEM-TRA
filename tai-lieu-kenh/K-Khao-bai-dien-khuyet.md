# Quy ước soạn KHẢO BÀI ĐIỀN KHUYẾT (kênh TAI LIEU KHAO BAI)

Mỗi bài khảo có **2 cách làm**, cùng một nội dung:

1. **Trên giấy**: tờ điền khuyết. Học sinh luôn tự in được tờ này (có mã QR riêng) từ tài khoản của mình. Giáo viên chụp tờ đã làm, AI chấm nháp, giáo viên duyệt.
2. **Trên iPad/điện thoại**: giáo viên mở trên lớp như các bài khảo iPad khác. Các chỗ trống chuyển thành câu **chọn phương án**, câu **đúng/sai**, câu **điền số / dãy số các ý đúng**. Máy chấm ngay.

Vì vậy kênh giao **2 khối**: **Khối A** (bản giấy, quy ước dưới đây) và **Khối B** (bản iPad, xem mục cuối).

Tải file này vào kênh TAI LIEU KHAO BAI. Bài soạn đúng quy ước thì giáo viên chỉ cần **dán nguyên văn** vào trang giáo viên:
Kiểm tra → **📝 Khảo bài** → ➕ Khảo bài mới.
App tự làm các việc sau:
- tạo chỗ trống và đánh số (1), (2)…;
- lưu đáp án để AI chấm nháp;
- in tờ riêng cho từng em, có mã QR;
- gửi đoạn cho học sinh ôn trước.

## Định dạng (bắt buộc)

```
# Bài 7 – Xu hướng biến đổi tính chất của nguyên tử các nguyên tố trong một chu kì
@ipad: H10-B07-701
Trong một chu kì, theo chiều tăng dần của điện tích hạt nhân, bán kính nguyên tử [giảm dần].
Độ âm điện của các nguyên tố trong một chu kì [tăng dần].
- Tính kim loại [giảm dần], tính phi kim [tăng dần].
Công thức oxide cao nhất của nguyên tố nhóm IIIA là [R2O3].
Nước có công thức [H2O | nước].
```

- **Dòng đầu**: bắt đầu bằng `# ` rồi đến tên bài. Tên bài in trên tờ và hiện trong tài khoản học sinh.
- **Dòng thứ hai**: `@ipad: <mã đợt bản iPad>`, ví dụ `@ipad: H10-B07-701`. Dòng này nối bản giấy với bản iPad (khối B) và không in lên tờ. Nếu không có bản iPad thì bỏ dòng này.
- **Mỗi chỗ trống** là đáp án đặt trong ngoặc vuông: `[đáp án]`.
  - Học sinh **không thấy** chữ trong ngoặc.
  - Chỗ trống dài theo đáp án dài nhất.
- **Nhiều cách viết đúng** thì ngăn bằng dấu `|`, ví dụ `[H2O | nước]` hoặc `[giảm dần | giảm]`. AI chấp nhận mọi cách trong ngoặc.
- **Xuống dòng** thì xuống dòng bình thường. Dòng bắt đầu bằng `- ` sẽ thành gạch đầu dòng.
- **Công thức hóa học** viết liền, số viết thường: `H2SO4`, `Fe2O3`. App tự hạ chỉ số khi hiển thị (H₂SO₄).
  - Ion viết như `Fe3+`, `SO4 2-`.
  - Không dùng chỉ số Unicode, không chèn hình.
- **Không dùng** dấu `[` `]` cho việc gì khác ngoài chỗ trống.

## Nội dung

- Lấy từ **SGK Kết nối tri thức**, đúng trang giáo viên chỉ định: định nghĩa, khái niệm, quy luật, tính chất, công thức.
- **8–15 chỗ trống**, đủ để in vừa **1 mặt A4**, khoảng 5–10 phút làm bài.
- Mỗi chỗ trống chỉ là **1 từ khóa / cụm ngắn / công thức** (tối đa khoảng 4 từ). Không đục cả câu dài.
- Đáp án phải **duy nhất rõ ràng** trong ngữ cảnh. Nếu có từ đồng nghĩa thì liệt kê hết bằng `|`.
- Không đục 2 chỗ trống liền nhau. Giữa các chỗ trống phải có chữ gợi ý.
- Trải đều các ý chính của bài. Ưu tiên kiến thức trọng tâm học sinh hay nhầm.

## Khối B – bản iPad (làm trên lớp, máy chấm ngay)

Soạn đúng **`K-Khao-bai-5-phut.md`** (kèm `Mau-dinh-dang-de.md`, `Danh-muc-kien-thuc.md`, `Quy-uoc-chung.md`), mã đợt dãy **7xx**, trùng với mã ghi ở dòng `@ipad:` của khối A. Câu hỏi lấy từ **chính các chỗ trống của khối A**:

- **Phần I – chọn phương án** (phần chính): mỗi chỗ trống quan trọng thành 1 câu. Câu dẫn là câu trong đoạn, chỗ trống ghi `……`. Có 4 phương án gồm đáp án đúng và 3 phương án nhiễu là lỗi hiểu nhầm thật hay gặp (vd "tăng dần / giảm dần / không đổi / tăng rồi giảm").
- **Phần II – đúng/sai** (0–1 câu): 4 ý a–d là các câu trong đoạn. Ý sai được tạo bằng cách sửa đúng **một chỗ trống** thành phương án nhiễu.
- **Phần III – điền số / dãy số** (0–1 câu): cho 4–5 phát biểu đánh số (1), (2)… lấy từ đoạn, có phát biểu bị sửa sai, rồi hỏi "Liệt kê số thứ tự các phát biểu **đúng** theo thứ tự tăng dần". Đáp án tối đa 4 ký tự, ví dụ `134`. Hoặc hỏi một số đếm được trong đoạn.
- Cấu trúc theo bảng của `K-Khao-bai-5-phut.md`. Thường là 8 TN + 1 Đ/S, hoặc 8 TN + 1 TLN, trong 5 phút.
- Đủ đáp án, bảng kiến thức, mức độ, lời giải có trích trang SGK như mọi đề.
- Tên bài giống khối A, thêm "– Mã 701".

## Bàn giao

- **Khối A**: một khối văn bản trong khung code, đúng định dạng trên (dòng `#` tên bài, dòng `@ipad:` mã đợt, rồi đoạn có `[đáp án]`), không thêm lời dẫn bên trong khối. Giáo viên dán vào **📝 Khảo bài → ➕ Khảo bài mới**. App báo lỗi nếu có ngoặc lẻ hoặc chỗ trống chưa có đáp án.
- **Khối B**: đề iPad đúng `Mau-dinh-dang-de.md`. Giáo viên nạp ở **📥 Nạp đề mới**, rồi bật **⚡ Khảo bài** trên thẻ đề.
- Sau 2 khối, liệt kê ngắn: trang SGK đã dùng, số chỗ trống, cấu trúc bản iPad, mã đợt.
