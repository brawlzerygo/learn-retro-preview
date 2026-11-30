/* Preview password screen (Zack, 2026-11-29: "require a password on the preview site so not anybody can just open it
   up and see what we're working on. just a page level password is fine").
   Preview sites only: build/assemble.mjs --preview copies this file to /preview-gate.js and loads it first in every
   page's <head>; live builds never get it. The game's preview reuses the same file.
   Only the password's SHA-256 hash is here, never the password. The right password is remembered in this browser
   (localStorage), so it is asked once per browser. It keeps casual visitors out; it is not real security, because the
   preview repos are public and their files can still be read on GitHub.
   To change the password, replace HASH with the new password's SHA-256 (lowercase hex). */
(function () {
  var HASH = 'f6da76970546ded2eea9a32489ddb715eb860b328f27acb6c4819e0df15bae6b';
  var KEY = 'lr:previewgate';
  try { if (localStorage.getItem(KEY) === HASH) return; } catch (e) {}
  var root = document.documentElement;
  root.classList.add('lrgated');

  var css = '' +
    'html.lrgated,html.lrgated body{overflow:hidden!important;background:#17120f!important}' +
    'html.lrgated body>*:not(#lrgate){display:none!important}' +
    '#lrgate{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;padding:20px;background:#17120f;' +
    'font-family:"Space Grotesk",Verdana,sans-serif;color:#f3ead9;-webkit-text-size-adjust:100%}' +
    '#lrgate *{box-sizing:border-box}' +
    '#lrgate .lg-box{width:min(380px,100%);background:#221b16;border:1px solid #4a3c31;border-radius:10px;overflow:hidden}' +
    '#lrgate .lg-stripes{height:9px;background:linear-gradient(#ff5b1f 0 3px,transparent 3px 6px,#f59e0b 6px 9px)}' +
    '#lrgate .lg-in{padding:24px 22px 22px;display:grid;gap:12px}' +
    '#lrgate .lg-logo{display:flex;align-items:center;gap:.26em;font-weight:700;font-size:26px;letter-spacing:.01em;line-height:1}' +
    '#lrgate .lg-logo img{width:1.02em;height:1.02em}' +
    '#lrgate .lg-logo b{font-weight:700}#lrgate .lg-logo span{color:#ff5b1f}' +
    '#lrgate .lg-tag{font-family:"Space Mono",ui-monospace,monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#f59e0b}' +
    '#lrgate p{margin:0;color:#a89c8d;font-size:15px;line-height:1.45}' +
    '#lrgate label{font-family:"Space Mono",ui-monospace,monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#f3ead9;margin-top:4px}' +
    '#lrgate input{width:100%;height:46px;border:1px solid #4a3c31;border-radius:6px;background:#100c0a;color:#f3ead9;' +
    'padding:0 12px;font:16px "Space Grotesk",Verdana,sans-serif;outline:none}' +
    '#lrgate input:focus{border-color:#ff5b1f;box-shadow:0 0 0 3px rgba(255,91,31,.25)}' +
    '#lrgate button{height:46px;border:0;border-radius:7px;background:#e8561c;color:#fff;font:700 16px "Space Grotesk",Verdana,sans-serif;' +
    'cursor:pointer;box-shadow:0 5px 0 #7c2a08;margin-bottom:5px;transition:transform .08s,box-shadow .08s}' +
    '#lrgate button:active{transform:translateY(4px);box-shadow:0 1px 0 #7c2a08}' +
    '#lrgate .lg-err{min-height:1.3em;color:#ff7a3d;font-size:14px}' +
    '@media (prefers-reduced-motion:reduce){#lrgate button{transition:none}}';
  var st = document.createElement('style');
  st.id = 'lrgate-css';
  st.textContent = css;
  (document.head || root).appendChild(st);
  var fl = document.createElement('link');
  fl.rel = 'stylesheet';
  fl.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&family=Space+Mono:wght@400;700&display=swap';
  (document.head || root).appendChild(fl);

  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }
  function show() {
    if (document.getElementById('lrgate')) return;
    var f = document.createElement('form');
    f.id = 'lrgate';
    f.setAttribute('autocomplete', 'on');
    f.innerHTML =
      '<div class="lg-box"><div class="lg-stripes"></div><div class="lg-in">' +
      '<div class="lg-logo"><img src="/img/icon-t3-512.png" alt="" onerror="this.remove()"><b>LEARN<span>RETRO</span></b></div>' +
      '<div class="lg-tag">Preview</div>' +
      '<p>This is the preview site, where new work is checked before it goes live. Enter the password to open it.</p>' +
      '<label for="lrgate-pw">Password</label>' +
      '<input id="lrgate-pw" name="password" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false">' +
      '<button type="submit">Open preview</button>' +
      '<p class="lg-err" role="alert"></p></div></div>';
    document.body.appendChild(f);
    var pw = f.querySelector('#lrgate-pw');
    try { pw.focus(); } catch (e) {}
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw.value)).then(function (b) {
        if (hex(b) === HASH) {
          try { localStorage.setItem(KEY, HASH); } catch (e) {}
          root.classList.remove('lrgated');
          f.remove();
          window.dispatchEvent(new Event('resize'));
        } else {
          f.querySelector('.lg-err').textContent = 'That password is not right.';
          pw.select();
        }
      });
    });
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
