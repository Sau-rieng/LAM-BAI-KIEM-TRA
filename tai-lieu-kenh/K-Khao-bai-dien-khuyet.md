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

## Làm thẳng trên iPad ngay trên đoạn (cách giáo viên chọn 23/12/2026 – khuyên dùng)

Đây là cách iPad chính: học sinh làm ngay trên đoạn điền khuyết, **không cần soạn Khối B**. Khối B (đề iPad riêng, mã 7xx) chỉ soạn khi giáo viên yêu cầu.

Bài có ít nhất một chỗ trống dạng dưới đây là **bài iPad**. Thầy/cô bấm **▶ Mở cho lớp … làm**, học sinh vào 📝 Khảo bài trong tài khoản để làm, nộp xong máy chấm ngay. Bài iPad vẫn in giấy được như cũ.

| Dạng | Viết trong bài | Trên iPad |
| --- | --- | --- |
| Chỗ chọn | `[đáp án đúng ~ sai 1 ~ sai 2]` | Nhấp vào chỗ trống, hiện danh sách lựa chọn (xếp theo ABC) để chọn |
| Đúng/Sai | `[ĐS: Đ]` hoặc `[ĐS: S]` đặt cuối phát biểu | Hai nút **V** (đúng) và **X** (sai) |
| Ô số | `[#134]`, `[#2]`, `[#1.5]` | Ô gõ số |

- **Chỗ chọn**: đáp án đúng viết **đầu tiên**, các lựa chọn sai sau, ngăn bằng `~`. Nên có 3 lựa chọn (tối đa 4). Lựa chọn sai là lỗi hay nhầm thật, cùng loại với đáp án.
- **Ô số** dạng dãy thứ tự (vd "các phát biểu đúng là", "thứ tự tăng dần là"): chỉ ghi chữ số liền nhau, `[#134]`. Học sinh gõ "1 3 4" hay "1,3,4" đều được. Đề ghi rõ cách ghi, vd "(ghi số thứ tự tăng dần, vd 13)". Số thập phân dùng dấu chấm.
- **Tiêu đề mục**: dòng bắt đầu bằng `## `, vd `## A. KHÁI NIỆM`.
- **Bảng**: mỗi hàng là một dòng bắt đầu và kết thúc bằng `|`, hàng đầu là tiêu đề, hàng thứ hai là `|---|---|`. Ô trong bảng đặt chỗ trống như bình thường.
- **Nối cột**: liệt kê các ý a, b, c, d trên một dòng, rồi mỗi ý cột trái là một chỗ chọn `[d ~ a ~ b ~ c]`.
- Công thức có ngoặc vuông thì viết bằng ngoặc tròn: `H2N-(CH2)4-CH(NH2)-COOH`.
- Bài iPad có thể dài hơn 1 mặt A4 (30–50 chỗ trống), làm khoảng 10–15 phút.
- Đáp án chỉ hiện cho học sinh sau khi thầy/cô bấm **👁 Cho HS xem đáp án** (sau khi cả lớp nộp).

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

## Tờ in khổ ngang 2 cột (giáo viên yêu cầu 25/12/2026)

- Trang giáo viên → 📝 Khảo bài → mở bài → chọn lớp → **🖨 In tờ ngang 2 cột**, chọn **Mặt sau** là bài thứ hai: mỗi em 1 tờ A4 ngang in 2 mặt (lật cạnh ngắn), mỗi mặt 1 bài chia 2 cột.
- Mỗi mặt in sẵn **họ tên, lớp, SBD** của em và **mã QR riêng của bài đó**. HS quét mã → vào thẳng bài trong tài khoản (chỉ cần nhập mã xem bài). GV chụp tờ đã làm thì app vẫn đọc mã QR để gắn đúng em.
- Trên giấy: chỗ chọn hiện thành `(n) ……… [lựa chọn ; lựa chọn ; …]` – em chọn rồi ghi vào chỗ chấm, ô Đúng/Sai là ô ☐ ghi V/X, ô số là chỗ chấm.
- Muốn vừa 1 mặt: khoảng 45–50 chỗ trống, mỗi chỗ chọn 4–5 lựa chọn ngắn. Nếu dài quá, cửa sổ in báo ⚠ tên bài bị cắt.
- Mỗi bài 1 file .txt (dòng đầu `# Hóa 12 – Bài 15: …`); ion viết bằng chỉ số trên Unicode (Cu²⁺), không viết Cu2+ (app sẽ hạ số 2 xuống).
- Học sinh tự in: tài khoản HS → **🖨 In tư liệu** (thay ô Nhãn vở cũ) có 4 tab: Nhãn vở · Phiếu làm bài kiểm tra · Tập làm bài · Phiếu khảo bài. Tab Phiếu khảo bài liệt kê từng bài (in 1 bài/mặt hoặc chọn 2 bài in 1 tờ 2 mặt); bài mới gửi hiện số đỏ trên ô và trên tab. Cần dán SoTheoDoi.gs mới (25/12/2026) để tờ HS tự in có đủ các lựa chọn.
- **Hình minh hoạ**: một dòng riêng `@hinh: https://sau-rieng.github.io/LAM-BAI-KIEM-TRA/hinh/<mã>/<tệp>.png | ghi chú` (ảnh đen trắng, đẩy vào `hinh/<mã>/` của repo, vd `hinh/H12-B16/hinh1-2.png`). Hình hiện trên iPad và trên tờ in; trên hình chỉ ghi kí hiệu (a), (b), (1)… để hỏi bằng chỗ chọn, không ghi đáp án lên hình. Mỗi hình chiếm khoảng 4 dòng, nên bớt chỗ trống cho vừa 1 mặt.

## Một bản in = 1 tờ 2 mặt, không bỏ trống (giáo viên chốt 26/12/2026)

- **Bài riêng soạn theo cặp: 2 bài liền nhau trên 1 bản in** (vd Bài 15 + Bài 16): **1 file .txt chứa 2 bài**, mỗi bài bắt đầu bằng dòng `# Tên bài` của nó. Mỗi bài vừa **1 mặt** (khoảng 45–50 chỗ trống).
  ```
  # Hóa 12 – Bài 15: Thế điện cực chuẩn
  @ipad: H12-B15-701
  … nội dung bài 15 …
  # Hóa 12 – Bài 16: Điện phân
  @ipad: H12-B16-701
  … nội dung bài 16 …
  ```
  - App lưu thành **2 bài khảo riêng** (chấm riêng, làm iPad riêng, điểm TX riêng) và **tự ghép in chung 1 tờ**: mặt 1 bài đầu, mặt 2 bài sau.
  - GV gửi 1 bài là gửi luôn bài ghép. Học sinh bấm **🖨 In tờ khảo bài** là ra 1 tờ 2 mặt, không phải cài đặt gì. In 2 mặt, lật theo cạnh ngắn.
  - Bài lẻ (cuối chương không có bài cặp): soạn 1 bài, in 1 mặt. GV ghép sau được ở mục **🔗 In chung 1 tờ với** khi mở bài.
  - **Giữ chữ cỡ 9, ưu tiên phần khảo bài.** Dài hơn 1 mặt: app **bỏ bớt mục luyện tập trên giấy** (mục `##` có chữ Đúng hay sai / Trả lời ngắn / Luyện tập / Bài tập / Vận dụng / Củng cố), bỏ từ mục dưới cùng lên đến khi vừa. Các chỗ trống bị bỏ **không tính điểm khi chấm ảnh**; làm trên iPad vẫn đủ. Bỏ hết luyện tập vẫn chưa vừa thì mới thu nhỏ chữ (tối thiểu 7.5pt) – nên bớt nội dung.
  - Vì vậy: đặt phần khảo bài (lý thuyết) lên trước, mục luyện tập để cuối, tiêu đề mục ghi rõ như trên.
- **Làm trên máy (iPad) luôn riêng từng bài** (mã đợt 7xx riêng mỗi bài), trừ khi GV tự đặt 1 bài kiểm tra gồm nhiều bài.
- **Bài ôn tập chương = 1 bài, 2 mặt.** Tên bài có "Ôn tập" hoặc "Chương" (vd `# Hóa 12 – Ôn tập chương 6: Pin điện và điện phân`). Soạn khoảng 90–100 chỗ trống; chỗ chia mặt ghi một dòng riêng `--- MẶT SAU ---` (không ghi thì app chia đôi đều). Mặt sau in lại họ tên, SBD, QR, ghi "Mặt 2". Bài chương không ghép với bài khác.
- Tờ in không còn dòng tiêu đề/đường dẫn của trình duyệt nếu trong hộp thoại in bỏ chọn **Đầu trang và chân trang** (lề **Không có**) – trình duyệt nhớ cho lần sau.
