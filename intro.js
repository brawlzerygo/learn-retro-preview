/* Site intro, option B "Tape counter" (Zack, 2026-12-02: "i do like 1.6 for B"; spec in web-design's
   SPEC-site-intro-2026-12-02.md, changed by SPEC-hub-hero-fixes-2026-12-02.md). Hub home only, on every arrival from
   outside the site and every reload (decided in index.html's head), never with reduced motion. The tape sounds play
   where the browser allows sound before a tap and stay silent everywhere else (Zack: "i also cant hear it"). The inline script in index.html's <head> adds html.lr-intro before first paint, which draws a plain dark
   cover; this file builds the pieces on it, runs the timeline and removes it. Any tap, click, key or scroll skips.
   Exit (Zack, 2026-12-02: "almost like a curtain reveal of the site"): at 1.3 s the cover slides up over 600 ms with the
   stripes and a shadow on its bottom edge, so the site shows underneath as it rises (about 1.9 s in all). */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('lr-intro')) return;
  var ov, done = false, skipped = false, t0, sounds = [];
  // Retro HQ shows the site in a frame with ?hqmute=1, so it starts silent, and its Sound switch sends { lrhq: 'sound', on }
  // to turn sound on or off without a reload (retro-hq, 2026-12-06; the game does the same in play/js/sfx.js).
  var hqMuted = /[?&]hqmute=1(&|$)/.test(location.search);
  try { if (window.parent !== window) addEventListener('message', function (e) {
    if (e.source !== window.parent || !e.data || e.data.lrhq !== 'sound') return;
    hqMuted = !e.data.on; if (hqMuted) sounds.forEach(function (a) { a.pause(); });
  }); } catch (e) {}
  function snd(f, at, vol, fadeBy) {
    setTimeout(function () {
      if (done || skipped || hqMuted) return;
      var a = new Audio('/sfx/' + f + '.mp3'); a.volume = vol; sounds.push(a);
      var p = a.play(); if (p && p.catch) p.catch(function () {});
      if (fadeBy) setTimeout(function () { var v = vol, t = setInterval(function () { v -= vol / 6; if (v <= 0) { a.pause(); clearInterval(t); } else a.volume = v; }, 25); }, fadeBy - 150);
    }, Math.max(0, at));
  }
  var ease = function (t) { t = Math.min(1, Math.max(0, t)); return 1 - Math.pow(1 - t, 3); };
  function finish() {
    if (done) return; done = true;
    if (ov) ov.remove();
    document.querySelectorAll('.lrin-pre').forEach(function (l) { l.remove(); });
    root.classList.remove('lr-intro');
    ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(function (e) { removeEventListener(e, skip, true); });
  }
  function lift(ms) {
    if (!ov) return finish();
    ov.style.transition = 'transform ' + ms + 'ms cubic-bezier(.7,0,.3,1)';
    ov.style.transform = 'translateY(-100%)';
    setTimeout(finish, ms + 30);
  }
  function skip() {
    if (skipped || done) return; skipped = true;
    sounds.forEach(function (a) { a.pause(); });
    lift(250);
  }
  ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(function (e) { addEventListener(e, skip, true); });
  function build() {
    ov = document.createElement('div');
    ov.className = 'lrin'; ov.setAttribute('aria-hidden', 'true');
    ov.innerHTML = '<img class="lrin-mk" src="/img/icon-t4-512.png" alt=""><div class="lrin-rew">◀◀ REWIND</div>' +
      '<div class="lrin-ctr"><b>◀◀</b><span>2026</span></div><div class="lrin-scan"></div><div class="lrin-st"></div>';
    document.body.appendChild(ov);
    root.classList.remove('lr-intro'); /* the plain head cover goes; ov covers the page until it lifts */
    var n = ov.querySelector('.lrin-ctr span'), rw = ov.querySelector('.lrin-rew'), sc = ov.querySelector('.lrin-scan'),
      mk = ov.querySelector('.lrin-mk'), st = ov.querySelector('.lrin-st');
    t0 = performance.now();
    snd('rewind', 0, .45, 1000); snd('key-1', 1050 - 139, .55);
    (function f(now) {
      if (done || skipped) return;
      var ms = now - t0;
      n.textContent = String(Math.round(2026 - 21 * ease(ms / 1000)));
      rw.style.opacity = ms < 1000 ? (Math.floor(ms / 50) % 2 ? .35 : 1) : 1;
      sc.style.transform = 'translateY(' + (-10 + ((ms / 450) % 1) * 115) + 'vh)';
      sc.style.opacity = ms < 1030 ? 1 : 0;
      mk.style.transform = 'rotate(' + (-(1 - ease(ms / 1000)) * 40) + 'deg)';
      ov.style.transform = ms > 1050 && ms < 1110 ? 'translateY(3px)' : '';
      st.style.transform = 'scaleX(' + ease((ms - 1050) / 220) + ')';
      if (ms >= 1300) return lift(600);
      requestAnimationFrame(f);
    })(t0);
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
  setTimeout(finish, 4000); /* never leave the cover up, whatever happens */
})();
