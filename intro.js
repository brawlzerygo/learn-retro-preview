/* Site intro, option B "Tape counter" (Zack, 2026-12-02: "i do like 1.6 for B"; spec in web-design's
   SPEC-site-intro-2026-12-02.md). Hub home only, once per visit (sessionStorage lr:intro), never with reduced motion,
   no sound. The inline script in index.html's <head> adds html.lr-intro before first paint, which draws a plain dark
   cover; this file builds the pieces on it, runs the 1.6 s timeline and removes it. Any tap, click, key or scroll skips. */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('lr-intro')) return;
  var ov, done = false, skipped = false, t0;
  var ease = function (t) { t = Math.min(1, Math.max(0, t)); return 1 - Math.pow(1 - t, 3); };
  function finish() {
    if (done) return; done = true;
    if (ov) ov.remove();
    root.classList.remove('lr-intro');
    ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(function (e) { removeEventListener(e, skip, true); });
  }
  function skip() {
    if (skipped || done) return; skipped = true;
    var from = ov ? (parseFloat((ov.style.clipPath.match(/inset\(0(?:px)? 0(?:px)? ([\d.]+)%/) || [])[1]) || 0) : 0, s0 = performance.now();
    (function f(n) {
      if (done) return;
      var t = (n - s0) / 150;
      if (ov) ov.style.clipPath = 'inset(0 0 ' + (from + (100 - from) * ease(t)) + '% 0)';
      t < 1 ? requestAnimationFrame(f) : finish();
    })(s0);
  }
  ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(function (e) { addEventListener(e, skip, true); });
  function build() {
    ov = document.createElement('div');
    ov.className = 'lrin'; ov.setAttribute('aria-hidden', 'true');
    ov.innerHTML = '<img class="lrin-mk" src="/img/icon-t4-512.png" alt=""><div class="lrin-rew">◀◀ REWIND</div>' +
      '<div class="lrin-ctr"><b>◀◀</b><span>2026</span></div><div class="lrin-scan"></div><div class="lrin-st"></div>';
    document.body.appendChild(ov);
    var n = ov.querySelector('.lrin-ctr span'), rw = ov.querySelector('.lrin-rew'), sc = ov.querySelector('.lrin-scan'),
      mk = ov.querySelector('.lrin-mk'), st = ov.querySelector('.lrin-st');
    t0 = performance.now();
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
      ov.style.clipPath = 'inset(0 0 ' + (ease((ms - 1300) / 300) * 100) + '% 0)';
      ms < 1600 ? requestAnimationFrame(f) : finish();
    })(t0);
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
  setTimeout(finish, 4000); /* never leave the cover up, whatever happens */
})();
