/* BẢNG MỤC TIÊU ĐIỂM (chỉ giáo viên) – tính toán thuần, dùng số nguyên (điểm × 10) để không sai số thực.
   ĐTB = (ΣTX + 2·GK + 3·CK) / (n + 5), n = số cột TX của lớp (cột trống tính 0), làm tròn 1 chữ số (0.05 lên).
   Ngưỡng trước làm tròn: 8.95 | 7.95 | 6.45 | 4.95 (×100: 895 | 795 | 645 | 495).
   Cả năm: ĐTB năm = (HK1 + 2·HK2)/3 tính từ 2 ĐTB học kỳ đã làm tròn → ngưỡng HK2 riêng cho từng em. */
(function () {
  var MT = {}, NG = [895, 795, 645, 495], TEN = ['≥ 9.0', '≥ 8.0', '≥ 6.5', '≥ 5.0'];
  MT.NG = NG; MT.TEN = TEN;
  // ĐTB ×10 (đã làm tròn) từ mảng TX ×10 (null = 0), GK, CK ×10
  function tong(tx, gk, ck) { var t = 0; tx.forEach(function (v) { t += v || 0; }); return t + 2 * (gk || 0) + 3 * (ck || 0); }
  MT.dtb = function (tx, gk, ck, n) { var T = tong(tx, gk, ck), D = n + 5; return Math.floor((T * 2 + D) / (2 * D)); };   // round half up của T/D
  MT.dat = function (tx, gk, ck, n, ng) { return tong(tx, gk, ck) * 10 >= ng * (n + 5); };   // tổng ×10 ≥ ngưỡng×100 × (n+5)/10 … (cùng thang ×100)
  // Số HS cần đạt mỗi mức (cộng dồn): gần (chỉ tiêu + vượt)% nhất, không thấp hơn chỉ tiêu, không quá sĩ số
  MT.soCan = function (N, ct, vuot) {
    return ct.map(function (c) {
      if (c === null || c === undefined || c === '') return null;
      var lo = Math.ceil(N * c / 100 - 1e-9), muc = c + (vuot || 0), best = null;
      for (var k = Math.max(0, lo); k <= N; k++) { var d = Math.abs(k / N * 100 - muc); if (best === null || d < best.d - 1e-9) best = { d: d, k: k }; }
      return best ? best.k : N;
    });
  };
  // Mốc ban đầu cho cột cải thiện còn trống: TB các cột TX đã có (không phải cột cải thiện), làm tròn 0.1 (0.05 lên)
  function mocTrong(h, imp, n) {
    var co = []; for (var j = 0; j < n; j++) if (imp.indexOf(j) < 0 && h.tx[j] !== null && h.tx[j] !== undefined) co.push(h.tx[j]);
    if (!co.length) return h.gk || 0;
    var s = co.reduce(function (a, b) { return a + b; }, 0); return Math.floor((2 * s + co.length) / (2 * co.length));
  }
  /* hs: [{stt, ten, tx: [×10|null], gk, ck}]; cfg: {n, imp: [chỉ số cột], ct: [4 %], vuot, thi: [nhóm2, nhóm3, nhóm4] ×10}
     opt.ngHS(h, muc) → ngưỡng ×100 riêng từng em (chế độ cả năm); mặc định NG[muc]
     → {can: [số HS cộng dồn], thi1, kq: {stt: {g, thi, tgt, tang: [bool], moc, dtb, ok, loi}}, loi: [] } */
  MT.tinh = function (hs, cfg, opt) {
    opt = opt || {};
    var n = cfg.n, imp = cfg.imp, N = hs.length, D = n + 5, loi = [], kq = {};
    var ng = function (h, m) { return opt.ngHS ? opt.ngHS(h, m) : NG[m]; };
    var can = MT.soCan(N, cfg.ct, cfg.vuot);
    if (can.some(function (k) { return k === null; })) return { can: can, kq: {}, loi: ['Chưa nhập đủ chỉ tiêu 4 mức.'], thi1: null };
    var coDinh = function (h) { var t = 0; for (var j = 0; j < n; j++) if (imp.indexOf(j) < 0) t += h.tx[j] || 0; return t; };
    // ---- Nhóm 1: cột cải thiện = 10, điểm thi tối thiểu (bước 0.1) của từng em ----
    var ds1 = hs.map(function (h) {
      if (h.ck !== null && h.ck !== undefined) {   // đã có điểm thi thật: chỉ xét đạt hay không
        var t10 = h.tx.slice(); imp.forEach(function (j) { t10[j] = 100; });
        return { h: h, can: MT.dat(t10, h.gk, h.ck, n, ng(h, 0)) ? h.ck : 999, that: true };
      }
      var S = coDinh(h) + 100 * imp.length + 2 * (h.gk || 0), canT = Math.ceil((ng(h, 0) * D / 10 - S) / 3 - 1e-9);
      return { h: h, can: Math.max(0, canT) };
    }).sort(function (a, b) { return a.can - b.can || a.h.stt - b.h.stt; });
    var thi1 = null, nhom = {};
    if (can[0] > 0) {
      thi1 = ds1[can[0] - 1].can;
      if (thi1 > 100) { loi.push('Mức ≥ 9.0: không đủ ' + can[0] + ' em đạt được dù TX cải thiện = 10 và điểm thi = 10.'); thi1 = null; }
      else ds1.forEach(function (x) {
        if (x.can <= thi1) { nhom[x.h.stt] = 1; var t = x.h.tx.slice(); imp.forEach(function (j) { t[j] = 100; });
          var ck = x.h.ck !== null && x.h.ck !== undefined ? x.h.ck : thi1;
          kq[x.h.stt] = { g: 1, thi: ck, tgt: t, tang: imp.map(function (j) { return t[j] > (x.h.tx[j] === null || x.h.tx[j] === undefined ? mocTrong(x.h, imp, n) : x.h.tx[j]); }), dtb: MT.dtb(t, x.h.gk, ck, n), ok: true }; }
      });
    }
    var daCo = Object.keys(nhom).length;
    // ---- Nhóm 2, 3, 4: chọn trong số còn lại, ưu tiên em cần tăng TX ít nhất ----
    for (var m = 1; m <= 3; m++) {
      var con = hs.filter(function (h) { return !nhom[h.stt]; }), cand = [];
      con.forEach(function (h) {
        var ck = h.ck !== null && h.ck !== undefined ? h.ck : cfg.thi[m - 1], t = h.tx.slice(), moc = {}, tang = 0;
        imp.forEach(function (j) { moc[j] = t[j] === null || t[j] === undefined ? mocTrong(h, imp, n) : t[j]; t[j] = moc[j]; });
        var ok = true, NGm = ng(h, m);
        while (!MT.dat(t, h.gk, ck, n, NGm)) {   // tăng cột thấp trước, bước 0.1, tối đa 10, không hạ điểm có sẵn
          var c = imp.filter(function (j) { return t[j] < 100; }); if (!c.length) { ok = false; break; }
          c.sort(function (a, b) { return t[a] - t[b] || a - b; }); t[c[0]]++; tang++;
        }
        cand.push({ h: h, ok: ok, tang: tang, t: t, moc: moc, ck: ck, dtb: MT.dtb(t, h.gk, ck, n) });
      });
      cand.sort(function (a, b) { return (a.ok ? 0 : 1) - (b.ok ? 0 : 1) || a.tang - b.tang || b.dtb - a.dtb || a.h.stt - b.h.stt; });
      var lay = Math.max(0, can[m] - daCo), chon = cand.slice(0, lay);
      var hong = chon.filter(function (x) { return !x.ok; }).length;
      if (hong) loi.push('Mức ' + TEN[m] + ': ' + hong + ' em không thể đạt dù TX cải thiện = 10 với điểm thi giả định ' + (cfg.thi[m - 1] / 10).toFixed(1) + '.');
      chon.forEach(function (x) { nhom[x.h.stt] = m + 1; kq[x.h.stt] = { g: m + 1, thi: x.ck, tgt: x.t, tang: imp.map(function (j) { return x.t[j] > x.moc[j]; }), dtb: x.dtb, ok: x.ok }; });
      daCo += chon.length;
    }
    // em còn lại (ngoài chỉ tiêu ≥ 5.0): giữ điểm, thi giả định nhóm 4
    hs.forEach(function (h) { if (!kq[h.stt]) { var ck = h.ck !== null && h.ck !== undefined ? h.ck : cfg.thi[2], t = h.tx.slice(); imp.forEach(function (j) { if (t[j] === null || t[j] === undefined) t[j] = mocTrong(h, imp, n); });
      kq[h.stt] = { g: 5, thi: ck, tgt: t, tang: imp.map(function () { return false; }), dtb: MT.dtb(t, h.gk, ck, n), ok: true }; } });
    return { can: can, thi1: thi1, kq: kq, loi: loi };
  };
  // Thống kê cộng dồn 4 mức từ danh sách ĐTB ×10 (null = chưa đủ điểm, không tính đạt)
  MT.thongKe = function (dsDtb, N, ct) {
    return NG.map(function (g, i) {
      var nguong = Math.round(g / 10 + 0.5) / 1, k = dsDtb.filter(function (d) { return d !== null && d * 10 >= g + 5; }).length, pt = N ? Math.round(k / N * 10000) / 100 : 0;
      return { ten: TEN[i], so: k, pt: pt, ct: ct[i], chenh: ct[i] === null || ct[i] === undefined ? null : Math.round((pt - ct[i]) * 100) / 100 };
    });
  };
  // Ngưỡng HK2 ×100 để ĐTB cả năm đạt mức m, biết ĐTB HK1 ×10 (đã làm tròn)
  MT.ngHK2 = function (hk1, m) {
    var y = NG[m] + 5;   // ĐTB năm (×100) đã làm tròn tối thiểu: 900, 800, 650, 500
    // (HK1 + 2·HK2)/3 ≥ y − 5 (×100) → HK2 ≥ (3(y − 5)/10 − HK1)/2 (×10), lấy ĐTB HK2 làm tròn nhỏ nhất
    var h2 = Math.ceil(((3 * (y - 5)) / 10 - hk1) / 2 - 1e-9); if (h2 < 0) h2 = 0;
    return h2 * 10 - 5;   // ngưỡng trước làm tròn của HK2
  };
  MT.dtbNam = function (hk1, hk2) { return Math.floor((2 * (hk1 + 2 * hk2) + 3) / 6); };
  // GV sửa điểm thi giả định của 1 em: giữ nhóm (mức cần đạt), tính lại TX cải thiện tối thiểu để vẫn đạt mức đó
  // g: nhóm 1–4 (mức ≥9 / ≥8 / ≥6.5 / ≥5), 5 = ngoài chỉ tiêu; thi ×10
  MT.mot = function (h, cfg, g, thi, opt) {
    var n = cfg.n, imp = cfg.imp, t = h.tx.slice(), moc = {}, ok = true;
    imp.forEach(function (j) { moc[j] = t[j] === null || t[j] === undefined ? mocTrong(h, imp, n) : t[j]; t[j] = moc[j]; });
    if (g >= 1 && g <= 4) {
      var NGm = opt && opt.ngHS ? opt.ngHS(h, g - 1) : NG[g - 1];
      while (!MT.dat(t, h.gk, thi, n, NGm)) {
        var c = imp.filter(function (j) { return t[j] < 100; }); if (!c.length) { ok = false; break; }
        c.sort(function (a, b) { return t[a] - t[b] || a - b; }); t[c[0]]++;
      }
    }
    return { g: g, thi: thi, tgt: t, tang: imp.map(function (j) { return t[j] > moc[j]; }), dtb: MT.dtb(t, h.gk, thi, n), ok: ok, sua: true };
  };
  if (typeof module !== 'undefined') module.exports = MT; else window.MT = MT;
})();
