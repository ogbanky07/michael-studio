/* ==========================================================
   ART  -  the animated character scenes
   ----------------------------------------------------------
   One original cartoon character ("Mike") drawn in SVG, used in
   a few different scenes: building, launching, running, waving
   and holding a sign. Put  <div data-art="build"></div>  anywhere
   and a scene is drawn there.

   Scenes: build, launch, run, wave, sign
   They only animate while on screen. Click one and Mike hops.
   ========================================================== */
(function () {
  'use strict';
  var SKIN = '#9b6445', SKIN2 = '#7f4b30', HAIR = '#16122a', TEE = '#1d1a46', TEE2 = '#2c2866', PANTS = '#303f74', SHOE = '#eef1ff', GOLD = '#ffc857';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var uid = 0;

  /* ---------- the character ---------- */
  function arm(s, e, h, cls) {
    return '<g class="arm ' + (cls || '') + '" style="transform-origin:' + s[0] + 'px ' + s[1] + 'px">' +
      '<path d="M' + s[0] + ' ' + s[1] + 'L' + e[0] + ' ' + e[1] + '" stroke="' + TEE2 + '" stroke-width="19" stroke-linecap="round" fill="none"/>' +
      '<g class="fo" style="transform-origin:' + e[0] + 'px ' + e[1] + 'px">' +
      '<path d="M' + e[0] + ' ' + e[1] + 'L' + h[0] + ' ' + h[1] + '" stroke="' + SKIN + '" stroke-width="13" stroke-linecap="round" fill="none"/>' +
      '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="8.5" fill="' + SKIN + '"/></g></g>';
  }
  function leg(x, cls) {
    return '<g class="leg ' + cls + '" style="transform-origin:' + x + 'px 190px">' +
      '<path d="M' + x + ' 190L' + x + ' 246" stroke="' + PANTS + '" stroke-width="23" stroke-linecap="round" fill="none"/>' +
      '<g class="sh" style="transform-origin:' + x + 'px 246px"><path d="M' + x + ' 246L' + x + ' 286" stroke="' + PANTS + '" stroke-width="21" stroke-linecap="round" fill="none"/>' +
      '<ellipse cx="' + (x + 4) + '" cy="294" rx="16" ry="8.5" fill="' + SHOE + '"/></g></g>';
  }
  function head() {
    return '<g class="head" style="transform-origin:100px 96px">' +
      '<circle cx="68" cy="66" r="7" fill="' + SKIN2 + '"/><circle cx="132" cy="66" r="7" fill="' + SKIN2 + '"/>' +
      '<circle cx="100" cy="62" r="32" fill="' + SKIN + '"/>' +
      '<g fill="' + HAIR + '"><circle cx="76" cy="40" r="11"/><circle cx="90" cy="32" r="12"/><circle cx="106" cy="31" r="12"/><circle cx="121" cy="38" r="11"/><circle cx="127" cy="50" r="8"/><circle cx="72" cy="52" r="8"/>' +
      '<path d="M70 50C74 36 90 38 100 40C112 38 126 38 130 50C122 44 112 46 100 46C88 46 78 44 70 50Z"/></g>' +
      '<g class="eyes" style="transform-origin:100px 64px"><ellipse cx="88" cy="64" rx="3.6" ry="4.4" fill="#120f22"/><ellipse cx="112" cy="64" rx="3.6" ry="4.4" fill="#120f22"/></g>' +
      '<path d="M81 55Q88 51 95 55M105 55Q112 51 119 55" stroke="#120f22" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M88 76Q100 90 112 76Z" fill="#fff" stroke="#120f22" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="80" cy="74" r="4" fill="#d9776b" opacity=".35"/><circle cx="120" cy="74" r="4" fill="#d9776b" opacity=".35"/></g>';
  }
  function body() {
    return '<path d="M64 108C64 98 76 94 100 94C124 94 136 98 136 108L140 190C122 198 78 198 60 190Z" fill="' + TEE + '"/>' +
      '<path d="M100 122l3.4 7 7.6 1.1-5.5 5.4 1.3 7.6-6.8-3.6-6.8 3.6 1.3-7.6-5.5-5.4 7.6-1.1z" fill="' + GOLD + '"/>' +
      '<rect x="93" y="84" width="14" height="16" rx="6" fill="' + SKIN2 + '"/>';
  }
  /* pose: desk | mega | run | wave | sign | stand */
  function mike(pose) {
    var legs = pose === 'desk' ? '' : leg(86, 'l') + leg(114, 'r');
    var arms = '', behind = '';
    if (pose === 'desk') arms = arm([70, 108], [46, 152], [94, 178], 'type l') + arm([130, 108], [154, 152], [106, 178], 'type r');
    if (pose === 'mega') arms = arm([70, 108], [42, 144], [68, 166], 'still') + arm([130, 108], [160, 96], [134, 76], 'tip');
    if (pose === 'run') arms = arm([70, 108], [48, 148], [56, 184], 'swing a') + arm([130, 108], [152, 148], [144, 184], 'swing b');
    if (pose === 'wave') arms = arm([70, 108], [52, 148], [56, 184], 'still') + arm([130, 108], [162, 84], [158, 46], 'wave');
    if (pose === 'phone') arms = arm([70, 108], [42, 144], [68, 166], 'still') + arm([130, 108], [158, 98], [128, 68], 'tip');
    if (pose === 'stand') arms = arm([70, 108], [52, 148], [56, 184], 'still') + arm([130, 108], [148, 148], [144, 184], 'still');
    if (pose === 'sign') {
      behind = '<g class="sign"><rect x="46" y="150" width="108" height="74" rx="8" fill="#fff"/><rect x="46" y="150" width="108" height="74" rx="8" fill="none" stroke="#7c5cff" stroke-width="3"/>' +
        '<text x="100" y="180" text-anchor="middle" font-size="14" font-weight="800" fill="#1b1840" font-family="Sora,Inter,sans-serif">Your review</text>' +
        '<text x="100" y="202" text-anchor="middle" font-size="12" font-weight="600" fill="#5a5f86" font-family="Inter,sans-serif">could be here</text></g>';
      arms = arm([70, 108], [42, 140], [58, 158], 'still') + arm([130, 108], [158, 140], [142, 158], 'still');
    }
    return '<g class="mk' + (pose === 'run' ? ' run' : '') + '">' + legs + body() + head() + behind + arms + '</g>';
  }

  /* ---------- small props ---------- */
  function win(x, y, w, delay, id) {
    return '<g class="float" style="animation-delay:' + delay + 's" transform="translate(' + x + ' ' + y + ')">' +
      '<rect width="' + w + '" height="58" rx="9" fill="rgba(124,92,255,.16)" stroke="rgba(160,180,255,.45)"/>' +
      '<circle cx="10" cy="10" r="3" fill="#ff6b8b"/><circle cx="20" cy="10" r="3" fill="#ffc857"/><circle cx="30" cy="10" r="3" fill="#4ade80"/>' +
      '<rect class="cl" x="10" y="24" width="' + (w - 30) + '" height="5" rx="2.5" fill="#22d3ee" style="animation-delay:' + (delay * 0.4) + 's"/>' +
      '<rect class="cl" x="18" y="34" width="' + (w - 46) + '" height="5" rx="2.5" fill="#a78bfa" style="animation-delay:' + (delay * 0.4 + 0.5) + 's"/>' +
      '<rect class="cl" x="10" y="44" width="' + (w - 38) + '" height="5" rx="2.5" fill="#7c5cff" style="animation-delay:' + (delay * 0.4 + 1) + 's"/></g>';
  }
  function plane(cls, x, y, d) {
    return '<g class="fl ' + cls + '" style="animation-delay:' + d + 's" transform="translate(' + x + ' ' + y + ')"><path d="M0 0L26 -9L18 12L12 5L0 0ZM12 5L26 -9" fill="#e8ecff" stroke="#8fa3ff" stroke-width="1.5" stroke-linejoin="round"/></g>';
  }
  function star(cls, x, y, d, s) {
    return '<g class="fl ' + cls + '" style="animation-delay:' + d + 's" transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M0 -9l2.6 5.6 6.1.8-4.5 4.3 1.1 6-5.3-2.9-5.3 2.9 1.1-6-4.5-4.3 6.1-.8z" fill="' + GOLD + '"/></g>';
  }

  /* ---------- scenes ---------- */
  var scenes = {
    build: function (id) {
      return '<svg viewBox="0 0 400 300" role="img" aria-label="Illustration: Michael at his laptop, building a website">' +
        '<defs><radialGradient id="b' + id + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7c5cff" stop-opacity=".45"/><stop offset="1" stop-color="#7c5cff" stop-opacity="0"/></radialGradient></defs>' +
        '<circle cx="200" cy="150" r="140" fill="url(#b' + id + ')"/>' +
        '<circle class="spin" cx="200" cy="150" r="118" fill="none" stroke="rgba(160,180,255,.35)" stroke-dasharray="3 9" stroke-linecap="round"/>' +
        win(14, 46, 92, 0) + win(298, 30, 92, 0.8) + win(300, 160, 84, 1.6) +
        '<g transform="translate(114 44) scale(.72)">' + mike('desk') + '</g>' +
        /* laptop back + desk */
        '<g><rect x="148" y="138" width="104" height="62" rx="7" fill="#e3e8ff"/><rect x="148" y="138" width="104" height="62" rx="7" fill="none" stroke="#9fb0ff" stroke-width="2"/>' +
        '<path class="gl" d="M200 152l4.8 9.9 10.8 1.6-7.8 7.6 1.8 10.8-9.6-5.1-9.6 5.1 1.8-10.8-7.8-7.6 10.8-1.6z" fill="' + GOLD + '"/></g>' +
        '<rect x="80" y="198" width="250" height="16" rx="6" fill="#2b3160"/><rect x="100" y="214" width="10" height="70" fill="#232852"/><rect x="300" y="214" width="10" height="70" fill="#232852"/>' +
        /* mug */
        '<g transform="translate(284 176)"><rect width="20" height="22" rx="4" fill="#ff8aa8"/><path d="M20 6h5a5 5 0 0 1 0 10h-5" fill="none" stroke="#ff8aa8" stroke-width="3"/>' +
        '<path class="steam" d="M6 -4q-4 -6 0 -12M13 -4q-4 -6 0 -12" stroke="rgba(255,255,255,.6)" stroke-width="2" fill="none" stroke-linecap="round"/></g>' +
        /* plant */
        '<g transform="translate(102 168)"><rect x="0" y="14" width="22" height="16" rx="4" fill="#f59e0b"/><path class="leaf" d="M11 14C4 6 4 -6 11 -12C18 -6 18 6 11 14Z" fill="#34d399"/><path class="leaf l2" d="M11 14C0 12 -6 4 -4 -4C6 -2 12 4 11 14Z" fill="#10b981"/></g>' +
        '</svg>';
    },
    sit: function (id) {
      return '<svg viewBox="86 30 238 230" role="img" aria-label="Illustration: Michael typing at his desk">' +
        '<g transform="translate(114 44) scale(.72)">' + mike('desk') + '</g>' +
        '<g><rect x="148" y="138" width="104" height="62" rx="7" fill="#e3e8ff"/><rect x="148" y="138" width="104" height="62" rx="7" fill="none" stroke="#9fb0ff" stroke-width="2"/>' +
        '<path class="gl" d="M200 152l4.8 9.9 10.8 1.6-7.8 7.6 1.8 10.8-9.6-5.1-9.6 5.1 1.8-10.8-7.8-7.6 10.8-1.6z" fill="' + GOLD + '"/></g>' +
        '<rect x="96" y="198" width="222" height="16" rx="6" fill="#2b3160"/><rect x="108" y="214" width="10" height="46" fill="#232852"/><rect x="296" y="214" width="10" height="46" fill="#232852"/>' +
        '<g transform="translate(274 176)"><rect width="20" height="22" rx="4" fill="#ff8aa8"/><path d="M20 6h5a5 5 0 0 1 0 10h-5" fill="none" stroke="#ff8aa8" stroke-width="3"/>' +
        '<path class="steam" d="M6 -4q-4 -6 0 -12M13 -4q-4 -6 0 -12" stroke="rgba(255,255,255,.6)" stroke-width="2" fill="none" stroke-linecap="round"/></g>' +
        '</svg>';
    },
    ring: function (id) {
      return '<svg viewBox="0 0 260 320" role="img" aria-label="Illustration: Michael holding a phone">' +
        '<ellipse cx="110" cy="308" rx="56" ry="7" fill="rgba(0,0,0,.3)"/><g transform="translate(10 0)">' + mike('phone') +
        '<g transform="rotate(-18 134 64)"><rect x="126" y="38" width="16" height="30" rx="4" fill="#e8ecff" stroke="#8fa3ff" stroke-width="2"/><rect x="129" y="42" width="10" height="18" rx="2" fill="#22d3ee"/></g></g>' +
        '</svg>';
    },
    think: function (id) {
      return '<svg viewBox="0 0 200 320" role="img" aria-label="Illustration: Michael standing and thinking"><ellipse cx="100" cy="308" rx="52" ry="7" fill="rgba(0,0,0,.3)"/>' + mike('stand') + '</svg>';
    },
    launch: function (id) {
      return '<svg viewBox="0 0 400 300" role="img" aria-label="Illustration: Michael with a megaphone, launching a book and a brand">' +
        '<defs><radialGradient id="l' + id + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#22d3ee" stop-opacity=".4"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="m' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd978"/><stop offset="1" stop-color="#ff9a4d"/></linearGradient></defs>' +
        '<circle cx="190" cy="150" r="140" fill="url(#l' + id + ')"/>' +
        '<ellipse cx="130" cy="266" rx="70" ry="9" fill="rgba(0,0,0,.28)"/>' +
        '<g transform="translate(58 64) scale(.66)">' + mike('mega') +
        '<polygon points="130,72 180,44 192,108 132,86" fill="url(#m' + id + ')"/><polygon points="180,44 192,108 200,104 188,38" fill="#ffb454"/></g>' +
        '<g class="waves" transform="translate(196 92)"><path class="wv w1" d="M0 -20Q16 0 0 20" /><path class="wv w2" d="M12 -34Q38 0 12 34"/><path class="wv w3" d="M24 -48Q60 0 24 48"/></g>' +
        plane('f1', 214, 86, 0) + plane('f2', 214, 100, 1.1) + plane('f3', 214, 78, 2.2) +
        star('f4', 220, 92, 0.5, 1.1) + star('f5', 216, 96, 1.6, .8) + star('f6', 220, 84, 2.7, 1) +
        /* book */
        '<g class="fl f7" style="animation-delay:.9s" transform="translate(214 92)"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#7c5cff"/><rect x="-13" y="-17" width="7" height="34" rx="2" fill="#5b3fe0"/><path d="M-1 -8h9M-1 -2h9" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></g>' +
        /* heart bubble */
        '<g class="fl f8" style="animation-delay:2s" transform="translate(214 92)"><rect x="-18" y="-14" width="36" height="28" rx="10" fill="#ff5d8f"/><path d="M0 7C-9 0 -9 -7 -4 -7C-1 -7 0 -4 0 -4C0 -4 1 -7 4 -7C9 -7 9 0 0 7Z" fill="#fff"/></g>' +
        '</svg>';
    },
    call: function (id) {
      return '<svg viewBox="0 0 400 300" role="img" aria-label="Illustration: Michael on a phone call, with a calendar">' +
        '<defs><radialGradient id="c' + id + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7c5cff" stop-opacity=".4"/><stop offset="1" stop-color="#7c5cff" stop-opacity="0"/></radialGradient></defs>' +
        '<circle cx="190" cy="150" r="140" fill="url(#c' + id + ')"/><ellipse cx="130" cy="268" rx="68" ry="9" fill="rgba(0,0,0,.28)"/>' +
        '<g transform="translate(60 66) scale(.66)">' + mike('phone') +
        '<g transform="rotate(-18 134 64)"><rect x="126" y="38" width="16" height="30" rx="4" fill="#e8ecff" stroke="#8fa3ff" stroke-width="2"/><rect x="129" y="42" width="10" height="18" rx="2" fill="#22d3ee"/></g></g>' +
        '<g class="waves" transform="translate(172 92)"><path class="wv w1" d="M0 -16Q12 0 0 16"/><path class="wv w2" d="M10 -28Q30 0 10 28"/></g>' +
        /* calendar */
        '<g class="float" transform="translate(236 52)"><rect width="116" height="104" rx="14" fill="#fff"/><path d="M0 14a14 14 0 0 1 14 -14h88a14 14 0 0 1 14 14v18h-116z" fill="#7c5cff"/>' +
        '<circle cx="30" cy="4" r="4" fill="#fff"/><circle cx="86" cy="4" r="4" fill="#fff"/>' +
        '<g fill="#cfd5f5"><circle cx="24" cy="50" r="5"/><circle cx="46" cy="50" r="5"/><circle cx="68" cy="50" r="5"/><circle cx="90" cy="50" r="5"/><circle cx="24" cy="70" r="5"/><circle cx="46" cy="70" r="5"/><circle cx="90" cy="70" r="5"/><circle cx="24" cy="90" r="5"/><circle cx="46" cy="90" r="5"/></g>' +
        '<circle class="gl" cx="68" cy="70" r="9" fill="' + GOLD + '"/><path d="M63 70l4 4 7-8" stroke="#1b1840" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>' +
        /* bell */
        '<g class="bell" transform="translate(318 196)"><path d="M0 -22C-14 -22 -18 -8 -18 6L-22 16H22L18 6C18 -8 14 -22 0 -22Z" fill="' + GOLD + '"/><circle cx="0" cy="22" r="5" fill="#ff9a4d"/></g>' +
        star('f4', 300, 120, 0.4, 1) + star('f5', 214, 40, 1.4, .8) +
        '</svg>';
    },
    fly: function (id) {
      return '<svg viewBox="0 0 260 340" role="img" aria-label="Illustration: Michael flying with a jetpack">' +
        '<g transform="translate(30 10) rotate(-10 100 170)">' +
        '<g class="jp"><rect x="50" y="108" width="20" height="62" rx="9" fill="#8fa3ff"/><rect x="130" y="108" width="20" height="62" rx="9" fill="#8fa3ff"/>' +
        '<path class="flame" d="M52 172c4 22 4 36 8 50 4-14 4-28 8-50z" fill="#ffc857"/><path class="flame f2" d="M132 172c4 22 4 36 8 50 4-14 4-28 8-50z" fill="#ffc857"/>' +
        '<path class="flame" d="M56 172c2 12 2 20 4 28 2-8 2-16 4-28z" fill="#fff4cf"/><path class="flame f2" d="M136 172c2 12 2 20 4 28 2-8 2-16 4-28z" fill="#fff4cf"/></g>' +
        mike('wave') + '</g></svg>';
    },
    run: function () {
      return '<svg viewBox="0 0 200 320" role="img" aria-label="Illustration: Michael running"><ellipse class="shadow" cx="100" cy="308" rx="52" ry="7" fill="rgba(0,0,0,.3)"/>' + mike('run') + '</svg>';
    },
    wave: function (id) {
      return '<svg viewBox="0 0 260 320" role="img" aria-label="Illustration: Michael waving hello">' +
        '<defs><radialGradient id="w' + id + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7c5cff" stop-opacity=".4"/><stop offset="1" stop-color="#7c5cff" stop-opacity="0"/></radialGradient></defs>' +
        '<circle cx="110" cy="170" r="130" fill="url(#w' + id + ')"/><ellipse cx="100" cy="308" rx="56" ry="7" fill="rgba(0,0,0,.3)"/>' +
        '<g transform="translate(10 0)">' + mike('wave') + '</g>' +
        '<g class="hi"><rect x="168" y="18" width="70" height="42" rx="14" fill="#fff"/><path d="M178 58l-8 14 20-10z" fill="#fff"/><text x="203" y="46" text-anchor="middle" font-size="22" font-weight="800" fill="#1b1840" font-family="Sora,Inter,sans-serif">Hi!</text></g>' +
        star('f4', 30, 60, 0, 1) + star('f5', 232, 150, 1, .8) +
        '</svg>';
    },
    ftmike: function (id) {
      return '<svg viewBox="0 0 200 320" role="img" aria-label="Illustration: Michael waving from the footer">' +
        '<ellipse cx="100" cy="308" rx="54" ry="7" fill="rgba(0,0,0,.4)"/>' + mike('wave') +
        star('f4', 24, 56, 0, .9) + star('f5', 176, 150, 1.1, .7) + '</svg>';
    },
    sign: function (id) {
      return '<svg viewBox="0 0 200 320" role="img" aria-label="Illustration: Michael holding a sign that says your review could be here"><ellipse cx="100" cy="308" rx="52" ry="7" fill="rgba(0,0,0,.3)"/>' + mike('sign') + '</svg>';
    }
  };

  /* ---------- sparks when you click a scene ---------- */
  function burst(x, y) {
    if (reduce) return;
    for (var i = 0; i < 14; i++) {
      var s = document.createElement('span'); s.className = 'spark';
      s.textContent = i % 3 ? '★' : '✦';
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--sx', ((Math.random() - 0.5) * 260).toFixed(0) + 'px');
      s.style.setProperty('--sy', (-Math.random() * 200 - 20).toFixed(0) + 'px');
      s.style.fontSize = (10 + Math.random() * 12).toFixed(0) + 'px';
      document.body.appendChild(s);
      s.addEventListener('animationend', function () { this.remove(); });
    }
  }

  function mount(el) {
    var name = el.getAttribute('data-art');
    if (!scenes[name] || el.dataset.drawn) return;
    el.dataset.drawn = '1';
    el.classList.add('art', 'art-' + name);
    el.innerHTML = scenes[name](++uid);
    el.addEventListener('click', function (e) {
      if (el.classList.contains('hop')) return;
      el.classList.add('hop'); setTimeout(function () { el.classList.remove('hop'); }, 700);
      burst(e.clientX, e.clientY);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { el.classList.toggle('on', en[0].isIntersecting); }, { rootMargin: '80px' }).observe(el);
    } else el.classList.add('on');
  }

  function init() { [].slice.call(document.querySelectorAll('[data-art]')).forEach(mount); }
  window.ART = { mount: mount, init: init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
