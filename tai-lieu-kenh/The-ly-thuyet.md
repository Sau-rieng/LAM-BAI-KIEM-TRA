# Quy ước soạn THẺ LÝ THUYẾT cho lộ trình luyện tập HS yếu

Tải file này vào kênh ra đề (K1, K-Khao-bai…) cùng `Danh-muc-kien-thuc.md`.

## Thẻ lý thuyết dùng để làm gì

Sau mỗi bài kiểm tra, giáo viên giao **🎯 Lộ trình luyện tập** cho những em yếu. Mỗi em đi qua 3 bước:

1. **📘 Ôn lý thuyết.** Mỗi kiến thức em còn yếu có một thẻ. Em đọc thẻ, rồi phải trả lời đúng **1 câu kiểm tra hiểu** mới được sang bước 2.
2. **Luyện câu tương tự** cùng yêu cầu cần đạt với câu em làm sai.
3. **Kiểm tra lại 5 câu.** Mỗi câu có giờ riêng. Em làm ở nhà hoặc trên iPad ở trường.

Giáo viên xem bảng trước → sau của từng kiến thức, cho từng em.

Kiến thức nào chưa có thẻ thì em bỏ qua bước 1. Trang GV sẽ liệt kê những kiến thức còn thiếu thẻ để gửi kênh soạn.

## Định dạng file

File Excel có một tab tên **`LY THUYET`**. Dòng đầu là tiêu đề cột:

| Khoi | KienThuc | LyThuyet | Sgk | Hoi | A | B | C | D | DapAn | GiaiThich |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10 | Liên kết ion | (nội dung thẻ) | Hóa 10 KNTT tr. 62–63, mục I | Ion mang điện tích dương được gọi là | cation | anion | phân tử | đồng vị | A | Ion dương là cation, ion âm là anion. |

- **Khoi:** số khối (8, 9, 10, 11, 12).
- **KienThuc:** chép **nguyên văn** tên kiến thức trong `Danh-muc-kien-thuc.md`. Máy ghép thẻ với câu sai theo tên này.
- **Ghi đè:** nạp lại thẻ có cùng khối và cùng kiến thức thì thẻ mới **ghi đè** thẻ cũ.
- **Cách nạp:** dùng **📥 Nạp đề mới**, chọn file chỉ có tab `LY THUYET`, rồi bấm **📥 Nạp N thẻ lý thuyết**. Có thể để tab này chung file với đề.

## Viết nội dung thẻ (cột LyThuyet)

- **Độ dài:** ngắn, đọc trong khoảng 1 phút, tối đa khoảng 120 chữ.
- **Cấu trúc:**
  - 2–4 ý chính, mỗi ý một dòng, bắt đầu bằng "•". Muốn xuống dòng trong ô Excel thì bấm Alt+Enter.
  - Một ví dụ cụ thể ngay trong SGK.
  - Một dòng **"Dễ nhầm:"** nêu đúng lỗi học sinh hay mắc ở kiến thức này. Lấy lỗi này từ phương án sai được chọn nhiều nhất nếu có.
- **Định dạng:** được dùng `<b>…</b>` để in đậm từ khóa. Viết công thức bằng chữ thường: H₂O, Fe³⁺, 1s².
- **Nội dung:** chỉ dùng nội dung trong SGK (bộ Kết nối tri thức), có thể thêm số liệu chính xác. Ghi trang và mục ở cột **Sgk**.

## Câu kiểm tra hiểu (các cột Hoi … GiaiThich)

- **Số câu và loại:** 1 câu trắc nghiệm 4 phương án, mức **Biết hoặc Hiểu**. Trả lời được chỉ bằng nội dung trong thẻ.
- **Đáp án:** cột DapAn ghi A, B, C hoặc D.
- **Phương án sai:** chính là lỗi hay nhầm đã nêu ở dòng "Dễ nhầm".
- **GiaiThich:** gợi ý ngắn, hiện ra khi em trả lời sai. **Không** ghi thẳng đáp án, mà chỉ em đọc lại ý nào trong thẻ.
- **Không có câu hỏi:** có thể để trống các cột Hoi → GiaiThich. Khi đó em chỉ bấm "Em đã đọc và hiểu". Nên hạn chế cách này.

## Ví dụ một thẻ

```
LyThuyet:
• Nguyên tử kim loại dễ <b>nhường</b> electron → ion dương (<b>cation</b>), vd Na → Na⁺ + 1e.
• Nguyên tử phi kim dễ <b>nhận</b> electron → ion âm (<b>anion</b>), vd Cl + 1e → Cl⁻.
• Liên kết ion = lực hút tĩnh điện giữa cation và anion, vd NaCl.
Dễ nhầm: "nhường electron tạo anion" – sai, nhường electron tạo cation.
```

## Kiểm tra trước khi gửi

- [ ] Tên KienThuc trùng đúng danh mục và đúng khối.
- [ ] Thẻ ≤ 120 chữ, có ví dụ, có dòng "Dễ nhầm", có trang SGK.
- [ ] Câu kiểm tra hiểu trả lời được từ thẻ, DapAn đúng, GiaiThich không lộ đáp án.
