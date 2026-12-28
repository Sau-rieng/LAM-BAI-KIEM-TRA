# Mẫu yêu cầu sửa app "Khám phá Hóa học" (dùng cho mọi kênh)

Các kênh (Project) **không tự sửa code**. Khi giáo viên muốn sửa hay thêm tính năng cho app, kênh gói yêu cầu theo mẫu dưới. Giáo viên dán yêu cầu đó vào **cuộc trò chuyện sửa code** (có quyền repo `Sau-rieng/LAM-BAI-KIEM-TRA`, đã đọc `BAN-GIAO.md`).

## Kênh làm gì

1. Hỏi lại cho rõ: muốn gì, ở trang nào (giáo viên / học sinh / làm bài), xem trên điện thoại hay máy tính.
2. Viết yêu cầu theo mẫu. **Không** ghi mã thật, tên/SBD/điểm học sinh hay nội dung đề chính thức vào yêu cầu.
3. Nếu có ảnh chụp màn hình, nhắc giáo viên gửi kèm ảnh sang cuộc trò chuyện sửa code.

## Mẫu

```
YÊU CẦU SỬA APP – từ kênh <tên kênh>
Trang: <GIAO-VIEN / XEM-LAI (tài khoản HS) / LAM-BAI / khác>
Màn hình / mục: <vd Kiểm tra → Ngân hàng & Ra đề → tab Ra đề>
Hiện tại: <app đang làm gì, có lỗi gì; ảnh chụp: có/không>
Mong muốn: <kết quả cuối cùng giáo viên cần>
Dữ liệu liên quan: <file mẫu, cột Excel, quy ước… nếu có – KHÔNG kèm dữ liệu học sinh thật>
Ưu tiên: <gấp / bình thường>
```

## Cuộc trò chuyện sửa code sẽ làm

- **Tính năng mới:** nêu các hướng làm để giáo viên chọn rồi mới làm.
- **Lỗi rõ ràng:** sửa luôn.
- **Kiểm thử:** thử ở cỡ điện thoại và máy tính, rồi đẩy lên GitHub.
- **Báo lại giáo viên:**
  - chỉ cần Ctrl+F5, **hoặc**
  - phải dán `SoTheoDoi.gs` mới: **dán sổ 10E01 trước**, thử ổn rồi mới dán các sổ còn lại.
- **Tài liệu kênh:** nếu quy ước kênh thay đổi, cập nhật file trong `tai-lieu-kenh/` và gửi lại để giáo viên thay file trong kênh.
