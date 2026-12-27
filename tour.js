/* Guided tours for Build & buy and the card marketplace (Zack, 2026-12-11: "we should do a guided tour of both marketplace
   and deck pages"; mock-ups in design/mockups/buy-tour-2026-12-11/). Served at /tour.js.
   LRTour.auto(id, steps) runs a tour once per browser (lr:tour:<id>); LRTour.start(id, steps) runs it again (the Tour button).
   A step is {el: selector or function returning an element, kicker, title, text}. Esc, Skip tour or the last step's Got it
   end it. Steps whose element is missing are skipped. */
(function () {
  if (window.LRTour) return;
  var css = ''
    + '.lrt-hole{position:fixed;z-index:9001;border-radius:12px;box-shadow:0 0 0 2px #ff5b1f,0 0 0 9999px rgba(10,7,6,.62);pointer-events:none;transition:left .2s,top .2s,width .2s,height .2s}'
    + '.lrt-cover{position:fixed;inset:0;z-index:9000}'
    + '.lrt{position:fixed;z-index:9002;width:min(340px,calc(100vw - 24px));background:#fdf6ea;color:#221a14;border-radius:12px;overflow:hidden;box-shadow:0 18px 44px -6px rgba(0,0,0,.75);font-family:"Space Grotesk",system-ui,sans-serif;text-align:left}'
    + ''
    + '.lrt-in{padding:14px 16px 14px}.lrt-k{display:flex;justify-content:space-between;font:700 10.5px "Space Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#b23c08}.lrt-k span{color:#6b5b49}'
    + '.lrt h3{margin:6px 0 6px;font-size:19px;line-height:1.2;color:#221a14}.lrt p{margin:0 0 12px;font-size:15px;line-height:1.5;color:#3d3027}'
    + '.lrt-dots{display:flex;gap:5px;margin-bottom:12px}.lrt-dots i{width:18px;height:4px;border-radius:2px;background:#dccdb6}.lrt-dots i.on{background:#e8561c}'
    + '.lrt-row{display:flex;align-items:center;gap:8px}.lrt-skip{margin-right:auto;background:none;border:0;color:#5b4a3b;font:600 14px "Space Grotesk",sans-serif;min-height:44px;padding:0 6px 0 0;cursor:pointer}.lrt-skip:hover{color:#221a14;text-decoration:underline}'
    + '.lrt-b{min-height:44px;padding:0 16px;border-radius:8px;border:1px solid #cbbda5;background:#fffdf8;color:#221a14;font:700 12px "Space Mono",monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}'
    + '.lrt-b.pri{background:#e8561c;border-color:#e8561c;color:#fff;box-shadow:0 3px 0 #8a2f0c}.lrt-b.pri:hover{background:#f2672d}'
    + '.lrt :focus-visible{outline:2px solid #221a14;outline-offset:2px}'
    + '.lrtour-btn{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 12px;border-radius:8px;border:1px solid #f3c9a8;background:#fff3e8;color:#c2410c;font:700 11px "Space Mono",monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;vertical-align:middle}'
    + '.lrtour-btn:hover{background:#ffe6d1}@media(max-width:700px){.lrtour-btn{min-height:44px}}';
  var cur = null;
  function addCss() { if (document.getElementById('lrtourcss')) return; var s = document.createElement('style'); s.id = 'lrtourcss'; s.textContent = css; document.head.appendChild(s); }
  function find(st) { var e = typeof st.el === 'function' ? st.el() : document.querySelector(st.el); return e && e.getClientRects().length ? e : null; }
  function end(done) {
    if (!cur) return;
    try { localStorage.setItem('lr:tour:' + cur.id, '1'); } catch (e) {}
    ['hole', 'box', 'cover'].forEach(function (k) { if (cur[k]) cur[k].remove(); });
    removeEventListener('resize', place); removeEventListener('scroll', place, true); document.removeEventListener('keydown', key);
    clearInterval(cur.tick); cur = null;
  }
  function key(e) { if (e.key === 'Escape') end(); }
  function place() {
    if (!cur) return;
    if (!cur.el.isConnected) { var e2 = find(cur.steps[cur.i]); if (e2) cur.el = e2; }
    var el = cur.el, z = document.documentElement.currentCSSZoom || 1, q = el.getBoundingClientRect(), pad = 2, vw = innerWidth / z, vh = innerHeight / z; // big screens zoom the page
    var r = { left: q.left / z, right: q.right / z, top: q.top / z, bottom: q.bottom / z, width: q.width / z, height: q.height / z }, rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 10; // the outline hugs what it points at (Zack, 2026-12-26)
    var top = Math.max(r.top - pad, 4), bot = Math.min(r.bottom + pad, vh - 4);
    cur.hole.style.cssText = 'left:' + (r.left - pad) + 'px;top:' + top + 'px;width:' + (r.width + pad * 2) + 'px;height:' + Math.max(0, bot - top) + 'px;border-radius:' + (rad + pad) + 'px';
    var t = cur.box, w = t.offsetWidth, h = t.offsetHeight, x, y;
    if (r.bottom + pad + 14 + h < vh) y = r.bottom + pad + 14; else if (r.top - pad - 14 - h > 0) y = r.top - pad - 14 - h; else y = Math.max(12, vh - h - 12);
    x = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), vw - w - 12);
    if (vw > 900 && r.right + pad + 18 + w < vw && r.height > 260) { x = r.right + pad + 18; y = Math.min(Math.max(12, r.top), vh - h - 12); }
    t.style.left = x + 'px'; t.style.top = y + 'px';
  }
  function show(i) {
    var steps = cur.steps;
    while (i < steps.length && !find(steps[i])) i++;
    if (i >= steps.length) return end(true);
    cur.i = i; var st = steps[i], el = find(st); cur.el = el;
    el.scrollIntoView({ block: 'center', behavior: 'auto' });
    var n = i + 1, total = steps.length, last = n === total, dots = '';
    for (var k = 1; k <= total; k++) dots += '<i class="' + (k <= n ? 'on' : '') + '"></i>';
    cur.box.innerHTML = '<div class="lrt-in"><div class="lrt-k">' + st.kicker + '<span>' + n + ' of ' + total + '</span></div><h3 id="lrt-t">' + st.title + '</h3><p>' + st.text + '</p><div class="lrt-dots">' + dots + '</div>'
      + '<div class="lrt-row"><button type="button" class="lrt-skip">Skip tour</button>' + (i > 0 ? '<button type="button" class="lrt-b lrt-back">Back</button>' : '') + '<button type="button" class="lrt-b pri lrt-next">' + (last ? 'Got it' : 'Next') + '</button></div></div>';
    cur.box.querySelector('.lrt-skip').onclick = function () { end(); };
    var b = cur.box.querySelector('.lrt-back'); if (b) b.onclick = function () { back(i); };
    cur.box.querySelector('.lrt-next').onclick = function () { last ? end(true) : show(i + 1); };
    place(); cur.box.querySelector('.lrt-next').focus({ preventScroll: true });
  }
  function back(i) { i--; while (i > 0 && !find(cur.steps[i])) i--; show(Math.max(0, i)); }
  function start(id, steps) {
    if (cur) end(); addCss();
    cur = { id: id, steps: steps, i: 0 };
    cur.cover = document.createElement('div'); cur.cover.className = 'lrt-cover';
    cur.hole = document.createElement('div'); cur.hole.className = 'lrt-hole';
    cur.box = document.createElement('div'); cur.box.className = 'lrt'; cur.box.setAttribute('role', 'dialog'); cur.box.setAttribute('aria-labelledby', 'lrt-t');
    document.body.appendChild(cur.cover); document.body.appendChild(cur.hole); document.body.appendChild(cur.box);
    addEventListener('resize', place); addEventListener('scroll', place, true); document.addEventListener('keydown', key);
    cur.tick = setInterval(place, 400); // pages that redraw (prices arriving) swap the element out from under the tour
    show(0);
  }
  function auto(id, steps) {
    try { if (localStorage.getItem('lr:tour:' + id)) return; } catch (e) { return; }
    if (cur || document.querySelector('.lrdp-scrim')) return;
    setTimeout(function () { if (!cur && !document.querySelector('.lrdp-scrim')) start(id, steps); }, 700);
  }
  addCss();
  window.LRTour = { start: start, auto: auto, end: end, running: function () { return !!cur; } };
})();
