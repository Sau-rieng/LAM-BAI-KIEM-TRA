// Hình câu hỏi: hiện to sẵn, chạm vào thì phóng to giữa màn hình, chạm lần nữa để đóng (LAM-BAI, XEM-LAI)
(function () {
  var CHON = '.fig img, .q img, .nd img, img.hinhCau, img.hinh, img.tlHinh, .dsy img';
  var st = document.createElement('style');
  st.textContent = '.fig img,.q img,img.hinhCau,img.hinh,img.tlHinh{width:100%!important;max-width:560px!important;height:auto!important;max-height:440px!important;object-fit:contain;display:block;margin-left:auto;margin-right:auto}' +
    CHON + '{pointer-events:auto!important;cursor:zoom-in;-webkit-user-drag:none}' +
    '#phongTo{position:fixed;inset:0;z-index:45;background:rgba(10,12,25,.93);display:flex;align-items:center;justify-content:center;cursor:zoom-out;touch-action:pinch-zoom}' +
    '#phongTo img{width:96vw;height:86vh;object-fit:contain;background:none;pointer-events:none}#phongTo img{filter:drop-shadow(0 0 1px #fff)}' +
    '#phongTo div{position:absolute;inset:0;margin:auto}#phongTo b{position:absolute;bottom:10px;left:0;right:0;text-align:center;color:#fff;font:600 15px sans-serif}';
  document.head.appendChild(st);
  function dong() { var o = document.getElementById('phongTo'); if (o) o.remove(); }
  document.addEventListener('click', function (e) {
    var o = document.getElementById('phongTo');
    if (o && o.contains(e.target)) { e.preventDefault(); e.stopPropagation(); dong(); return; }
    var im = e.target;
    if (!im || im.tagName !== 'IMG' || !im.matches(CHON) || im.closest('button')) return;   // hình nằm trong nút chọn đáp án: bấm là chọn
    e.preventDefault(); e.stopPropagation();
    o = document.createElement('div'); o.id = 'phongTo'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Hình phóng to');
    var to = document.createElement('img'); to.src = im.src; to.alt = im.alt || 'Hình câu hỏi';
    to.style.background = '#fff';
    var chu = document.createElement('b'); chu.textContent = 'Chạm để đóng';
    // hình nằm trong cửa sổ nổi (z-index cao) thì lớp phóng to phải nằm trên cửa sổ đó
    for (var p = im.parentElement, z = 0; p; p = p.parentElement) { z = parseInt(getComputedStyle(p).zIndex, 10) || z; if (z >= 45) { o.style.zIndex = z + 1; break; } }
    o.appendChild(to); o.appendChild(chu); document.body.appendChild(o);
  }, true);
  document.addEventListener('contextmenu', function (e) { if (e.target.closest && (e.target.closest('#phongTo') || (e.target.tagName === 'IMG' && e.target.matches(CHON)))) e.preventDefault(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dong(); });
})();
