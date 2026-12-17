// Sửa bài tự luận trên ảnh: lớp dấu riêng đè lên ảnh (ảnh gốc giữ nguyên).
// Dấu (toạ độ chuẩn hoá 0..1 theo ảnh):
//   but: nét bút đỏ {p:[[x,y]...]} · da: bút dạ quang {p} · v: ✓ {x,y} · x: ✗ {x,y}
//   chu: ghi chú {x,y,nd} · ai: AI khoanh lỗi {x,y,w,h,nd,cau}
// Dùng chung: GIAO-VIEN.html (SUABAI.moSua – trình sửa) và XEM-LAI.html (SUABAI.lop – HS xem).
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var CSS = '.sbLop{position:relative;width:100%;max-width:560px;margin:0 auto;cursor:zoom-in}.sbLop.to{max-width:none;cursor:zoom-out}.sbLop img{display:block;width:100%;border-radius:8px}' +
    '.sbLop svg,.sbKhung svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}.sbLop svg{pointer-events:none}.sbAn svg{display:none}' +
    '.sbGhi{margin:6px 0 0;padding:0;list-style:none;font-size:14px;line-height:1.45}.sbGhi li{display:flex;gap:6px;align-items:flex-start;padding:4px 0;border-bottom:1px dashed #e3e6ee}' +
    '.sbSo{flex:none;min-width:22px;height:22px;border-radius:11px;background:#d93025;color:#fff;font:700 12px/22px system-ui,sans-serif;text-align:center}.sbSo.ai{background:#8e24aa}' +
    '.sbNutLop{margin:6px auto 0;display:block}.sbLop:has(img[hidden]),.sbLop:has(img[hidden])~.sbNutLop,.sbLop:has(img[hidden])~.sbGhi{display:none}' +
    '.sbNen{position:fixed;inset:0;z-index:10000;background:rgba(15,23,42,.6);display:flex}.sbHop{background:#fff;margin:auto;width:min(100vw,980px);height:100%;max-height:100vh;display:flex;flex-direction:column}' +
    '.sbThanh{display:flex;flex-wrap:wrap;gap:4px;padding:6px;border-bottom:1px solid #e3e6ee;background:#f7f8fc;align-items:center}' +
    '.sbThanh button{font:inherit;font-size:14px;padding:6px 9px;border-radius:9px;border:1px solid #cfd5e3;background:#fff;cursor:pointer;min-width:40px}.sbThanh button.on{background:#1a56c4;color:#fff;border-color:#1a56c4}' +
    '.sbThanh .sbLuu{background:#1e8e3e;color:#fff;border-color:#1e8e3e;font-weight:700}.sbThanh .sbGian{flex:1}.sbTT{font-size:13px;color:#555;padding:0 6px}' +
    '.sbCuon{flex:1;overflow:auto;background:#5b6270;-webkit-overflow-scrolling:touch}.sbKhung{position:relative;margin:0 auto;background:#fff}.sbKhung img{display:block;width:100%;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;pointer-events:none}' +
    '.sbDs{max-height:28vh;overflow:auto;padding:6px 10px;border-top:1px solid #e3e6ee}.sbDs button{font:inherit;font-size:13px;padding:2px 7px;border-radius:7px;border:1px solid #cfd5e3;background:#fff;cursor:pointer}' +
    '.sbDs li span.nd{flex:1}';
  function napCSS() { if (document.getElementById('sbCSS')) return; var st = document.createElement('style'); st.id = 'sbCSS'; st.textContent = CSS; document.head.appendChild(st); }
  function el(t, a) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function laGhi(o) { return o.k === 'chu' || o.k === 'ai'; }
  // Vẽ các dấu vào svg (viewBox 0 0 1000 1000R)
  function ve(svg, ds, R) {
    var H = 1000 * R; svg.setAttribute('viewBox', '0 0 1000 ' + H); svg.setAttribute('preserveAspectRatio', 'none');
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var so = 0;
    ds.forEach(function (o, i) {
      var g = el('g', { 'data-i': i });
      if (o.k === 'but' || o.k === 'da') {
        g.appendChild(el('path', { d: 'M' + o.p.map(function (q) { return (q[0] * 1000).toFixed(1) + ' ' + (q[1] * H).toFixed(1); }).join(' L'), fill: 'none',
          stroke: o.k === 'da' ? 'rgba(255,212,0,.45)' : '#d93025', 'stroke-width': o.k === 'da' ? 22 : 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      } else if (o.k === 'v' || o.k === 'x') {
        var t = el('text', { x: o.x * 1000, y: o.y * H, 'font-size': 46, 'font-weight': 700, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: o.k === 'v' ? '#1e8e3e' : '#d93025', stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke' });
        t.textContent = o.k === 'v' ? '✓' : '✗'; g.appendChild(t);
      } else if (o.k === 'ai') {
        so++;
        g.appendChild(el('rect', { x: o.x * 1000, y: o.y * H, width: o.w * 1000, height: o.h * H, rx: 6, fill: 'rgba(142,36,170,.06)', stroke: '#8e24aa', 'stroke-width': 3, 'stroke-dasharray': '10 6' }));
        g.appendChild(huy(o.x * 1000, o.y * H, so, '#8e24aa'));
      } else if (o.k === 'chu') {
        so++;
        g.appendChild(huy(o.x * 1000, o.y * H, so, '#d93025'));
        var nd = String(o.nd || ''); if (nd.length > 34) nd = nd.slice(0, 33) + '…';
        var tx = el('text', { x: o.x * 1000 + 20, y: o.y * H + 1, 'font-size': 24, 'font-weight': 600, fill: '#d93025', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke', 'dominant-baseline': 'central' });
        tx.textContent = nd; g.appendChild(tx);
      }
      svg.appendChild(g);
    });
  }
  function huy(x, y, n, mau) {
    var g = el('g', {}); g.appendChild(el('circle', { cx: x, cy: y, r: 15, fill: mau, stroke: '#fff', 'stroke-width': 3 }));
    var t = el('text', { x: x, y: y + 1, 'font-size': 18, 'font-weight': 700, fill: '#fff', 'text-anchor': 'middle', 'dominant-baseline': 'central' }); t.textContent = n; g.appendChild(t); return g;
  }
  function dsGhi(ds) { var so = 0, r = []; ds.forEach(function (o, i) { if (laGhi(o)) r.push({ o: o, i: i, so: ++so }); }); return r; }
  function liGhi(x, nut) {
    return '<li data-i="' + x.i + '"><span class="sbSo' + (x.o.k === 'ai' ? ' ai' : '') + '">' + x.so + '</span><span class="nd">' + (x.o.k === 'ai' ? '🤖 ' + (x.o.cau ? 'Câu ' + esc(x.o.cau) + ': ' : '') : '') + esc(x.o.nd) + '</span>' + (nut || '') + '</li>';
  }

  // ---------- HS xem: phủ lớp dấu lên ảnh + danh sách ghi chú + nút ẩn/hiện ----------
  function lop(img, ds) {
    napCSS();
    if (!img || !ds || !ds.length) return null;
    var w = document.createElement('div'); w.className = 'sbLop';
    img.parentNode.insertBefore(w, img); w.appendChild(img); img.onclick = null; img.classList.remove('to');
    var svg = el('svg', {}); w.appendChild(svg);
    var veLai = function () { if (img.naturalWidth) ve(svg, ds, img.naturalHeight / img.naturalWidth); };
    if (img.complete) veLai(); img.addEventListener('load', veLai);
    w.onclick = function () { w.classList.toggle('to'); };
    var g = dsGhi(ds), sau = w;
    var nut = document.createElement('button'); nut.type = 'button'; nut.className = 'btn2 sbNutLop'; nut.textContent = '✏ Ẩn chỗ thầy/cô sửa';
    nut.onclick = function () { var an = w.classList.toggle('sbAn'); nut.textContent = an ? '✏ Hiện chỗ thầy/cô sửa' : '✏ Ẩn chỗ thầy/cô sửa'; if (ul) ul.hidden = an; };
    sau.after(nut);
    var ul = null;
    if (g.length) { ul = document.createElement('ol'); ul.className = 'sbGhi'; ul.innerHTML = g.map(function (x) { return liGhi(x); }).join(''); nut.after(ul); }
    return w;
  }

  // ---------- GV: trình sửa toàn màn hình ----------
  // opt: {anh: dataURI, ds: [], tieuDe, luu: function(ds) -> Promise, dong: function(ds, daLuu)}
  function moSua(opt) {
    napCSS();
    var ds = JSON.parse(JSON.stringify(opt.ds || [])), lich = [], cu = 'cuon', co = 1, ban = JSON.stringify(ds), R = 1.414, H = 1414;
    var nen = document.createElement('div'); nen.className = 'sbNen';
    var cc = [['cuon', '✋', 'Cuộn / xem (chạm dấu để xem)'], ['but', '✏️', 'Bút đỏ'], ['da', '🖍', 'Bút dạ quang'], ['v', '✓', 'Đặt dấu đúng'], ['x', '✗', 'Đặt dấu sai'], ['chu', '💬', 'Ghi chú chữ'], ['xoa', '🧽', 'Xóa dấu (chạm vào dấu)']];
    nen.innerHTML = '<div class="sbHop" role="dialog" aria-label="Sửa bài trên ảnh"><div class="sbThanh">' +
      cc.map(function (c) { return '<button type="button" data-cc="' + c[0] + '" title="' + c[2] + '" aria-label="' + c[2] + '">' + c[1] + '</button>'; }).join('') +
      '<button type="button" class="sbHt" title="Hoàn tác" aria-label="Hoàn tác">↶</button><button type="button" class="sbTo" title="Phóng to">➕</button><button type="button" class="sbNho" title="Thu nhỏ">➖</button><button type="button" class="sbMat" title="Ẩn/hiện dấu để xem bài gốc">👁</button>' +
      '<span class="sbGian"></span><span class="sbTT"></span><button type="button" class="sbLuu">💾 Lưu</button><button type="button" class="sbDong" title="Đóng" aria-label="Đóng">✕</button></div>' +
      '<div class="sbCuon"><div class="sbKhung"><img alt="Bài tự luận"><svg></svg></div></div><div class="sbDs"></div></div>';
    document.body.appendChild(nen);
    var q = function (s) { return nen.querySelector(s); }, img = q('.sbKhung img'), svg = q('.sbKhung svg'), khung = q('.sbKhung'), tt = q('.sbTT');
    img.onload = function () { R = img.naturalHeight / img.naturalWidth; H = 1000 * R; veHet(); };
    img.src = opt.anh;
    var thayDoi = function () { return JSON.stringify(ds) !== ban; };
    var bao = function () { tt.textContent = (opt.tieuDe ? opt.tieuDe + ' · ' : '') + (thayDoi() ? 'chưa lưu' : 'đã lưu'); };
    function veHet() {
      ve(svg, ds, R);
      var g = dsGhi(ds), soAI = ds.filter(function (o) { return o.k === 'ai'; }).length;
      q('.sbDs').innerHTML = (g.length ? '<ol class="sbGhi">' + g.map(function (x) { return liGhi(x, '<button type="button" class="sbSua" title="Sửa chữ">✎</button><button type="button" class="sbBo" title="Xóa">🗑</button>'); }).join('') + '</ol>' : '<p class="sbTT" style="margin:4px 0">Chưa có ghi chú. Dùng 💬 để ghi lời phê; dấu 🤖 do AI khoanh – sai thì 🗑 xóa.</p>') +
        (soAI ? '<p style="margin:6px 0 0"><button type="button" class="sbBoAI">🗑 Xóa hết ' + soAI + ' dấu AI</button></p>' : '');
      [].forEach.call(q('.sbDs').querySelectorAll('li'), function (li) {
        var i = +li.getAttribute('data-i');
        li.querySelector('.sbBo').onclick = function () { luuLich(); ds.splice(i, 1); veHet(); };
        li.querySelector('.sbSua').onclick = function () { var t = prompt('Sửa ghi chú:', ds[i].nd || ''); if (t === null) return; t = t.trim(); luuLich(); if (t) ds[i].nd = t; else ds.splice(i, 1); veHet(); };
      });
      var ba = q('.sbBoAI'); if (ba) ba.onclick = function () { luuLich(); ds = ds.filter(function (o) { return o.k !== 'ai'; }); veHet(); };
      bao();
    }
    function luuLich() { lich.push(JSON.stringify(ds)); if (lich.length > 80) lich.shift(); }
    function chon(c) {
      cu = c; [].forEach.call(nen.querySelectorAll('[data-cc]'), function (b) { b.classList.toggle('on', b.getAttribute('data-cc') === c); });
      svg.style.touchAction = c === 'cuon' ? 'auto' : 'none'; svg.style.pointerEvents = c === 'cuon' ? 'none' : 'auto';
      svg.style.cursor = c === 'cuon' ? '' : c === 'xoa' ? 'not-allowed' : 'crosshair';
    }
    [].forEach.call(nen.querySelectorAll('[data-cc]'), function (b) { b.onclick = function () { chon(b.getAttribute('data-cc')); }; });
    chon('but');
    function diem(e) { var r = svg.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))]; }
    // khoảng cách (theo bề ngang ảnh) từ điểm tới dấu – để xóa
    function xa(o, p) {
      var d = function (a, b) { return Math.hypot(a[0] - b[0], (a[1] - b[1]) * R); };
      if (o.p) return Math.min.apply(null, o.p.map(function (z) { return d(z, p); }));
      if (o.k === 'ai') { var dx = Math.max(o.x - p[0], 0, p[0] - o.x - o.w), dy = Math.max(o.y - p[1], 0, p[1] - o.y - o.h); return Math.hypot(dx, dy * R); }
      return d([o.x, o.y], p);
    }
    var net = null, duong = null;
    svg.addEventListener('pointerdown', function (e) {
      if (cu === 'cuon' || (e.pointerType === 'mouse' && e.button !== 0)) return;
      e.preventDefault(); var p = diem(e);
      if (cu === 'but' || cu === 'da') {
        svg.setPointerCapture(e.pointerId); net = { k: cu, p: [p] };
        duong = el('path', { fill: 'none', stroke: cu === 'da' ? 'rgba(255,212,0,.45)' : '#d93025', 'stroke-width': cu === 'da' ? 22 : 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
        svg.appendChild(duong);
      } else if (cu === 'v' || cu === 'x') { luuLich(); ds.push({ k: cu, x: p[0], y: p[1] }); veHet(); }
      else if (cu === 'chu') { var t = prompt('Lời phê / ghi chú tại chỗ này:'); if (t && t.trim()) { luuLich(); ds.push({ k: 'chu', x: p[0], y: p[1], nd: t.trim().slice(0, 200) }); veHet(); } }
      else if (cu === 'xoa') {
        var tot = -1, bd = 0.03; ds.forEach(function (o, i) { var z = xa(o, p); if (z < bd) { bd = z; tot = i; } });
        if (tot >= 0) { luuLich(); ds.splice(tot, 1); veHet(); }
      }
    });
    svg.addEventListener('pointermove', function (e) {
      if (!net) return; e.preventDefault();
      var p = diem(e), cuoi = net.p[net.p.length - 1];
      if (Math.hypot(p[0] - cuoi[0], (p[1] - cuoi[1]) * R) < 0.003) return;
      net.p.push(p); duong.setAttribute('d', 'M' + net.p.map(function (z) { return (z[0] * 1000).toFixed(1) + ' ' + (z[1] * H).toFixed(1); }).join(' L'));
    });
    var xong = function () { if (!net) return; if (net.p.length > 1 && net.p.length <= 600) { luuLich(); ds.push(net); } net = null; veHet(); };
    svg.addEventListener('pointerup', xong); svg.addEventListener('pointercancel', xong);
    q('.sbHt').onclick = function () { if (lich.length) { ds = JSON.parse(lich.pop()); veHet(); } };
    var coDan = function () { khung.style.width = (co * 100) + '%'; };
    q('.sbTo').onclick = function () { co = Math.min(3, co + 0.5); coDan(); };
    q('.sbNho').onclick = function () { co = Math.max(1, co - 0.5); coDan(); };
    q('.sbMat').onclick = function () { svg.style.visibility = svg.style.visibility === 'hidden' ? '' : 'hidden'; };
    q('.sbLuu').onclick = function () {
      var b = this; b.disabled = true; tt.textContent = 'Đang lưu…';
      Promise.resolve(opt.luu(ds)).then(function () { ban = JSON.stringify(ds); b.disabled = false; tt.textContent = '✓ Đã lưu – học sinh thấy khi xem lại bài'; })
        .catch(function (e) { b.disabled = false; tt.textContent = 'Chưa lưu được: ' + (e && e.message || e); });
    };
    q('.sbDong').onclick = function () {
      if (thayDoi() && !confirm('Dấu sửa chưa lưu. Đóng và bỏ thay đổi?')) return;
      nen.remove(); if (opt.dong) opt.dong(JSON.parse(ban));
    };
    return nen;
  }
  window.SUABAI = { ve: ve, lop: lop, moSua: moSua };
})();
