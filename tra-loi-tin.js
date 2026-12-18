// Trả lời (reply) một tin cụ thể trong cuộc trò chuyện – dùng chung trang GV (GIAO-VIEN.html) và HS (XEM-LAI.html)
//   TRALOI.trich(x, ds, tenGV, tenHS) → HTML ô trích dẫn tin gốc (đặt đầu bóng tin x nếu x.tl có)
//   TRALOI.gan(khung, ds, chon) → gắn nút ↩, vuốt phải để trả lời, chạm ô trích dẫn để nhảy về tin gốc
//   TRALOI.thanh(o, x, tenGV, tenHS, huy) → thanh "Đang trả lời …" trên ô soạn
(function () {
  var CSS = '.trTrich{display:block;width:100%;text-align:left;border:0;border-left:3px solid currentColor;background:rgba(127,127,127,.16);border-radius:8px;padding:5px 8px;margin:0 0 6px;font:inherit;font-size:13px;line-height:1.35;color:inherit;cursor:pointer}' +
    '.trTrich b{display:block;font-size:12px;opacity:.85}.trTrich span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}' +
    '.trNut{border:0;background:none;font:inherit;font-size:13px;opacity:.7;cursor:pointer;padding:2px 4px;margin-left:6px;color:inherit}.trNut:hover{opacity:1}' +
    '.trSang{animation:trSang 1.4s ease}@keyframes trSang{0%,60%{box-shadow:0 0 0 4px #f9ab00}100%{box-shadow:none}}' +
    '.trThanh{display:flex;align-items:center;gap:8px;border-left:3px solid #1a56c4;background:#eef4ff;border-radius:8px;padding:6px 8px;margin:0 0 6px;font-size:13px}.trThanh div{flex:1;min-width:0}.trThanh b{display:block;font-size:12px;color:#1a56c4}.trThanh span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.trThanh button{border:0;background:none;font-size:16px;cursor:pointer;padding:2px 6px}';
  function napCSS() { if (document.getElementById('trCSS')) return; var s = document.createElement('style'); s.id = 'trCSS'; s.textContent = CSS; document.head.appendChild(s); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tom(x) { var t = String(x.nd || '').replace(/\s+/g, ' ').trim(); return (x.anh ? '📷 ' : '') + (t ? (t.length > 90 ? t.slice(0, 89) + '…' : t) : (x.anh ? 'Hình' : '')); }
  function ai(x, tenGV, tenHS) { return x.tu === 'GV' ? (tenGV || 'Thầy/cô') : (tenHS || 'Em'); }
  function tim(ds, ma) { for (var i = 0; i < ds.length; i++) if (ds[i].ma === ma) return ds[i]; return null; }
  function trich(x, ds, tenGV, tenHS) {
    if (!x.tl) return '';
    var g = tim(ds, x.tl);
    return '<button type="button" class="trTrich" data-den="' + esc(x.tl) + '"><b>↩ ' + esc(g ? ai(g, tenGV, tenHS) : 'Tin trước') + '</b><span>' + esc(g ? tom(g) : '(tin cũ)') + '</span></button>';
  }
  function gan(khung, ds, chon) {
    napCSS();
    [].forEach.call(khung.querySelectorAll('[data-tin]'), function (b) {
      var ma = b.getAttribute('data-tin'); if (!ma || !tim(ds, ma)) return;
      if (!b.querySelector('.trNut')) {
        var n = document.createElement('button'); n.type = 'button'; n.className = 'trNut'; n.textContent = '↩ Trả lời'; n.title = 'Trả lời tin này'; n.setAttribute('aria-label', 'Trả lời tin này');
        var luc = b.querySelector('.luc,.tg'); (luc || b).appendChild(n);
        n.onclick = function (e) { e.stopPropagation(); chon(tim(ds, ma)); };
      }
      // vuốt sang phải ≥ 60px để trả lời (điện thoại)
      var x0 = null, y0 = 0;
      b.addEventListener('touchstart', function (e) { var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
      b.addEventListener('touchmove', function (e) { if (x0 == null) return; var t = e.touches[0], dx = t.clientX - x0; if (Math.abs(t.clientY - y0) > 30) { x0 = null; b.style.transform = ''; return; } if (dx > 0) b.style.transform = 'translateX(' + Math.min(dx, 70) + 'px)'; }, { passive: true });
      b.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; b.style.transition = 'transform .15s'; b.style.transform = ''; setTimeout(function () { b.style.transition = ''; }, 160); if (dx >= 60) chon(tim(ds, ma)); });
    });
    [].forEach.call(khung.querySelectorAll('.trTrich'), function (q) {
      q.onclick = function (e) {
        e.stopPropagation();
        var den = khung.querySelector('[data-tin="' + q.getAttribute('data-den') + '"]'); if (!den) return;
        den.scrollIntoView({ behavior: 'smooth', block: 'center' }); den.classList.remove('trSang'); void den.offsetWidth; den.classList.add('trSang');
      };
    });
  }
  function thanh(o, x, tenGV, tenHS, huy) {
    napCSS();
    if (!x) { o.hidden = true; o.innerHTML = ''; return; }
    o.hidden = false; o.className = 'trThanh';
    o.innerHTML = '<div><b>↩ Đang trả lời ' + esc(ai(x, tenGV, tenHS)) + '</b><span>' + esc(tom(x)) + '</span></div><button type="button" title="Bỏ trả lời" aria-label="Bỏ trả lời">✕</button>';
    o.querySelector('button').onclick = huy;
  }
  window.TRALOI = { trich: trich, gan: gan, thanh: thanh, css: napCSS };
})();
