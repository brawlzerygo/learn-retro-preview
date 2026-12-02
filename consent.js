/* Learn Retro: Google Analytics and the cookie choice (Zack, 2026-11-23: "GA4 + consent banner"; 2026-11-29: one choice
   for the whole domain, and analytics on by default where the law allows, "yes lets do this").
   One file for the whole domain, served at /consent.js and loaded by the hub, the blog, /edison/ and /goat/, and by the
   duel game at play.learnretro.com (loaded from https://learnretro.com/consent.js).
   - GA only ever loads on the live sites (learnretro.com and play.learnretro.com), never on a preview or a local copy.
   - A saved choice always wins: cookie lr_consent on .learnretro.com, "yes" or "no", a year. One choice covers the sites
     and the game. An older per-site localStorage choice ("lr:consent") is moved into the cookie once.
   - No saved choice and Global Privacy Control (or the older Do Not Track) on: the banner asks first, as in the EU,
     and nothing is counted until Accept (Zack, 2026-11-29).
   - No saved choice: the learn-retro-report Worker's GET /where gives the visitor's country. In the EU and EEA, the UK
     and Switzerland a banner asks first and nothing is counted until Accept. Everywhere else GA loads at once with no
     banner, and nothing is saved, so the region is checked again on the next visit. If /where fails, takes longer
     than 1.5 s or answers "XX", the banner is shown.
   - Google Consent Mode v2 as a backstop: ad storage and ad personalization are always denied; analytics storage
     defaults to denied in the banner countries and granted elsewhere, and Accept updates it.
   - Opting out: /privacy/ shows "Analytics are on/off" with a switch (#lr-cookie-settings), and a "Cookie settings"
     link is added next to the Privacy link in every footer. Turning it off clears the _ga cookies on the whole domain.
   - Edison and Goat change pages without reloading; GA4's enhanced measurement counts those page changes itself. */
(function () {
  var GA_ID = 'G-E5F52MTX9D'; // the learnretro.com web stream's measurement ID
  var KEY = 'lr:consent';
  var LIVE = ['learnretro.com', 'www.learnretro.com', 'play.learnretro.com'].indexOf(location.hostname) > -1;
  var WHERE = 'https://learn-retro-report.brawlzerygo.workers.dev/where';
  var SETTINGS = 'https://learnretro.com/privacy/#cookie-settings';
  // Countries where we ask first: the EU and EEA, the UK and Switzerland.
  var ASK = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU',
    'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'];

  // ---- the saved choice: one cookie for the whole domain ----
  var CK = 'lr_consent';
  var DOMAIN = /(^|\.)learnretro\.com$/.test(location.hostname) && location.protocol === 'https:' ? '; domain=.learnretro.com; Secure' : '';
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

  // ---- Google Analytics ----
  var loaded = false, on = false, decided = false, why = '';
  function gtagStub() {
    window.dataLayer = window.dataLayer || [];
    if (!window.gtag) window.gtag = function () { dataLayer.push(arguments); };
  }
  function loadGA(accepted) {
    on = true;
    if (loaded || !LIVE || !/^G-[A-Z0-9]+$/.test(GA_ID)) return;
    loaded = true;
    gtagStub();
    var deny = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
    gtag('consent', 'default', Object.assign({ analytics_storage: 'denied', region: ASK }, deny));
    gtag('consent', 'default', Object.assign({ analytics_storage: 'granted' }, deny));
    if (accepted) gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  function clearGA() {
    document.cookie.split(';').forEach(function (k) {
      var n = k.split('=')[0].trim();
      if (/^_ga/.test(n)) ['', '; domain=.learnretro.com', '; domain=learnretro.com', '; domain=' + location.hostname].forEach(function (dm) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + dm;
      });
    });
  }
  function choose(v) {
    var wasOn = on || loaded || /(?:^|;\s*)_ga/.test(document.cookie);
    set(v); close();
    if (v === 'yes') { why = 'choice'; loadGA(true); paint(); return; }
    on = false; why = 'choice';
    if (wasOn) { clearGA(); location.reload(); } // stop counting from the next page load
    else paint();
  }

  // ---- the banner: a slim bar along the bottom (Zack, 2026-11-23: "wider and smaller so its less intrusive") ----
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
    '@media (max-width:560px){#lr-consent{flex-wrap:wrap;gap:6px;padding:8px 10px}#lr-consent .b{width:100%}#lr-consent button{flex:1}}' +
    '#lr-cookie-settings .lcs-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap}' +
    '#lr-cookie-settings .lcs-state{font-weight:700}' +
    '#lr-cookie-settings .lcs-sw{position:relative;width:52px;height:30px;border-radius:15px;border:0;cursor:pointer;' +
    'background:#cdbfa6;transition:background .15s;flex:none;padding:0}' +
    '#lr-cookie-settings .lcs-sw::after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;' +
    'background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:transform .15s}' +
    '#lr-cookie-settings .lcs-sw[aria-checked=true]{background:#ff5b1f}' +
    '#lr-cookie-settings .lcs-sw[aria-checked=true]::after{transform:translateX(22px)}' +
    '#lr-cookie-settings .lcs-sw:focus-visible{outline:2px solid #f59e0b;outline-offset:3px}' +
    '#lr-cookie-settings .lcs-note{margin:.6em 0 0;font-size:.92em;opacity:.85}' +
    '@media (max-width:560px){#lr-cookie-settings .lcs-sw{min-height:30px}#lr-cookie-settings .lcs-row{min-height:44px}}' +
    '@media (prefers-reduced-motion:reduce){#lr-cookie-settings .lcs-sw,#lr-cookie-settings .lcs-sw::after{transition:none}}';
  function addCSS() {
    if (document.getElementById('lr-consent-css')) return;
    var st = document.createElement('style'); st.id = 'lr-consent-css'; st.textContent = css; document.head.appendChild(st);
  }
  function close() { var b = document.getElementById('lr-consent'); if (b) b.remove(); }
  function open() {
    if (document.getElementById('lr-consent')) return;
    addCSS();
    var d = document.createElement('div');
    d.id = 'lr-consent'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookie choice');
    d.innerHTML = '<p>We use Google Analytics cookies to see how people use Learn Retro. No ads. <a href="https://learnretro.com/privacy/">Privacy</a></p>' +
      '<div class="b"><button class="y" type="button">Accept</button><button class="n" type="button">Decline</button></div>';
    d.querySelector('.y').onclick = function () { choose('yes'); };
    d.querySelector('.n').onclick = function () { choose('no'); };
    document.body.appendChild(d);
  }

  // ---- the switch on /privacy/ (an element with id lr-cookie-settings) ----
  function paint() {
    var box = document.getElementById('lr-cookie-settings');
    if (!box) return;
    addCSS();
    if (!decided) { box.innerHTML = '<p class="lcs-note">Checking your cookie setting...</p>'; return; }
    var note = why === 'preview' ? 'This is a preview or test copy, where analytics never run.'
      : why === 'gpc' ? 'Your browser asks sites not to track you, so nothing is counted unless you turn analytics on.'
      : why === 'ask' ? 'You haven\'t chosen yet. Nothing is counted until you turn analytics on.'
      : why === 'auto' ? 'On by default where you are.'
      : 'This is your saved choice.';
    box.innerHTML = '<div class="lcs-row"><button type="button" class="lcs-sw" role="switch" aria-checked="' + on +
      '" aria-label="Google Analytics"></button><span class="lcs-state">' + (on ? 'Analytics are on' : 'Analytics are off') +
      '</span></div><p class="lcs-note">' + note + '</p>';
    box.querySelector('.lcs-sw').onclick = function () { choose(on ? 'no' : 'yes'); };
  }

  // ---- a "Cookie settings" link next to the Privacy link in every footer ----
  function footerLinks() {
    var links = document.querySelectorAll('footer a[href$="/privacy/"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.nextElementSibling && a.nextElementSibling.classList.contains('lr-cookie-link')) continue;
      var c = document.createElement('a');
      c.className = 'lr-cookie-link'; c.href = SETTINGS; c.textContent = 'Cookie settings';
      a.parentNode.insertBefore(c, a.nextSibling);
      a.parentNode.insertBefore(document.createTextNode(' · '), c);
    }
  }

  function decide(state, reason) {
    decided = true; why = reason;
    if (state === 'on') loadGA(reason === 'choice');
    else if (state === 'ask' && document.body) open();
    paint();
  }
  function where(done) {
    var finished = false;
    function fin(c) { if (!finished) { finished = true; done(c); } }
    setTimeout(function () { fin(null); }, 1500);
    try {
      fetch(WHERE, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { fin(j && typeof j.country === 'string' ? j.country.toUpperCase() : null); }, function () { fin(null); });
    } catch (e) { fin(null); }
  }
  function start() {
    footerLinks();
    // Previews and local copies never load GA, so they never show the banner either (2026-11-30, the game's preview
    // showed it). lrConsent.open() still opens it there for testing.
    if (!LIVE) { decided = true; on = false; why = 'preview'; paint(); return; }
    var c = get();
    if (c === 'yes') return decide('on', 'choice');
    if (c === 'no') return decide('off', 'choice');
    if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return decide('ask', 'gpc');
    paint();
    where(function (country) {
      if (!country || country === 'XX' || ASK.indexOf(country) > -1) decide('ask', 'ask');
      else decide('on', 'auto');
    });
  }

  window.lrConsent = {
    open: open,
    choice: get,
    status: function () { return { decided: decided, on: on, reason: why }; },
    set: choose
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
