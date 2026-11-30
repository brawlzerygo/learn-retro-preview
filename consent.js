/* Learn Retro: Google Analytics behind a consent banner (Zack, 2026-11-23: "GA4 + consent banner").
   One file for the whole domain, served at /consent.js and loaded by the hub, the blog, /edison/ and /goat/, and by the
   duel game at play.learnretro.com (2026-11-29, loaded from https://learnretro.com/consent.js).
   - GA loads only after the visitor clicks Accept, and only on the live sites (learnretro.com and play.learnretro.com),
     never on a preview or a local copy, so tests never count as visits.
   - The choice is kept in a cookie for all of learnretro.com ("lr_consent" = "yes" | "no", a year), so one Accept covers
     the sites and the game; /privacy/ can reopen the banner.
   - Edison and Goat change pages without reloading; GA4's enhanced measurement counts those page changes itself. */
(function () {
  var GA_ID = 'G-E5F52MTX9D'; // the learnretro.com web stream's measurement ID
  var KEY = 'lr:consent';
  var LIVE = ['learnretro.com', 'www.learnretro.com', 'play.learnretro.com'].indexOf(location.hostname) > -1;

  // One choice for the whole domain (Zack, 2026-11-29: "if someone clicks accept anywhere on the site ... it counts their
  // game visits without asking them again"): a cookie on .learnretro.com, so learnretro.com and play.learnretro.com
  // share it. Off learnretro.com (a local copy) the cookie stays on that host. The older per-site localStorage value
  // is read once and moved into the cookie, so people who already chose aren't asked again.
  var CK = 'lr_consent';
  var DOMAIN = /(^|\.)learnretro\.com$/.test(location.hostname) ? '; domain=.learnretro.com; Secure' : '';
  function readCookie() {
    var m = document.cookie.match(/(?:^|;\s*)lr_consent=(yes|no)(?:;|$)/);
    return m ? m[1] : null;
  }
  function set(v) {
    document.cookie = CK + '=' + v + '; path=/; max-age=31536000; SameSite=Lax' + DOMAIN;
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }
  function get() {
    var c = readCookie();
    if (c) return c;
    var old = null;
    try { old = localStorage.getItem(KEY); } catch (e) {}
    if (old === 'yes' || old === 'no') { set(old); return old; }
    return null;
  }

  var loaded = false;
  function loadGA() {
    if (loaded || !LIVE || !/^G-[A-Z0-9]+$/.test(GA_ID)) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  // A slim bar along the bottom (Zack, 2026-11-23: "wider and smaller so its less intrusive"): one line of text with
  // the buttons beside it on wide screens; on phones the text wraps and the buttons sit under it, still compact.
  var css = '#lr-consent{position:fixed;left:8px;right:8px;bottom:8px;z-index:10000;max-width:1100px;margin:0 auto;' +
    'display:flex;align-items:center;gap:12px;background:rgba(33,25,20,.96);color:#f6eee6;' +
    'border:1px solid rgba(246,238,230,.16);border-radius:8px;padding:6px 8px 6px 14px;' +
    'box-shadow:0 4px 16px rgba(0,0,0,.3);font:13px/1.4 "Atkinson Hyperlegible",Verdana,sans-serif}' +
    '#lr-consent p{margin:0;flex:1;min-width:0}#lr-consent a{color:#f59e0b}' +
    '#lr-consent .b{display:flex;gap:6px;flex:none}' +
    '#lr-consent button{font:700 13px/1 Verdana,sans-serif;min-height:36px;padding:0 14px;border-radius:6px;cursor:pointer;' +
    'border:1px solid rgba(246,238,230,.3);background:transparent;color:#f6eee6}' +
    '#lr-consent button.y{background:#e2602a;border-color:#e2602a;color:#fff}' +
    '#lr-consent button:focus-visible{outline:2px solid #f59e0b;outline-offset:2px}' +
    '@media (max-width:560px){#lr-consent{flex-wrap:wrap;gap:6px;padding:8px 10px}#lr-consent .b{width:100%}#lr-consent button{flex:1}}';

  function close() { var b = document.getElementById('lr-consent'); if (b) b.remove(); }
  function open() {
    if (document.getElementById('lr-consent')) return;
    if (!document.getElementById('lr-consent-css')) {
      var st = document.createElement('style'); st.id = 'lr-consent-css'; st.textContent = css; document.head.appendChild(st);
    }
    var d = document.createElement('div');
    d.id = 'lr-consent'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookie choice');
    d.innerHTML = '<p>We use Google Analytics cookies to see how people use Learn Retro. No ads. <a href="https://learnretro.com/privacy/">Privacy</a></p>' +
      '<div class="b"><button class="y" type="button">Accept</button><button class="n" type="button">Decline</button></div>';
    d.querySelector('.y').onclick = function () { set('yes'); close(); loadGA(); };
    d.querySelector('.n').onclick = function () {
      var was = get(); set('no'); close();
      if (was === 'yes') { // a changed mind: drop GA's cookies and stop counting from the next page load
        document.cookie.split(';').forEach(function (k) {
          var n = k.split('=')[0].trim();
          if (/^_ga/.test(n)) ['', '; domain=.learnretro.com', '; domain=learnretro.com'].forEach(function (dm) {
            document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + dm;
          });
        });
        location.reload();
      }
    };
    document.body.appendChild(d);
  }

  window.lrConsent = { open: open, choice: get };
  var c = get();
  if (c === 'yes') loadGA();
  else if (c !== 'no') {
    if (document.body) open(); else document.addEventListener('DOMContentLoaded', open);
  }
})();
