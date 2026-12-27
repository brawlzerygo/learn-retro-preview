/* Scroll and mouse motion (Zack, 2026-12-26: "add some cool web animations as you scroll down ... and as you move your mouse").
   Nothing here hides content: with this file missing, or with reduced motion on, every page looks finished as it is.
   One frame loop, and it only runs while something is moving. */
(function () {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var D = document, W = window, fine = matchMedia('(hover:hover) and (pointer:fine)').matches, wide = function () { return innerWidth > 1023; };
  var $ = function (s, r) { return (r || D).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; }, ease = function (t) { return 1 - Math.pow(1 - t, 3); };
  var mx = 0, my = 0, tx = 0, ty = 0, sy = scrollY, run = 0;

  function tilt(el, x, y) { var a = Math.hypot(x, y); el.style.rotate = a < .01 ? '' : (y / a) + ' ' + (x / a) + ' 0 ' + a + 'deg'; }

  /* a home page's painted boards: they lean with the mouse and tip away as you scroll; monsters stay on their cards */
  function boards() {
    $$('.lrh .lrh-stage').forEach(function (st) {
      var b = st.getBoundingClientRect(); if (b.bottom < -40 || b.top > innerHeight + 40) return;
      var pl = $('.plane', st), z = st.classList.contains('z'), k = wide() ? 1 : .6, zm = b.width / st.offsetWidth; /* big screens zoom the page */
      var p = z ? clamp((b.top + b.height * .35) / innerHeight, -.25, 1) : clamp(-(b.top - 74) / b.height, 0, 1);
      tilt(pl, tx * 5 * k, -ty * 3.6 * k + (z ? clamp(p, 0, 1) * 26 * k : p * -24 * k));
      pl.style.scale = z ? 1 - clamp(p, 0, 1) * .16 : 1 + p * .16;
      var pins = $$('.pin', st), ms = $$('.mon', st);
      ms.forEach(function (m, i) { var q = pins[i] && pins[i].getBoundingClientRect(); if (!q) return; var off = (pins[i].dataset[wide() ? 'web' : 'ph'] || '0,0').split(',');
        var x = (q.left - b.left) / zm + +off[1], y = (q.top - b.top) / zm + 7, d = i ? 1.5 : .7; m.style.transform = 'translate(' + (x - parseFloat(m.style.left) + tx * 14 * d) + 'px,' + (y - parseFloat(m.style.top) - p * 62 * d * (z ? 0 : 1)) + 'px)'; });
    });
  }
  /* the two cards of the last row: Dark Magician turns over, then its labels point at it; the deck deals out of one pile */
  function deal() {
    var s = $('.lrh .in'); if (!s) return; var b = s.getBoundingClientRect(), run2 = s.parentNode.classList.contains('lrh-pin') ? s.parentNode.getBoundingClientRect() : null;
    var p = run2 ? clamp((innerHeight * .55 - run2.top) / (run2.height - b.height + innerHeight * .45), 0, 1) : clamp((innerHeight * .92 - b.top) / (innerHeight * .8), 0, 1);
    var c = $('.av .lrcd', s), t = clamp(p / .5, 0, 1); if (c) { c.style.transform = 'perspective(900px) rotateY(' + ((1 - ease(t)) * 180) + 'deg)'; c.style.content = ease(t) < .5 ? 'url(/side/img/back.webp)' : ''; }
    $$('.av i', s).forEach(function (i, n) { var q = clamp((p - .42 - n * .07) / .12, 0, 1); i.style.opacity = q; i.style.translate = (1 - q) * -18 + 'px 0'; });
    var cs = $$('.sv .lrcd', s); if (!cs.length) return; if (!deal.at || deal.w !== innerWidth || deal.el !== cs[0]) { cs.forEach(function (x) { x.style.transform = ''; }); var o = $('.sv', s).getBoundingClientRect(), zm = o.width / $('.sv', s).offsetWidth; deal.at = cs.map(function (x) { var r = x.getBoundingClientRect(); return [(o.left + o.width * .32 - r.left - r.width / 2) / zm, (o.top + o.height * .5 - r.top - r.height / 2) / zm]; }); deal.w = innerWidth; deal.el = cs[0]; }
    cs.forEach(function (x, n) { var q = ease(clamp((p - .06 - n * .013) / .26, 0, 1)), a = deal.at[n]; x.style.transform = q > .999 ? '' : 'translate(' + a[0] * (1 - q) + 'px,' + a[1] * (1 - q) + 'px) rotate(' + (1 - q) * ((n % 7) * 5 - 15) + 'deg) scale(' + (1 + (1 - q) * 1.5) + ')'; x.style.zIndex = q > .999 ? '' : 60 - n; });
  }
  /* the band behind the title of every other page */
  function band() { var l = $('.lrp'); if (!l || !l.offsetHeight) return; var y = scrollY; if (y > 420) return; var p = clamp(y / 330, 0, 1), pl = $('.pl', l), mo = $('.mo', l);
    tilt(pl, tx * 3, -ty * 2 - p * 12); pl.style.translate = '0 ' + p * 60 + 'px'; var q = mo && mo.dataset.x && $('.pin', l); if (q) { var r = q.getBoundingClientRect(), o = l.getBoundingClientRect(), k = o.width / l.offsetWidth; mo.style.transform = 'translate(' + ((r.left - o.left) / k - mo.dataset.x + tx * 6) + 'px,' + ((r.top - o.top) / k - mo.dataset.y - p * 14) + 'px)'; } }

  function frame() { run = 0; tx += (mx - tx) * .09; ty += (my - ty) * .09; sy += (scrollY - sy) * .2; boards(); deal(); band(); if (Math.abs(mx - tx) + Math.abs(my - ty) > .004 || Math.abs(scrollY - sy) > .5) go(); }
  function go() { if (!run && !D.hidden) run = requestAnimationFrame(frame); }
  addEventListener('scroll', go, { passive: true }); addEventListener('resize', function () { setTimeout(go, 140); }); addEventListener('load', function () { setTimeout(go, 60); });
  if (fine) {
    addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; go();
      var c = e.target.closest && e.target.closest(TILT); if (c !== tip) { flat(); tip = c; } if (c) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5, w = clamp(260 / r.width, .3, 1); c.style.transition = 'rotate .08s linear,translate .2s'; tilt(c, x * 15 * w, -y * 13 * w); c.style.translate = '0 -3px'; if (getComputedStyle(c.parentNode).perspective === 'none') c.parentNode.style.perspective = '900px'; } }, { passive: true });
    D.documentElement.addEventListener('pointerleave', function () { mx = my = 0; flat(); go(); });
  }
  /* cards and tiles lean toward the mouse */
  var TILT = '.lrh .win,.lrh .dr.buy,.lrh .dr.mk,.lrh .ds article,.lrh .ch button,main .posts li>a,main .deckcard,main .btier.door,main .cthumb,[data-lift]', tip = null;
  function flat() { if (tip) { tip.style.transition = 'rotate .35s,translate .35s'; tip.style.rotate = ''; tip.style.translate = ''; tip = null; } }

  /* things rise into place the first time you scroll to them */
  var RISE = '.lrh .ds article,.lrh .pt,.lrh .in>*>div:last-child,main#app .lesson,main#app .lcard,main#app .deckcard,main#app .dcard,main#app .fcard,main#app .loccard,main#app section>h2,main .posts li,main .lc,main .spseo,main .btier,main .fcrow,[data-lift]', seen = new WeakSet();
  var io = new IntersectionObserver(function (l) { var n = 0; l.forEach(function (e) { if (!e.isIntersecting) return; io.unobserve(e.target); if (e.boundingClientRect.top < innerHeight * .55) return; e.target.animate([{ opacity: 0, transform: 'translateY(34px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: Math.min(n++, 6) * 55, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); }); }, { rootMargin: '0px 0px -4% 0px' });
  function find() { $$(RISE).forEach(function (e) { if (!seen.has(e)) { seen.add(e); io.observe(e); } }); go(); }
  function ready() { find(); var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(find, 120); }).observe($('main') || D.body, { childList: true, subtree: true });
    /* the first view: monsters rise off their cards */
    setTimeout(function () { $$('.lrh .lrh-stage:not(.z) .mon,.lrp .mo').forEach(function (m, n) { m.animate([{ opacity: 0, scale: '.72', filter: 'brightness(2.4)' }, { opacity: 1, scale: '1', filter: 'none' }], { duration: 760, delay: 90 + n * 130, easing: 'cubic-bezier(.2,.9,.2,1)', fill: 'backwards' }); }); }, 40); }
  D.readyState === 'loading' ? D.addEventListener('DOMContentLoaded', ready) : ready();
})();
