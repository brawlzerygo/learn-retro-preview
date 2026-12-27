/* The top bar's menus and search, and the new home pages (build/side/side.mjs). */
(function () {
  var D = document, W = window, $ = function (s, r) { return (r || D).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  function here() { // which links are the page you are on
    var p = location.pathname, best = function (links, sub) { var b = null, n = 0; links.forEach(function (a) { a.classList.remove('on'); var h = a.getAttribute('href'); if (h[0] !== '/' || h.indexOf('#') > -1) return; /* the Decks link points into the blog page, which has its own */
      var root = h === '/' || /^\/(goat|edison|tengu)\/$/.test(h); if ((root ? p === h : p.indexOf(h) === 0) && h.length > n) { b = a; n = h.length; } }); if (b) { b.classList.add('on'); } return b; };
    var f = p.split('/')[1], alias = { lessons: 'course' }, q = p; if (alias[p.split('/')[2]]) p = '/' + f + '/' + alias[p.split('/')[2]] + '/';
    best($$('.lrs-up .lrs-more a')); $$('.lrs-dd').forEach(function (b) { b.classList.remove('on'); }); var cur = best($$('.lrnv nav a')), dd = cur && cur.closest('.lrnv-mn'); if (dd) $('.lrs-dd', dd).classList.add('on'); D.documentElement.toggleAttribute('data-side-home', q === '/' || (/^\/(goat|edison|tengu)\/$/.test(q)));
  }
  ['pushState', 'replaceState'].forEach(function (m) { var was = history[m]; history[m] = function () { var r = was.apply(this, arguments); if (D.body) { here(); close(); } return r; }; });
  addEventListener('popstate', here);

  /* menus */
  var last;
  function close(back) { $$('.lrs-pick,.lrs-ib,.lrs-dd').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); $$('.lrnv-drop').forEach(function (d) { d.hidden = true; }); [ '#lrs-up', '.lrs-shade', '#lrs-sp'].forEach(function (s) { var e = $(s); if (e) e.hidden = true; }); $$('.lrs-res').forEach(function (r) { r.hidden = true; }); D.documentElement.classList.remove('lrs-lock'); if (back && last) last.focus(); }
  function toggle(b) { var open = b.getAttribute('aria-expanded') === 'true', t = D.getElementById(b.getAttribute('aria-controls')); close(); if (open) return; last = b; b.setAttribute('aria-expanded', 'true'); t.hidden = false;
    if (t.id === 'lrs-up') { $('.lrs-shade').hidden = false; D.documentElement.classList.add('lrs-lock'); $('.lrs-x').focus({ preventScroll: true }); } if (t.id === 'lrs-sp') $('input', t).focus(); }

  /* search */
  var list, wait, fold = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); };
  function load() { return wait = wait || fetch('/side/search.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (l) { list = l.map(function (x) { return [x[0], x[1], x[2], ' ' + fold(x[0] + ' ' + x[2])]; }); }).catch(function () { wait = null; throw 0; }); }
  function look(inp) { var box = D.getElementById(inp.getAttribute('aria-controls')), q = fold(inp.value); if (q.length < 2) { box.hidden = true; return; }
    var show = function () { if (fold(inp.value) !== q) return; var ws = q.split(' '), site = location.pathname.split('/')[1], hit = [];
      list.forEach(function (x, i) { if (!ws.every(function (w) { return x[3].indexOf(' ' + w) > -1; })) return; var n = fold(x[0]); hit.push([(n === q ? 0 : n.indexOf(q) === 0 ? 2 : 4) + (x[1].split('/')[1] === site ? 0 : 1) + (/card$/.test(x[2]) ? .5 : 0), i, x]); });
      hit.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }); box.textContent = '';
      hit.slice(0, 12).forEach(function (h) { var a = D.createElement('a'), b = D.createElement('b'), s = D.createElement('small'); a.href = h[2][1]; b.textContent = h[2][0]; s.textContent = h[2][2]; a.append(b, s); box.append(a); });
      if (!hit.length) { var p = D.createElement('p'); p.textContent = 'Nothing found. Try a card, a deck or a lesson.'; box.append(p); } box.hidden = false; box.scrollTop = 0; };
    list ? show() : load().then(show, function () { box.innerHTML = '<p>Search did not load. Try again.</p>'; box.hidden = false; }); }
  function move(inp, d) { var as = $$('a', D.getElementById(inp.getAttribute('aria-controls'))); if (!as.length) return; var i = as.findIndex(function (a) { return a.classList.contains('on'); }); if (i > -1) as[i].classList.remove('on'); i = (i + d + as.length) % as.length; as[i].classList.add('on'); as[i].scrollIntoView({ block: 'nearest' }); }

  /* the home pages: monsters stand on their card's spot on the tilted board */
  function pins() { var ph = innerWidth < 1024; $$('.lrh .lrh-stage').forEach(function (st) { var ps = $$('.pin', st); if (!ps.length) return; $$('.mon', st).forEach(function (m) { m.remove(); }); var b = st.getBoundingClientRect(), k = b.width / st.offsetWidth; /* big screens zoom the page */ if (!b.width) return;
    ps.forEach(function (p) { var q = p.getBoundingClientRect(), d = p.dataset, z = (ph ? d.ph : d.web).split(','), m = D.createElement('div'); m.className = 'soft' in d ? 'mon soft' : 'mon'; m.style.cssText = 'left:' + ((q.left - b.left) / k + +z[1]) + 'px;top:' + ((q.top - b.top) / k + 7) + 'px;height:' + z[0] + 'px;--c:' + d.c; m.innerHTML = '<i class="ring"></i><i class="beam"></i><img src="' + d.src + '" alt="">'; st.append(m); }); }); }
  var SAY = { goat: ['Right. Chain Scapegoat.', 'Heavy Storm still destroys your Spells and Traps, but Scapegoat resolves first. You keep four Sheep Tokens on the field. Mirror Force can only be activated when an attack is declared.'],
    force: ['Not Mirror Force.', 'Mirror Force can only be activated when an opponent’s monster declares an attack. Scapegoat is a Quick-Play Spell, so you could have chained it and kept four Sheep Tokens.'],
    none: ['You lose both cards.', 'Heavy Storm destroys Scapegoat and Mirror Force. Scapegoat is a Quick-Play Spell, so you could have chained it and kept four Sheep Tokens.'] };
  function answer(b) { var z = b.closest('[data-pz]'), a = SAY[b.dataset.a]; z.classList.remove('right', 'wrong'); z.classList.add('done', b.dataset.a === 'goat' ? 'right' : 'wrong'); $('h2', z).textContent = a[0]; $('.pt p', z).textContent = a[1]; $$('.ch button', z).forEach(function (x) { x.classList.toggle('yes', x.dataset.a === 'goat'); x.classList.toggle('no', x.dataset.a !== 'goat'); x.setAttribute('aria-pressed', x === b); }); $('.pe', z).hidden = false; }
  W.LRHome = function (app, next) { var h = (W.LR_HOMES || {})[location.pathname.split('/')[1]]; if (!h) return false; app.innerHTML = h; D.documentElement.setAttribute('data-side-home', ''); if (next) { var s = $('[data-next] a', app); s.textContent = next[1]; s.setAttribute('href', next[0]); } requestAnimationFrame(pins); return true; };

  /* the slim footer: "All links" opens the full one above it */
  function links(open, back) { var b = $('.lrfb-b'); if (!b) return; D.documentElement.classList.toggle('lrf-open', open); b.setAttribute('aria-expanded', open); if (open) $('#lrfoot').scrollTop = 0; else if (back) b.focus(); }
  function ready() {
    D.addEventListener('click', function (e) { var b = e.target.closest('.lrfb-b'); if (b) return links(b.getAttribute('aria-expanded') !== 'true'); if (!e.target.closest('#lrfoot') || e.target.closest('#lrfoot a')) links(false); });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && D.documentElement.classList.contains('lrf-open')) links(false, true); });
    here(); pins(); addEventListener('load', pins); var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(pins, 80); });
    D.addEventListener('click', function (e) { var b = e.target.closest('.lrs-pick,.lrs-ib,.lrs-dd'); if (b) return toggle(b); if (e.target.closest('.lrs-x,.lrs-shade')) return close(true); if (e.target.closest('.lrh .ch button')) return answer(e.target.closest('button'));
      if (!e.target.closest('.lrs-up,.lrs-sp,.lrs-sw,.lrnv-drop') || e.target.closest('.lrs-up a,.lrs-res a,.lrnv-drop a')) close(); });
    D.addEventListener('keydown', function (e) { var inp = e.target.matches && e.target.matches('.lrs-sw input,.lrs-sp input') ? e.target : null; if (e.key === 'Escape') { if ($('[aria-expanded=true]:is(.lrs-pick,.lrs-ib,.lrs-dd)')) close(true); else close(); return; }
      if (!inp) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); move(inp, e.key === 'ArrowDown' ? 1 : -1); } else if (e.key === 'Enter') { var a = $('#' + inp.getAttribute('aria-controls') + ' a.on') || $('#' + inp.getAttribute('aria-controls') + ' a'); if (a) a.click(); } });
    $$('.lrs-sw input,.lrs-sp input').forEach(function (i) { i.addEventListener('focus', function () { load().catch(function () {}); if (i.value) look(i); }); i.addEventListener('input', function () { look(i); }); });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', ready); else ready();

  /* slide the field so one of its own card zones is under the monster, and lay the card there */
  function lay(l, mo, b, x, y, h) { var pl = l.querySelector('.pl'), fc = l.querySelector('.lrfld'), pin = l.querySelector('.pin'); if (!pin) return; var X = [750, 900, 1050, 1197, 1348], n, q, near = null, dx = 0, dy = 0, z = b.width / l.offsetWidth;
    var k = Math.max(.62, Math.min(1, h / z / (innerWidth > 1023 ? 190 : 150))); fc.style.scale = k; pin.style.top = 908 + 29 * k + 'px'; /* a small monster gets a small card, and stands at the bottom edge of its picture */
    mo.style.transform = ''; pl.style.setProperty('--dx', '0px'); pl.style.setProperty('--dy', '0px');
    X.forEach(function (c) { pin.style.left = c + 'px'; var d = Math.abs(pin.getBoundingClientRect().left - x); if (!near || d < near.d) near = { d: d, c: c }; }); pin.style.left = fc.style.left = near.c + 'px';
    for (n = 0; n < 4; n++) { q = pin.getBoundingClientRect(); dx += (x - q.left) / z; dy += (y - q.top) / z; pl.style.setProperty('--dx', dx + 'px'); pl.style.setProperty('--dy', dy + 'px'); }
    q = pin.getBoundingClientRect(); mo.dataset.x = (q.left - b.left) / z; mo.dataset.y = (q.top - b.top) / z; }

  /* the title band's monster: the biggest spot beside the title that covers no text, button or box */
  function stand() {
    var l = D.querySelector('.lrp'), mo = l && l.querySelector('.mo'), im = mo && mo.firstChild, m = D.querySelector('main'); if (!im || !im.naturalWidth || !m || !l.offsetHeight || scrollY > 300) return;
    var b = l.getBoundingClientRect(), a = im.naturalWidth / im.naturalHeight, web = innerWidth > 1023, R = [], r = D.createRange(), q = [m], e, i;
    while ((e = q.shift())) { if (e.nodeType === 3) { if (e.data.trim()) { r.selectNodeContents(e); R.push.apply(R, r.getClientRects()); } continue; } if (e.nodeType !== 1) continue; var x = e.getBoundingClientRect(); if (x.top > b.bottom || !x.width) continue; var c = getComputedStyle(e); if (c.visibility === 'hidden' || c.opacity === '0') continue;
      if (e !== m && (/^(IMG|INPUT|SELECT|BUTTON|svg|CANVAS)$/i.test(e.tagName) || !/, 0\)$|transparent/.test(c.backgroundColor) || parseFloat(c.borderTopWidth) && !/, 0\)$/.test(c.borderTopColor))) R.push(x); else for (i = 0; i < e.childNodes.length; i++) q.push(e.childNodes[i]); }
    var z = b.width / l.offsetWidth; /* big screens zoom the page */ var best = null, T = b.top + (web ? 10 : 6) * z, pad = (web ? 14 : 8) * z, max = (web ? 206 : 132) * z, min = (web ? 104 : 74) * z, foot = (web ? 40 : 24) * z, right = Math.min(innerWidth - 8, innerWidth / 2 + 640 * z);
    for (var X = right; X > innerWidth * .45; X -= 16) { var h = max; for (; h >= min; h -= 6) { var w = h * a, L = X - w, B = T + h, hit = R.some(function (o) { return o.left < X + pad && o.right > L - pad && o.top < B + foot && o.bottom > T; }); if (!hit) break; } if (h >= min && (!best || h > best.h + 24)) best = { h: h, x: X - h * a }; }
    mo.classList.toggle('on', !!best); if (best) { mo.style.height = best.h / z + 'px'; mo.style.left = (best.x - b.left) / z + 'px'; mo.style.top = (T - b.top) / z + 'px'; lay(l, mo, b, best.x + best.h * a / 2, T + best.h - 7 * z, best.h); }
    l.classList.toggle('on', !!best);
    if (!best && !web) D.documentElement.setAttribute('data-nomo', ''); /* no room here: give the title its full line back */
  }
  var st; function soon() { clearTimeout(st); st = setTimeout(stand, 90); }
  addEventListener('load', soon); addEventListener('resize', soon); D.addEventListener('DOMContentLoaded', function () { soon(); var m = D.querySelector('main'); if (m) { var o = new MutationObserver(soon); o.observe(m, { childList: true, subtree: true }); setTimeout(function () { o.disconnect(); }, 6000); } }); if (D.fonts) D.fonts.ready.then(soon);
})();
