/* Phòng thí nghiệm ảo – phần dùng chung cho mọi trang chương.
   1) Ô "Chương" ở đầu trang để chuyển chương.
      Thêm chương mới: thêm 1 dòng vào PTN_CHUONG (và 1 dòng DS_PTN trong XEM-LAI.html).
   2) Giao diện chung: chữ to hơn, mỗi loại khối một màu (Chọn, Kết quả, Đồ thị, Cơ chế, Ghi chú),
      phương trình và số liệu chính nổi bật, chữ "anode" (đỏ) và "cathode" (xanh) có màu riêng.
      Sửa giao diện cho mọi chương: sửa CSS_PTN ở dưới. */
var PTN_CHUONG = [
  ['PHONG-THI-NGHIEM.html', '🔋 Pin điện và điện phân'],
  ['PTN-H12-C1-ESTER.html', '🧪 Chương 1 · Ester – Lipid'],
  ['PTN-H12-C2-CARBOHYDRATE.html', '🍬 Chương 2 · Carbohydrate'],
  ['PTN-H12-C3-NITROGEN.html', '🧬 Chương 3 · Hợp chất chứa nitrogen'],
  ['PTN-H12-C4-POLYMER.html', '🔗 Chương 4 · Polymer'],
  ['PTN-H12-C6-KIMLOAI.html', '⚙️ Chương 6 · Đại cương về kim loại'],
  ['PTN-H12-C7-NHOM-IA-IIA.html', '🔥 Chương 7 · Nhóm IA và nhóm IIA'],
  ['PTN-H12-C8-CHUYENTIEP-PHUCCHAT.html', '🔷 Chương 8 · Kim loại chuyển tiếp, phức chất']
];
var CSS_PTN = [
  /* chữ to hơn */
  'body{font-size:17px;background:#eef3fa}',
  '.dauTren b{font-size:19px}.dauTren small{font-size:14px}.hsBan{font-size:14.5px}',
  '.tab button{font-size:16px;padding:9px 16px;border-width:2px}',
  '.tab button.on{box-shadow:0 3px 10px rgba(31,95,191,.35)}',
  '.the{border-radius:16px;padding:14px;box-shadow:0 2px 8px rgba(23,32,51,.06);border-width:1px;border-left-width:6px}',
  '.the h3{font-size:18.5px;margin:-14px -14px 12px;padding:10px 14px;border-radius:10px 10px 0 0;border-bottom:1px solid rgba(0,0,0,.06)}',
  '.the h3 small{font-size:14px}',
  '.hienTuong{font-size:16px;padding:10px 12px;border-left:4px solid #1f5fbf;background:#f2f7ff}',
  '.tg span{font-size:15px}.play{width:46px;height:40px;font-size:17px}',
  '.o{font-size:15px}.o select{font-size:16px;padding:9px 10px}.chk{font-size:15.5px}',
  '.kq{font-size:16px;gap:8px}',
  '.kq .pt{font-size:18px;font-weight:600;color:#0b3d91;background:#eaf2ff;border-left:4px solid #1f5fbf;padding:7px 10px}',
  '.kq td.pt{font-size:16px!important;white-space:normal}',
  '.kq b,.bang td.r b{color:#9a3412;background:#fff1d6;padding:0 4px;border-radius:5px}',
  '.kq .loi{font-size:16px}',
  '.bang{font-size:15.5px}.bang th{color:#334155;background:#f1f5fb}.bang td,.bang th{padding:6px 8px}',
  '.bang tr:nth-child(even) td{background:#fafcff}',
  '.chip button{font-size:15px;padding:7px 13px}',
  '.dt .chuGiai{font-size:14.5px}.dt .doc{font-size:15px;padding:8px 10px}.dt .goiY{font-size:13.5px}',
  '.nut{font-size:15px;padding:9px 14px}',
  '.cc .ccChu{font-size:16px}.cc .ccNut span{font-size:14.5px}',
  '.vid a.btnV{font-size:16px;padding:10px 15px}',
  '.ghichu{font-size:15px;color:#4b5563}',
  '.phieuChon button b{font-size:18px}.phieuChon button span{font-size:14.5px}',
  '.cau{font-size:16.5px}.cau label.pa{font-size:16px}.cau .nhanKT{font-size:13.5px}.cau .giai{font-size:15.5px}',
  '.diem{font-size:22px}.trangThai{font-size:15px}.sub{font-size:15px}',
  /* màu từng loại khối */
  '.the.mp{border-left-color:#1f5fbf}',
  '.the.k-chon{border-left-color:#ea580c}.the.k-chon h3{background:#fff1e6;color:#9a3412}',
  '.the.k-kq{border-left-color:#15803d}.the.k-kq h3{background:#e8f7ee;color:#14532d}',
  '.the.k-dt{border-left-color:#7c3aed}.the.k-dt h3{background:#f1ebff;color:#4c1d95}',
  '.the.cc{border-left-color:#0e7490}.the.cc h3{background:#e3f6fa;color:#155e75}',
  '.the.vid{border-left-color:#b91c1c}',
  '.the.ghichu{border-left-color:#d97706;background:#fffbeb}.the.ghichu b:first-child{color:#92400e;font-size:16px}',
  '#phieuThe{border-left-color:#db2777}#phieuThe>h3{background:#fdeaf3;color:#9d174d}',
  '.the.k-chon h3::before{content:"⚙️"}.the.k-kq h3::before{content:"✅"}.the.k-dt h3::before{content:"📈"}.the.cc h3::before{content:"🔬"}',
  /* anode / cathode */
  '.w-an{color:#b91c1c;font-weight:700}.w-ca{color:#1d4ed8;font-weight:700}',
  '@media (max-width:640px){body{font-size:16px}.the h3{font-size:17px}.kq .pt{font-size:16.5px}.bang{font-size:14.5px}}'
].join('');
(function () {
  var st = document.createElement('style');
  st.textContent = '.dauTren{flex-wrap:wrap}@media (max-width:640px){#ptnChuong{flex:1 1 100%;width:100%;min-width:0;box-sizing:border-box;max-width:100%!important;margin-left:0!important}}' + CSS_PTN;
  document.head.appendChild(st);

  // Gắn loại cho từng khối để tô màu
  document.querySelectorAll('.the').forEach(function (k) {
    if (k.classList.contains('mp') || k.classList.contains('cc') || k.classList.contains('ghichu') || k.classList.contains('vid') || k.id === 'phieuThe') return;
    if (k.querySelector('.ctl')) k.classList.add('k-chon');
    else if (k.querySelector('.kq')) k.classList.add('k-kq');
    else if (k.querySelector('.dt')) k.classList.add('k-dt');
  });

  // Tô màu chữ anode / cathode trong phần chữ (không đụng vào hình vẽ SVG)
  var RE = /\b(anode|cathode)\b/gi;
  function to(goc) {
    var w = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT, null), ds = [], n;
    while ((n = w.nextNode())) {
      var p = n.parentNode;
      if (!p || p.closest('svg,.w-an,.w-ca,select,option,script,style')) continue;
      RE.lastIndex = 0;
      if (RE.test(n.nodeValue)) ds.push(n);
    }
    ds.forEach(function (t) {
      var f = document.createDocumentFragment(), s = t.nodeValue, i = 0, m;
      RE.lastIndex = 0;
      while ((m = RE.exec(s))) {
        if (m.index > i) f.appendChild(document.createTextNode(s.slice(i, m.index)));
        var sp = document.createElement('span');
        sp.className = /^a/i.test(m[1]) ? 'w-an' : 'w-ca';
        sp.textContent = m[1];
        f.appendChild(sp); i = m.index + m[1].length;
      }
      if (i < s.length) f.appendChild(document.createTextNode(s.slice(i)));
      t.parentNode.replaceChild(f, t);
    });
  }
  var main = document.querySelector('main');
  if (main) {
    to(main);
    var cho = false;
    new MutationObserver(function () {
      if (cho) return; cho = true;
      requestAnimationFrame(function () { cho = false; to(main); });
    }).observe(main, { childList: true, subtree: true, characterData: true });
  }

  // Ô chọn chương
  var dau = document.querySelector('.dauTren');
  if (!dau || document.getElementById('ptnChuong')) return;
  var trang = (location.pathname.split('/').pop() || '').toLowerCase();
  var sel = document.createElement('select');
  sel.id = 'ptnChuong';
  sel.setAttribute('aria-label', 'Chọn chương');
  sel.style.cssText = 'margin-left:auto;max-width:46vw;border:2px solid #bcd0ee;border-radius:10px;padding:7px 10px;background:#fff;font-size:15.5px;font-weight:700;color:#1f5fbf';
  PTN_CHUONG.forEach(function (c) {
    var o = document.createElement('option');
    o.value = c[0]; o.textContent = c[1];
    if (c[0].toLowerCase() === trang) o.selected = true;
    sel.appendChild(o);
  });
  sel.onchange = function () {
    var demo = /[?&]demo\b/.test(location.search);
    location.href = sel.value + (demo ? '?demo' : '');
  };
  dau.appendChild(sel);
})();
