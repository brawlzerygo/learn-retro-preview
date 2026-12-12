/* "Build & buy" pop-up (Zack, 2026-12-11: "popup should go on hub home screen and prob every goat/edison page"; cream like the
   game's menu pop-ups; mock-up design/mockups/buy-tour-2026-12-11/shots/popup-A-cream-*). Served at /buy-pop.js.
   Every visitor sees it once, across the whole site (lr:buypop). Never on the Build & buy pages themselves; it waits for the
   hub's intro, the Discord pop-up or a guided tour to finish first. */
(function () {
  var KEY = 'lr:buypop';
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
  var p = location.pathname;
  if (/^\/(buy|edison\/buy|goat\/buy)(\/|$)/.test(p)) return;
  var home = p === '/' || p === '/index.html';
  var fmt = /^\/goat(\/|$)/.test(p) ? 'goat' : /^\/edison(\/|$)/.test(p) ? 'edison' : '';
  var BUILD = fmt ? '/' + fmt + '/buy/' : '/buy/', CARDS = '/buy/cards/';
  var FAN = ['/goat/img/72989439.webp', '/edison/img/65192027.webp', '/edison/img/73580471.webp', '/goat/img/40737112.webp', '/edison/img/44508094.webp'];
  var css = '.lrbp-scrim{position:fixed;inset:0;background:rgba(8,5,3,.62);z-index:9000;display:grid;place-items:center;padding:16px;animation:lrbpf .18s ease-out}'
    + '.lrbp{position:relative;width:min(560px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#f6eedd;color:#2a1c12;border:2px solid #2a1c12;border-radius:12px;box-shadow:0 8px 0 #150d08,0 20px 30px rgba(0,0,0,.45);font-family:"Space Grotesk",system-ui,sans-serif;text-align:center}'
    + '.lrbp::before{content:"";display:block;height:10px;background:linear-gradient(#ff5b1f 0 34%,#f59e0b 34% 67%,#fde047 67%)}'
    + '.lrbp-in{padding:22px 26px 20px}.lrbp-k{font:700 11px "Space Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#b83a06}'
    + '.lrbp h2{margin:6px 0 8px;font-size:26px;line-height:1.2;color:#2a1c12}.lrbp p{margin:0 0 18px;font-size:15px;line-height:1.5;color:#4a3a2c}'
    + '.lrbp-fan{position:relative;height:150px;margin:6px auto 22px;width:260px}.lrbp-fan img{position:absolute;bottom:0;left:50%;width:92px;aspect-ratio:421/614;border-radius:5px;box-shadow:0 6px 12px rgba(42,28,18,.35);transform-origin:50% 120%;background:#e6d8bd}'
    + '.lrbp-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}'
    + '.lrbp-go{display:flex;align-items:center;justify-content:center;height:50px;padding:0 14px;border-radius:9px;font:700 17px "Space Grotesk",sans-serif;text-decoration:none;color:#fff7ec;background:linear-gradient(#ff7a3d,#f0500f);border:2px solid #2a1c12;box-shadow:inset 0 2px 0 #ffa678,inset 0 -4px 0 #c43e08,0 5px 0 #150d08}'
    + '.lrbp-go.sec{color:#2a1c12;background:linear-gradient(#fbf4e4,#e6d8bd);box-shadow:inset 0 2px 0 #fff,inset 0 -4px 0 #cdbb98,0 5px 0 #150d08}'
    + '.lrbp-go:active{transform:translateY(3px)}'
    + '.lrbp-no{margin-top:14px;background:none;border:0;color:#6b5a48;font:600 13px "Space Grotesk",sans-serif;cursor:pointer;min-height:36px;padding:0 10px}.lrbp-no:hover{color:#2a1c12}'
    + '.lrbp-x{position:absolute;top:16px;right:10px;width:36px;height:36px;background:none;border:0;color:#6b5a48;font-size:24px;cursor:pointer}.lrbp-x:hover{color:#2a1c12}'
    + '.lrbp :focus-visible{outline:3px solid #f59e0b;outline-offset:2px}'
    + '@media(max-width:420px){.lrbp-in{padding:20px 16px 16px}.lrbp h2{font-size:23px}.lrbp-go{font-size:15px;height:48px;padding:0 8px}.lrbp-fan{transform:scale(.92)}}'
    + '@keyframes lrbpf{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.lrbp-scrim{animation:none}}';
  function show() {
    // Everyone sees it (Zack, 2026-12-11: "make the popup show for everyone"): if the Discord pop-up or a tour is open, wait for it to close
    if (document.querySelector('.lrdp-scrim') || (window.LRTour && LRTour.running())) return setTimeout(show, 1000);
    if ( /^\/(buy|edison\/buy|goat\/buy)(\/|$)/.test(location.pathname)) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var fan = FAN.map(function (src, i) { return '<img alt="" src="' + src + '" style="transform:translateX(calc(-50% + ' + (i - 2) * 34 + 'px)) rotate(' + (i - 2) * 9 + 'deg)">'; }).join('');
    var s = document.createElement('div'); s.className = 'lrbp-scrim';
    s.innerHTML = '<div class="lrbp" role="dialog" aria-modal="true" aria-labelledby="lrbp-t"><button type="button" class="lrbp-x" aria-label="Close">&times;</button><div class="lrbp-in">'
      + '<div class="lrbp-fan" aria-hidden="true">' + fan + '</div><div class="lrbp-k">New on Learn Retro</div><h2 id="lrbp-t">Build any retro deck in a few clicks</h2>'
      + '<p>Pick a Goat or Edison deck, choose your build, and send the whole list to your TCGplayer cart at today\'s prices.</p>'
      + '<div class="lrbp-two"><a class="lrbp-go" href="' + BUILD + '">Build a deck</a><a class="lrbp-go sec" href="' + CARDS + '">Browse cards</a></div>'
      + '<button type="button" class="lrbp-no">Maybe later</button></div></div>';
    document.body.appendChild(s);
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    function close() { s.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    s.querySelector('.lrbp-x').onclick = close; s.querySelector('.lrbp-no').onclick = close;
    s.addEventListener('click', function (e) { if (e.target === s) close(); });
    document.addEventListener('keydown', esc); var d = s.querySelector('.lrbp'); d.tabIndex = -1; d.style.outline = 'none'; d.focus({ preventScroll: true });
  }
  function ready() { if (document.documentElement.classList.contains('lr-intro')) return setTimeout(ready, 200); setTimeout(show, home ? 900 : 2500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
