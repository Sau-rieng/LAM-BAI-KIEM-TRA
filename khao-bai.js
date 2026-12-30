/* KHẢO BÀI ĐIỀN KHUYẾT – dùng chung cho GIAO-VIEN.html (nạp, in, chấm) và XEM-LAI.html (HS học trước, làm trên iPad, xem kết quả).
   Quy ước văn bản (kênh TAI LIEU KHAO BAI soạn, xem tai-lieu-kenh/K-Khao-bai-dien-khuyet.md):
     # Tên bài khảo                      ← dòng đầu bắt đầu bằng #
     ## A. Tên mục                       ← tiêu đề mục (in đậm)
     Đoạn văn … [đáp án] … [đáp án 1 | cách viết khác] …      ← chỗ trống VIẾT (giấy; trên iPad là ô gõ chữ)
     … [đáp án đúng ~ lựa chọn sai 1 ~ lựa chọn sai 2] …       ← chỗ trống CHỌN: iPad nhấp vào hiện danh sách
     a) Phát biểu … [ĐS: Đ]   /   [ĐS: S]                       ← ô ĐÚNG/SAI: iPad tích V (đúng) hoặc X (sai)
     Các phát biểu đúng là [#134]                              ← ô NHẬP SỐ (số hoặc dãy số thứ tự)
     | Cột 1 | Cột 2 |                                          ← dòng bắt đầu bằng | là hàng của bảng (hàng đầu = tiêu đề)
     @hinh: https://sau-rieng.github.io/LAM-BAI-KIEM-TRA/hinh/<mã>/anh.png | ghi chú   ← hình minh hoạ (ảnh đen trắng, lưu ở hinh/ của repo)
   Mỗi [ … ] là 1 chỗ trống, đánh số (1), (2)… theo thứ tự. Dòng trống = xuống đoạn mới. Dòng bắt đầu bằng "- " = gạch đầu dòng. */
(function () {
  var KB = {};
  function e(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------- Loại chỗ trống ----------
  // → {k: 'viet' | 'chon' | 'ds' | 'so', dung: [các cách đúng], ch: [lựa chọn, đúng đứng đầu] (chỉ 'chon'), loi}
  KB.loai = function (a) {
    a = String(a == null ? '' : a).trim();
    var m = /^(?:ĐS|ĐS|DS|Đ\/S|D\/S)\s*:\s*(.*)$/i.exec(a);
    if (m) {
      var v = m[1].trim().toUpperCase(), g = /^(Đ|D|V|ĐÚNG|ĐÚNG|DUNG|TRUE)$/.test(v) ? 'D' : /^(S|X|SAI|FALSE)$/.test(v) ? 'S' : '';
      return { k: 'ds', dung: [g], loi: g ? '' : 'ô Đúng/Sai phải ghi [ĐS: Đ] hoặc [ĐS: S]' };
    }
    if (/^#/.test(a)) {
      var s = a.slice(1).split('|').map(function (x) { return x.trim(); }).filter(String);
      return { k: 'so', dung: s, loi: s.length && s.every(function (x) { return /^-?[\d.,\s]+$/.test(x); }) ? '' : 'ô nhập số chỉ gồm chữ số, vd [#134] hoặc [#2.5]' };
    }
    if (a.indexOf('~') >= 0) {
      var c = a.split('~').map(function (x) { return x.trim(); }).filter(String), trung = c.filter(function (x, i) { return c.indexOf(x) !== i; });
      return { k: 'chon', dung: c.slice(0, 1), ch: c, loi: c.length < 2 ? 'chỗ chọn cần ít nhất 2 lựa chọn ngăn bằng ~' : trung.length ? 'lựa chọn bị trùng: ' + trung[0] : '' };
    }
    return { k: 'viet', dung: a.split('|').map(function (x) { return x.trim(); }).filter(String), loi: '' };
  };
  // Có chỗ trống làm được trên iPad (chọn / Đúng-Sai / số) → bài iPad
  KB.laIPad = function (da) { return (da || []).some(function (a) { return KB.loai(a).k !== 'viet'; }); };
  // Lựa chọn hiện cho HS: xếp theo ABC (không lộ đáp án đứng đầu)
  KB.luaChon = function (a) { var o = KB.loai(a); return o.k === 'chon' ? o.ch.slice().sort(function (x, y) { return x.localeCompare(y, 'vi'); }) : null; };
  // Đáp án để hiện / in
  KB.dapAn = function (a) {
    var o = KB.loai(a);
    if (o.k === 'ds') return o.dung[0] === 'D' ? 'V (Đúng)' : 'X (Sai)';
    if (o.k === 'chon') return o.dung[0];
    return o.dung.join(' / ');
  };
  // Câu trả lời của HS để hiện (Đúng/Sai lưu D/S → V/X)
  KB.hienTL = function (a, tl) { var o = KB.loai(a); if (o.k === 'ds') return tl === 'D' ? 'V' : tl === 'S' ? 'X' : String(tl || ''); return String(tl || ''); };
  function chuan(t) { return String(t == null ? '' : t).normalize('NFC').toLowerCase().replace(/[₀-₉]/g, function (c) { return String(c.charCodeAt(0) - 8320); }).replace(/[–—−]/g, '-').replace(/\s+/g, ' ').trim(); }
  function so(t) { var x = String(t).replace(/\s/g, '').replace(',', '.'); return /^-?\d+(\.\d+)?$/.test(x) ? Number(x) : NaN; }
  // Chấm 1 chỗ trống (máy). Giống hệt kbChamO trong SoTheoDoi.gs
  KB.cham = function (a, tl) {
    var o = KB.loai(a); tl = String(tl == null ? '' : tl).trim(); if (!tl) return false;
    if (o.k === 'ds') return tl.toUpperCase() === o.dung[0];
    if (o.k === 'chon') return chuan(tl) === chuan(o.dung[0]);
    if (o.k === 'so') return o.dung.some(function (d) {
      if (/^\d+$/.test(d.replace(/[\s,]/g, '')) && d.indexOf('.') < 0) return tl.replace(/[^\d]/g, '') === d.replace(/[^\d]/g, '');   // dãy số thứ tự: bỏ dấu cách, dấu phẩy
      return so(tl) === so(d);
    });
    return o.dung.some(function (d) { return chuan(tl) === chuan(d); });
  };

  // → {ten, doan: [chuỗi | {o: n}], da: ['đáp án', …], src, loi: []}
  KB.phanTich = function (src) {
    src = String(src || '').replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ');
    var dong = src.split('\n'), ten = '', i = 0, loi = [];
    while (i < dong.length && !dong[i].trim()) i++;
    if (i < dong.length && /^\s*#(?!#)/.test(dong[i])) { ten = dong[i].replace(/^\s*#+\s*/, '').trim(); i++; }
    var than = dong.slice(i).filter(function (d) { return !/^\s*@ipad\s*:/i.test(d); }).join('\n').replace(/^\n+|\n+$/g, ''), doan = [], da = [], re = /\[([^\[\]\n]*)\]/g, m, cuoi = 0;
    while ((m = re.exec(than))) {
      if (m.index > cuoi) doan.push(than.slice(cuoi, m.index));
      var a = m[1].trim(), n = da.length + 1;
      if (!a) loi.push('Chỗ trống thứ ' + n + ' chưa có đáp án trong [ ].');
      else { var l = KB.loai(a); if (l.loi) loi.push('Chỗ trống thứ ' + n + ' [' + a + ']: ' + l.loi + '.'); }
      da.push(a); doan.push({ o: n }); cuoi = re.lastIndex;
    }
    if (cuoi < than.length) doan.push(than.slice(cuoi));
    if (/\[|\]/.test(doan.filter(function (x) { return typeof x === 'string'; }).join(''))) loi.push('Có dấu [ hoặc ] lẻ (thiếu cặp) – kiểm tra lại. Công thức có ngoặc vuông thì viết bằng ngoặc tròn, vd H2N-(CH2)4-.');
    if (!da.length) loi.push('Chưa có chỗ trống nào: đặt đáp án trong ngoặc vuông, vd "Nước có công thức [H2O]".');
    return { ten: ten || 'Khảo bài', doan: doan, da: da, src: src, loi: loi, ipad: KB.maIpad(src) };
  };
  // Hóa học: số sau chữ cái thành chỉ số dưới (H2O → H₂O) khi hiển thị
  function hoa(t) { return e(t).replace(/([A-Za-z\)\]])(\d+)/g, function (_, a, b) { return a + '<sub>' + b + '</sub>'; }); }
  KB.hoa = hoa;
  // Độ dài chỗ trống (mm) theo đáp án dài nhất
  function dai(a) { var o = KB.loai(a), ds = o.k === 'chon' ? o.ch : o.dung; var n = Math.max.apply(null, ds.concat(['']).map(function (x) { return String(x).length; })); return o.k === 'ds' ? 12 : Math.max(o.k === 'so' ? 18 : 26, Math.min(80, 8 + n * 2.6)); }

  // 1 chỗ trống → HTML. opt: {da: mảng đáp án (hiện đáp án), kq: [{doc, dung}] (tô đúng/sai), in: true (khổ in, mm), lam: {tl: [], ch: [], k: []} (HS làm trên iPad)}
  function o1(n, opt) {
    var a = opt.da ? opt.da[n - 1] : (opt.daIn ? opt.daIn[n - 1] : ''), z = opt.kq ? opt.kq[n - 1] : null;
    if (z) {
      var doc = opt.da ? KB.hienTL(a, z.doc) : z.doc;
      return '<span class="kbO ' + (z.dung ? 'kbDung' : 'kbSai') + '"><b>(' + n + ')</b> ' + (doc ? hoa(doc) : '<i>bỏ trống</i>') + (z.dung ? ' ✓' : ' ✗' + (opt.da && a ? ' <span class="kbDa">' + hoa(KB.dapAn(a)) + '</span>' : '')) + '</span>';
    }
    if (opt.da) return '<span class="kbO kbHien"><b>(' + n + ')</b> ' + hoa(KB.dapAn(a)) + '</span>';
    if (opt.lam) {
      var L = opt.lam, k = (L.k || [])[n - 1] || 'viet', v = (L.tl || [])[n - 1] || '';
      if (k === 'ds') return '<span class="kbO kbDS" data-o="' + n + '"><b>(' + n + ')</b><button type="button" class="kbV' + (v === 'D' ? ' on' : '') + '" data-o="' + n + '" data-v="D" aria-label="Chỗ ' + n + ': Đúng">V</button><button type="button" class="kbX' + (v === 'S' ? ' on' : '') + '" data-o="' + n + '" data-v="S" aria-label="Chỗ ' + n + ': Sai">X</button></span>';
      if (k === 'chon') return '<button type="button" class="kbO kbChon' + (v ? ' co' : '') + '" data-o="' + n + '"><b>(' + n + ')</b> ' + (v ? hoa(v) : '<span class="kbCho">chọn</span>') + ' ▾</button>';
      return '<span class="kbO kbNhap"><b>(' + n + ')</b> <input data-o="' + n + '" value="' + e(v) + '" autocomplete="off" autocapitalize="off" spellcheck="false"' + (k === 'so' ? ' inputmode="decimal" size="6" placeholder="số"' : ' size="10"') + ' aria-label="Chỗ trống ' + n + '"></span>';
    }
    if (opt.gon && a) {   // tờ ngang 2 cột: khoanh lựa chọn trong [ ], ô ☐ ghi V/X, chỗ chấm ghi số
      var g = KB.loai(a);
      if (g.k === 'ds') return '<span class="kbG"><b>(' + n + ')</b> <span class="kbHop"></span></span>';
      if (g.k === 'chon') { var lc = KB.luaChon(a), rg = Math.max(14, Math.min(30, Math.max.apply(null, lc.map(function (t) { return String(t).length; })) * 1.7)); return '<span class="kbG"><b>(' + n + ')</b> <span class="kbCham" style="min-width:' + Math.round(rg) + 'mm"></span> [<i>' + lc.map(hoa).join('</i> ; <i>') + '</i>]</span>'; }
      return '<span class="kbG"><b>(' + n + ')</b> <span class="kbCham" style="min-width:' + (g.k === 'so' ? 22 : dai(a)) + 'mm"></span></span>';
    }
    if (opt.in && a) {
      var o = KB.loai(a);
      if (o.k === 'ds') return '<span class="kbO kbODS"><b>(' + n + ')</b> Đ ☐ S ☐</span>';
      if (o.k === 'chon') return '<span class="kbO" style="min-width:' + dai(a) + 'mm"><b>(' + n + ')</b></span><span class="kbLC">(' + KB.luaChon(a).map(hoa).join(' / ') + ')</span>';
    }
    return '<span class="kbO kbTrong"' + (opt.in ? ' style="min-width:' + dai(opt.daIn ? opt.daIn[n - 1] : '') + 'mm"' : '') + '><b>(' + n + ')</b></span>';
  }
  // HTML cả bài: dựng lại từng dòng (tiêu đề ##, gạch đầu dòng, bảng |…|), chỗ trống thay vào sau
  KB.ve = function (doan, opt) {
    opt = opt || {};
    var t = (doan || []).map(function (x) { return typeof x === 'string' ? x.replace(/[\u0001\u0002]/g, '') : '\u0001' + x.o + '\u0002'; }).join('');
    var dong = t.split('\n'), h = '', bang = null;
    var mo = function (s) { return hoa(s).replace(/\u0001(\d+)\u0002/g, function (_, n) { return o1(+n, opt); }); };
    var dongBang = function () { if (!bang) return; h += '<table class="kbBang2">' + bang.map(function (r, i) { return '<tr>' + r.map(function (c) { return (i ? '<td>' : '<th>') + mo(c.trim()) + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</table>'; bang = null; };
    dong.forEach(function (d, k) {
      if (/^\s*\|/.test(d)) {
        var c = d.trim().replace(/^\||\|$/g, '').split('|');
        if (c.every(function (x) { return /^\s*:?-{2,}:?\s*$/.test(x); })) {   // |---|---|: hàng ngay trên là tiêu đề → bắt đầu bảng mới nếu đang dở bảng khác
          if (bang && bang.length > 1) { var dau = bang.pop(); dongBang(); bang = [dau]; }
          return;
        }
        (bang = bang || []).push(c); return;
      }
      dongBang();
      if (KB.LA_MAT.test(d)) return;   // dòng chia mặt giấy: không hiện
      var hm = /^\s*@hinh\s*:\s*(https:\/\/[^\s|"'<>]+)\s*(?:\|.*)?$/i.exec(d);   // @hinh: https://…/anh.png | ghi chú → hình minh hoạ (đen trắng)
      if (hm) { h += '<figure class="kbHinh"><img src="' + e(hm[1]) + '" alt="Hình minh hoạ" loading="lazy"></figure>'; return; }
      if (/^\s*##/.test(d)) { h += '<div class="kbMucT">' + mo(d.replace(/^\s*#+\s*/, '')) + '</div>'; return; }
      if (!d.trim()) { h += '<div class="kbCach"></div>'; return; }
      h += '<div class="kbD1">' + (/^\s*-\s/.test(d) ? '• ' + mo(d.replace(/^\s*-\s/, '')) : mo(d)) + '</div>';
    });
    dongBang();
    return '<div class="kbDoan">' + h + '</div>';
  };
  KB.css = '.kbHinh{margin:6px 0;text-align:center}.kbHinh img{max-width:100%;height:auto;background:#fff}.kbDoan{line-height:2.1;white-space:normal}.kbD1{margin:2px 0}.kbCach{height:8px}.kbMucT{font-weight:800;margin:10px 0 2px}.kbO{display:inline-block;border-bottom:1.5px solid #333;padding:0 4px;margin:0 2px;min-width:70px;line-height:1.4}.kbO b{font-size:.8em;color:#555;font-weight:700}' +
    '.kbHien{background:#e8f5e9;border-color:#2e7d32}.kbDung{background:#e8f5e9;border-color:#2e7d32}.kbSai{background:#fde7e7;border-color:#c62828}.kbDa{color:#1b5e20;font-weight:700;margin-left:4px}' +
    '.kbBang2{border-collapse:collapse;margin:6px 0;max-width:100%}.kbBang2 td,.kbBang2 th{border:1px solid #9aa6b8;padding:2px 8px;vertical-align:middle}.kbBang2 th{background:#f1f4f9}.kbLC{font-size:.85em;color:#444;font-style:italic;margin-right:4px}' +
    // iPad: nút chọn, ô V/X, ô nhập
    '.kbChon{font:inherit;background:#eef4ff;border:0;border-bottom:2px solid #2f6fdf;border-radius:6px 6px 0 0;color:#0b3a8a;cursor:pointer;min-height:36px;min-width:90px;text-align:left}.kbChon.co{background:#e3f2e6;border-color:#2e7d32;color:#123d1a;font-weight:600}.kbCho{color:#7a8aa5;font-style:italic}' +
    '.kbDS{border:0;min-width:0;white-space:nowrap}.kbDS button{font:700 18px Arial,sans-serif;width:42px;height:36px;margin-left:4px;border:2px solid #9aa6b8;border-radius:8px;background:#fff;color:#556;cursor:pointer}.kbDS .kbV.on{background:#2e7d32;border-color:#2e7d32;color:#fff}.kbDS .kbX.on{background:#c62828;border-color:#c62828;color:#fff}' +
    '.kbNhap{border-bottom:0;white-space:nowrap}.kbNhap input{font:inherit;border:0;border-bottom:2px solid #2f6fdf;background:#eef4ff;border-radius:6px 6px 0 0;padding:2px 6px;min-height:32px}' +
    '.kbMenu{position:absolute;z-index:9999;background:#fff;border:1px solid #c5cfdf;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.18);padding:6px;max-width:min(92vw,420px)}.kbMenu button{display:block;width:100%;text-align:left;font:inherit;font-size:17px;padding:10px 12px;border:0;border-radius:8px;background:none;cursor:pointer;line-height:1.35}.kbMenu button:hover,.kbMenu button.on{background:#eef4ff}.kbMenu button.on{font-weight:700}.kbMenu .xoa{color:#a33;font-size:14px}';
  // Trang in A4 riêng từng em (QR "KB<id>-<SBD>" để GV chụp là tự gắn vào đúng em)
  KB.trangIn = function (kb, hs, lop, qrSrc) {
    return '<section class="kbTrang"><div class="kbDau"><img class="kbQR" alt="QR" src="' + qrSrc + '"><div class="kbTT"><div class="kbTenBai">📝 KHẢO BÀI: ' + e(kb.ten) + '</div>' +
      '<div><b>' + e(hs.hoten) + '</b> · Lớp ' + e(lop) + ' · SBD ' + e(hs.mahs) + '</div><div class="kbDiem">Ngày: ........................ &nbsp; Điểm: ........</div></div></div>' +
      '<p class="kbHD">Điền vào chỗ trống (chỗ có lựa chọn trong ngoặc thì chép đúng lựa chọn; ô Đ ☐ S ☐ thì đánh dấu). Viết rõ ràng, bút mực xanh/đen, không viết lên mã QR.</p>' +
      KB.ve(kb.doan, { in: true, daIn: kb.da }) + '<div class="kbChan">Khám phá Hóa học · khảo bài điền khuyết · phiếu riêng của em, không đổi cho bạn</div></section>';
  };
  KB.cssIn = '@page{size:A4;margin:0}body{margin:0;font-family:"Times New Roman",Times,serif;color:#000}.kbTrang{box-sizing:border-box;width:210mm;min-height:296mm;padding:12mm 14mm 10mm;page-break-after:always;break-after:page;position:relative}' +
    '.kbTrang:last-child{page-break-after:auto;break-after:auto}.kbDau{display:flex;gap:5mm;align-items:center;border-bottom:.6mm solid #000;padding-bottom:3mm}.kbQR{width:26mm;height:26mm;image-rendering:pixelated;flex:none}' +
    '.kbTT{flex:1;font-size:12pt;line-height:1.5}.kbTenBai{font-size:14pt;font-weight:700}.kbHD{font-style:italic;font-size:11pt;margin:3mm 0}.kbDoan{font-size:13pt;line-height:2.6;text-align:justify}.kbD1{margin:0}.kbCach{height:2mm}.kbMucT{font-weight:700;margin:2mm 0 0}' +
    '.kbO{display:inline-block;border-bottom:.3mm dotted #000;min-width:30mm;padding:0 1mm;margin:0 1mm;line-height:1.3}.kbO b{font-size:9pt;font-weight:700}.kbODS{border:0;min-width:0}.kbLC{font-size:10.5pt;font-style:italic}' +
    '.kbBang2{border-collapse:collapse;margin:1mm 0;line-height:1.6}.kbBang2 td,.kbBang2 th{border:.3mm solid #000;padding:0 2mm}.kbChan{position:absolute;bottom:5mm;left:0;right:0;text-align:center;font-size:8pt;color:#444}.kbTrang .kbHinh img{max-width:150mm}';

  // ---------- HS làm trên iPad: gắn sự kiện vào khung đã vẽ bằng KB.ve(doan, {lam}) ----------
  // L = {tl: [], ch: [[…]], k: ['chon'|'ds'|'so'|'viet']}, doiCB(n, giá trị) gọi mỗi lần em chọn/nhập
  KB.ganLam = function (khung, L, doiCB) {
    var dongMenu = function () { var m = document.querySelector('.kbMenu'); if (m) m.remove(); document.removeEventListener('pointerdown', ngoai, true); };
    var ngoai = function (ev) { var m = document.querySelector('.kbMenu'); if (m && !m.contains(ev.target)) dongMenu(); };
    var dat = function (n, v) { L.tl[n - 1] = v; if (doiCB) doiCB(n, v); };
    [].forEach.call(khung.querySelectorAll('.kbChon'), function (b) {
      b.onclick = function () {
        dongMenu();
        var n = +b.getAttribute('data-o'), ds = L.ch[n - 1] || [], cur = L.tl[n - 1] || '', m = document.createElement('div');
        m.className = 'kbMenu'; m.setAttribute('role', 'listbox');
        m.innerHTML = ds.map(function (c, i) { return '<button type="button" role="option" data-i="' + i + '" class="' + (c === cur ? 'on' : '') + '">' + hoa(c) + '</button>'; }).join('') + (cur ? '<button type="button" class="xoa" data-i="-1">✕ Bỏ chọn</button>' : '');
        document.body.appendChild(m);
        var r = b.getBoundingClientRect(), w = m.offsetWidth, x = Math.max(8, Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - w - 8));
        var y = r.bottom + window.scrollY + 4; if (r.bottom + m.offsetHeight + 8 > window.innerHeight && r.top > m.offsetHeight + 8) y = r.top + window.scrollY - m.offsetHeight - 4;
        m.style.left = x + 'px'; m.style.top = y + 'px';
        [].forEach.call(m.querySelectorAll('button'), function (o) {
          o.onclick = function () {
            var i = +o.getAttribute('data-i'), v = i < 0 ? '' : ds[i]; dat(n, v); dongMenu();
            b.classList.toggle('co', !!v); b.innerHTML = '<b>(' + n + ')</b> ' + (v ? hoa(v) : '<span class="kbCho">chọn</span>') + ' ▾';
          };
        });
        setTimeout(function () { document.addEventListener('pointerdown', ngoai, true); }, 0);
      };
    });
    [].forEach.call(khung.querySelectorAll('.kbDS button'), function (b) {
      b.onclick = function () {
        var n = +b.getAttribute('data-o'), v = b.getAttribute('data-v'), moi = L.tl[n - 1] === v ? '' : v; dat(n, moi);
        [].forEach.call(b.parentNode.querySelectorAll('button'), function (z) { z.classList.toggle('on', z.getAttribute('data-v') === moi); });
      };
    });
    [].forEach.call(khung.querySelectorAll('.kbNhap input'), function (o) { o.oninput = function () { dat(+o.getAttribute('data-o'), o.value.replace(/\|/g, '').trim()); }; });
    return dongMenu;
  };
  // Bản iPad đi kèm (mã đợt khảo bài 7xx): dòng "@ipad: H10-B07-701" trong văn bản nạp
  KB.maIpad = function (src) { var m = /^\s*@ipad\s*:\s*([A-Za-z0-9-]+)\s*$/im.exec(String(src || '')); return m ? m[1].toUpperCase() : ''; };
  // Mã QR của tờ khảo bài: KB<id>-<SBD> (cũ) hoặc đường dẫn XEM-LAI.html?kb=<id>&sbd=<SBD> (HS quét là vào thẳng bài; GV chụp tờ vẫn đọc được)
  KB.ma = function (id, sbd) { return String(id) + '-' + sbd; };
  KB.maURL = function (goc, id, sbd) { return String(goc || '') + 'XEM-LAI.html?kb=' + encodeURIComponent(id) + '&sbd=' + encodeURIComponent(sbd); };
  KB.docMa = function (t) {
    t = String(t || '').trim();
    var m = /^(KB\d{12})-(\d{8})$/.exec(t); if (m) return { id: m[1], sbd: m[2] };
    m = /[?&]kb=(KB\d{12})&sbd=(\d{8})(?:&|#|$)/.exec(t); return m ? { id: m[1], sbd: m[2] } : null;
  };
  // Tờ in KHỔ NGANG chia 2 cột: 1 bài = 1 mặt; in 2 mặt thì 1 tờ = 2 bài. Đầu mặt: QR riêng của bài + họ tên, SBD in sẵn.
  // kb = {ten, doan, da}; hs = {hoten, mahs}; o = {mat: 1|2, chuong: 'dòng nhỏ trên tên bài'}
  KB.trangNgang = function (kb, hs, lop, qrSrc, o) {
    o = o || {};
    return '<section class="kbNg"><div class="kbNgDau"><img class="kbNgQR" alt="QR" src="' + qrSrc + '"><div class="kbNgTT">' +
      '<div class="kbNgCh">KHẢO BÀI LÍ THUYẾT' + (o.chuong ? ' · ' + e(o.chuong) : '') + '</div><div class="kbNgTen">' + hoa(String(kb.ten || '').replace(/^H[oó]a(?: học)?\s*1[0-2]\s*[–-]\s*/i, '')) + '</div>' +
      '<div class="kbNgHD">Làm trên iPad: quét mã QR → nhập mã xem bài → làm ngay bài này. Làm trên giấy: chọn trong [ ] rồi ghi vào chỗ chấm (các lựa chọn ngăn bằng dấu ;); ghi V (đúng) hoặc X (sai) vào ô ☐; ghi số vào chỗ chấm.</div></div>' +
      '<div class="kbNgHS"><div class="kbNgTenHS">' + e(hs.hoten) + '</div><div>Lớp ' + e(lop) + ' · SBD <b>' + e(hs.mahs) + '</b></div><div>Điểm: ………' + (o.mat ? ' &nbsp; <b>Mặt ' + o.mat + '</b>' : '') + '</div></div></div>' +
      '<div class="kbNgThan">' + KB.ve(kb.doan, { gon: true, daIn: kb.da }).replace('class="kbDoan"', 'class="kbDoan kbNgDoan"' + (o.co ? ' style="font-size:' + o.co + 'pt"' : '')) + '</div></section>';
  };
  // Dòng chia mặt giấy (bài ôn tập chương soạn đủ 2 mặt): một dòng riêng "--- MẶT SAU ---"
  KB.LA_MAT = /^\s*-{2,}\s*m[ặa]t\s*sau\s*-{2,}\s*$/i;
  var maHoa = function (doan) { return (doan || []).map(function (x) { return typeof x === 'string' ? x.replace(/[\u0001\u0002]/g, '') : '\u0001' + x.o + '\u0002'; }).join(''); };
  var giaiMa = function (t) { var o = [], re = /\u0001(\d+)\u0002/g, m, c = 0; while ((m = re.exec(t))) { if (m.index > c) o.push(t.slice(c, m.index)); o.push({ o: +m[1] }); c = re.lastIndex; } if (c < t.length) o.push(t.slice(c)); return o; };
  // Các mặt giấy của 1 bài (khổ ngang 2 cột).
  //  - Bài riêng (1 bài học): luôn 1 mặt; dài quá thì thu nhỏ chữ cho vừa (9 → 7.5pt).
  //  - Bài ôn tập chương (tên có "ôn tập"/"chương" hoặc có dòng "--- MẶT SAU ---"): mặc định 2 mặt; chia ở dòng chia mặt,
  //    không có thì chia đôi cho 2 mặt đều nhau (cắt theo dòng, không cắt ngay sau tiêu đề mục / giữa bảng).
  // Trả về mảng doan từng mặt; mảng.co = cỡ chữ (pt) nếu phải thu nhỏ.
  KB.laChuong = function (kb) {
    var ten = String(kb.ten || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd');
    return /on\s*tap|chuong/i.test(ten) || maHoa(kb.doan).split('\n').some(function (d) { return KB.LA_MAT.test(d); });
  };
  KB.chiaMat = function (kb, hs, lop, qrSrc, boSan) {
    var dong = maHoa(kb.doan).split('\n'), phan = [[]], chuong = KB.laChuong(kb);
    dong.forEach(function (d) { if (KB.LA_MAT.test(d)) phan.push([]); else phan[phan.length - 1].push(d); });
    phan = phan.filter(function (p) { return p.join('').trim(); });
    if (!phan.length) phan = [[]];
    var trang = function (ds, co) { return KB.trangNgang({ ten: kb.ten, doan: giaiMa(ds.join('\n')), da: kb.da }, hs, lop, qrSrc, { mat: 1, co: co }); };
    var tran = function (ds, co) {
      if (typeof document === 'undefined' || !document.body) return false;
      var box = document.createElement('div'); box.style.cssText = 'position:absolute;left:-100000px;top:0;visibility:hidden';
      box.innerHTML = '<style>' + KB.cssNgang.replace(/@page\{[^}]*\}/, '').replace(/body\{[^}]*\}/, '') + '</style>' + trang(ds, co);
      document.body.appendChild(box);
      var t = box.querySelector('.kbNgThan'), r = t ? (t.scrollWidth > t.clientWidth + 2 || t.scrollHeight > t.clientHeight + 2) : false;
      box.remove(); return r;
    };
    var raDoan = function (ds) { return giaiMa(ds.join('\n')); };
    var catDuoc = function (ds, k) { while (k > 1 && /^\s*(##|\|)/.test(ds[k - 1])) k--; while (k < ds.length - 1 && /^\s*\|/.test(ds[k])) k++; return k; };
    // Chia các dòng thành mặt giấy (mỗi phần theo dòng chia mặt; mặt tràn thì cắt tiếp)
    var xepMat = function (phan, chiaDoi, cc) {
      var mat = [];
      if (chiaDoi && phan.length === 1 && phan[0].length > 1) {   // chương không có dòng chia: chia đôi đều
        var ds = phan[0], dai = ds.map(function (d) { return d.length + 40; }), tong = dai.reduce(function (a, b) { return a + b; }, 0), k = 0, cong = 0;
        while (k < ds.length - 1 && cong + dai[k] / 2 < tong / 2) { cong += dai[k]; k++; }
        k = catDuoc(ds, Math.max(1, k));
        if (tran(ds.slice(0, k), cc)) { var lo0 = 1, hi0 = k; while (lo0 < hi0) { var m0 = Math.ceil((lo0 + hi0) / 2); if (tran(ds.slice(0, m0), cc)) hi0 = m0 - 1; else lo0 = m0; } k = catDuoc(ds, lo0); }
        phan = [ds.slice(0, k), ds.slice(k)];
      }
      phan.forEach(function (ds) {
        var con = ds, vong = 0;
        while (con.length && vong++ < 6) {
          if (!tran(con, cc) || con.length < 2) { mat.push(con); break; }
          var lo = 1, hi = con.length - 1;
          while (lo < hi) { var mid = Math.ceil((lo + hi) / 2); if (tran(con.slice(0, mid), cc)) hi = mid - 1; else lo = mid; }
          lo = catDuoc(con, lo);
          mat.push(con.slice(0, lo)); con = con.slice(lo);
        }
      });
      return mat;
    };
    // Mục luyện tập (Đúng/Sai, trả lời ngắn, bài tập…): thiếu chỗ thì bỏ trên giấy, ưu tiên phần khảo bài, giữ cỡ chữ 9
    var laLuyen = function (d) {
      if (!/^\s*##/.test(d)) return false;
      var t = d.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toUpperCase();
      return /DUNG\s*(HAY|HOAC|\/|–|-)\s*SAI|TRA\s*LOI\s*NGAN|LUYEN\s*TAP|BAI\s*TAP|VAN\s*DUNG|CUNG\s*CO|TU\s*KIEM\s*TRA/.test(t);
    };
    var boMuc = function (phan) {   // bỏ mục luyện tập dưới cùng; null nếu hết
      for (var pi = phan.length - 1; pi >= 0; pi--) {
        var ds = phan[pi];
        for (var i = ds.length - 1; i >= 0; i--) if (laLuyen(ds[i])) {
          var j = i + 1; while (j < ds.length && !/^\s*##/.test(ds[j])) j++;
          var moi = phan.slice(); moi[pi] = ds.slice(0, i).concat(ds.slice(j));
          return { phan: moi.filter(function (p) { return p.join('').trim(); }), bo: ds.slice(i, j) };
        }
      }
      return null;
    };
    var soO = function (ds) { var o = []; ds.join('\n').replace(/\u0001(\d+)\u0002/g, function (_, n) { o.push(+n); }); return o; };
    var toiDa = chuong ? 2 : 1, bo = [];
    if (Array.isArray(boSan)) {   // GV đã chốt các chỗ trống bỏ trên giấy (lưu khi soạn) → bỏ đúng các mục đó, không tự bỏ thêm
      var r0; while ((r0 = boMuc(phan)) && soO(r0.bo).some(function (n) { return boSan.indexOf(n) >= 0; })) { phan = r0.phan; bo = bo.concat(soO(r0.bo)); }
    }
    var mat = xepMat(phan, chuong);
    while (mat.length > toiDa) { var r = boMuc(phan); if (!r) break; phan = r.phan; bo = bo.concat(soO(r.bo)); mat = xepMat(phan, chuong); }
    // Ôn tập chương vẫn quá 2 mặt → không đẻ thêm mặt vài dòng gây tốn giấy:
    // trước hết chia lại đều 2 mặt (bỏ dòng "MẶT SAU" đặt lệch), giữ cỡ 9; vẫn tràn (máy HS có phông rộng hơn) mới thu nhỏ chữ
    var coChuong;
    if (chuong && mat.length > 2) [0, 8.5, 8, 7.5].some(function (c) { var m = xepMat([[].concat.apply([], phan)], true, c || undefined); if (m.length > 2) return false; mat = m; coChuong = c || undefined; return true; });
    var kq;
    if (!chuong) {   // bài riêng: 1 mặt; bỏ hết luyện tập vẫn tràn thì mới thu nhỏ chữ
      var tat = [].concat.apply([], phan), co = [0, 8.5, 8, 7.5].filter(function (c) { return !tran(tat, c || undefined); })[0];
      kq = [raDoan(tat)]; kq.co = co === undefined ? 7.5 : co || undefined; kq.tran = co === undefined;
    } else { kq = mat.map(raDoan); kq.co = coChuong; }
    kq.bo = bo.sort(function (a, b) { return a - b; });
    return kq;
  };
  KB.cssNgang = '@page{size:A4 landscape;margin:0}body{margin:0;font-family:"Times New Roman",Times,serif;color:#000}' +
    '.kbNg{box-sizing:border-box;width:297mm;height:209mm;padding:7mm 10mm 6mm;overflow:hidden;page-break-after:always;break-after:page;display:flex;flex-direction:column}.kbNg:last-child{page-break-after:auto;break-after:auto}' +
    '.kbNgDau{display:flex;gap:4mm;align-items:center;border-bottom:.5mm solid #000;padding-bottom:2mm;flex:none}.kbNgQR{width:23mm;height:23mm;image-rendering:pixelated;flex:none}' +
    '.kbNgTT{flex:1;min-width:0}.kbNgCh{font-size:9pt;font-weight:700}.kbNgTen{font-size:14pt;font-weight:700;line-height:1.25}.kbNgHD{font-size:8pt;font-style:italic;line-height:1.3}' +
    '.kbNgHS{flex:none;width:62mm;border:.3mm solid #000;padding:1.5mm 2.5mm;font-size:9.5pt;line-height:1.45}.kbNgTenHS{font-size:11.5pt;font-weight:700}' +
    '.kbNgThan{flex:1;min-height:0;column-count:2;column-gap:7mm;column-rule:.2mm solid #000;column-fill:auto;padding-top:1.5mm}' +
    '.kbNgDoan{font-size:9pt;line-height:1.2;text-align:justify}.kbNgDoan sub,.kbNgDoan sup{font-size:.72em;line-height:0}.kbNgDoan sub{vertical-align:-.25em}.kbNgDoan .kbD1{margin:0 0 .5mm}.kbNgDoan .kbCach{height:1mm}.kbNgDoan .kbMucT{font-weight:700;margin:1.2mm 0 .4mm;break-after:avoid}' +
    '.kbG b{font-size:7.5pt;font-weight:700}.kbG i{font-style:italic}.kbHop{display:inline-block;width:3.2mm;height:3.2mm;border:.3mm solid #000;vertical-align:-.5mm}.kbCham{display:inline-block;border-bottom:.3mm dotted #000;height:3mm}' +
    '.kbNgDoan .kbHinh{margin:.5mm 0 .8mm;break-inside:avoid}.kbNgDoan .kbHinh img{width:76%;display:block;margin:0 auto}.kbNgDoan .kbBang2{border-collapse:collapse;margin:.6mm 0 1mm;width:100%;font-size:8.6pt;line-height:1.15;text-align:left;break-inside:avoid}.kbNgDoan .kbBang2 td,.kbNgDoan .kbBang2 th{border:.25mm solid #000;padding:.3mm 1.2mm;background:none}';
  // Máy in chừa lề mặc định thì vùng in thấp hơn 209mm, mỗi mặt tràn thêm 1 trang gần trắng (2 mặt thành 4 trang) -> in thu còn 90%.
  // iPhone/iPad (.kbXoay) tự co trang nên giữ nguyên.
  KB.cssNgang += '@media print{.kbNg{zoom:.9;margin:0 auto}.kbXoay .kbNg{zoom:1;margin:0}}';
  if (typeof window !== 'undefined') window.KB = KB;
  if (typeof module !== 'undefined') module.exports = KB;
})();
