/* The deck panel on deck guides (website-dev, 2026-12-25, Zack: "browse that deck, select and edit build and click the link right
   from the page"). <div data-guidebuy="/buy/data/guides/hat-geargia.json"> holds a plain link to the buy page until this draws over it.
   Data (build_market.mjs, daily prices): {name, date, open, art, parts:[{n, c:[[id, name, copies, [price x3], [Mass Entry line x3], left out of Budget, picture]]}]} */
(function () {
  var AFF = 'https://partner.tcgplayer.com/c/8365168/1780961/21018';
  var B = [['Budget', 'Cheapest copy of each card, usually a common or a reprint.'], ['Tournament', 'Near Mint modern prints, up to about $10 a card.'], ['Collector', "Each card's first print."]];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); };
  var money = function (v) { return '$' + v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  // shipping by order size, as buyShip in js/app.js (keep in step)
  var ship = function (k, v) { if (!k) return 0; var pk = Math.max(1, Math.round(k * 0.65)), a = v / pk; return pk * (a < 5 ? 1.02 : a < 8 ? 0.6 : 0.34); };
  function draw(el, D) {
    var S = { b: 0, on: [true, false, false], edit: false, q: {} };
    var key = function (p, i) { return p + ':' + i; };
    var qty = function (p, i) { var k = key(p, i), c = D.parts[p].c[i]; return k in S.q ? S.q[k] : (S.b === 0 && c[5] ? 0 : c[2]); };
    var sum = function (ps, b) { var v = 0, k = 0, n = 0, l = {}, o = S.b; S.b = b; ps.forEach(function (p) { D.parts[p].c.forEach(function (c, i) { var q = qty(p, i); if (!q) return; n += q; if (c[3][b] != null) { v += c[3][b] * q; if (!l[c[0]]) k++; } l[c[0]] = l[c[0]] || [0, c[4][b]]; l[c[0]][0] += q; }); }); S.b = o; return { v: v, n: n, k: k, l: l, t: v + ship(k, v) }; };
    var on = function () { return D.parts.map(function (_, i) { return i; }).filter(function (i) { return S.on[i]; }); };
    var img = function (c) { return '<img src="' + D.art + c[6] + '.webp" alt="' + esc(c[1]) + '" title="' + esc(c[1]) + '" width="421" height="614" loading="lazy">'; };
    function link(T) { var u = 'https://www.tcgplayer.com/massentry?productline=YuGiOh&c=' + Object.keys(T.l).filter(function (k) { return T.l[k][1]; }).map(function (k) { return encodeURIComponent(T.l[k][0] + ' ' + T.l[k][1]); }).join('||'); return /^(www\.)?learnretro\.com$/.test(location.hostname) ? AFF + '?u=' + encodeURIComponent(u) : u; }
    // the list as it stands, for the full builder (?deck=, the ydke code)
    function open() { var z = { 'Main Deck': '', 'Extra Deck': '', 'Fusion Deck': '', 'Side Deck': '' }; on().forEach(function (p) { var a = []; D.parts[p].c.forEach(function (c, i) { for (var q = qty(p, i); q > 0; q--) a.push(c[0]); });
      z[D.parts[p].n] = btoa(String.fromCharCode.apply(null, new Uint8Array(new Uint32Array(a).buffer))); });
      return D.open + '?deck=' + encodeURIComponent(z['Main Deck'] + '!' + (z['Extra Deck'] || z['Fusion Deck']) + '!' + z['Side Deck'] + '!') + '&name=' + encodeURIComponent(D.name); }
    function cards(p) {
      var P = D.parts[p];
      if (!S.edit) return '<div class="gb-grid">' + P.c.map(function (c, i) { return new Array(qty(p, i) + 1).join(img(c)); }).join('') + '</div>';
      return '<ul class="gb-list">' + P.c.map(function (c, i) { var q = qty(p, i), v = c[3][S.b];
        return '<li' + (q ? '' : ' class="off"') + '>' + img(c) + '<span class="gb-n">' + esc(c[1]) + '<small>' + (v == null ? 'no price today' : money(v) + ' each') + '</small></span><span class="gb-q"><button type="button" data-k="' + p + ':' + i + ':-1" aria-label="One less ' + esc(c[1]) + '"' + (q ? '' : ' disabled') + '>&minus;</button><b>' + q + '</b><button type="button" data-k="' + p + ':' + i + ':1" aria-label="One more ' + esc(c[1]) + '"' + (q < 3 ? '' : ' disabled') + '>+</button></span></li>'; }).join('') + '</ul>';
    }
    function render() {
      var T = sum(on(), S.b);
      el.innerHTML = '<div class="gb-seg" role="group" aria-label="Build">' + B.map(function (b, i) { return '<button type="button" data-b="' + i + '" aria-pressed="' + (S.b === i) + '"><span>' + b[0] + '</span><b>' + money(sum(on(), i).t) + '</b></button>'; }).join('') + '</div><p class="gb-note">' + B[S.b][1] + ' Prices from ' + esc(D.date) + '.</p>'
        + '<div class="gb-bar"><b>Main Deck <small>' + sum([0], S.b).n + ' cards</small></b><button type="button" class="gb-edit" aria-pressed="' + S.edit + '">' + (S.edit ? 'Done' : 'Edit cards') + '</button></div>' + cards(0)
        + D.parts.slice(1).map(function (P, j) { var p = j + 1, was = S.on[p], x = sum([p], S.b), out = S.b === 0 ? P.c.filter(function (c, i) { return c[5] && !qty(p, i); }).length : 0;
          return '<label class="gb-add"><input type="checkbox" data-p="' + p + '"' + (was ? ' checked' : '') + '><b>Add the ' + P.n + ' <small>' + x.n + ' cards' + (out ? ', leaves out ' + out + ' over $20' : '') + '</small></b><span>+' + money(x.v) + '</span></label>' + (was ? cards(p) : ''); }).join('')
        + '<div class="gb-foot"><div><b>' + money(T.t) + '</b><small>' + T.n + ' cards, with estimated shipping</small></div><a class="gb-buy" target="_blank" rel="noopener sponsored" href="' + esc(link(T)) + '"' + (T.n ? '' : ' aria-disabled="true"') + '>Send to TCGplayer</a></div>'
        + '<p class="gb-fine"><a href="' + esc(open()) + '">Pick exact prints in Build &amp; buy</a><span>Learn Retro may earn a commission, at no extra cost to you.</span></p>';
    }
    el.addEventListener('click', function (e) { var t = e.target.closest('button'), f; if (!t) return;
      if (t.dataset.b) { S.b = +t.dataset.b; f = '[data-b="' + S.b + '"]'; } else if (t.className === 'gb-edit') { S.edit = !S.edit; f = '.gb-edit'; }
      else if (t.dataset.k) { var k = t.dataset.k.split(':'), p = +k[0], i = +k[1]; S.q[key(p, i)] = Math.max(0, Math.min(3, qty(p, i) + +k[2])); f = '[data-k="' + t.dataset.k + '"]'; }
      render(); f = el.querySelector(f); if (f && !f.disabled) f.focus({ preventScroll: true }); });
    el.addEventListener('change', function (e) { if (e.target.dataset.p) { S.on[+e.target.dataset.p] = e.target.checked; render(); el.querySelector('[data-p="' + e.target.dataset.p + '"]').focus({ preventScroll: true }); } });
    el.className = 'gb'; render();
  }
  [].forEach.call(document.querySelectorAll('[data-guidebuy]'), function (el) { fetch(el.getAttribute('data-guidebuy')).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (D) { draw(el, D); }).catch(function () {}); });
})();
