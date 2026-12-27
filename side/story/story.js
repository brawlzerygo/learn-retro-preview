/* The home page as one scene. t runs from 0 to END as you scroll; every object's place is a function of t, so it plays the
   same forwards and backwards. Positions are in units of a 1440 x 780 window (web) or a 390 px wide one (phone). */
(function () {
  var D = document, W = window, root = D.querySelector('.st'); if (!root) return;
  var DATA = W.ST_DATA, go = root.querySelector('.st-go'), wd = root.querySelector('.st-w'), END = 17.1;
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var cl = function (v, a, b) { return v < a ? a : v > b ? b : v; }, mix = function (a, b, k) { return a + (b - a) * k; };
  var ss = function (k) { return k * k * (3 - 2 * k); }, out = function (k) { return 1 - Math.pow(1 - k, 3); };
  var seg = function (t, a, b) { return cl((t - a) / (b - a), 0, 1); };
  /* the cards shown large have a sharper copy (L + number), for screens that can show the difference; phones keep the small files */
  var BIG = innerWidth > 1023 && innerWidth / 1440 * 330 * (W.devicePixelRatio || 1) > 440 ? DATA.big || [] : [];
  function im(n) { return W.ST_F && W.ST_F[n] || DATA.img + (BIG.indexOf(n) < 0 ? '' : 'L') + n + '.webp'; }
  function key(ks, t) { if (t <= ks[0][0]) return ks[0][1]; for (var i = 1; i < ks.length; i++) if (t <= ks[i][0]) { var a = ks[i - 1], b = ks[i], k = ss((t - a[0]) / (b[0] - a[0])); return a[1].map(function (v, n) { return mix(v, b[1][n], k); }); } return ks[ks.length - 1][1]; }

  var vw, vh, U, H, web, X = [622, 750, 900, 1050, 1197, 1348, 1475].map(function (x) { return x - 1050; }), Y = [533, 680, 908, 1055].map(function (y) { return y - 720; });
  function el(c, st, html) { var e = D.createElement('div'); e.className = c; if (st) e.setAttribute('style', st); if (html) e.innerHTML = html; wd.appendChild(e); return e; }
  function show(e, o) { var v = o > .004; if (e._v !== v) { e.style.visibility = v ? 'visible' : 'hidden'; e._v = v; } if (v && e._o !== o) { e.style.opacity = o; e._o = o; } return v; }
  function put(e, p, w) { e.style.transform = 'perspective(' + 1500 * U + 'px) translate3d(' + p.x * U + 'px,' + p.y * U + 'px,' + p.z * U + 'px) rotateX(' + p.rx + 'deg) rotateZ(' + p.rz + 'deg) rotateY(' + (p.ry || 0) + 'deg) scale(' + p.s / (w || 1) + ')' + (e._f === 'back' ? ' scaleX(-1)' : ''); }

  /* the camera: x y z tilt turn zoom. on() gives the place of a board spot as this camera sees it */
  var cam;
  function on(a, b, h) { var r = cam[4] * Math.PI / 180, q = cam[3] * Math.PI / 180, s = cam[5], x = (a * Math.cos(r) - b * Math.sin(r)) * s, y = (a * Math.sin(r) + b * Math.cos(r)) * s, z = (h || 0) * s; return { x: cam[0] + x, y: cam[1] + y * Math.cos(q) - z * Math.sin(q), z: cam[2] + y * Math.sin(q) + z * Math.cos(q), rx: cam[3], rz: cam[4], s: s, ry: 0 }; }
  function lerp(a, b, k) { return { x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), z: mix(a.z, b.z, k), rx: mix(a.rx, b.rx, k), rz: mix(a.rz, b.rz, k), ry: mix(a.ry || 0, b.ry || 0, k), s: mix(a.s, b.s, k) }; }
  var flat = function (x, y, s, rz, z) { return { x: x, y: y, z: z || 0, rx: 0, rz: rz || 0, ry: 0, s: s }; };

  /* the cast */
  var planes = {}; ['temple', 'rift', 'hoard', 'storm', 'ritual'].forEach(function (b) { planes[b] = el('st-pl', 'background-image:url(' + im(b) + ')'); });
  var tables = []; for (var r = -2; r <= 2; r++) for (var c = -2; c <= 2; c++) if (r || c) tables.push([el('st-tb', 'background-image:url(' + im('mat-' + ['temple', 'rift', 'hoard', 'storm', 'ritual'][Math.abs(r * 2 + c + 7) % 5]) + ')'), c * 1480, r * 1080]);
  var year = el('st-y'), CW = 97;
  var loose = [[2, 0], [3, 0], [5, 0], [2, 3], [4, 3], [6, 3], [0, 0]].map(function (p) { return [el('st-c', card(150) + bg('back')), p]; });
  loose.push([el('st-c', card(150) + bg(72989439)), [2, 1], 1], [el('st-c', card(150) + bg(71413901)), [4, 2], 1], [el('st-c', card(150) + bg(70781052)), [4, 1], 1], [el('st-c', card(150) + bg(55144522)), [5, 3], 1]);
  function card(w) { return '--w:' + w + ';width:calc(' + w + 'px*var(--u));height:calc(' + w * 1.4584 + 'px*var(--u));margin:calc(' + -w * .7292 + 'px*var(--u)) 0 0 calc(' + -w / 2 + 'px*var(--u));'; }
  function bg(i) { return 'background-image:url(' + im(i) + ')'; }
  function mon(id, a, h, col) { var w = h * a, e = el('st-m', '--c:' + col + ';width:calc(' + w + 'px*var(--u));height:calc(' + h + 'px*var(--u));margin:calc(' + -h + 'px*var(--u)) 0 0 calc(' + -w / 2 + 'px*var(--u))', '<img src="' + im('w' + id) + '" alt="">'); e._h = h; return e; }
  var breaker = mon(70781052, .915, 400, '#a98bff'), soldier = mon(72989439, DATA.formats[0].a, 440, '#ffb14a');
  var stars = DATA.formats.map(function (f) { return mon(f.id, f.a, 520, f.col); });
  var dk = DATA.deck.map(function (i, n) { return n === DATA.hero ? null : el('st-c', card(n === DATA.star ? 220 : 110) + bg(i)); });
  var hero = el('st-c', card(330) + bg('back')), HW = 330; hero._f = 'back';
  /* where the four labels point, stuck to the card so they follow its tilt: the edge of the Attribute, just past the last star, the end of the Type line, the end of the ATK/DEF line */
  var pins = [[.927, .083], [.916, .146], [.380, .770], [.938, .927]].map(function (p) { var e = D.createElement('i'); e.setAttribute('style', 'position:absolute;width:0;height:0;left:' + p[0] * 100 + '%;top:' + p[1] * 100 + '%'); hero.appendChild(e); return e; });
  var T = $$('.st-t').map(function (e) { return [e, e.dataset.t.split(',').map(Number)]; }), L = $$('.st-l'), rail = root.querySelector('.st-r'), rb = $$('.st-r button'), dot = root.querySelector('.st-d'), flash = root.querySelector('.st-f'), cash = root.querySelector('.pr b'), yt = root.querySelector('.st-t.yr');
  function $$(s) { return [].slice.call(root.querySelectorAll(s)); }

  var CAM, HOLD, PILE = 3.98;
  function size() {
    var z = root.currentCSSZoom || 1; var fb = parseFloat(getComputedStyle(D.documentElement).getPropertyValue('--fb')) || 0; /* the footer comes later in the page, so ask the style sheet */ go.style.height = z !== 1 ? innerHeight / z - fb + 'px' : ''; vw = innerWidth / z; vh = go.clientHeight; web = vw > 1023; U = web ? Math.max(vw / 1750, Math.min(vw / 1440, vh / 800)) : Math.min(vw / 390, vh / 620); H = vh / U; root.style.setProperty('--u', U); root.style.setProperty('--ys', web ? 330 : 150);
    root.style.height = vh * (1 + END * (web ? .86 : .74)) + 'px';
    var u = web ? 0 : -H * .17;
    //        t     x    y    z  tilt turn zoom
    CAM = web ? [[0, [250, 70, 0, 54, -17, 1.36]], [.55, [150, 60, 120, 44, -8, 1.7]], [1.15, [-60, -300, 420, 22, 0, 2.3]], [2.6, [-60, -520, -300, 40, 8, 1.7]], [4.3, [120, 420, -900, 66, 14, 1.3]], [5.1, [0, -40, 0, 56, -12, 1.12]], [6.4, [210, 0, 60, 58, -16, 1.32]], [7.2, [240, 10, 60, 58, -10, 1.32]], [11.7, [240, 10, 60, 58, 14, 1.32]], [13.4, [120, 420, -900, 66, 14, 1.3]], [14.3, [120, 420, -900, 66, 14, 1.3]], [15.1, [0, -40, 0, 56, -12, 1.12]], [16.2, [120, 40, 0, 40, 9, .36]], [17.1, [120, 40, 0, 34, 3, .3]]]
      : [[0, [-6, u + 34, 0, 52, -14, .76]], [.55, [10, u + 20, 60, 44, -8, 1]], [1.15, [0, u - 120, 200, 22, 0, 1.4]], [2.6, [0, u - 260, -200, 40, 8, 1]], [4.3, [20, u + 300, -500, 66, 14, .9]], [5.1, [-150, u - 40, 0, 50, -10, .72]], [6.4, [0, u + 24, 0, 52, -13, .86]], [7.2, [0, u + 24, 0, 52, -9, .86]], [11.7, [0, u + 24, 0, 52, 11, .86]], [13.4, [20, u + 300, -500, 66, 14, .9]], [14.3, [20, u + 300, -500, 66, 14, .9]], [15.1, [-150, u - 40, 0, 50, -10, .72]], [16.2, [0, u, 0, 40, 9, .2]], [17.1, [0, u, 0, 34, 3, .165]]];
  }
  /* where the deck's cards sit when the deck is laid out */
  function slot(n) { var cols = web ? 8 : 8, w = web ? 74 : cl((H - 452) / 7.3 - 3, 24, 40), g = web ? 8 : 4, h = w * 1.4584, x = n % cols, y = Math.floor(n / cols); return flat((web ? 300 : 0) + (x - (cols - 1) / 2) * (w + g), (web ? -4 : -H * .5 + 86 + 2.5 * (h + g)) + (y - 2) * (h + g), w / CW); }

  var YR = [0, 1, 2, 3, 4, 5].map(function (i) { return 6.95 + .85 * (i + (i ? .12 : .18)); }), t = 0, tx = 0, ty = 0, mx = 0, my = 0, run = 0, first = 1;
  function target() { var r = root.getBoundingClientRect(), far = r.height - go.getBoundingClientRect().height; return far > 0 ? cl(-r.top / far * END, 0, END) : 0; }
  /* One scroll, swipe or key plays one whole scene, start to finish, at its own speed (Zack, 2026-12-26: "once that animation starts, it then
     plays all the way through"). How fast the wheel spins never matters. play is the scene being played: from, to, start time, length. */
  var STOPS = [0, 2.45, 3.8, 5.79].concat(YR, [13.2, END]), play = null, ended = 0, lastDir = 0; /* each stop is where that scene's last move has finished */
  function pos(at) { var q = root.getBoundingClientRect(); return q.top + scrollY + at / END * (q.height - go.getBoundingClientRect().height); }
  function jump(at) { scrollTo({ top: pos(at), behavior: 'instant' }); }
/* A scene moves at full pace from the first frames after the scroll and only slows down as it lands (Zack: "more responsive to the scroll while keeping the same speed").
     v is its pace now, c the pace it cruises at. Each scene takes 1.1 s plus 1.15 s for each step of the story, 4.8 s at most. */
  var UP = .12, DOWN = .9;
  function pace(d, ms) { return d / ((ms || Math.min(4800, 1100 + 1150 * d)) / 1000 - (UP + DOWN) / 2); }
  function lap(dir) { var lo = 0, hi = END; STOPS.forEach(function (x) { if (dir > 0 ? x <= t + .001 : x < t - .001) lo = Math.max(lo, x); else hi = Math.min(hi, x); }); return Math.max(.3, hi - lo); }
  function run1(at, ms) { if (calm) { play = null; t = at; jump(at); first = 1; return kick(); } var dir = at > t ? 1 : -1; if (play && play.dir === dir && !ms) play.b = at; else play = { dir: dir, b: at, v: 0, s: performance.now(), l: 0, c: ms ? pace(Math.abs(at - t), ms) : 0 }; kick(); }
  /* the footer is the last stop, and the page ends there (Zack, 2026-12-26: "shouldnt take you back to the top automatically") */
  var ft = D.getElementById('lrfoot'), html = D.documentElement, up = false, upAt = 0;
  function foot(on) { if (on === up || !ft) return; up = on; upAt = performance.now(); if (on) { ft.scrollTop = 0; html.style.setProperty('--fh', ft.offsetHeight + 'px'); } html.classList.toggle('st-foot', on); }
  function step(dir) {
    if (up) { if (dir < 0 && performance.now() - upAt >= 500) { foot(false); ended = performance.now(); } return true; }
    else if (dir > 0 && !play && ft && Math.abs(t - END) < .06) { foot(true); ended = performance.now() + 700; return true; }
    var from = play ? play.b : t, l = STOPS.filter(function (x) { return dir > 0 ? x > from + .06 : x < from - .06; }); if (!l.length) return false; run1(dir > 0 ? l[0] : l[l.length - 1]); return true; }
  /* how far through the story you are, down the right side: a mark for each part, and a click goes there (Zack, 2026-12-26) */
  var AT = [0, 2.45, 3.8, 5.79, YR[0], YR[5], 13.2, END], bar = D.createElement('nav'), fill, marks = [];
  bar.className = 'st-p'; bar.setAttribute('aria-label', 'Parts of this page'); bar.innerHTML = '<i><b></b></i>'; fill = bar.querySelector('b');
  ['Start', 'Learn', 'Decks', 'Play free', 'Six formats', '', 'Buy a deck', 'Find locals'].forEach(function (n, i) { if (!n) return; var b = D.createElement('button'); b.type = 'button'; b.style.top = i / 7 * 100 + '%'; b.innerHTML = '<span>' + n + '</span>'; bar.appendChild(b); marks.push([b, i]);
    b.addEventListener('click', function () { foot(false); if (Math.abs(AT[i] - t) > .06) run1(AT[i], Math.min(4800, 1600 + 500 * Math.abs(AT[i] - t))); }); });
  go.appendChild(bar);
  function far() { var i = 0; while (i < 6 && t >= AT[i + 1]) i++; var p = i + cl((t - AT[i]) / (AT[i + 1] - AT[i]), 0, 1), on = 0; fill.style.transform = 'scaleY(' + p / 7 + ')';
    marks.forEach(function (m, j) { m[0].classList.toggle('past', p >= m[1] - .02); if (p >= m[1] - .5) on = j; }); marks.forEach(function (m, j) { if (j === on) m[0].setAttribute('aria-current', 'step'); else m[0].removeAttribute('aria-current'); }); }
  function frame(now) {
    run = 0;
    if (play) { var dt = play.l ? cl((now - play.l) / 1000, .001, .05) : .016, left = Math.abs(play.b - t), c = play.c || pace(lap(play.dir)); play.l = now;
      play.v = Math.max(.02, Math.min(play.v + c * dt / UP, Math.max(c, play.v - c * dt / .4), Math.sqrt(2 * c / DOWN * left))); var go1 = play.v * dt, k = go1 >= left - .0015; t = k ? play.b : t + play.dir * go1; jump(t);
      if (k) { play = null; ended = performance.now(); } }
    else { var to = target(); t = first || calm ? to : t + (to - t) * .14; if (Math.abs(to - t) < .0006) t = to; }
    first = 0; tx += (mx - tx) * .08; ty += (my - ty) * .08; draw(); if (play || t !== target() && !calm && Math.abs(t - target()) > .0006 || Math.abs(mx - tx) + Math.abs(my - ty) > .003) kick();
  }
  function kick() { if (!run) run = requestAnimationFrame(frame); }

  function draw() {
    cam = key(CAM, t).slice(); cam[4] += tx * 3.5; cam[3] -= ty * 2.5; cam[0] += tx * 14;
    /* which board, and how much of it shows */
    var F = 6.95, step = .85, yi = cl((t - F) / step, 0, 5), n = Math.floor(yi), k = ss(seg(yi - n, .72, 1)), nx = Math.min(n + 1, 5), O = { temple: 0, rift: 0, hoard: 0, storm: 0, ritual: 0 };
    if (t < 4.2) O.temple = 1 - seg(t, 1.25, 1.9) * .86 - seg(t, 2.7, 3.2) * .14; else if (t < F) O.rift = ss(seg(t, 4.3, 4.9)); else { var a = DATA.formats[n].b, b = DATA.formats[nx].b; O[a] = t < 13.5 ? 1 - ss(seg(t, 11.8, 12.4)) : 0; if (t > 13.5) O.rift = ss(seg(t, 14.3, 14.9)); if (k && a !== b) { O[b] = k; O[a] = 1; } }
    var shut = ss(seg(t, 15.35, 16.1)), at = on(0, 0, 0), top = DATA.formats[nx].b; for (var q in planes) { var pl = planes[q]; if (show(pl, O[q])) { put(pl, at); pl.style.zIndex = t >= F && q === top && k ? 2 : 1; pl.style.clipPath = shut ? 'inset(' + 28.5 * shut + '% ' + 20 * shut + '% ' + 18.5 * shut + '% ' + 20.5 * shut + '% round ' + 20 * U * shut + 'px)' : ''; } }
    tables.forEach(function (T, i) { if (show(T[0], ss(seg(t, 15.5 + (i % 5) * .06, 16.05 + (i % 5) * .06)))) { put(T[0], on(T[1] - 5, T[2] + 36, 0)); T[0].style.zIndex = 1; } });

    /* scene 1: the opening board */
    var fly = seg(t, .15, 1.1);
    loose.forEach(function (l) { var o = 1 - seg(t, 1.2, 1.7); if (show(l[0], t < 1.8 ? o : 0)) { var p = on(X[l[1][0]], Y[l[1][1]], 1); p.rz += l[1][1] < 2 ? 180 : 0; p.s *= CW / 150; put(l[0], p); l[0].style.zIndex = 3; } });
    stand(soldier, on(X[2] + (web ? 40 : 30), Y[1] + 50, 0), web ? .96 : .5, 1 - seg(t, .7, 1.05), 9); stand(breaker, on(X[4], Y[1] + 40, 0), web ? .92 : .43, 1 - seg(t, .8, 1.15), 8);

    /* scene 2: one card leaves the board, turns over, and is read */
    var home = on(X[3], Y[2], 2), big = web ? 1.12 : .62, read = flat(web ? 250 - cl((1300 - vw) / 8, 0, 34) : -80, web ? 24 : -H * .5 + 86 + 240 * .66, big * HW / CW, web ? -2 : 0, 0), P;
    home.rz -= 90; var lift = ss(seg(t, .5, 1.4)); P = lerp(home, read, lift); P.z += Math.sin(lift * Math.PI) * (web ? 260 : 120); P.ry = 180 * (1 - ss(seg(t, 1.05, 1.75))); P.rz += tx * 1.5 * lift; if (lift > .9 && t < 2.8) { P.rx = -ty * 7; P.ry += tx * 9; }
    /* scene 3: it takes its place in the deck. scene 4: the deck stacks and lands on the board */
    var hs = slot(DATA.hero), toDeck = ss(seg(t, 2.7, 3.25)); if (toDeck) P = lerp(P, hs, toDeck);
    var late = t > 11.85, tp = late ? t - 10 : t, stack = function (n) { return seg(tp, 4.2 + (39 - n) * .008, 4.62 + (39 - n) * .008); }, deckAt = function (n) { return on(X[6], Y[3], n * .9); }, mid = function (n) { return flat((web ? 300 : 0) + n * .25, (web ? 10 : -H * .2) - n * .35, 1.5 * (web ? 1 : .6), -6); };
    var pile = function (from, n) { var a = ss(stack(n)), b = ss(seg(tp, 4.75, 5.2)), p = a ? lerp(from, mid(n), a) : from; if (a) p.ry = 180 * a; if (b) { var d = deckAt(n); d.ry = 180; p = lerp(p, d, b); } return p; };
    /* five cards come up to hand, the hero is played */
    /* a held hand: the cards overlap on one curve, and close up when one is played */
    var gap = ss(seg(t, 5.85, 6.2)), hand = function (i) { var o = i - 2 + (i < 2 ? .5 : i > 2 ? -.5 : 0) * gap, a = o * 6.5, r = a * Math.PI / 180, R = web ? 800 : 400; return flat((web ? 300 : 0) + Math.sin(r) * R, (web ? H * .5 - 118 : H * .02 - 12) + (1 - Math.cos(r)) * R, web ? 1.56 : .8, a); }, HN = [3, 11, DATA.star, 17, 26];
    /* scene 6: the same deck comes back as real cards, face up, then goes along to the shop */
    var real = function (n) { var d = ss(seg(t, 12 + n * .014, 12.4 + n * .014)), S = slot(n), p = S; if (d < 1) { var a = deckAt(n); a.ry = 180; p = lerp(a, S, d); } return pile(p, n); }, back = seg(t, 11.9, 12);
    dk.forEach(function (e, n) { if (!e) return; if (late) { if (!show(e, back)) return; var q = real(n); face(e, DATA.deck[n], q.ry); put(e, { x: q.x, y: q.y, z: q.z, rx: q.rx, rz: q.rz, ry: q.ry, s: q.s * CW / (n === DATA.star ? 220 : 110) }); e.style.zIndex = 10 + n; return; } var d = ss(seg(t, 2.85 + n * .014, 3.2 + n * .014)), star = n === DATA.star, gone = star ? seg(t, 7.55, 7.7) : seg(t, 6.6, 6.95); if (!show(e, d > .001 && t < 7.8 ? Math.min(1, d * 6) * (1 - gone) : 0)) return;
      var S = slot(n), p = d < 1 ? lerp(P, S, d) : S; if (d < 1) p.ry = 0; if (t > 4.15) p = pile(S, n); var hi = HN.indexOf(n), hk = hi < 0 ? 0 : ss(seg(t, 5.15 + hi * .07, 5.5 + hi * .07)); if (hk) { p = lerp(p, hand(hi), hk); if (!star) p.y += seg(t, 6.35, 6.8) * 260; }
      var pk = star ? ss(seg(t, 5.8, 6.15)) : 0; if (pk) { p = lerp(p, on(X[3], Y[2], 2), pk); p.z += Math.sin(pk * Math.PI) * 90; }
      var w = star ? 220 : 110; face(e, DATA.deck[n], p.ry); put(e, { x: p.x, y: p.y, z: p.z, rx: p.rx, rz: p.rz, ry: p.ry, s: p.s * CW / w }); e.style.zIndex = star && t > 6.15 ? 4 : hk ? 30 + hi + (star && t > 5.82 ? 9 : 0) : t > 4.15 ? 10 + n % 40 : 10; });
    if (t > 4.15 && !late) P = pile(hs, DATA.hero);
    if (late) P = real(DATA.hero);
    var ho = late ? back : 1 - seg(t, 6.6, 6.95); if (show(hero, ho)) { face(hero, DATA.deck[DATA.hero], P.ry); put(hero, { x: P.x, y: P.y, z: P.z, rx: P.rx, rz: P.rz, ry: P.ry, s: P.s * CW / HW }); hero.style.zIndex = t < 2.8 ? 20 : t < 4.15 ? 12 : 10 + DATA.hero; }
    /* the card's parts, pinned to the real spots on the card */
    if (t > 1.75 && t < 2.75) { var zz = root.currentCSSZoom || 1, g0 = go.getBoundingClientRect(), hr = hero.getBoundingClientRect(), edge0 = (hr.right - g0.left) / zz + (web ? 30 : 5); L.forEach(function (e, i) { var q = seg(t, 1.8 + i * .13, 1.98 + i * .13) * (1 - seg(t, 2.6, 2.7)); e.style.opacity = q; if (!q) return;
      var a = pins[i].getBoundingClientRect(), x = (a.left - g0.left) / zz, y = (a.top - g0.top) / zz; e.style.transform = 'translate(' + (x - 4.5) + 'px,' + (y - e.offsetHeight / 2) + 'px)'; e.children[0].style.width = Math.max(8, edge0 - x) * q + 'px'; }); }
    else L.forEach(function (e) { e.style.opacity = 0; });

    /* scene 4 and 5: the monster rises, and the years go by on the same board */
    var pop = ss(seg(t, 6.1, 6.5)); flash.style.opacity = Math.sin(seg(t, 6.02, 6.45) * Math.PI) * .5; if (pop) { var fp = on(X[3], Y[2], 0); flash.style.background = 'radial-gradient(circle at ' + (50 + fp.x * U / vw * 100) + '% ' + (50 + fp.y * U / vh * 100) + '%,#fff3d2,#ffb14a 14%,transparent 46%)'; }
    stars.forEach(function (e, i) { var a = i ? seg(yi, i - .25, i + .05) : pop, b = i === 5 ? seg(t, 11.75, 12.2) : seg(yi, i + .7, i + .92), o = t < 6 ? 0 : cl(a * 1.6, 0, 1) * (1 - b); var p = on(X[3], Y[2] + 40, 0); p.x += b * (i === 5 ? 0 : -260) + (1 - out(a)) * (i ? 240 : 0) * (web ? 1 : .5); stand(e, p, (web ? .84 : .5) * mix(.5, 1, out(a)) * (i === 5 ? 1 - b * .7 : 1), o, 12); });
    var yo = seg(t, 6.75, 7.1) * (1 - seg(t, 11.7, 12)); if (show(year, yo * .3)) { var m = yi - Math.floor(yi), Y0 = DATA.formats[n].y, Y1 = DATA.formats[nx].y, cur = String(Math.round(mix(Y0, Y1, ss(seg(m, .72, 1))))); if (year.textContent !== cur) year.textContent = cur; year.style.zIndex = 5; year.style.transform = 'translate(-50%,-50%) translate(' + (web ? 255 - tx * 30 : 0) * U + 'px,' + (web ? -185 : -H * .34) * U + 'px)'; }
    var who = DATA.formats[t < F ? 0 : Math.floor(yi + .14)]; if (yt._n !== who.y) { yt._n = who.y; yt.querySelector('h2').textContent = who.n + ' ' + who.y; yt.querySelector('p').textContent = who.p; var A = yt.querySelectorAll('a'); A[0].href = who.h; A[0].textContent = 'Go to ' + who.n; }
    var ro = seg(t, 6.8, 7) * (1 - seg(t, 11.65, 11.85)); rail.style.visibility = ro ? 'visible' : 'hidden'; rail.style.opacity = ro; rb.forEach(function (b, i) { b.style.setProperty('--f', cl(yi - i + (i === 5 && yi >= 5 ? seg(t, 11.2, 11.6) : 0), 0, 1)); b.classList.toggle('on', i === Math.floor(yi + .14)); });

    /* words */
    T.forEach(function (x) { var e = x[0], r = x[1], a = r[0] < 0 ? 1 : ss(seg(t, r[0], r[0] + .22)), b = r[1] > END ? 0 : ss(seg(t, r[1], r[1] + .22)), o = a * (1 - b), v = o > .01; e.style.visibility = v ? 'visible' : 'hidden'; if (!v) return; e.style.opacity = o; e.style.transform = 'translateY(calc(' + (web ? '-50% + ' : '') + ((1 - a) * 46 - b * 46) + 'px))'; });
    if (cash) cash.textContent = '$' + (DATA.price * ss(seg(t, 12.25, 13.1))).toFixed(2);
    dot.classList.toggle('up', t > 6.75 && t < 11.9); far();
  }
  function stand(e, p, s, o, z) { if (!show(e, o)) return; e.style.zIndex = z; e.style.transform = 'perspective(' + 1500 * U + 'px) translate3d(' + p.x * U + 'px,' + p.y * U + 'px,' + p.z * U + 'px) scale(' + s + ')'; }
  /* always before put(): put mirrors a card whose back is showing, so the face has to be settled first */
  function face(e, id, ry) { var a = Math.abs(ry) % 360, f = a > 90 && a < 270 ? 'back' : id; if (e._f !== f) { e._f = f; e.style.backgroundImage = 'url(' + im(f) + ')'; } }

  rb.forEach(function (b, i) { b.addEventListener('click', function () { foot(false); run1(YR[i], Math.min(3600, 1600 + 500 * Math.abs(YR[i] - t))); }); });
  dot.addEventListener('click', function () { if (!play) step(1); });
  root.addEventListener('dragstart', function (e) { e.preventDefault(); }); /* the cards and monsters are a scene, not pictures to pick up (Zack, 2026-12-26) */
  /* the way back from the end: a short fade, then the first scene (Zack, 2026-12-26) */
  function toTop() { go.style.transition = 'opacity .22s'; go.style.opacity = 0; foot(false); setTimeout(function () { play = null; lastDir = 0; t = 0; jump(0); first = 1; kick(); ended = performance.now(); go.style.opacity = 1; setTimeout(function () { go.style.transition = go.style.opacity = ''; }, 300); }, calm ? 0 : 240); }
  addEventListener('DOMContentLoaded', function () { var b = root.querySelector('.st-top'), f = D.getElementById('lrfoot'); if (!b) return; b.addEventListener('click', toTop); if (f) { var c = b.cloneNode(true); c.addEventListener('click', toTop); f.insertBefore(c, f.firstChild); } });
  /* is the story what's on screen? */
  function mine(dir) { return up ? edge(dir) : root.getBoundingClientRect().top < 70; }
  /* One scene per scroll, however many scrolls come at once (Zack, 2026-12-26). While a scene plays, and for a quarter second after it lands, more scrolling the
     same way does nothing; it is never saved up. Scrolling the other way turns the scene around. */
  function push(dir) { if (play ? play.dir === dir : lastDir === dir && performance.now() - ended < 250) return; lastDir = dir; step(dir); }
  function both(ev, fn, o) { root.addEventListener(ev, fn, o); addEventListener('DOMContentLoaded', function () { ft = D.getElementById('lrfoot'); if (ft) ft.addEventListener(ev, fn, o); }); }
  var wAt = 0, wLast = 0, wSum = 0, wDone = false;
  both('wheel', function (e) {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return; var dir = e.deltaY > 0 ? 1 : -1, now = performance.now(), d = Math.abs(e.deltaY) * (e.deltaMode ? 30 : 1), fresh = now - wAt > 200 || wSum * dir < 0; /* a scroll that ran on past the landing needs a pause before it counts again */
    if (fresh) { wSum = 0; wDone = false; } wSum += d * dir; var held = !play && wDone && d >= 20 && d >= wLast * .9 && now - ended > 900; wAt = now; wLast = d; /* held: still turning the wheel, and not a trackpad gliding to a halt */
    if (!mine(dir) || !e.cancelable) return; e.preventDefault(); if (wDone && !held || Math.abs(wSum) < 2) return; wDone = true; push(dir);
  }, { passive: false });
  /* a footer taller than the screen scrolls inside first; at its edge the story takes over again */
  function edge(dir) { return dir > 0 ? ft.scrollTop + ft.clientHeight >= ft.scrollHeight - 2 : ft.scrollTop <= 1; }
  var ts = null;
  both('touchstart', function (e) { ts = e.touches.length === 1 && !e.target.closest('input') ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
  both('touchmove', function (e) {
    if (!ts || e.touches.length > 1) return; var y = ts.y - e.touches[0].clientY, x = ts.x - e.touches[0].clientX, dir = y > 0 ? 1 : -1; if (ts.no) return; if (!ts.on) { if (Math.abs(y) < 4 && Math.abs(x) < 4) return; if (Math.abs(x) > Math.abs(y) || !mine(dir)) { ts.no = 1; return; } ts.on = 1; }
    if (e.cancelable) e.preventDefault(); if (!ts.done && Math.abs(y) > 8) { ts.done = 1; push(dir); }
  }, { passive: false });
  addEventListener('keydown', function (e) {
    var dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key], a = D.activeElement; if (!dir || e.altKey || e.metaKey || e.ctrlKey || e.defaultPrevented || a && a !== D.body && (!root.contains(a) && !(ft && ft.contains(a)) || /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName) || e.key === ' ') || !mine(dir)) return;
    e.preventDefault(); if (!e.repeat || !play) push(dir);
  });
  /* any other way in (the scroll bar, a find on the page): finish the scene once it stops moving */
  var idle; function settle() { clearTimeout(idle); if (play || calm) return; idle = setTimeout(function () { if (play || D.hidden) return; var to = target(), n = STOPS.reduce(function (a, b) { return Math.abs(b - to) < Math.abs(a - to) ? b : a; }); if (Math.abs(n - to) > .02) run1(n); }, 170); }
  D.addEventListener('focusin', function (e) { if (ft && ft.contains(e.target)) { if (!up) { play = null; t = END; jump(END); foot(true); } } else if (up && root.contains(e.target)) foot(false); });
  addEventListener('scroll', function () { kick(); settle(); }, { passive: true });
  var lw = 0; addEventListener('resize', function () { if (innerWidth === lw && !web) return kick(); var at = play ? play.b : t; lw = innerWidth; size(); play = null; foot(false); jump(at); first = 1; kick(); });
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !calm) { addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; kick(); }, { passive: true }); D.documentElement.addEventListener('pointerleave', function () { mx = my = 0; kick(); }); }
  lw = innerWidth; size(); kick(); W.ST_T = function () { return t; };
  /* load every picture before it is needed, so nothing pops in */
  setTimeout(function () { DATA.deck.concat(['back']).forEach(function (i) { new Image().src = im(i) + ''; }); }, 300);
})();
