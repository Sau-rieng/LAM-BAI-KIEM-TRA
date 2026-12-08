# Mở rộng app cho cả tổ (12–14 GV): dung lượng, tải, cách quản trị

Ghi lại ngày 07/12/2026 để hỏi lại khi cần. Hiện **chưa làm gì**: đang chờ chọn hướng ở mục 5.

## 1. Bài toán

- Cả tổ có khoảng 12–14 GV, dạy khoảng 57 lớp (từ 6A đến 12G, theo thời khóa biểu học kì 1, cột GV Hóa/Sinh/Lý/Tích hợp).
- Mỗi GV có **một tài khoản quản trị các lớp của mình**. Chỉ người lập app (tôi) được **sửa app**.
- Yêu cầu tải: kiểm tra **cùng lúc tối đa 4 lớp** (khoảng 160 HS).
- Câu hỏi đặt ra: có cần thuê host không, và nếu thuê thì cần dung lượng bao nhiêu.

## 2. Kết luận ngắn

- Giữ cách đang chạy (trang web trên GitHub Pages, dữ liệu trên Google Sheets và Drive) thì **không cần thuê host**.
- Chỗ dễ nghẽn là **giới hạn 30 lượt xử lý cùng lúc của mỗi tài khoản Google**, không phải dung lượng.
- Việc khó thật khi có 12 GV là **cập nhật code cho khoảng 90–100 sổ**.

## 3. Ước tính dữ liệu

- Mỗi cặp GV–lớp là một sổ, nên khoảng **90–100 sổ** và khoảng **2.300 HS**.
- Mỗi sổ khoảng 20 bài/năm (iPad, giấy, khảo bài). Cả tổ khoảng **80.000 bài làm/năm**.

| Dữ liệu | Ước tính mỗi năm | Đánh giá |
| --- | --- | --- |
| Dòng trong sổ (điểm, bài làm) | khoảng 800 dòng/sổ | Rất nhẹ, Google Sheets thoải mái |
| PDF bài làm (100–200 KB/bài) | 8–15 GB cả tổ | Mỗi GV giữ sổ trong Drive của mình thì khoảng 1 GB/người. Gói 15 GB miễn phí đủ nhiều năm |
| Ảnh phiếu giấy, ảnh vở, ảnh bảng | vài GB | Như trên |

- Nếu dồn hết vào **một** tài khoản thì 15 GB miễn phí chỉ đủ khoảng 1 năm. Khi đó cần mua Google One 100 GB.

## 4. Thi cùng lúc 4 lớp (khoảng 160 HS)

Giới hạn của Google Apps Script áp dụng cho cả tài khoản miễn phí và Workspace:
- **30 lượt xử lý cùng lúc cho mỗi tài khoản**.
- Mỗi lượt chạy tối đa 6 phút.

Lúc nộp bài, mỗi bài mất vài giây vì phải tạo PDF. Lượt nào vượt quá 30 thì bị **từ chối ngay**, không xếp hàng chờ.

| Trường hợp | Kết quả |
| --- | --- |
| 4 lớp của **4 GV khác nhau**, mỗi GV giữ sổ trong tài khoản riêng | Mỗi lớp khoảng 40 HS dùng riêng 30 lượt, nên **ổn** |
| 4 lớp cùng **một tài khoản** | 160 HS dùng chung 30 lượt. Lúc hết giờ (nhất là khảo bài, cả lớp tự nộp cùng giây) sẽ có em bị báo lỗi |

- Bài không mất: bài vẫn lưu trên máy em, có nút "Gửi lại". Nhưng hiện em phải tự bấm.
- **Nên làm dù chọn hướng nào:** tự gửi lại sau vài giây ngẫu nhiên khi bị nghẽn. Việc này sửa trang làm bài, nhỏ và chưa làm.

## 5. Các hướng quản trị cho nhiều GV (chưa chọn)

Hiện mỗi lần sửa phải dán SoTheoDoi.gs vào từng sổ. Với 8 sổ thì còn làm được, với 90–100 sổ thì không làm tay nổi.

**1. Mỗi GV giữ sổ của mình, tôi cập nhật một lần cho tất cả bằng công cụ tự động (khuyên dùng)**
- Tải và dung lượng chia đều cho từng GV, dữ liệu lớp nào thuộc GV đó.
- GV phải chia sẻ quyền sửa sổ cho tôi.
- Cần kiểm tra trước: khi tôi triển khai phiên bản thay cho GV thì Google tính lượt xử lý và lưu file vào tài khoản nào.

**2. Một máy chủ chung do tôi giữ, đọc tất cả các sổ**
- Cập nhật dễ nhất: sửa một lần, một phiên bản.
- Nhưng cả tổ dùng chung 30 lượt cùng lúc, nên thi 4 lớp cùng lúc dễ nghẽn. Dung lượng cũng dồn về một tài khoản.

**3. Dùng tài khoản Google Workspace for Education của trường (nếu trường có)**
- Dung lượng chung lớn, các hạn mức theo ngày cao hơn (ví dụ gọi mạng 100.000 lần/ngày so với 20.000).
- Vẫn bị giới hạn 30 lượt cùng lúc mỗi tài khoản.
- Có thể kết hợp với hướng 1.

Việc cần làm thêm với hướng nào cũng phải có:
- Mỗi GV một mã quản trị riêng và chỉ thấy lớp mình.
- Chỉ tôi được sửa app.
- Mỗi GV có kho đề riêng hoặc dùng kho chung của tổ.
- Danh mục kiến thức dùng chung để thống kê cả tổ.

## 6. Nếu vẫn muốn thuê host riêng

- **Cấu hình đủ dùng:** máy chủ ảo (VPS) 2 nhân, 4 GB RAM, ổ SSD 80–100 GB. Mức này dư cho khoảng 160 HS cùng lúc và 10–15 GB PDF mỗi năm.
- **Chi phí:** thường vài trăm nghìn đồng mỗi tháng, cộng tên miền khoảng vài trăm nghìn đồng mỗi năm.
- **Cái giá thật:**
  - Phải **viết lại toàn bộ phần máy chủ** (SoTheoDoi.gs hơn 5.000 dòng) và chuyển dữ liệu sang.
  - Phải tự lo sao lưu, bảo mật dữ liệu học sinh và vận hành.
- **Đánh giá:** chưa nên thuê host lúc này.

## Nguồn

- Google Apps Script – Quotas: https://developers.google.com/apps-script/guides/services/quotas
- Thảo luận về giới hạn người dùng đồng thời của Web App: https://groups.google.com/g/google-apps-script-community/c/qUUGk6G1AnA
