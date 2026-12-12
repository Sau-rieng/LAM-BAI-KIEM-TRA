/* Phòng thí nghiệm ảo – danh sách chương dùng chung.
   Mỗi trang chương nạp file này; nó thêm ô "Chương" vào đầu trang để chuyển chương.
   Thêm chương mới: thêm 1 dòng vào PTN_CHUONG (và 1 dòng DS_PTN trong XEM-LAI.html). */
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
(function () {
  var dau = document.querySelector('.dauTren');
  if (!dau || document.getElementById('ptnChuong')) return;
  var trang = (location.pathname.split('/').pop() || '').toLowerCase();
  var sel = document.createElement('select');
  sel.id = 'ptnChuong';
  sel.setAttribute('aria-label', 'Chọn chương');
  sel.style.cssText = 'margin-left:auto;max-width:46vw;border:1px solid #dce6f3;border-radius:10px;padding:6px 8px;background:#fff;font-size:13.5px;font-weight:600;color:#1f5fbf';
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
  var st = document.createElement('style');
  st.textContent = '.dauTren{flex-wrap:wrap}@media (max-width:640px){#ptnChuong{flex:1 0 100%;max-width:none!important;margin-left:0!important}}';
  document.head.appendChild(st);
  dau.appendChild(sel);
})();
