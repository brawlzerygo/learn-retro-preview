/* The faded monsters behind every learnretro.com page (Zack, 2026-11-29): three a day, drawn from each format's
   pool (the hub draws from both). Everyone sees the same three on their own calendar day; no server, no publish needed.
   Each card image's art window is cropped and its edges faded. To change a pool, edit the lists below. */
(function () {
  var POOLS = {
  goat: [
    26202165, // Sangan
    9596126, // Chaos Sorcerer
    78010363, // Witch of the Black Forest
    72989439, // Black Luster Soldier - Envoy of the Beginning
    71413901, // Breaker the Magical Warrior
    63519819, // Thousand-Eyes Restrict
    77585513, // Jinzo
    46986414, // Dark Magician
    89631139, // Blue-Eyes White Dragon
    74677422, // Red-Eyes Black Dragon
    70781052, // Summoned Skull
    18036057, // Airknight Parshath
    33184167, // Tribe-Infecting Virus
    7572887, // D.D. Warrior Lady
    70074904, // D.D. Assailant
    88240808, // Kycoo the Ghost Destroyer
    74131780, // Exiled Force
    31560081, // Magician of Faith
    8131171, // Sinister Serpent
    39507162, // Blade Knight
    51945556, // Zaborg the Thunder Monarch
    4929256, // Mobius the Frost Monarch
    23205979, // Spirit Reaper
    47507260, // Mystic Swordsman LV2
    2134346, // Asura Priest
    53839837, // Vampire Lord
    57281778, // Ryu Kokki
    39168895, // Berserk Gorilla
    69140098, // Gemini Elf
    40737112, // Dark Magician of Chaos
    87621407, // Dekoichi the Battlechanted Locomotive
    79575620, // Injection Fairy Lily
  ],
  edison: [
    44508094, // Stardust Dragon
    9748752, // Caius the Shadow Monarch
    65192027, // Dark Armed Dragon
    73580471, // Black Rose Dragon
    50321796, // Brionac, Dragon of the Ice Barrier
    7391448, // Goyo Guardian
    70902743, // Red Dragon Archfiend
    23693634, // Colossal Fighter
    97204936, // Gaia Knight, the Force of Earth
    31924889, // Arcanite Magician
    70780151, // Thought Ruler Archfiend
    60800381, // Junk Warrior
    69031175, // Blackwing Armor Master
    2009101, // Blackwing - Gale the Whirlwind
    57774843, // Judgment Dragon
    95503687, // Lumina, Lightsworn Summoner
    40044918, // Elemental HERO Stratos
    40854197, // Elemental HERO Absolute Zero
    48156348, // Gladiator Beast Gyzarus
    5556499, // Machina Fortress
    73125233, // Raiza the Storm Monarch
    4929256, // Mobius the Frost Monarch
    20932152, // Quickdraw Synchron
    3429238, // Drill Warrior
    26593852, // Ally of Justice Catastor
    2203790, // XX-Saber Hyunlei
    44330098, // Gorz the Emissary of Darkness
    70095154, // Cyber Dragon
    33420078, // Plaguespreader Zombie
    72714392, // Blackwing - Vayu the Emblem of Honor
    98777036, // Tragoedia
    27315304, // Mist Wurm
  ]};
  var format = location.pathname.split('/')[1];
  if (format !== 'goat' && format !== 'edison' && format !== 'buy') format = 'hub';
  var seen = {}, pool = [];
  (format === 'hub' || format === 'buy' ? ['edison', 'goat'] : [format]).forEach(function (f) {
    POOLS[f].forEach(function (id) { if (!seen[id]) { seen[id] = 1; pool.push('/' + f + '/img/' + id + '.webp'); } });
  });

  // The day's three. Days are replayed from the first one, so every browser gets the same answer: three monsters
  // that haven't shown in the last few days, in a combination that hasn't been used before.
  var FIRST = Date.UTC(2026, 10, 29) / 864e5;
  var REST = Math.min(5, Math.floor(pool.length / 3) - 2); // days a monster sits out after showing
  function trios(upTo) {
    var used = {}, recent = [], all = [];
    for (var d = FIRST; d <= Math.max(upTo, FIRST); d++) {
      var s = (d * 2654435761 + pool.length) >>> 0;
      var rnd = function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      var free = pool.filter(function (m) { return !recent.some(function (r) { return r.indexOf(m) >= 0; }); });
      var pick, key, tries = 0;
      do {
        var left = free.slice();
        pick = [0, 1, 2].map(function () { return left.splice(Math.floor(rnd() * left.length), 1)[0]; });
        key = pick.slice().sort().join();
      } while (used[key] && ++tries < 500);
      used[key] = 1;
      all.push(pick);
      recent.push(pick);
      if (recent.length > REST) recent.shift();
    }
    return all;
  }
  var now = new Date();
  var all = trios(Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5));
  var today = all[all.length - 1];
  if (typeof module !== 'undefined') { module.exports = { trios: trios, first: FIRST, size: pool.length, rest: REST }; return; }

  var glow = format === 'goat' ? '21,128,61' : '194,65,12';
  var fade = 'radial-gradient(circle closest-side,#000 28%,rgba(0,0,0,.75) 71%,transparent)';
  var css = '.lrm{position:absolute;top:80px;width:clamp(170px,44vw,640px);aspect-ratio:1;overflow:hidden;' +
    'transform:translateX(-50%);-webkit-mask-image:' + fade + ';mask-image:' + fade + '}' +
    '.lrm img{position:absolute;width:131.56%;max-width:none;height:auto;left:-15.94%;top:-35%}' +
    '.lrm0{left:17%}.lrm1{left:50%}.lrm2{left:83%}';
  css += format === 'hub'
    ? '.stage .lrm{top:40px;opacity:.22;mix-blend-mode:screen;filter:sepia(.35) saturate(1.15)}'
    : '.lrbg{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;background:' +
      'radial-gradient(900px 560px at 85% 8%,rgba(' + glow + ',.20),transparent 70%),' +
      'radial-gradient(800px 520px at 5% 85%,rgba(' + glow + ',.13),transparent 70%),var(--bg,#fbfaf7)}' +
      '.lrbg .lrm{opacity:.2;mix-blend-mode:multiply}@media print{.lrbg{display:none}}';
  // Phones and upright tablets (Zack, 2026-11-29: they fill the whole screen; two, since three looked awkward): one
  // large monster in the top half and one in the bottom half; tablets step them left, right.
  css += '@media (orientation:portrait),(max-width:760px){div>.lrm{width:min(112%,52vh);height:auto;left:50%}' +
    'div>.lrm.lrm0{top:7%}div>.lrm.lrm1{top:auto;bottom:0}div>.lrm.lrm2{display:none}}' +
    '@media (orientation:portrait) and (min-width:601px){div>.lrm.lrm0{left:38%}div>.lrm.lrm1{left:62%}}';
  // The hub's monsters start just under its header (Zack, 2026-12-02: "positioned under the nav bar so theyre not cut
  // off"): --hdr is the header's bottom, set below and kept current as the header changes height (news bar closed...).
  if (format === 'hub') css += '.stage>.lrm{top:var(--hdr,40px)}' +
    '@media (orientation:portrait),(max-width:760px){.stage>.lrm.lrm0{top:var(--hdr,40px)}.stage>.lrm.lrm1{top:auto}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  if (format === 'hub') {
    var hdr = function () { var h = document.querySelector('header'); if (h) document.documentElement.style.setProperty('--hdr', Math.round(h.getBoundingClientRect().bottom + scrollY) + 'px'); };
    hdr(); addEventListener('resize', hdr); addEventListener('load', hdr);
    var hEl = document.querySelector('header'); if (hEl && window.ResizeObserver) new ResizeObserver(hdr).observe(hEl);
  }
  var box = format === 'hub' ? document.querySelector('.stage') : null;
  if (!box) {
    if (format === 'hub') return; // only the hub's home page has a stage
    box = document.createElement('div');
    box.className = 'lrbg';
    box.setAttribute('aria-hidden', 'true');
    document.body.appendChild(box);
  }
  today.forEach(function (src, i) {
    var m = document.createElement('div'), img = new Image();
    m.className = 'lrm lrm' + i;
    img.alt = '';
    img.decoding = 'async';
    img.onerror = function () { m.remove(); };
    img.src = src;
    m.appendChild(img);
    box.insertBefore(m, box.firstChild);
  });
})();
