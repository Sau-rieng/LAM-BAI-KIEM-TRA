# Bàn giao: Phòng thí nghiệm ảo Hóa 12 (chuyển sang kênh Mô phỏng 3D)

Dán toàn bộ file này vào kênh Mô phỏng 3D để bắt đầu. GV đã duyệt các lựa chọn dưới đây ("làm theo khuyên dùng").

## Quyết định của GV
- **Kiểu phòng:** kết hợp: các **trạm theo thí nghiệm SGK** là chính, thêm **phòng mở** (HS tự chọn chất, điều kiện, lượng chất) dùng chung kho chất.
- **Làm mẫu trước:** chương **Pin điện và điện phân** (Hóa 12 KNTT, Bài 15 Thế điện cực và nguồn điện hóa học, Bài 16 Điện phân). Sau khi GV duyệt mới nhân rộng ra: ester–lipid, carbohydrate, amine–amino acid–protein, polymer, kim loại, nhóm IA–IIA, kim loại chuyển tiếp.
- **Phiếu nhiệm vụ chấm tự động**, ghi kết quả vào sổ lớp để GV biết em nào đã làm, đúng bao nhiêu.
- **Không có nút hỏi AI.** Chỉ dùng giải thích soạn sẵn; HS thắc mắc thì dùng "Hỏi thầy/cô" đã có.
- **Bắt buộc có đồ thị** (GV yêu cầu thêm):
  - lượng chất tham gia hoặc sản phẩm theo thời gian;
  - lượng sản phẩm theo lượng chất đem dùng, thấy rõ điểm gãy khi một chất hết;
  - ảnh hưởng của điều kiện (nhiệt độ, nồng độ, dạng bột/lá, xúc tác), chồng 2–3 lần chạy để so sánh;
  - điện hóa: khối lượng hoặc thể tích theo I·t, kèm điểm gãy theo thứ tự điện phân.

  Đồ thị phải in đen trắng được: phân biệt đường bằng nét liền, nét đứt và ký hiệu, không chỉ bằng màu. Có con trỏ hoặc thanh kéo để đọc số liệu.
- Phản ứng lấy từ **bộ dữ liệu soạn sẵn theo SGK**, không để máy tự suy đoán. Cặp chất không có trong dữ liệu thì báo "không phản ứng" kèm lý do.

## Quy ước chung (giữ như các trang mô phỏng khác)
- Xem tốt trên **điện thoại** (Android/iOS) và máy tính, không làm ưu tiên cho iPad. Phải kiểm tra ở cả 2 cỡ màn hình.
- Số thập phân dùng **dấu chấm**. Thể tích khí ở đkc dùng **24.79 L/mol**. **F = 96500 C/mol** (theo đề thi). Câu hỏi nào có làm tròn thì phải ghi rõ cách làm tròn ngay trong đề.
- Mỗi thí nghiệm có link **"▶ Xem thí nghiệm thật"** (YouTube) đặt dưới mô phỏng, kèm dòng "Clip khác" và "Tìm thêm" như các trang `tai-nguyen/tai-len`.
- Dữ liệu ngoài SGK được dùng nếu chính xác. Dùng tên chất theo IUPAC như sách KNTT.
- Nếu làm 3D thì nhẹ, không cài thêm gì, mượt trên điện thoại yếu. Nếu nặng quá thì dùng 2D vector.

## Số liệu E° (khớp trang Bài 15 đã có: tl-261124-203820.html)
Mg²⁺/Mg −2.356 · Al³⁺/Al −1.676 · Zn²⁺/Zn −0.762 · Fe²⁺/Fe −0.440 · Ni²⁺/Ni −0.257 · Sn²⁺/Sn −0.137 · Pb²⁺/Pb −0.126 · 2H⁺/H₂ 0.000 · Cu²⁺/Cu +0.340 · Fe³⁺/Fe²⁺ +0.771 · Ag⁺/Ag +0.799

Nguyên tử khối: Mg 24, Al 27, Zn 65, Fe 56, Ni 59, Sn 119, Pb 207, Cu 64, Ag 108, Na 23, Cl 35.5.

## Bản phác thiết kế (chưa code)

**Trạm 🔋 Pin điện hóa**
- HS chọn 2 kim loại cùng dung dịch muối của chúng, nồng độ, thể tích, khối lượng điện cực, I (mA) và thời gian.
- Trang hiện:
  - E°pin = E°(cathode) − E°(anode), anode và cathode;
  - các bán phản ứng và phương trình tổng (cân bằng theo bội chung nhỏ nhất số electron);
  - vôn kế;
  - hoạt hình electron chạy ở mạch ngoài và ion đi qua cầu muối KNO₃.
- Đồ thị khối lượng anode và cathode, nồng độ cation theo thời gian. Pin dừng khi cation ở cực cathode hết hoặc anode tan hết (điểm gãy).
- Hai kim loại giống nhau thì báo E = 0, không tạo thành pin.

**Trạm ⚡ Điện phân**
- Các hệ: dd CuSO₄, CuCl₂, AgNO₃, NaCl có màng ngăn, hỗn hợp CuSO₄ + NaCl (dạng hay ra đề), NaCl nóng chảy, Al₂O₃ nóng chảy (có cryolite; anode than chì bị đốt thành CO, CO₂), tinh luyện đồng.
- Thứ tự ở catot: Ag⁺ → Cu²⁺ → H₂O (sinh H₂ và OH⁻). Thứ tự ở anot trơ: Cl⁻ → H₂O (sinh O₂ và H⁺).
- Tính ne = I·t/F, chia từng giai đoạn. Đồ thị:
  - khối lượng kim loại ở catot theo t;
  - V khí H₂, Cl₂, O₂ và V tổng theo t, có điểm gãy;
  - khối lượng dung dịch giảm.
- Cho biết môi trường dung dịch sau điện phân (acid, base hay trung tính) theo lượng H⁺ và OH⁻ sinh ra. Mô tả hiện tượng theo thời điểm đang xem.

**Trạm 🧪 Ống nghiệm (phòng mở)**
- Chất rắn: Mg, Al, Zn, Fe, Ni, Sn, Pb, Cu, Ag, dạng lá hoặc bột.
- Dung dịch: HCl, H₂SO₄ loãng, H₂O, muối của từng kim loại, FeCl₃.
- Kim loại khử lần lượt các chất oxi hóa theo E° giảm dần, khi E°(chất oxi hóa) > E°(Mⁿ⁺/M). Các trường hợp riêng:
  - Fe³⁺ → Fe²⁺ trước, rồi Fe²⁺ → Fe nếu kim loại là Mg, Al hoặc Zn;
  - Fe tác dụng với Ag⁺ dư: Fe²⁺ + Ag⁺ → Fe³⁺ + Ag;
  - Pb với HCl hoặc H₂SO₄ loãng: coi như không phản ứng vì lớp PbCl₂/PbSO₄ ít tan bao phủ;
  - Al và Mg với nước ở nhiệt độ thường: không phản ứng.
- Tính chất hết, chất dư, khối lượng chất rắn sau phản ứng (thanh kim loại tăng hay giảm), V H₂.
- Điều kiện ảnh hưởng tốc độ: dạng bột hay lá, đun nóng, nồng độ, nhỏ vài giọt CuSO₄ (ăn mòn điện hóa làm H₂ thoát ra nhanh hơn). Có nút "Lưu đường để so sánh".
- Đồ thị quét: lượng sản phẩm theo khối lượng kim loại đem dùng, có điểm gãy.

**Cơ chế:** từng bước có hoạt hình: nhường và nhận electron tại bề mặt kim loại, dòng e và dòng ion, quá trình xảy ra ở từng điện cực.

**📝 Phiếu nhiệm vụ:** mỗi trạm 3–4 câu, số liệu ngẫu nhiên, đáp án tính bằng chính engine của trang. Có câu trắc nghiệm và câu điền số (cho sai số khoảng 1–2 %). Nộp xong hiện lời giải chi tiết.

## Gắn vào hệ thống (repo Sau-rieng/LAM-BAI-KIEM-TRA)
- **Trang mới:** `PHONG-THI-NGHIEM.html` ở thư mục gốc repo, một file tự chứa toàn bộ.
- **Đăng nhập HS:** trong `XEM-LAI.html` thêm nút "🧪 Phòng thí nghiệm ảo". Trước khi mở trang, nút này lưu vào `sessionStorage['ptn_hs']` các thông tin `{url: lopChon.url, mahs, maxem, hoten, lop}`. Nếu không có thông tin này, trang vẫn chạy nhưng báo "kết quả không lưu".
- **Sổ (`apps-script/SoTheoDoi.gs`):**
  - Tab `PHONG TN` gồm các cột: ThoiGian | MaHS | HoTen | Tram | Dung | Tong | ChiTiet.
  - HS: thêm `hs_ptn_nop` vào switch HS. Kiểm tra bằng `kiemHS(d)` (SBD và mã xem), rồi ghi một dòng bằng `ghiDong`.
  - GV: thêm `gv_ptn` (vừa ở case-list vừa có dòng `if (d.action===…)`). Trả về, cho mỗi em và mỗi trạm: số lần làm, điểm cao nhất, lần làm gần nhất.
- **Trang GV (`GIAO-VIEN.html`):** thêm ô "🧪 Phòng thí nghiệm ảo" ở trang chủ. Bấm vào mở bảng theo lớp: học sinh × trạm, hiện điểm cao nhất và số lần làm.
- **Quy trình push:** commit thẳng vào main (`git fetch -q origin main && git rebase -q FETCH_HEAD && git push -q origin HEAD:main`). Cuối commit có dòng trailer Co-Authored-By và Claude-Session.
- **Sau khi sửa sổ, nhắc GV 3 bước:**
  1. Dán `SoTheoDoi.gs` vào **tất cả** sổ: 10E01, 12G01, 12G02, 12CLB, 12AFTER, 9D01, 9D03, DEMO.
  2. Triển khai → Quản lý → ✎ → Phiên bản mới.
  3. Ctrl+F5.

  Nếu chỉ sửa HTML thì không cần dán lại sổ.
- **Bảo mật:** repo để công khai, nên không đưa mã GV, khóa AI hay tên học sinh thật vào code.
