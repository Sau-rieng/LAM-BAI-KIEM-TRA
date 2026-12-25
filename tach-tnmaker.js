/* tach-tnmaker.js – Tách điểm Lý / Hóa / Sinh từ PDF "Bai cham_TNxxx" của TNMaker (KHTN 6–9)
 * Quy ước: tai-lieu-kenh/K-Cham-KHTN-phan-mon.md
 *  - docChu(text)          : đọc SBD, mã đề, P1, P2, P3, Tổng từ lớp chữ của trang
 *  - canAnh(img)           : tìm ô vuông đen → phép biến đổi mm (mẫu phiếu) → px (ảnh)
 *  - docVong(img, H)       : màu vòng TNMaker khoanh ở từng ô (xanh / đỏ / vàng / tô không vòng)
 *  - cham(doc, chu, de)    : điểm từng câu, cộng theo phân môn, đối chiếu, cờ lỗi tô
 * img = { w, h, data: RGBA (Uint8ClampedArray) }
 */
(function (G) {
  'use strict';
  // ---------------- Mẫu phiếu TNMaker Phieu_TLTN_SBD8_MaDe4_A4 (mm, gốc trên-trái A4) ----------------
  var NEO_LON = [[18.4, 35.8], [135.3, 35.8], [191.1, 35.8], [18.4, 111.4], [134.5, 111.4], [191.1, 111.4], [18.4, 291.0], [191.1, 291.0]];
  var NEO_NHO = [[170.4, 79.2], [170.4, 106.3], [64.2, 123.7], [104.8, 123.7], [145.4, 123.7], [64.2, 172.2], [104.8, 172.2], [145.4, 172.2],
    [64.2, 179.1], [104.8, 179.1], [145.4, 179.1], [64.2, 207.6], [104.8, 207.6], [145.4, 207.6], [52.7, 211.1], [78.7, 211.1], [130.7, 211.1],
    [156.7, 211.1], [52.7, 284.4], [78.7, 284.4], [104.7, 284.4], [130.7, 284.4], [156.7, 284.4]];
  var P1X = [[33.6, 41.9, 50.0, 58.0], [74.3, 82.5, 90.5, 98.5], [114.8, 122.9, 131.1, 139.1], [155.5, 163.7, 171.8, 179.7]];
  var P1Y = [130.4, 134.6, 138.7, 142.8, 147.1, 151.5, 155.6, 159.7, 163.9, 168.2];
  var P2X = [[33.6, 41.8], [50.1, 58.0], [74.4, 82.5], [90.6, 98.8], [114.9, 123.0], [131.4, 139.5], [155.7, 163.8], [171.9, 180.0]];
  var P2Y = [191.1, 195.3, 199.4, 203.6];
  var P3X = [[32.4, 38.0, 43.6, 49.2], [58.3, 63.8, 69.4, 75.1], [84.2, 89.8, 95.4, 101.0], [110.2, 116.0, 121.5, 127.2], [136.3, 141.9, 147.5, 153.1], [162.3, 167.8, 173.3, 179.1]];
  var P3Y = [237.2, 241.3, 245.8, 250.2, 254.4, 258.6, 262.9, 267.2, 271.5, 275.9];
  var SBD_X = [139.3, 143.1, 146.9, 150.7, 154.5, 158.2, 161.9, 165.7], MA_X = [175.1, 178.9, 182.7, 186.4];
  var SO_Y = [54.8, 60.2, 65.6, 70.9, 76.3, 81.9, 87.4, 92.8, 98.2, 103.6];
  var MAU = {
    sbd: SBD_X.map(function (x) { return SO_Y.map(function (y) { return [x, y]; }); }),
    made: MA_X.map(function (x) { return SO_Y.map(function (y) { return [x, y]; }); }),
    neo: NEO_LON.map(function (p) { return { x: p[0], y: p[1], c: 5 }; }).concat(NEO_NHO.map(function (p) { return { x: p[0], y: p[1], c: 2.5 }; })),
    // p1[q-1] = 4 ô A B C D (q = 1..40)
    p1: (function () { var o = []; for (var k = 0; k < 4; k++) for (var r = 0; r < 10; r++) o.push(P1X[k].map(function (x) { return [x, P1Y[r]]; })); return o; })(),
    // p2[c-1][y] = [ô Đúng, ô Sai] (c = 1..8, y = a..d)
    p2: P2X.map(function (xs) { return P2Y.map(function (y) { return [[xs[0], y], [xs[1], y]]; }); }),
    // p3[c-1] = { am, phay[2], so[cột 0..3][chữ số 0..9] } (c = 1..6)
    p3: P3X.map(function (xs) {
      return { am: [xs[0], 228.4], phay: [[xs[1], 232.6], [xs[2], 232.6]], so: xs.map(function (x) { return P3Y.map(function (y) { return [x, y]; }); }) };
    })
  };
  var K10 = [0, 0.2, 0.4, 0.7, 1];
  var TEN_PM = { LY: 'Lý', HOA: 'Hóa', SINH: 'Sinh' };

  // ---------------- 1. Lớp chữ ----------------
  function docChu(t) {
    t = String(t || '').normalize('NFC').replace(/\s+/g, '');   // pdf.js có thể chèn khoảng trắng giữa chữ ("S Ố BÁO", "T ổ ng")
    var r = { sbd: '', made: '', p1: null, p2: null, p3: null, tong: null, loi: [] };
    var m = /S[ỐO]\s*B[ÁA]O\s*DANH\s*:?\s*([0-9\-]{4,12})/i.exec(t); if (m) r.sbd = m[1];
    m = /M[ÃA]\s*[ÐĐD][ỀE]\s*:?\s*(\d{1,4})/i.exec(t); if (m) r.made = String(Number(m[1]));
    m = /P1\s*:\s*(\d+)\s*\/\s*(\d+)/i.exec(t); if (m) r.p1 = Number(m[1]);
    m = /P2\s*:\s*(\d+)\s*\/\s*4\s*;\s*(\d+)\s*\/\s*4/i.exec(t); if (m) r.p2 = [Number(m[1]), Number(m[2])];
    else { m = /P2\s*:\s*((?:\d+\s*\/\s*4\s*;?\s*)+)/i.exec(t); if (m) r.p2 = m[1].split(';').filter(function (x) { return /\d/.test(x); }).map(function (x) { return Number(x.split('/')[0]); }); }
    m = /P3\s*:\s*(\d+)\s*\/\s*(\d+)/i.exec(t); if (m) r.p3 = Number(m[1]);
    m = /T[ổo]ng\s*:\s*([0-9]+(?:[.,][0-9]+)?)/i.exec(t); if (m) r.tong = Number(m[1].replace(',', '.'));
    if (!r.sbd) r.loi.push('không đọc được SBD'); else if (!/^\d{8}$/.test(r.sbd)) r.loi.push('SBD chưa đủ (' + r.sbd + ')');
    if (!r.made) r.loi.push('không đọc được mã đề');
    return r;
  }

  // ---------------- 2. Căn ảnh ----------------
  function xam(img) {
    var n = img.w * img.h, g = new Uint8Array(n), d = img.data;
    for (var i = 0, j = 0; i < n; i++, j += 4) g[i] = (d[j] * 3 + d[j + 1] * 6 + d[j + 2]) / 10;
    return g;
  }
  // Ô vuông đen: vùng tối liền, gần vuông, đặc
  function timO(img, g) {
    var W = img.w, H = img.h, n = W * H, nhan = new Int32Array(n), ds = [], hang = new Int32Array(n), nguong = 95;
    // một số bản TNMaker chấm dấu xanh giữa ô vuông mốc: coi điểm xanh đậm là một phần ô
    var den = new Uint8Array(n), dd = img.data;
    for (var z = 0, z4 = 0; z < n; z++, z4 += 4) { var R0 = dd[z4], G0 = dd[z4 + 1], B0 = dd[z4 + 2]; den[z] = g[z] < nguong || (G0 > 120 && G0 > R0 + 45 && G0 > B0 + 45) ? 1 : 0; }
    var minC = Math.max(4, Math.round(W * 0.005)), maxC = Math.round(W * 0.06);
    for (var s = 0; s < n; s++) {
      if (nhan[s] || !den[s]) continue;
      var id = ds.length + 1, dau = 0, cuoi = 0, x0 = W, x1 = 0, y0 = H, y1 = 0, dem = 0, sx = 0, sy = 0, qua = false;
      hang[cuoi++] = s; nhan[s] = id;
      while (dau < cuoi) {
        var p = hang[dau++], x = p % W, y = (p - x) / W;
        dem++; sx += x; sy += y; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        if (x1 - x0 > maxC || y1 - y0 > maxC) qua = true;
        var lan = [p - 1, p + 1, p - W, p + W];
        for (var k = 0; k < 4; k++) {
          var q = lan[k]; if (q < 0 || q >= n) continue;
          if ((k === 0 && x === 0) || (k === 1 && x === W - 1)) continue;
          if (!nhan[q] && den[q]) { nhan[q] = id; hang[cuoi++] = q; }
        }
      }
      var w = x1 - x0 + 1, h = y1 - y0 + 1;
      ds.push(null);
      if (qua || w < minC || h < minC || w > maxC || h > maxC) continue;
      var tl = w / h; if (tl < 0.72 || tl > 1.38) continue;
      if (dem / (w * h) < 0.8) continue;
      // góc bbox phải tối (ô tròn tô đậm có 4 góc sáng)
      var gocT = 0, ix = Math.max(1, Math.round(w * 0.12)), iy = Math.max(1, Math.round(h * 0.12));
      [[x0 + ix, y0 + iy], [x1 - ix, y0 + iy], [x0 + ix, y1 - iy], [x1 - ix, y1 - iy]].forEach(function (c) { if (nhan[c[1] * W + c[0]] === id) gocT++; });
      if (gocT < 4) continue;
      ds[id - 1] = { x: sx / dem, y: sy / dem, c: Math.sqrt(dem) };
    }
    return ds.filter(Boolean);
  }
  function apH(H, x, y) { var z = H[6] * x + H[7] * y + 1; return [(H[0] * x + H[1] * y + H[2]) / z, (H[3] * x + H[4] * y + H[5]) / z]; }
  // Giải hệ tuyến tính (Gauss) – A n×n, b n
  function giai(A, b) {
    var n = b.length, i, j, k;
    for (i = 0; i < n; i++) {
      var mx = i; for (j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[mx][i])) mx = j;
      var t = A[i]; A[i] = A[mx]; A[mx] = t; t = b[i]; b[i] = b[mx]; b[mx] = t;
      if (Math.abs(A[i][i]) < 1e-12) return null;
      for (j = i + 1; j < n; j++) { var f = A[j][i] / A[i][i]; for (k = i; k < n; k++) A[j][k] -= f * A[i][k]; b[j] -= f * b[i]; }
    }
    var x = new Array(n);
    for (i = n - 1; i >= 0; i--) { var s = b[i]; for (j = i + 1; j < n; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; }
    return x;
  }
  // Bình phương tối thiểu: cặp [mm → px]; 'affine' (6 ẩn) hoặc 'h' (8 ẩn, phối cảnh)
  function khop(cap, kieu) {
    var m = kieu === 'h' ? 8 : 6, A = [], b = [], i, j;
    for (i = 0; i < m; i++) { A.push(new Array(m).fill(0)); b.push(0); }
    cap.forEach(function (c) {
      var X = c[0], Y = c[1], u = c[2], v = c[3];
      var r1 = m === 8 ? [X, Y, 1, 0, 0, 0, -u * X, -u * Y] : [X, Y, 1, 0, 0, 0];
      var r2 = m === 8 ? [0, 0, 0, X, Y, 1, -v * X, -v * Y] : [0, 0, 0, X, Y, 1];
      [[r1, u], [r2, v]].forEach(function (rr) { for (i = 0; i < m; i++) { b[i] += rr[0][i] * rr[1]; for (j = 0; j < m; j++) A[i][j] += rr[0][i] * rr[0][j]; } });
    });
    var x = giai(A, b); if (!x) return null;
    return m === 8 ? x : x.concat([0, 0]);
  }
  function canAnh(img, g) {
    g = g || xam(img);
    var D = timO(img, g), T = MAU.neo, tot = null;
    if (D.length < 4) return { ok: false, msg: 'không thấy đủ ô vuông mốc (' + D.length + ')', o: D };
    // RANSAC: 2 mốc ảnh ↔ 2 mốc mẫu cùng cỡ, tỉ lệ ngang/dọc riêng (TNMaker kéo giãn ảnh không đều); ảnh nghiêng: thử xoay
    var thu = function (goc) {
      var co = Math.cos(goc), si = Math.sin(goc);
      var R = D.map(function (d) { return { x: co * d.x + si * d.y, y: -si * d.x + co * d.y, c: d.c }; });
      for (var a = 0; a < R.length; a++) for (var b = 0; b < R.length; b++) {
        if (a === b) continue;
        var dx = R[b].x - R[a].x, dy = R[b].y - R[a].y;
        for (var i = 0; i < T.length; i++) for (var j = 0; j < T.length; j++) {
          if (i === j || T[i].c !== T[j].c) continue;
          var tx = T[j].x - T[i].x, ty = T[j].y - T[i].y;
          if (Math.abs(tx) < 15 || Math.abs(ty) < 15) continue;
          var sx = dx / tx, sy = dy / ty;
          if (sx <= 0 || sy <= 0 || sx / sy < 0.6 || sx / sy > 1.7) continue;
          var s = Math.sqrt(sx * sy), sa = R[a].c / T[i].c, sb = R[b].c / T[j].c;
          if (Math.abs(sa / s - 1) > 0.45 || Math.abs(sb / s - 1) > 0.45) continue;
          // mm → khung xoay → ảnh
          var A0 = sx, B0 = 0, C0 = R[a].x - sx * T[i].x, D0 = 0, E0 = sy, F0 = R[a].y - sy * T[i].y;
          var H = [co * A0 - si * D0, co * B0 - si * E0, co * C0 - si * F0, si * A0 + co * D0, si * B0 + co * E0, si * C0 + co * F0, 0, 0];
          var cap = ghep(H, T, D, s * 1.6);
          if (!tot || cap.length > tot.cap.length || (cap.length === tot.cap.length && cap.sai < tot.cap.sai)) tot = { H: H, cap: cap, s: s };
        }
      }
    };
    thu(0);
    [0.035, -0.035, 0.07, -0.07, 0.105, -0.105].forEach(function (goc) { if (!tot || tot.cap.length < Math.min(12, D.length - 2)) thu(goc); });
    if (!tot || tot.cap.length < 4) return { ok: false, msg: 'không khớp được mẫu phiếu TNMaker', o: D };
    var H2 = tot.H;
    for (var vong = 0; vong < 3; vong++) {
      var cap2 = ghep(H2, T, D, tot.s * 1.6);
      var Hm = khop(cap2, cap2.length >= 12 ? 'h' : 'affine'); if (!Hm) break; H2 = Hm;
    }
    var capC = ghep(H2, T, D, tot.s * 1.2), sai = 0;
    capC.forEach(function (c) { var p = apH(H2, c[0], c[1]); sai = Math.max(sai, Math.hypot(p[0] - c[2], p[1] - c[3]) / tot.s); });
    return { ok: capC.length >= 5 && sai < 1.2, H: H2, s: tot.s, soNeo: capC.length, saiMm: Math.round(sai * 100) / 100, o: D,
      msg: capC.length < 5 ? 'chỉ khớp ' + capC.length + ' mốc' : sai >= 1.2 ? 'lệch mốc ' + sai.toFixed(1) + ' mm' : '' };
  }
  function ghep(H, T, D, tol) {
    var cap = [], sai = 0;
    T.forEach(function (t) {
      var p = apH(H, t.x, t.y), best = null, bd = tol;
      D.forEach(function (d) { var e = Math.hypot(d.x - p[0], d.y - p[1]); if (e < bd) { bd = e; best = d; } });
      if (best && Math.abs(best.c / (t.c * Math.sqrt(Math.abs(H[0] * H[4] - H[1] * H[3]))) - 1) < 0.5) { cap.push([t.x, t.y, best.x, best.y]); sai += bd; }
    });
    cap.sai = sai;
    return cap;
  }

  // ---------------- 3. Đọc vòng màu từng ô ----------------
  function mau(r, g, b) {
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), c = mx - mn;
    if (mx < 90 || c < 60 || c / mx < 0.38) return 0;
    var h;
    if (mx === r) h = ((g - b) / c + 6) % 6; else if (mx === g) h = (b - r) / c + 2; else h = (r - g) / c + 4;
    h *= 60;
    if (h < 22 || h > 335) return 2;           // đỏ
    if (h >= 38 && h <= 72 && mx > 150) return 3; // vàng
    if (h >= 85 && h <= 170) return 1;         // xanh lá
    return 0;
  }
  // Trả {v: 0 không | 1 xanh | 2 đỏ | 3 vàng, to: ô được tô (tối ở giữa)}
  function docO(img, g, H, s, x, y) {
    var p = apH(H, x, y), cx = p[0], cy = p[1], W = img.w, d = img.data;
    // khoảng cách đo theo mm (ảnh TNMaker kéo giãn ngang/dọc khác nhau)
    var px = apH(H, x + 1, y), py = apH(H, x, y + 1), a = px[0] - cx, b = py[0] - cx, c = px[1] - cy, e = py[1] - cy, det = a * e - b * c;
    var ia = e / det, ib = -b / det, ic = -c / det, ie = a / det;
    var R = Math.ceil(2.5 * Math.max(Math.abs(a) + Math.abs(b), Math.abs(c) + Math.abs(e)));
    var sec = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
    var toi = 0, tong = 0;
    for (var yy = Math.floor(cy - R); yy <= cy + R; yy++) {
      if (yy < 0 || yy >= img.h) continue;
      for (var xx = Math.floor(cx - R); xx <= cx + R; xx++) {
        if (xx < 0 || xx >= W) continue;
        var ex = xx - cx, ey = yy - cy, mx = ia * ex + ib * ey, my = ic * ex + ie * ey, rr = Math.hypot(mx, my), i = yy * W + xx;
        if (rr <= 0.95) { tong++; if (g[i] < 125) toi++; }
        if (rr < 0.75 || rr > 2.45) continue;
        var k = mau(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]); if (!k) continue;
        sec[Math.floor(((Math.atan2(my, mx) + Math.PI) / (2 * Math.PI)) * 8) % 8][k]++;
      }
    }
    var v = 0, tot = 0;
    for (var k2 = 1; k2 <= 3; k2++) { var co = 0; for (var q2 = 0; q2 < 8; q2++) if (sec[q2][k2] >= 1) co++; if (co >= 6 && co > tot) { tot = co; v = k2; } }
    return { v: v, to: tong ? toi / tong : 0 };
  }
  function sangLoi(img, g, H, x, y) {
    var p = apH(H, x, y), px = apH(H, x + 1, y), py = apH(H, x, y + 1), W = img.w, t = 0, n = 0;
    var rx = Math.abs(px[0] - p[0]) * 0.9, ry = Math.abs(py[1] - p[1]) * 0.9;
    for (var yy = Math.round(p[1] - ry); yy <= p[1] + ry; yy++) for (var xx = Math.round(p[0] - rx); xx <= p[0] + rx; xx++) {
      if (xx < 0 || yy < 0 || xx >= W || yy >= img.h) continue;
      var ex = (xx - p[0]) / rx, ey = (yy - p[1]) / ry; if (ex * ex + ey * ey > 1) continue;
      t += g[yy * W + xx]; n++;
    }
    return n ? t / n : 255;
  }
  // Tinh chỉnh từng khối: dời (mm) sao cho viền các ô tròn in sẵn (bán kính 1,6 mm) trùng tâm nhất
  function doiKhoi(img, g, H, pts) {
    var W = img.w, best = [0, 0], bv = -1e9, N = 16, cs = [], sn = [];
    for (var a = 0; a < N; a++) { cs.push(Math.cos(2 * Math.PI * a / N)); sn.push(Math.sin(2 * Math.PI * a / N)); }
    var lay = function (x, y) { var p = apH(H, x, y), xi = Math.round(p[0]), yi = Math.round(p[1]); return xi < 0 || yi < 0 || xi >= W || yi >= img.h ? 200 : g[yi * W + xi]; };
    var d = img.data, mauO = function (x, y) { var p = apH(H, x, y), xi = Math.round(p[0]), yi = Math.round(p[1]); if (xi < 0 || yi < 0 || xi >= W || yi >= img.h) return 0; var i = (yi * W + xi) * 4; return mau(d[i], d[i + 1], d[i + 2]) ? 1 : 0; };
    for (var dx = -1.5; dx <= 1.501; dx += 0.25) for (var dy = -1.5; dy <= 1.501; dy += 0.25) {
      var v = 0;
      for (var i = 0; i < pts.length; i++) {
        var x = pts[i][0] + dx, y = pts[i][1] + dy;
        for (var a2 = 0; a2 < N; a2++) {
          v += lay(x + 2.4 * cs[a2], y + 2.4 * sn[a2]) * 0.5 + lay(x + 0.9 * cs[a2], y + 0.9 * sn[a2]) * 0.5 - lay(x + 1.6 * cs[a2], y + 1.6 * sn[a2]);
          // vòng màu TNMaker khoanh (bản có lưới trắng che viền ô in): vòng phải nằm quanh tâm
          v += 120 * (mauO(x + 1.5 * cs[a2], y + 1.5 * sn[a2]) + mauO(x + 1.9 * cs[a2], y + 1.9 * sn[a2]) - mauO(x + 0.4 * cs[a2], y + 0.4 * sn[a2]) - mauO(x + 3.0 * cs[a2], y + 3.0 * sn[a2]));
        }
      }
      v -= (Math.abs(dx) + Math.abs(dy)) * pts.length * 2;   // ưu tiên dời ít
      if (v > bv) { bv = v; best = [dx, dy]; }
    }
    return best;
  }
  function docVong(img, H, s, g) {
    g = g || xam(img);
    var f = function (d) { return function (pt) { return docO(img, g, H, s, pt[0] + d[0], pt[1] + d[1]); }; };
    var phang = function (a) { return [].concat.apply([], a); };
    var kq = { p1: [], p2: [], p3: [], doi: [] };
    for (var k = 0; k < 4; k++) {
      var kh = MAU.p1.slice(k * 10, k * 10 + 10), d = doiKhoi(img, g, H, phang(kh)); kq.doi.push(d);
      kh.forEach(function (o) { kq.p1.push(o.map(f(d))); });
    }
    MAU.p2.forEach(function (c) { var d = doiKhoi(img, g, H, phang(phang(c))); kq.doi.push(d); kq.p2.push(c.map(function (y) { return y.map(f(d)); })); });
    // SBD, mã đề: đọc chữ số từ ô tô đậm (TNMaker có khi đọc thiếu, vd "00169-")
    var docSo = function (cot) {
      var d = doiKhoi(img, g, H, phang(cot));
      return cot.map(function (c) {
        // độ sáng trung bình lõi ô (r < 0,9 mm): ô tô đậm tối hơn hẳn các ô còn lại trong cột
        var v = c.map(function (pt) { return sangLoi(img, g, H, pt[0] + d[0], pt[1] + d[1]); });
        var xep = v.slice().sort(function (x, y) { return x - y; }), giua = xep[5], i1 = v.indexOf(xep[0]);
        return giua - xep[0] > 30 && xep[1] - xep[0] > 0.45 * (giua - xep[0]) ? String(i1) : '?';
      }).join('');
    };
    kq.sbd = docSo(MAU.sbd); kq.made = docSo(MAU.made);
    MAU.p3.forEach(function (c) {
      var d = doiKhoi(img, g, H, phang(c.so)), ff = f(d); kq.doi.push(d);
      kq.p3.push({ am: ff(c.am), phay: c.phay.map(ff), so: c.so.map(function (cot) { return cot.map(ff); }) });
    });
    return kq;
  }

  // ---------------- 4. Chấm theo đề, chia phân môn ----------------
  // de = { cau: [{cau:'I.1', loai:'TN'|'DS'|'TLN', da, w, pm:'LY'|'HOA'|'SINH'}] }
  function soPhan(c) { var m = /^(I{1,3}|IV)\.(\d+)/.exec(String(c).trim()); return m ? [m[1], Number(m[2])] : [null, 0]; }
  function chuanTLN(s) { return String(s == null ? '' : s).trim().replace(/\./g, ',').replace(/\s+/g, '').replace(/^\+/, ''); }
  function chuoiTLN(c) {
    // các ô học sinh tô (vòng đỏ/xanh hoặc tô đậm không vòng) → chuỗi 4 cột, '_' = cột trống
    var to = function (o) { return o.v === 1 || o.v === 2 || (o.v === 0 && o.to > 0.55); };
    var cot = ['', '', '', ''];
    if (to(c.am)) cot[0] += '-';
    c.phay.forEach(function (o, i) { if (to(o)) cot[i + 1] += ','; });
    c.so.forEach(function (ds, i) { ds.forEach(function (o, k) { if (to(o)) cot[i] += String(k); }); });
    return cot;
  }
  function cham(doc, chu, de, thang) {
    thang = thang || K10;
    var kq = { cau: [], pm: {}, tn: 0, co: [], ghi: [] }, ds = 0, demP1 = 0, demP3 = 0;
    var phan = { I: [], II: [], III: [] };
    de.cau.forEach(function (q) { var sp = soPhan(q.cau); if (phan[sp[0]]) phan[sp[0]].push(q); });
    de.cau.forEach(function (q) {
      var sp = soPhan(q.cau), n = sp[1], pm = q.pm || '?', w = Number(q.w) || (q.loai === 'DS' ? 1 : q.loai === 'TLN' ? 0.5 : 0.25);
      var r = { cau: q.cau, pm: pm, loai: q.loai, w: w, diem: 0, dung: false };
      if (sp[0] === 'I' && doc) {
        var o = doc.p1[n - 1] || []; r.dung = o.some(function (x) { return x.v === 1; }); if (r.dung) demP1++;
        r.chon = o.map(function (x, i) { return x.v === 1 || x.v === 2 ? 'ABCD'[i] : ''; }).join('');
        r.diem = r.dung ? w : 0;
      } else if (sp[0] === 'II') {
        var y = chu && chu.p2 ? chu.p2[n - 1] : null;
        if (y == null && doc) y = doc.p2[n - 1].filter(function (h) { return h.some(function (x) { return x.v === 1; }); }).length;
        r.y = y == null ? 0 : y; r.diem = Math.round(thang[r.y] * w * 1000) / 1000; r.dung = r.y === 4;
        if (doc && chu && chu.p2) { var dem = doc.p2[n - 1].filter(function (h) { return h.some(function (x) { return x.v === 1; }); }).length; if (dem !== r.y) r.lechY = dem; }
      } else if (sp[0] === 'III' && doc) {
        var c = doc.p3[n - 1], all = [c.am].concat(c.phay, [].concat.apply([], c.so));
        var xanh = all.some(function (x) { return x.v === 1; }), xau = all.some(function (x) { return x.v === 2 || x.v === 3; });
        r.dung = xanh && !xau; if (r.dung) demP3++; r.diem = r.dung ? w : 0;
        var cot = chuoiTLN(c); r.chon = cot.map(function (x) { return x || '_'; }).join('');
        if (!r.dung && q.da !== undefined && q.da !== '') {
          var gon = cot.join('|').replace(/^\|+|\|+$/g, '');
          var hs = gon.split('|'), hop = hs.every(function (x) { return x.length === 1; }) ? hs.join('') : null;
          if (hop && hop.replace(/,/g, '.') !== '' && Number(hop.replace(',', '.')) === Number(chuanTLN(q.da).replace(',', '.')) && /^-?[0-9]+(,[0-9]+)?$/.test(hop)) {
            r.co = 'TLN_LECH_COT'; kq.co.push({ ma: 'TLN_LECH_COT', cau: q.cau, pm: pm, w: w, chu: 'P3 câu ' + n + ' tô ' + hop + ' lệch cột (đáp án ' + chuanTLN(q.da) + ') – giữ điểm máy, chờ GV' });
          }
        }
      }
      r.diem = Math.round(r.diem * 1000) / 1000;
      kq.cau.push(r);
      kq.pm[pm] = Math.round(((kq.pm[pm] || 0) + r.diem) * 1000) / 1000;
      kq.tn = Math.round((kq.tn + r.diem) * 1000) / 1000;
    });
    // Tô ngoài đề
    if (doc) {
      var soI = phan.I.length, soII = phan.II.length, soIII = phan.III.length, toX = function (x) { return x.v === 2 || (x.v === 0 && x.to > 0.55); };
      for (var q1 = soI; q1 < 40; q1++) if (doc.p1[q1].some(toX)) kq.co.push({ ma: 'NGOAI_DE', chu: 'Phần I tô câu ' + (q1 + 1) + ' (đề chỉ có ' + soI + ' câu)' });
      for (var q2 = soII; q2 < 8; q2++) if (doc.p2[q2].some(function (h) { return h.some(toX); })) {
        // đoán: em tô câu nào của đề sang cột này (câu II có số ý đúng thấp)
        kq.co.push({ ma: 'DS_NGOAI_DE', chu: 'HS tô Phần II sang cột Câu ' + (q2 + 1) + ' (đề chỉ có ' + soII + ' câu) – giữ điểm máy, GV xem lại' });
      }
      for (var q3 = soIII; q3 < 6; q3++) { var c3 = doc.p3[q3]; if ([c3.am].concat(c3.phay, [].concat.apply([], c3.so)).some(toX)) kq.co.push({ ma: 'NGOAI_DE', chu: 'Phần III tô câu ' + (q3 + 1) + ' (đề chỉ có ' + soIII + ' câu)' }); }
    }
    // Đối chiếu
    if (chu) {
      if (doc && chu.p1 != null && chu.p1 !== demP1) kq.ghi.push({ loi: 1, chu: 'Phần I: ảnh ' + demP1 + ' câu đúng, TNMaker ' + chu.p1 });
      if (doc && chu.p3 != null && chu.p3 !== demP3) kq.ghi.push({ loi: 1, chu: 'Phần III: ảnh ' + demP3 + ' câu đúng, TNMaker ' + chu.p3 });
      if (chu.tong != null && Math.abs(chu.tong - kq.tn) > 0.001) kq.ghi.push({ loi: 1, tong: 1, chu: 'Tổng trắc nghiệm ' + so2(kq.tn) + ' ≠ TNMaker ' + so2(chu.tong) });
    }
    return kq;
  }
  function so2(x) { return String(Math.round(x * 1000) / 1000); }
  // Câu sai theo phân môn: 'I.9, II.1(2/4), III.2'
  function cauSai(kq, pm) {
    return kq.cau.filter(function (r) { return r.pm === pm && !r.dung; }).map(function (r) { return r.loai === 'DS' ? r.cau + '(' + r.y + '/4)' : r.cau; }).join(', ');
  }
  // Điểm tối đa từng phân môn
  function toiDa(de) { var m = {}; de.cau.forEach(function (q) { var w = Number(q.w) || (q.loai === 'DS' ? 1 : q.loai === 'TLN' ? 0.5 : 0.25); m[q.pm || '?'] = Math.round(((m[q.pm || '?'] || 0) + w) * 1000) / 1000; }); return m; }
  // Phân môn từ chủ đề "Vật lí – …", "Hóa học – …", "Sinh học – …"
  function pmTuChuDe(s) {
    var t = String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toUpperCase().replace(/\s+/g, ' ').trim();
    if (/^(LY|HOA|SINH)$/.test(t)) return t;
    if (/^VAT LI|^VAT LY|^LY\b/.test(t)) return 'LY';
    if (/^HOA/.test(t)) return 'HOA';
    if (/^SINH/.test(t)) return 'SINH';
    return '';
  }
  var TM = { MAU: MAU, K10: K10, TEN_PM: TEN_PM, docChu: docChu, xam: xam, canAnh: canAnh, docVong: docVong, cham: cham, cauSai: cauSai, toiDa: toiDa, pmTuChuDe: pmTuChuDe, apH: apH, timO: timO };
  if (typeof module !== 'undefined' && module.exports) module.exports = TM; else G.TM = TM;
})(typeof window !== 'undefined' ? window : this);
