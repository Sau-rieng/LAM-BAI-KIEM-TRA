/* ra-de.js – Ngân hàng câu hỏi + ra đề tự động (trang giáo viên).
   RD.docFile(tabs)       : đọc file Excel ngân hàng (docExcelTatCa) -> {kho: {H12: [câu]}, loi: [...], canh: [...]}
   RD.KHUNG               : khung mặc định đề 7 / 15 / 45 phút
   RD.boc(kho, opt)       : bốc câu theo khung -> {chon: [câu], canh: [...]}
   RD.doi(chon, i, kho, opt): đổi 1 câu (cùng loại, ưu tiên cùng mức, cùng bài)
   RD.tron(chon, soMa, opt): trộn mã đề (giấy) / giữ thứ tự (máy) -> [{ma, cau: [...]}]
   RD.goi(ver, meta)      : dữ liệu gửi gv_napde
   RD.inDe(ver, meta)     : HTML in A4 ngang gập 4 trang (đen trắng) ; RD.inDapAn(dsVer, meta)
   Câu ngân hàng: {MaCau, Bai, ChuDe, KienThuc, MucDo, Loai, NoiDung, A, B, C, D, DapAn, Hinh, GiaiThich, Diem, HuongDanCham, Nhom, KhoaPA, DungCho, PhanMon, Nguon, TrangThai, dung, cuoi} */
(function (goc) {
  var RD = {};
  RD.COT = ['MaCau', 'Bai', 'ChuDe', 'KienThuc', 'MucDo', 'Loai', 'NoiDung', 'A', 'B', 'C', 'D', 'DapAn', 'Hinh', 'GiaiThich', 'Diem', 'HuongDanCham', 'Nhom', 'KhoaPA', 'DungCho', 'PhanMon', 'Nguon', 'TrangThai'];
  RD.LOAI = ['TN', 'DS', 'TLN', 'TL'];
  RD.PHAN = { TN: 'I', DS: 'II', TLN: 'III', TL: 'IV' };
  RD.TEN_LOAI = { TN: 'Trắc nghiệm (Phần I)', DS: 'Đúng/Sai (Phần II)', TLN: 'Trả lời ngắn (Phần III)', TL: 'Tự luận (Phần IV)' };
  RD.MUC = ['Biết', 'Hiểu', 'Vận dụng'];
  // Khung mặc định: số câu, điểm mỗi câu (tổng 10), tỉ lệ Biết/Hiểu/Vận dụng (%). Chỉ đề 45 phút có tự luận.
  RD.KHUNG = {
    7: { TN: { n: 6, d: 1 }, DS: { n: 1, d: 4 }, TLN: { n: 0, d: 0.5 }, TL: { n: 0, d: 1.5 }, muc: [50, 30, 20] },
    15: { TN: { n: 8, d: 0.5 }, DS: { n: 2, d: 2 }, TLN: { n: 2, d: 1 }, TL: { n: 0, d: 1.5 }, muc: [40, 30, 30] },
    45: { TN: { n: 12, d: 0.25 }, DS: { n: 2, d: 1 }, TLN: { n: 4, d: 0.5 }, TL: { n: 2, d: 1.5 }, muc: [40, 30, 30] }
  };
  var KHOA_PA = /(cả\s+[ABCD]\b|[ABCD]\s+(và|hoặc)\s+[ABCD]\b|tất cả|cả hai|cả ba|đều đúng|đều sai|không có (phương án|đáp án))/i;

  function boDau(s) { return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function chu(v) { return v == null ? '' : String(v).trim(); }
  function so(v) { var x = Number(String(v == null ? '' : v).replace(',', '.')); return isFinite(x) ? x : 0; }
  RD.chuanLoai = function (v) { return { TN: 'TN', DS: 'DS', DUNGSAI: 'DS', TLN: 'TLN', TRALOINGAN: 'TLN', TL: 'TL', TULUAN: 'TL' }[boDau(v)] || ''; };
  RD.chuanMuc = function (v) { return { BIET: 'Biết', NB: 'Biết', HIEU: 'Hiểu', TH: 'Hiểu', VANDUNG: 'Vận dụng', VD: 'Vận dụng', VDC: 'Vận dụng' }[boDau(v)] || ''; };
  RD.khoiCuaMa = function (ma) { var m = /^((?:H|KHTN)\d{1,2})-/i.exec(chu(ma)); return m ? m[1].toUpperCase() : ''; };
  RD.dsChu = function (v) { return boDau(v).replace(/[^DS]/g, ''); };
  // Đáp án TLN chính (trước dấu ;) – đề giấy chỉ tô được 4 ký tự (kể cả dấu - và dấu .)
  RD.tlnChinh = function (da) { return chu(String(da).split(';')[0]).replace(',', '.'); };

  // ---------- Đọc file ngân hàng ----------
  RD.docFile = function (tabs) {
    var kho = {}, loi = [], canh = [], xem = {};
    (tabs || []).forEach(function (t) {
      var o = t.o || [], dong = -1, map = {};
      for (var r = 0; r < Math.min(6, o.length); r++) {
        var h = (o[r] || []).map(boDau);
        if (h.indexOf('MACAU') >= 0) { dong = r; h.forEach(function (x, j) { RD.COT.forEach(function (c) { if (boDau(c) === x) map[c] = j; }); }); break; }
      }
      if (dong < 0) return;
      for (var i = dong + 1; i < o.length; i++) {
        var row = o[i] || []; if (!chu(row[map.MaCau])) continue;
        var c = {}; RD.COT.forEach(function (k) { c[k] = map[k] === undefined ? '' : chu(row[map[k]]); });
        c.Loai = RD.chuanLoai(c.Loai); c.MucDo = RD.chuanMuc(c.MucDo);
        if (c.Loai === 'TN') c.DapAn = c.DapAn.toUpperCase();
        if (c.Loai === 'DS') c.DapAn = RD.dsChu(c.DapAn).replace(/D/g, 'Đ');
        c.Diem = chu(c.Diem).replace(',', '.');
        var khoi = RD.khoiCuaMa(c.MaCau) || (/^(H|KHTN)\d{1,2}$/i.test(t.ten) ? t.ten.toUpperCase() : '');
        var l = RD.kiem(c, khoi);
        if (xem[c.MaCau]) l = l || 'trùng mã trong file'; xem[c.MaCau] = 1;
        if (l) { loi.push((t.ten ? t.ten + ' · ' : '') + c.MaCau + ': ' + l); continue; }
        (kho[khoi] = kho[khoi] || []).push(c);
        if (c.Loai === 'TLN' && RD.tlnChinh(c.DapAn).length > 4 && c.DungCho !== 'MAY') canh.push(c.MaCau + ': đáp án "' + RD.tlnChinh(c.DapAn) + '" quá 4 ký tự – sẽ không vào đề giấy (ghi DungCho = MAY hoặc làm tròn)');
        if (/h[iì]nh\s*\d|sơ đồ|đồ thị|biểu đồ/i.test(c.NoiDung) && !c.Hinh) canh.push(c.MaCau + ': nhắc tới hình nhưng cột Hinh trống');
        if (!c.GiaiThich) canh.push(c.MaCau + ': chưa có lời giải chi tiết');
      }
    });
    return { kho: kho, loi: loi, canh: canh };
  };
  RD.kiem = function (c, khoi) {
    if (!khoi) return 'mã câu phải bắt đầu bằng khối (H10-, H12-, KHTN9-…)';
    if (!/^[A-Za-z0-9][A-Za-z0-9_.\-]{2,39}$/.test(c.MaCau)) return 'mã câu chỉ dùng chữ, số, dấu - _ .';
    if (!c.Loai) return 'cột Loai phải là TN, DS, TLN hoặc TL';
    if (!c.NoiDung) return 'thiếu nội dung';
    if (!c.MucDo) return 'mức độ phải là Biết, Hiểu hoặc Vận dụng';
    if (!c.KienThuc) return 'thiếu kiến thức (yêu cầu cần đạt)';
    if (!c.Bai) return 'thiếu cột Bai';
    if (c.Loai === 'TN') { if (!/^[ABCD]$/.test(c.DapAn)) return 'đáp án TN phải là A–D'; if (!c.A || !c.B || !c.C || !c.D) return 'thiếu phương án A–D'; }
    if (c.Loai === 'DS') { if (c.DapAn.length !== 4) return 'đáp án Đ/S phải đủ 4 chữ (vd ĐSĐS)'; if (!c.A || !c.B || !c.C || !c.D) return 'thiếu ý a)–d) (cột A–D)'; }
    if (c.Loai === 'TLN' && !c.DapAn) return 'thiếu đáp án trả lời ngắn';
    if (c.Loai === 'TL' && !(so(c.Diem) > 0)) return 'tự luận thiếu Diem';
    return '';
  };

  // ---------- Bốc câu ----------
  function ngau(seed) { var s = (seed >>> 0) || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function xao(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  RD.hopLe = function (c, opt) {
    if (c.TrangThai === 'AN') return false;
    if (opt.bai && opt.bai.length && opt.bai.indexOf(c.Bai) < 0) return false;
    var dc = boDau(c.DungCho);
    if (opt.kieu === 'GIAY' && dc === 'MAY') return false;
    if (opt.kieu !== 'GIAY' && dc === 'GIAY') return false;
    if (opt.kieu === 'GIAY' && c.Loai === 'TLN' && RD.tlnChinh(c.DapAn).length > 4) return false;
    return true;
  };
  // Đơn vị bốc: câu lẻ hoặc cả chùm (cùng Nhom, cùng loại)
  function donVi(ds) {
    var dv = [], nh = {};
    ds.forEach(function (c) {
      if (c.Nhom) { var k = c.Loai + '|' + c.Bai + '|' + c.Nhom; if (!nh[k]) { nh[k] = { cau: [], muc: c.MucDo, bai: c.Bai, loai: c.Loai }; dv.push(nh[k]); } nh[k].cau.push(c); }
      else dv.push({ cau: [c], muc: c.MucDo, bai: c.Bai, loai: c.Loai });
    });
    dv.forEach(function (u) { u.dung = u.cau.reduce(function (s, c) { return s + (c.dung || 0); }, 0) / u.cau.length; });
    return dv;
  }
  function chiaMuc(n, pt) {
    var t = pt[0] + pt[1] + pt[2] || 1, a = pt.map(function (p) { return Math.floor(n * p / t); }), du = n - a[0] - a[1] - a[2];
    var r = pt.map(function (p, i) { return [n * p / t - a[i], i]; }).sort(function (x, y) { return y[0] - x[0]; });
    for (var k = 0; k < du; k++) a[r[k % 3][1]]++;
    return a;
  }
  RD.boc = function (ds, opt) {
    var r = ngau(opt.seed || Date.now()), chon = [], canh = [];
    var hop = ds.filter(function (c) { return RD.hopLe(c, opt); });
    RD.LOAI.forEach(function (L) {
      var p = opt.phan[L] || { n: 0 }; if (!(p.n > 0)) return;
      var dv = donVi(hop.filter(function (c) { return c.Loai === L; }));
      // ưu tiên câu ít dùng; cùng mức lượt dùng thì ngẫu nhiên
      xao(dv, r); dv.sort(function (a, b) { return a.dung - b.dung; });
      var can = chiaMuc(p.n, opt.muc || [40, 30, 30]), lay = [], dem = 0, baiDem = {};
      var lan = function (u) { if (lay.indexOf(u) >= 0 || dem + u.cau.length > p.n) return false; lay.push(u); dem += u.cau.length; baiDem[u.bai] = (baiDem[u.bai] || 0) + u.cau.length; return true; };
      // rải đều các bài: trong mỗi mức, lấy câu của bài đang có ít câu nhất trước
      var layMuc = function (m, sl) {
        var co = 0, guard = 0;
        while (co < sl && guard++ < 500) {
          var ung = dv.filter(function (u) { return u.muc === m && lay.indexOf(u) < 0 && dem + u.cau.length <= p.n && u.cau.length <= sl - co + (u.cau.length > 1 ? u.cau.length - 1 : 0); });
          if (!ung.length) break;
          ung.sort(function (a, b) { return (baiDem[a.bai] || 0) - (baiDem[b.bai] || 0) || a.dung - b.dung; });
          var u = ung[0]; if (lan(u)) co += u.cau.length; else break;
        }
        return co;
      };
      var thieu = 0;
      RD.MUC.forEach(function (m, i) { var co = layMuc(m, can[i]); if (co < can[i]) thieu += can[i] - co; });
      if (thieu > 0) {
        // bù bằng mức khác (gần nhất)
        [2, 1, 0].forEach(function (i) { if (dem < p.n) layMuc(RD.MUC[i], p.n - dem); });
        if (dem < p.n) canh.push(RD.TEN_LOAI[L] + ': kho chỉ đủ ' + dem + '/' + p.n + ' câu phù hợp');
        else canh.push(RD.TEN_LOAI[L] + ': thiếu câu đúng mức, đã bù bằng mức khác');
      }
      // xếp lại theo bài rồi mức (câu chùm giữ nguyên thứ tự trong chùm)
      lay.sort(function (a, b) { return RD.MUC.indexOf(a.muc) - RD.MUC.indexOf(b.muc); });
      lay.forEach(function (u) { u.cau.forEach(function (c) { chon.push(c); }); });
    });
    return { chon: chon, canh: canh };
  };
  RD.doi = function (chon, i, ds, opt) {
    var c = chon[i]; if (!c) return null;
    if (c.Nhom) return null;   // câu chùm: đổi cả chùm bằng Bốc lại
    var co = {}; chon.forEach(function (x) { co[x.MaCau] = 1; });
    var ung = ds.filter(function (x) { return !co[x.MaCau] && !x.Nhom && x.Loai === c.Loai && RD.hopLe(x, opt); });
    if (!ung.length) return null;
    var r = ngau(Date.now());
    xao(ung, r);
    ung.sort(function (a, b) { return (a.MucDo === c.MucDo ? 0 : 2) + (a.Bai === c.Bai ? 0 : 1) - ((b.MucDo === c.MucDo ? 0 : 2) + (b.Bai === c.Bai ? 0 : 1)) || (a.dung || 0) - (b.dung || 0); });
    chon[i] = ung[0];
    return ung[0];
  };

  // ---------- Trộn mã đề ----------
  function doiGTTN(gt, moi) {
    if (!gt) return gt;
    var ra = String(gt).split('\n').map(function (ln) {
      return ln.replace(/\b(Chọn|chọn|Đáp án|đáp án|phương án|Phương án)\s+([ABCD])\b/g, function (m, a, b) { return a + ' ' + moi[b]; })
        .replace(/^(\s*)([ABCD])(\s+(sai|đúng)\b|\s*[.:)–-]\s)/, function (m, a, b, c2) { return a + moi[b] + c2; });
    });
    var dau = ra.filter(function (l) { return !/^\s*[ABCD]\s+sai\b/.test(l); }), sai = ra.filter(function (l) { return /^\s*[ABCD]\s+sai\b/.test(l); }).sort(function (a, b) { return a.trim()[0] < b.trim()[0] ? -1 : 1; });
    return dau.concat(sai).join('\n');
  }
  function doiGTDS(gt, per) {
    if (!gt) return gt;
    var s = String(gt).replace(/\|/g, '\n'), y = s.split(/(?:^|\n|\s)([abcd])\)\s/);
    if (y.length < 9) return gt;
    var m = {}; for (var i = 1; i < y.length; i += 2) m[y[i]] = chu(y[i + 1]);
    var mo = chu(y[0]);
    return (mo ? [mo] : []).concat([0, 1, 2, 3].map(function (j) { return 'abcd'[j] + ') ' + (m['abcd'[per[j]]] || ''); })).join('\n');
  }
  // Đề KHTN: không để quá 2 câu cùng phân môn liền nhau (đơn vị = câu lẻ / cả chùm)
  function xenMon(dv) {
    var ra = [], con = dv.slice();
    while (con.length) {
      var n = ra.length, pm2 = n >= 2 && ra[n - 1].pm && ra[n - 1].pm === ra[n - 2].pm ? ra[n - 1].pm : '';
      var k = pm2 ? con.findIndex(function (u) { return u.pm !== pm2; }) : 0; if (k < 0) k = 0;
      ra.push(con.splice(k, 1)[0]);
    }
    return ra;
  }
  RD.tron = function (chon, soMa, opt) {
    opt = opt || {}; var ra = [], base = opt.seed || Date.now();
    // tên câu gốc: theo thứ tự đã chọn, đánh số lại từng phần
    var goc = [], dem = {};
    chon.forEach(function (c) { dem[c.Loai] = (dem[c.Loai] || 0) + 1; goc.push({ c: c, ten: RD.PHAN[c.Loai] + '.' + dem[c.Loai] }); });
    for (var v = 0; v < soMa; v++) {
      var r = ngau(base + v * 7919 + 1), giu = !opt.tron, cau = [];
      RD.LOAI.forEach(function (L) {
        var g = goc.filter(function (x) { return x.c.Loai === L; }), dv = [], nh = {};
        g.forEach(function (x) { if (x.c.Nhom) { var k = x.c.Nhom + '|' + x.c.Bai; if (!nh[k]) { nh[k] = []; dv.push({ ds: nh[k], pm: x.c.PhanMon }); } nh[k].push(x); } else dv.push({ ds: [x], pm: x.c.PhanMon }); });
        if (!giu && L !== 'TL') { xao(dv, r); if (opt.khtn) dv = xenMon(dv); }
        var n = 0;
        dv.forEach(function (u) { u.ds.forEach(function (x) {
          n++; var c = x.c, q = { c: c, cau: RD.PHAN[L] + '.' + n, goc: x.ten, loai: L, hoi: c.NoiDung, pa: [c.A, c.B, c.C, c.D], da: c.DapAn, gt: c.GiaiThich, hinh: c.Hinh };
          if (L === 'TN' && !giu) {
            var khoa = /^(X|CO|1|YES|TRUE)$/.test(boDau(c.KhoaPA)) || KHOA_PA.test(q.pa.join(' '));
            var per = khoa ? [0, 1, 2, 3] : xao([0, 1, 2, 3], r), cu = 'ABCD'.indexOf(c.DapAn);
            q.pa = per.map(function (k) { return [c.A, c.B, c.C, c.D][k]; }); q.da = 'ABCD'[per.indexOf(cu)];
            var moi = {}; per.forEach(function (k, j) { moi['ABCD'[k]] = 'ABCD'[j]; }); q.gt = khoa ? c.GiaiThich : doiGTTN(c.GiaiThich, moi);
          }
          if (L === 'DS' && !giu) {
            var p2 = xao([0, 1, 2, 3], r);
            q.pa = p2.map(function (k) { return [c.A, c.B, c.C, c.D][k]; }); q.da = p2.map(function (k) { return c.DapAn[k]; }).join('');
            q.goc = x.ten + ':' + p2.map(function (k) { return 'abcd'[k]; }).join(''); q.gt = doiGTDS(c.GiaiThich, p2);
          }
          cau.push(q);
        }); });
      });
      ra.push({ ma: opt.ma ? opt.ma[v] : String(v + 1), cau: cau });
    }
    return ra;
  };

  // ---------- Gửi kho (gv_napde) ----------
  RD.goi = function (ver, meta) {
    var cau = [], kt = [], gt = [], tl = [], rb = [];
    ver.cau.forEach(function (q) {
      var c = q.c, d = String(meta.diem[q.loai]);
      if (q.loai === 'TL') {
        tl.push([q.cau, q.hoi, q.hinh || '', String(so(c.Diem) || d), q.gt || '']);
        String(c.HuongDanCham || '').split(/\n|\|/).map(chu).filter(String).forEach(function (ln, i) {
          var m = /^([\d.,]+)\s*[:|–-]\s*(.+)$/.exec(ln); rb.push([q.cau, String(i + 1), m ? m[2] : ln, m ? m[1].replace(',', '.') : '0.25']);
        });
      } else {
        cau.push([q.cau, q.hoi].concat(q.pa.map(function (x) { return x || ''; })).concat([q.loai === 'DS' ? q.da.replace(/D/g, 'Đ') : q.da, q.hinh || '', q.loai, d, meta.giay ? q.goc : '']));
        if (q.gt) gt.push([q.cau, q.gt]);
      }
      kt.push([q.cau, c.KienThuc, c.MucDo, c.ChuDe || '', c.Bai || '', c.PhanMon || '']);
    });
    return { madot: ver.madot, ten: meta.ten, phut: meta.phut, lop: meta.lop, cau: cau, kt: kt, gt: gt, tl: tl, rb: rb, kieu: meta.giay ? 'GIAY' : '', thang: meta.giay ? meta.thang || '' : '', ca: meta.giay ? meta.ca : '' };
  };

  // ---------- In đề (A4 ngang, gập đôi = 4 trang nhỏ, đen trắng) ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function nd(s) { return esc(s).replace(/\n/g, '<br>'); }
  RD.CSS = '@page{size:A4 landscape;margin:0}' +
    '.rdTo{box-sizing:border-box;width:297mm;height:209mm;display:flex;page-break-after:always;break-after:page;background:#fff;color:#000;font-family:"Times New Roman",Times,serif}.rdTo:last-child{page-break-after:auto;break-after:auto}' +
    '.rdTrang{box-sizing:border-box;width:148.5mm;height:209mm;padding:7mm 8mm 6mm;overflow:hidden;position:relative}.rdTrang+.rdTrang{border-left:.2mm dashed #999}' +
    '.rdSo{position:absolute;bottom:2.5mm;left:0;right:0;text-align:center;font-size:8pt}' +
    '.rdDau{border:.3mm solid #000;padding:1.5mm 2.5mm;margin-bottom:2mm;display:flex;gap:3mm;align-items:center}.rdDau .t{flex:1}.rdDau b{font-size:11pt}.rdMa{border:.4mm solid #000;padding:1mm 2.5mm;font-weight:700;font-size:12pt;white-space:nowrap}' +
    '.rdHs{margin:1.5mm 0 2mm;white-space:nowrap}.rdPh{font-weight:700;margin:2mm 0 1mm}.rdPh i{font-weight:400}' +
    '.rdC{margin:0 0 1.6mm;break-inside:avoid}.rdC .q b{white-space:nowrap}.rdPA{display:grid;grid-template-columns:repeat(4,1fr);column-gap:2mm}.rdPA.h2{grid-template-columns:1fr 1fr}.rdPA.h1{grid-template-columns:1fr}' +
    '.rdC img{display:block;max-width:100%;max-height:38mm;margin:1mm auto;filter:grayscale(1)}.rdHet{text-align:center;font-weight:700;margin-top:2mm}' +
    '.rdDA{font-family:"Times New Roman",serif;color:#000}.rdDA table{border-collapse:collapse;margin:2mm 0 4mm}.rdDA td,.rdDA th{border:.2mm solid #000;padding:1mm 2mm;text-align:center;font-size:10pt}';
  function khoiCau(q, so0) {
    var c = q.c, t = '<div class="q"><b>Câu ' + so0 + '.</b> ' + nd(q.hoi) + '</div>' + (q.hinh && /^https?:/.test(q.hinh) ? '<img src="' + esc(q.hinh) + '"' + coHinhIn(q.hinh) + ' alt="">' : '');
    if (q.loai === 'TN') {
      var dai = Math.max.apply(null, q.pa.map(function (x) { return String(x || '').length; }));
      t += '<div class="rdPA ' + (dai > 34 ? 'h1' : dai > 15 ? 'h2' : '') + '">' + q.pa.map(function (x, j) { return '<div><b>' + 'ABCD'[j] + '.</b> ' + nd(x) + '</div>'; }).join('') + '</div>';
    } else if (q.loai === 'DS') t += q.pa.map(function (x, j) { return '<div>' + 'abcd'[j] + ') ' + nd(x) + '</div>'; }).join('');
    else if (q.loai === 'TL') t += '<div><i>(' + esc(String(so(c.Diem)).replace(',', '.')) + ' điểm)</i></div>';
    return '<div class="rdC">' + t + '</div>';
  }
  // Cỡ hình khi in: nho (cao tối đa 38mm, không phóng) | vua (55mm) | lon (75mm); cần biết kích thước thật (RD.taiHinh)
  var KICH = {}, CO_HINH = 'vua';
  function coHinhIn(url) {
    var k = KICH[url]; if (!k) return '';
    var cao = { nho: 38, vua: 55, lon: 75 }[CO_HINH], t = Math.min(125 / k.w, cao / k.h);
    if (CO_HINH === 'nho') t = Math.min(t, 25.4 / 96);
    return ' style="width:' + (k.w * t).toFixed(1) + 'mm;height:' + (k.h * t).toFixed(1) + 'mm;max-height:none"';
  }
  // Tải trước mọi hình để xếp trang đúng chiều cao (chờ tối đa 15 giây mỗi hình)
  RD.taiHinh = function (vers) {
    var can = {}; vers.forEach(function (v) { v.cau.forEach(function (q) { if (q.hinh && /^https?:/.test(q.hinh) && !KICH[q.hinh]) can[q.hinh] = 1; }); });
    return Promise.all(Object.keys(can).map(function (u) {
      return new Promise(function (xong) {
        var im = new Image(), hen = setTimeout(function () { xong(u); }, 15000);
        im.onload = function () { clearTimeout(hen); KICH[u] = { w: im.naturalWidth, h: im.naturalHeight }; xong(''); };
        im.onerror = function () { clearTimeout(hen); xong(u); };
        im.src = u;
      });
    })).then(function (ds) { return ds.filter(Boolean); });   // danh sách hình không tải được
  };
  function tieuPhan(L, n, d) {
    var dl = (n * d).toFixed(2).replace(/\.?0+$/, '');
    return '<div class="rdPh">' + ({ TN: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn', DS: 'PHẦN II. Câu trắc nghiệm đúng sai', TLN: 'PHẦN III. Câu trắc nghiệm trả lời ngắn', TL: 'PHẦN IV. Tự luận' })[L] +
      (L === 'TL' ? '' : ' (' + dl + ' điểm).') + ' <i>' + ({ TN: 'Học sinh trả lời từ câu 1 đến câu ' + n + '. Mỗi câu chọn một phương án.', DS: 'Học sinh trả lời từ câu 1 đến câu ' + n + '. Mỗi ý a), b), c), d) chọn đúng hoặc sai.', TLN: 'Học sinh trả lời từ câu 1 đến câu ' + n + '.', TL: 'Học sinh làm bài vào giấy.' })[L] + '</i></div>';
  }
  // Xếp các khối vào trang nhỏ (đo thật trong trang ẩn); trả về [[html trang]]
  RD.chiaTrang = function (khoi, dau, co) {
    var box = document.createElement('div');
    box.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden';
    box.innerHTML = '<style>' + RD.CSS.replace(/@page\{[^}]*\}/, '') + '</style><div class="rdTo"><div class="rdTrang" style="font-size:' + co + 'pt;height:auto"><div class="dz"></div></div></div>';
    document.body.appendChild(box);
    var dz = box.querySelector('.dz'), tr = box.querySelector('.rdTrang'), cao = (209 - 13 - 4) * 96 / 25.4;
    var trang = [], cur = [];
    var cao0 = function () { return dz.getBoundingClientRect().height; };
    dz.innerHTML = dau; cur.push(dau);
    khoi.forEach(function (h) {
      dz.insertAdjacentHTML('beforeend', h);
      if (cao0() > cao && cur.length > (trang.length ? 0 : 1)) { trang.push(cur); cur = [h]; dz.innerHTML = h; }
      else cur.push(h);
    });
    if (cur.length) trang.push(cur);
    document.body.removeChild(box); void tr;
    return trang;
  };
  RD.inDe = function (ver, meta) {
    CO_HINH = { nho: 'nho', lon: 'lon' }[meta.coHinh] || 'vua';
    var dau = '<div class="rdDau"><div class="t"><div>' + esc(meta.truong || 'KHÁM PHÁ HÓA HỌC') + '</div><b>KIỂM TRA ' + meta.phut + ' PHÚT – ' + esc(meta.ten) + '</b><div style="font-size:.85em">Thời gian làm bài: ' + meta.phut + ' phút' + (meta.giay ? ' · Tô đáp án vào phiếu trả lời' : '') + '</div></div><div class="rdMa">Mã đề ' + esc(ver.ma) + '</div></div>' +
      '<div class="rdHs">Họ tên: ………………………………………… Lớp: ………… SBD: ……………</div>';
    var khoi = [], dem = {};
    RD.LOAI.forEach(function (L) {
      var ds = ver.cau.filter(function (q) { return q.loai === L; }); if (!ds.length) return;
      khoi.push(tieuPhan(L, ds.length, meta.diem[L]));
      ds.forEach(function (q) { dem[L] = (dem[L] || 0) + 1; khoi.push(khoiCau(q, dem[L])); });
    });
    khoi.push('<div class="rdHet">———— HẾT ————</div>');
    var co = 11, trang;
    [11, 10.5, 10, 9.5, 9].some(function (k) { co = k; trang = RD.chiaTrang(khoi, dau, k); return trang.length <= 4; });
    var soTrang = trang.length <= 4 ? 4 : Math.ceil(trang.length / 4) * 4;
    while (trang.length < soTrang) trang.push([]);
    var h = '';
    for (var i = 0; i < trang.length; i += 2) {
      h += '<div class="rdTo" style="font-size:' + co + 'pt">' + [i, i + 1].map(function (k) { return '<div class="rdTrang">' + trang[k].join('').replace(/^/, k === 0 ? '' : '') + (trang[k].length ? '<div class="rdSo">Mã đề ' + esc(ver.ma) + ' – Trang ' + (k + 1) + '/' + trang.filter(function (x) { return x.length; }).length + '</div>' : '') + '</div>'; }).join('') + '</div>';
    }
    return { html: h, soTrang: trang.filter(function (x) { return x.length; }).length, co: co, mat: trang.length / 2 };
  };
  RD.inDapAn = function (dsVer, meta) {
    var h = '<div class="rdDA" style="padding:10mm"><h2 style="margin:0">ĐÁP ÁN – ' + esc(meta.ten) + ' (' + meta.phut + ' phút)</h2>';
    dsVer.forEach(function (v) {
      h += '<h3 style="margin:4mm 0 1mm">Mã đề ' + esc(v.ma) + '</h3>';
      RD.LOAI.forEach(function (L) {
        var ds = v.cau.filter(function (q) { return q.loai === L; }); if (!ds.length || L === 'TL') return;
        h += '<table><tr><th>' + RD.PHAN[L] + '</th>' + ds.map(function (q, i) { return '<th>' + (i + 1) + '</th>'; }).join('') + '</tr><tr><td>Đáp án</td>' + ds.map(function (q) { return '<td>' + esc(L === 'TLN' ? RD.tlnChinh(q.da) : q.da) + '</td>'; }).join('') + '</tr></table>';
      });
    });
    var tl = dsVer[0].cau.filter(function (q) { return q.loai === 'TL'; });
    if (tl.length) h += '<h3>Tự luận – hướng dẫn chấm</h3>' + tl.map(function (q, i) { return '<p><b>Câu ' + (i + 1) + '</b> (' + esc(q.c.Diem) + ' điểm): ' + nd(q.gt) + (q.c.HuongDanCham ? '<br><i>' + nd(q.c.HuongDanCham) + '</i>' : '') + '</p>'; }).join('');
    return h + '</div>';
  };

  goc.RD = RD;
})(typeof window !== 'undefined' ? window : this);
