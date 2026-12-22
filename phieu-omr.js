/* PHIẾU TRẢ LỜI TRẮC NGHIỆM (đề giấy) – bố cục theo mẫu phiếu 2025, khổ A4, đơn vị mm.
   Một nguồn duy nhất cho cả IN PHIẾU (PHIEU.ve()) và QUÉT PHIẾU (PHIEU.o: tâm từng ô tô).
   KHÔNG đổi tọa độ khi đã in phiếu phát cho học sinh: phiếu cũ sẽ quét sai. Đổi bố cục thì tăng PHIEU.phienBan. */
(function () {
  var P = { phienBan: 2, w: 210, h: 297, r: 1.85 };
  // 4 ô vuông đen ở góc (căn ảnh khi quét), cạnh 6 mm + 2 vạch đen giữa 2 cạnh dài (6 × 3 mm, khác hình để máy không nhầm là góc)
  P.neo = [[11, 11], [199, 11], [11, 286], [199, 286]];
  P.neoPhu = [[11, 148], [199, 148]];
  P.canhNeo = 6;
  // ---- Số báo danh (8 cột) và mã đề (4 cột): hàng chữ số 0..9 ----
  var SO_Y0 = 33, SO_DY = 5.5;
  P.sbd = { x0: 139.4, dx: 4.6, cot: 8 };
  P.made = { x0: 180.4, dx: 4.6, cot: 4 };
  // ---- Phần I: 4 khối × 10 câu ----
  var KX = [18, 63, 108, 153];
  // ---- Tâm từng ô tô ----
  var o = { sbd: [], made: [], p1: [], p2: [], p3: [] };
  for (var c = 0; c < 8; c++) { o.sbd.push([]); for (var d = 0; d < 10; d++) o.sbd[c].push([P.sbd.x0 + c * P.sbd.dx, SO_Y0 + d * SO_DY]); }
  for (c = 0; c < 4; c++) { o.made.push([]); for (d = 0; d < 10; d++) o.made[c].push([P.made.x0 + c * P.made.dx, SO_Y0 + d * SO_DY]); }
  for (var q = 0; q < 40; q++) {
    var k = Math.floor(q / 10), i = q % 10, y = 111 + i * 5.1;
    o.p1.push([0, 1, 2, 3].map(function (j) { return [KX[k] + 11.5 + j * 7.3, y]; }));
  }
  for (q = 0; q < 8; q++) {
    var k2 = Math.floor(q / 2), nua = q % 2, x = KX[k2] + (nua ? 25.5 : 8.5);
    o.p2.push([0, 1, 2, 3].map(function (j) { return [[x, 184 + j * 4.4], [x + 7.5, 184 + j * 4.4]]; }));   // [Đúng, Sai]
  }
  var P3X = [18, 47.5, 77, 106.5, 136, 165.5];
  for (q = 0; q < 6; q++) {
    var x0 = P3X[q], cols = [0, 1, 2, 3].map(function (j) { return x0 + 9 + j * 5.2; });
    o.p3.push({ am: [cols[0], 221], phay: [[cols[1], 226], [cols[2], 226]],
      so: cols.map(function (cx) { var a = []; for (var dd = 0; dd < 10; dd++) a.push([cx, 231.5 + dd * 4.4]); return a; }) });
  }
  P.o = o;
  // Phiếu riêng từng em (mẫu QR): QR thay khối ô tô SBD (mặt trước) / ô tô 2 số cuối SBD (mặt sau). Vị trí các phần tô khác giữ nguyên.
  // QR mặt trước: "KPHH-PT <SBD>", mặt sau: "KPHH-PS <SBD>". Ô (mm): x, y, cạnh
  P.qrTruoc = { x: 141, y: 21.5, c: 29 };
  P.qrSau = { x: 176.5, y: 13.2, c: 17 };
  function eX(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  P.ve = function (opt) {
    opt = opt || {};
    var s = [], r = P.r;
    function T(x, y, t, a) { a = a || {}; s.push('<text x="' + x + '" y="' + y + '" font-size="' + (a.c || 3) + '"' + (a.b ? ' font-weight="700"' : '') + (a.i ? ' font-style="italic"' : '') + ' text-anchor="' + (a.n || 'start') + '">' + t + '</text>'); }
    function R(x, y, w, h, a) { a = a || {}; s.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (a.f || 'none') + '" stroke="' + (a.k || '#000') + '" stroke-width="' + (a.sw === undefined ? 0.3 : a.sw) + '"/>'); }
    function O(p) { s.push('<circle cx="' + p[0].toFixed(2) + '" cy="' + p[1].toFixed(2) + '" r="' + r + '" fill="#fff" stroke="#000" stroke-width="0.25"/>'); }
    function V(p, c2) { c2 = c2 || P.canhNeo; s.push('<rect x="' + (p[0] - c2 / 2) + '" y="' + (p[1] - c2 / 2) + '" width="' + c2 + '" height="' + c2 + '" fill="#000"/>'); }
    function L(x1, y1, x2, y2, w) { s.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#000" stroke-width="' + (w || 0.3) + '"/>'); }
    P.neo.forEach(function (p) { V(p); });
    P.neoPhu.forEach(function (p) { s.push('<rect x="' + (p[0] - 3) + '" y="' + (p[1] - 1.5) + '" width="6" height="3" fill="#000"/>'); });
    // ---- Đầu phiếu ----
    T(72, 21, 'PHIẾU TRẢ LỜI TRẮC NGHIỆM', { c: 5.2, b: 1, n: 'middle' });
    T(72, 28, 'Kỳ thi: ' + (opt.ky || '................................................'), { c: 3.4, n: 'middle' });
    T(17, 34.5, 'Bài thi: ' + (opt.bai || '..........................................') + '  Ngày thi: ....../....../20.....', { c: 3.4 });
    R(17, 39, 45, 49); L(17, 46, 62, 46); L(17, 62, 62, 62); L(17, 75, 62, 75);
    T(39.5, 44, 'Điểm', { c: 3.3, n: 'middle' });
    T(39.5, 67.5, 'Họ tên, chữ ký', { c: 3, n: 'middle' }); T(39.5, 71.5, 'của cán bộ coi thi 1', { c: 3, n: 'middle' });
    T(39.5, 80.5, 'Họ tên, chữ ký', { c: 3, n: 'middle' }); T(39.5, 84.5, 'của cán bộ coi thi 2', { c: 3, n: 'middle' });
    R(65, 39, 63, 49);
    ['1. Hội đồng thi: ......................................', '2. Điểm thi: .............................................', '3. Phòng thi số: .......................................',
     '4. Họ và tên thí sinh: ..............................', '5. Ngày sinh: ......./......./............. (Nam/Nữ)', '6. Chữ ký của thí sinh: ...........................'].forEach(function (t, i) { T(67, 45.5 + i * 7.6, t, { c: 3 }); });
    // ---- SBD + mã đề ----
    if (opt.qr) {   // phiếu riêng: QR + họ tên, lớp, SBD in sẵn (em không tô SBD)
      var Q = P.qrTruoc, x1q = P.sbd.x0 - P.sbd.dx / 2 - 0.8;
      T(P.sbd.x0 + 3.5 * P.sbd.dx, 18, '7. Học sinh (mã QR)', { c: 3.3, n: 'middle' });
      R(x1q, 20.5, 8 * P.sbd.dx + 1.6, 65.5, { sw: 0.3 });
      s.push('<image x="' + Q.x + '" y="' + Q.y + '" width="' + Q.c + '" height="' + Q.c + '" href="' + opt.qr + '" style="image-rendering:pixelated"/>');
      T(P.sbd.x0 + 3.5 * P.sbd.dx, Q.y + Q.c + 5, 'SBD ' + eX(opt.sbd || ''), { c: 4.2, b: 1, n: 'middle' });
      var ten = String(opt.ten || ''), w2 = ten.split(' '), d1 = '', d2 = '';
      w2.forEach(function (w) { if ((d1 + ' ' + w).trim().length <= 20 && !d2) d1 = (d1 + ' ' + w).trim(); else d2 = (d2 + ' ' + w).trim(); });
      T(P.sbd.x0 + 3.5 * P.sbd.dx, Q.y + Q.c + 10.5, eX(d1), { c: 3.4, b: 1, n: 'middle' });
      if (d2) T(P.sbd.x0 + 3.5 * P.sbd.dx, Q.y + Q.c + 15, eX(d2), { c: 3.4, b: 1, n: 'middle' });
      T(P.sbd.x0 + 3.5 * P.sbd.dx, Q.y + Q.c + (d2 ? 20 : 16), 'Lớp ' + eX(opt.lop || ''), { c: 3.3, n: 'middle' });
      T(P.sbd.x0 + 3.5 * P.sbd.dx, 84, 'Phiếu riêng – không đổi cho bạn', { c: 2.3, i: 1, n: 'middle' });
    } else T(P.sbd.x0 + 3.5 * P.sbd.dx, 18, '7. Số báo danh', { c: 3.3, n: 'middle' });
    T(P.made.x0 + 1.5 * P.made.dx, 18, '8. Mã đề thi', { c: 3.3, n: 'middle' });
    (opt.qr ? [[P.made, o.made]] : [[P.sbd, o.sbd], [P.made, o.made]]).forEach(function (g) {
      var a = g[0], x1 = a.x0 - a.dx / 2, w = a.cot * a.dx;
      for (var c3 = 0; c3 < a.cot; c3++) R(x1 + c3 * a.dx, 20.5, a.dx, 6, { sw: 0.25 });
      R(x1 - 0.8, SO_Y0 - 3.4, w + 1.6, 9 * SO_DY + 6.8, { sw: 0.3 });
      g[1].forEach(function (col) { col.forEach(O); });
    });
    for (var d2 = 0; d2 < 10; d2++) { if (!opt.qr) T(P.sbd.x0 - P.sbd.dx / 2 - 3.2, SO_Y0 + d2 * SO_DY + 1.1, String(d2), { c: 3.1, b: 1, n: 'middle' }); T(P.made.x0 + 3.5 * P.made.dx + 3.6, SO_Y0 + d2 * SO_DY + 1.1, String(d2), { c: 3.1, b: 1, n: 'middle' }); }
    V([176.6, 58], 2.6); V([176.6, 84], 2.6);
    // ---- Nền xám vùng trả lời ----
    R(14.5, 93, 181, 186, { f: '#ececec', k: 'none', sw: 0 });
    // ---- Phần I ----
    T(17, 99.5, 'PHẦN I', { c: 3.6, b: 1 });
    KX.forEach(function (x, k) {
      R(x, 102, 40, 58.5, { f: '#fff' });
      ['A', 'B', 'C', 'D'].forEach(function (L2, j) { T(x + 11.5 + j * 7.3, 106.3, L2, { c: 2.6, n: 'middle' }); });
      for (var i2 = 0; i2 < 10; i2++) T(x + 6.8, 111 + i2 * 5.1 + 1.1, String(k * 10 + i2 + 1), { c: 3.1, b: 1, n: 'end' });
      V([x + 42.5, 102.5], 2.6); V([x + 42.5, 160], 2.6);
    });
    o.p1.forEach(function (row) { row.forEach(O); });
    // ---- Phần II ----
    T(17, 166, 'PHẦN II', { c: 3.6, b: 1 });
    KX.forEach(function (x, k) {
      R(x, 168.5, 40, 32, { f: '#fff' }); L(x + 20, 168.5, x + 20, 200.5);
      [0, 1].forEach(function (n) { var cx = x + (n ? 25.5 : 8.5); T(cx + 3.75, 173.5, 'Câu ' + (k * 2 + n + 1), { c: 3.1, b: 1, n: 'middle' }); T(cx, 178.8, 'Đúng', { c: 2.6, n: 'middle' }); T(cx + 7.5, 178.8, 'Sai', { c: 2.6, n: 'middle' }); });
      ['a)', 'b)', 'c)', 'd)'].forEach(function (t, j) { T(x + 1.5, 184 + j * 4.4 + 1, t, { c: 2.9 }); });
      V([x + 42.5, 200], 2.6);
    });
    o.p2.forEach(function (c4) { c4.forEach(function (y) { O(y[0]); O(y[1]); }); });
    // ---- Phần III ----
    T(17, 207, 'PHẦN III', { c: 3.6, b: 1 });
    P3X.forEach(function (x, q2) {
      R(x, 209.5, 29.5, 66, { f: '#fff' });
      T(x + 3, 215, 'Câu ' + (q2 + 1), { c: 3.1, b: 1 });
      T(x + 3.6, 222.2, '−', { c: 3.6, b: 1, n: 'middle' }); T(x + 3.6, 227.2, ',', { c: 3.8, b: 1, n: 'middle' });
      for (var d3 = 0; d3 < 10; d3++) T(x + 3.6, 231.5 + d3 * 4.4 + 1.1, String(d3), { c: 3, b: 1, n: 'middle' });
      var c5 = o.p3[q2]; O(c5.am); c5.phay.forEach(O); c5.so.forEach(function (col) { col.forEach(O); });
      V([x + 14.75, 279.5], 2.6);
    });
    T(105, 293, 'Phiếu trả lời đề giấy · Khám phá Hóa học · mẫu ' + P.phienBan + (opt.qr ? ' QR' : '') + ' · Tô kín ô bằng bút chì đen hoặc bút bi đen' + (opt.qr ? ' · chỉ tô MÃ ĐỀ, không viết lên mã QR' : ''), { c: 2.4, i: 1, n: 'middle' });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm" font-family="Times New Roman, Times, serif">' + s.join('') + '</svg>';
  };
  // =====================================================================
  // MẶT SAU – PHIẾU TỰ LUẬN: 4 ô vuông góc + 1 hàng đầu (họ tên, lớp, tô 2 SỐ CUỐI SBD) + khung viết 2 cột.
  // Nhận dạng mặt sau: vạch ngang giữa mép trên (P.vachSau) + 8 ô vuông nhỏ ở mép trên/dưới (P.mocSau) – chỗ mặt trước để trống.
  // 2 số cuối SBD: hàng trên = chữ số hàng chục, hàng dưới = hàng đơn vị (P.o.sbd2: 2 nhóm × 10 ô, đọc như 2 cột SBD).
  P.vachSau = [105, 11];
  P.mocSau = [[57, 11], [81, 11], [129, 11], [153, 11], [57, 286], [81, 286], [129, 286], [153, 286]];
  P.sbd2 = { x0: 143, dx: 5.2, y: [20, 26] };
  P.o.sbd2 = P.sbd2.y.map(function (y) { var a = []; for (var d = 0; d < 10; d++) a.push([P.sbd2.x0 + d * P.sbd2.dx, y]); return a; });
  P.veSau = function (opt) {
    opt = opt || {};
    var s = [], r = P.r, a = P.sbd2;
    function T(x, y, t, b) { b = b || {}; s.push('<text x="' + x + '" y="' + y + '" font-size="' + (b.c || 3) + '"' + (b.b ? ' font-weight="700"' : '') + (b.i ? ' font-style="italic"' : '') + ' text-anchor="' + (b.n || 'start') + '">' + t + '</text>'); }
    function V(p, c2) { c2 = c2 || P.canhNeo; s.push('<rect x="' + (p[0] - c2 / 2) + '" y="' + (p[1] - c2 / 2) + '" width="' + c2 + '" height="' + c2 + '" fill="#000"/>'); }
    function L(x1, y1, x2, y2, w, dash) { s.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#000" stroke-width="' + (w || 0.3) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'); }
    P.neo.forEach(function (p) { V(p); });
    s.push('<rect x="' + (P.vachSau[0] - 4) + '" y="' + (P.vachSau[1] - 1.5) + '" width="8" height="3" fill="#000"/>');
    P.mocSau.forEach(function (p) { V(p, 2.6); });
    if (opt.qr) {   // phiếu riêng: QR thay ô tô 2 số cuối SBD
      var Q = P.qrSau;
      T(16, 22, 'Họ và tên: ' + eX(opt.ten || ''), { c: 3.6, b: 1 });
      T(16, 28.5, 'Lớp: ' + eX(opt.lop || '') + '   ·   SBD ' + eX(opt.sbd || '') + '   ·   PHẦN IV – TỰ LUẬN', { c: 3.4 });
      s.push('<image x="' + Q.x + '" y="' + Q.y + '" width="' + Q.c + '" height="' + Q.c + '" href="' + opt.qr + '" style="image-rendering:pixelated"/>');
      s.push('<rect x="15" y="33" width="180" height="246" fill="none" stroke="#000" stroke-width="0.3"/>');
      L(105, 33, 105, 279, 0.4);
      for (var yq = 41; yq < 279; yq += 8) { L(17, yq, 103, yq, 0.15, '0.6 1.2'); L(107, yq, 193, yq, 0.15, '0.6 1.2'); }
      T(105, 293, 'Mặt sau – tự luận · Khám phá Hóa học · phiếu riêng có mã QR · không viết đè lên mã QR và ô vuông đen', { c: 2.4, i: 1, n: 'middle' });
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm" font-family="Times New Roman, Times, serif">' + s.join('') + '</svg>';
    }
    // hàng đầu: họ tên, lớp + tô 2 số cuối SBD
    T(16, 22, 'Họ và tên: ' + '.'.repeat(52), { c: 3.4 });
    T(16, 28.5, 'Lớp: ' + '.'.repeat(18) + '   PHẦN IV – TỰ LUẬN', { c: 3.4 });
    T(a.x0 - 5, 16, 'Tô 2 số cuối SBD', { c: 2.8, b: 1, n: 'end' });
    T(a.x0 - 4.6, a.y[0] + 1, 'chục', { c: 2.7, n: 'end' }); T(a.x0 - 4.6, a.y[1] + 1, 'đơn vị', { c: 2.7, n: 'end' });
    for (var d = 0; d < 10; d++) T(a.x0 + d * a.dx, 16, String(d), { c: 2.8, b: 1, n: 'middle' });
    s.push('<rect x="' + (a.x0 - 3.4) + '" y="' + (a.y[0] - 3.2) + '" width="' + (9 * a.dx + 6.8) + '" height="' + (a.y[1] - a.y[0] + 6.4) + '" fill="none" stroke="#000" stroke-width="0.3"/>');
    P.o.sbd2.forEach(function (row) { row.forEach(function (p) { s.push('<circle cx="' + p[0].toFixed(2) + '" cy="' + p[1].toFixed(2) + '" r="' + r + '" fill="#fff" stroke="#000" stroke-width="0.25"/>'); }); });
    // khung viết 2 cột
    s.push('<rect x="15" y="33" width="180" height="246" fill="none" stroke="#000" stroke-width="0.3"/>');
    L(105, 33, 105, 279, 0.4);
    for (var y = 41; y < 279; y += 8) { L(17, y, 103, y, 0.15, '0.6 1.2'); L(107, y, 193, y, 0.15, '0.6 1.2'); }
    T(105, 293, 'Mặt sau – tự luận · Khám phá Hóa học · tô 2 số cuối SBD giống mặt trước · không viết đè lên ô vuông đen', { c: 2.4, i: 1, n: 'middle' });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm" font-family="Times New Roman, Times, serif">' + s.join('') + '</svg>';
  };
  window.PHIEU = P;
})();
