/* KHẢO BÀI ĐIỀN KHUYẾT – dùng chung cho GIAO-VIEN.html (nạp, in, chấm) và XEM-LAI.html (HS xem).
   Quy ước văn bản (kênh TAI LIEU KHAO BAI soạn):
     # Tên bài khảo                      ← dòng đầu bắt đầu bằng #
     Đoạn văn … [đáp án] … [đáp án 1 | cách viết khác] …
   Mỗi [ … ] là 1 chỗ trống, đánh số (1), (2)… theo thứ tự. Dấu | ngăn các cách viết được chấp nhận.
   Dòng trống = xuống đoạn mới. Dòng bắt đầu bằng "- " = gạch đầu dòng. */
(function () {
  var KB = {};
  function e(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // → {ten, doan: [chuỗi | {o: n}], da: ['đáp án', …], src, loi: []}
  KB.phanTich = function (src) {
    src = String(src || '').replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ');
    var dong = src.split('\n'), ten = '', i = 0, loi = [];
    while (i < dong.length && !dong[i].trim()) i++;
    if (i < dong.length && /^\s*#/.test(dong[i])) { ten = dong[i].replace(/^\s*#+\s*/, '').trim(); i++; }
    var than = dong.slice(i).filter(function (d) { return !/^\s*@ipad\s*:/i.test(d); }).join('\n').replace(/^\n+|\n+$/g, ''), doan = [], da = [], re = /\[([^\[\]\n]*)\]/g, m, cuoi = 0;
    while ((m = re.exec(than))) {
      if (m.index > cuoi) doan.push(than.slice(cuoi, m.index));
      var a = m[1].trim();
      if (!a) loi.push('Chỗ trống thứ ' + (da.length + 1) + ' chưa có đáp án trong [ ].');
      da.push(a); doan.push({ o: da.length }); cuoi = re.lastIndex;
    }
    if (cuoi < than.length) doan.push(than.slice(cuoi));
    if (/\[|\]/.test(doan.filter(function (x) { return typeof x === 'string'; }).join(''))) loi.push('Có dấu [ hoặc ] lẻ (thiếu cặp) – kiểm tra lại.');
    if (!da.length) loi.push('Chưa có chỗ trống nào: đặt đáp án trong ngoặc vuông, vd "Nước có công thức [H2O]".');
    return { ten: ten || 'Khảo bài', doan: doan, da: da, src: src, loi: loi, ipad: KB.maIpad(src) };
  };
  // Hóa học: số sau chữ cái thành chỉ số dưới (H2O → H₂O) khi hiển thị
  function hoa(t) { return e(t).replace(/([A-Za-z\)\]])(\d+)/g, function (_, a, b) { return a + '<sub>' + b + '</sub>'; }); }
  KB.hoa = hoa;
  // Độ dài chỗ trống (mm) theo đáp án dài nhất
  function dai(a) { var n = Math.max.apply(null, String(a || '').split('|').map(function (x) { return x.trim().length; })); return Math.max(26, Math.min(80, 8 + n * 2.6)); }
  // HTML đoạn có chỗ trống. opt: {da: mảng đáp án (hiện đáp án), kq: [{doc, dung}] (tô đúng/sai), in: true (khổ in, mm)}
  KB.ve = function (doan, opt) {
    opt = opt || {};
    var h = (doan || []).map(function (x) {
      if (typeof x === 'string') return x.split('\n').map(function (d, k) { return (k ? (d.trim() ? '<br>' : '<br>') : '') + (/^\s*-\s/.test(d) && k ? '• ' + hoa(d.replace(/^\s*-\s/, '')) : hoa(d)); }).join('');
      var n = x.o, a = opt.da ? opt.da[n - 1] : '', z = opt.kq ? opt.kq[n - 1] : null;
      if (z) return '<span class="kbO ' + (z.dung ? 'kbDung' : 'kbSai') + '"><b>(' + n + ')</b> ' + (z.doc ? hoa(z.doc) : '<i>bỏ trống</i>') + (z.dung ? ' ✓' : ' ✗ <span class="kbDa">' + hoa(String(a).split('|')[0].trim()) + '</span>') + '</span>';
      if (opt.da) return '<span class="kbO kbHien"><b>(' + n + ')</b> ' + hoa(String(a).split('|').map(function (t) { return t.trim(); }).join(' / ')) + '</span>';
      return '<span class="kbO kbTrong"' + (opt.in ? ' style="min-width:' + dai(opt.daIn ? opt.daIn[n - 1] : '') + 'mm"' : '') + '><b>(' + n + ')</b></span>';
    }).join('');
    return '<div class="kbDoan">' + h + '</div>';
  };
  KB.css = '.kbDoan{line-height:2.1;white-space:normal}.kbO{display:inline-block;border-bottom:1.5px solid #333;padding:0 4px;margin:0 2px;min-width:70px;line-height:1.4}.kbO b{font-size:.8em;color:#555;font-weight:700}' +
    '.kbHien{background:#e8f5e9;border-color:#2e7d32}.kbDung{background:#e8f5e9;border-color:#2e7d32}.kbSai{background:#fde7e7;border-color:#c62828}.kbDa{color:#1b5e20;font-weight:700;margin-left:4px}';
  // Trang in A4 riêng từng em (QR "KB<id>-<SBD>" để GV chụp là tự gắn vào đúng em)
  KB.trangIn = function (kb, hs, lop, qrSrc) {
    return '<section class="kbTrang"><div class="kbDau"><img class="kbQR" alt="QR" src="' + qrSrc + '"><div class="kbTT"><div class="kbTenBai">📝 KHẢO BÀI: ' + e(kb.ten) + '</div>' +
      '<div><b>' + e(hs.hoten) + '</b> · Lớp ' + e(lop) + ' · SBD ' + e(hs.mahs) + '</div><div class="kbDiem">Ngày: ........................ &nbsp; Điểm: ........</div></div></div>' +
      '<p class="kbHD">Điền vào chỗ trống. Viết rõ ràng, bút mực xanh/đen, không viết lên mã QR.</p>' +
      KB.ve(kb.doan, { in: true, daIn: kb.da }) + '<div class="kbChan">Khám phá Hóa học · khảo bài điền khuyết · phiếu riêng của em, không đổi cho bạn</div></section>';
  };
  KB.cssIn = '@page{size:A4;margin:0}body{margin:0;font-family:"Times New Roman",Times,serif;color:#000}.kbTrang{box-sizing:border-box;width:210mm;min-height:296mm;padding:12mm 14mm 10mm;page-break-after:always;break-after:page;position:relative}' +
    '.kbTrang:last-child{page-break-after:auto;break-after:auto}.kbDau{display:flex;gap:5mm;align-items:center;border-bottom:.6mm solid #000;padding-bottom:3mm}.kbQR{width:26mm;height:26mm;image-rendering:pixelated;flex:none}' +
    '.kbTT{flex:1;font-size:12pt;line-height:1.5}.kbTenBai{font-size:14pt;font-weight:700}.kbHD{font-style:italic;font-size:11pt;margin:3mm 0}.kbDoan{font-size:13pt;line-height:2.6;text-align:justify}' +
    '.kbO{display:inline-block;border-bottom:.3mm dotted #000;min-width:30mm;padding:0 1mm;margin:0 1mm;line-height:1.3}.kbO b{font-size:9pt;font-weight:700}.kbChan{position:absolute;bottom:5mm;left:0;right:0;text-align:center;font-size:8pt;color:#444}';
  // Bản iPad đi kèm (mã đợt khảo bài 7xx): dòng "@ipad: H10-B07-701" trong văn bản nạp
  KB.maIpad = function (src) { var m = /^\s*@ipad\s*:\s*([A-Za-z0-9-]+)\s*$/im.exec(String(src || '')); return m ? m[1].toUpperCase() : ''; };
  // Mã QR của tờ khảo bài: KB<id>-<SBD>
  KB.ma = function (id, sbd) { return String(id) + '-' + sbd; };
  KB.docMa = function (t) { var m = /^(KB\d{12})-(\d{8})$/.exec(String(t || '').trim()); return m ? { id: m[1], sbd: m[2] } : null; };
  window.KB = KB;
})();
