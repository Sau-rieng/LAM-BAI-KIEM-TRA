# Quy ước soạn KHẢO BÀI ĐIỀN KHUYẾT (kênh TAI LIEU KHAO BAI)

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
Trong một chu kì, theo chiều tăng dần của điện tích hạt nhân, bán kính nguyên tử [giảm dần].
Độ âm điện của các nguyên tố trong một chu kì [tăng dần].
- Tính kim loại [giảm dần], tính phi kim [tăng dần].
Công thức oxide cao nhất của nguyên tố nhóm IIIA là [R2O3].
Nước có công thức [H2O | nước].
```

- **Dòng đầu**: bắt đầu bằng `# ` rồi đến tên bài. Tên bài in trên tờ và hiện trong tài khoản học sinh.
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

## Bàn giao

- Gửi giáo viên **một khối văn bản** (đặt trong khung code để dễ chép), đúng định dạng trên, không thêm lời dẫn bên trong khối.
- Sau khối văn bản, liệt kê ngắn: trang SGK đã dùng và số chỗ trống.
- Giáo viên dán vào app. App báo lỗi nếu có ngoặc lẻ hoặc chỗ trống chưa có đáp án.
