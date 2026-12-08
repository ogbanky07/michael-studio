/* Michael Studio - animated dock header.
   Swaps the plain icons for little animated ones, tracks scroll progress,
   shrinks the dock on scroll and adds a soft light that follows the pointer. */
(function () {
  'use strict';
  var nav = document.getElementById('nav');
  if (!nav) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var A = function (inner, cls) {
    return '<svg class="ai ' + cls + '" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  };
  var ICONS = {
    home: A('<path class="m1" d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path class="m2" d="M10 19.5v-5h4v5"/>', 'ai-home'),
    services: A('<path d="M4 7h16M4 12h16M4 17h16"/><circle class="m1" cx="8" cy="7" r="2.1" fill="var(--bg)"/><circle class="m2" cx="16" cy="12" r="2.1" fill="var(--bg)"/><circle class="m3" cx="10" cy="17" r="2.1" fill="var(--bg)"/>', 'ai-build'),
    launch: A('<g class="m1"><path d="M12 3c3.2 2.1 5 5.2 5 9l-2.2 3.4H9.2L7 12c0-3.8 1.8-6.9 5-9z"/><circle cx="12" cy="9.8" r="1.6"/><path d="M9 15.4 6.8 19l3.2-1.1M15 15.4l2.2 3.6-3.2-1.1"/></g><path class="m2" d="M12 18.4v3"/>', 'ai-launch'),
    work: A('<rect class="m1" x="4" y="4" width="7" height="7" rx="2"/><rect class="m2" x="13" y="4" width="7" height="7" rx="2"/><rect class="m3" x="4" y="13" width="7" height="7" rx="2"/><rect class="m4" x="13" y="13" width="7" height="7" rx="2"/>', 'ai-work'),
    about: A('<circle class="m1" cx="12" cy="8" r="3.6"/><path class="m2" d="M4.8 20c.6-3.6 3.6-5.6 7.2-5.6s6.6 2 7.2 5.6"/>', 'ai-about'),
    tips: A('<path class="m1" d="M12 4a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.2 1.1 2.1h5c0-.9.4-1.6 1.1-2.1A6 6 0 0 0 12 4z"/><path d="M9.8 20h4.4"/><path class="m2" d="M12 .9v1.3M4.2 4l.9.9M19.8 4l-.9.9"/>', 'ai-tips'),
    contact: A('<rect x="3" y="5.5" width="18" height="13" rx="3"/><path class="m1" d="M3.8 7.6 12 13.4l8.2-5.8"/><circle class="m2" cx="19.5" cy="5.5" r="2" fill="var(--a2)" stroke="none"/>', 'ai-mail')
  };
  var CAPS = { home: 'Start here', services: 'Websites', launch: 'Books & launches', work: 'Projects', about: 'Who I am', tips: 'Free advice', contact: 'Say hello' };

  /* 1. animated icons in the desktop pill and the mobile tiles */
  Array.prototype.forEach.call(document.querySelectorAll('#navPill a[data-nav]'), function (a) {
    var k = a.getAttribute('data-nav');
    var old = a.querySelector('svg.ic');
    if (!ICONS[k] || !old) return;
    var s = document.createElement('span');
    s.className = 'ai-wrap';
    s.innerHTML = ICONS[k];
    a.replaceChild(s, old);
  });
  Array.prototype.forEach.call(document.querySelectorAll('#mnav a[data-nav]'), function (a) {
    var k = a.getAttribute('data-nav');
    var t = a.querySelector('.mt-ic');
    if (t && ICONS[k]) t.innerHTML = ICONS[k].replace('width="20" height="20"', 'width="30" height="30"');
    var c = a.querySelector('.mt-cap');
    if (c && CAPS[k]) c.textContent = CAPS[k];
  });

  var pg = (document.body.dataset.page || (location.pathname.split('/').pop().replace('.html','') || 'index'));
  if (pg === 'index') pg = 'home';
  var cur = document.querySelector('#mnav a[data-nav="' + pg + '"]');
  if (cur) cur.classList.add('active');

  /* big menu: logo + light/dark switch at the top (shown on computers) */
  var mn = document.getElementById('mnav');
  if (mn && !mn.querySelector('.mn-top')) {
    var top = document.createElement('div');
    top.className = 'mn-top';
    var lg = nav.querySelector('.logo');
    if (lg) top.appendChild(lg.cloneNode(true));
    var tb = document.createElement('button');
    tb.type = 'button';
    tb.className = 'mn-theme';
    tb.setAttribute('aria-label', 'Switch light or dark mode');
    tb.innerHTML = '<svg class="ic ic-moon"><use href="#i-moon"/></svg><svg class="ic ic-sun"><use href="#i-sun"/></svg>Light / dark';
    tb.addEventListener('click', function () { var b = document.getElementById('themeBtn'); if (b) b.click(); });
    top.appendChild(tb);
    mn.appendChild(top);
  }

  /* 2. logo: progress ring */
  var mark = nav.querySelector('.logo-mark');
  if (mark && !mark.querySelector('.lm-ring')) {
    var ring = document.createElement('i');
    ring.className = 'lm-ring';
    ring.setAttribute('aria-hidden', 'true');
    mark.appendChild(ring);
  }

  /* 3. scroll: progress + compact dock */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      nav.style.setProperty('--sp', Math.min(1, y / max).toFixed(3));
      nav.classList.toggle('sm', y > 70);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* 4. soft light that follows the pointer inside the pill */
  var pill = document.getElementById('navPill');
  if (pill && !reduce) {
    pill.addEventListener('pointermove', function (e) {
      var r = pill.getBoundingClientRect();
      pill.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      pill.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    pill.addEventListener('pointerenter', function () { pill.classList.add('lit'); });
    pill.addEventListener('pointerleave', function () { pill.classList.remove('lit'); });
  }

  /* 5. indicator stretches while it travels (liquid feel) */
  var ind = document.getElementById('navInd');
  if (ind && !reduce) {
    var last = 0, to;
    var obs = new MutationObserver(function () {
      var m = /translateX\((-?[\d.]+)px\)/.exec(ind.style.transform || '');
      if (!m) return;
      var x = parseFloat(m[1]);
      if (Math.abs(x - last) > 4) {
        ind.classList.add('go');
        clearTimeout(to);
        to = setTimeout(function () { ind.classList.remove('go'); }, 420);
      }
      last = x;
    });
    obs.observe(ind, { attributes: true, attributeFilter: ['style'] });
  }

  /* 6. the menu button is a little house. Click it and the door swings open, then the menu comes in */
  var burger = document.getElementById('burger'), mn = document.getElementById('mnav');
  if (burger && mn) {
    var HOUSE = '<svg class="hs" viewBox="0 0 100 112" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<linearGradient id="hsRoof" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9b7bff"/><stop offset="1" stop-color="#22d3ee"/></linearGradient>' +
      '<linearGradient id="hsWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a43b8"/><stop offset="1" stop-color="#231d6e"/></linearGradient>' +
      '<linearGradient id="hsDoor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e29a4e"/><stop offset="1" stop-color="#a45a24"/></linearGradient>' +
      '<linearGradient id="hsIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffb454"/></linearGradient>' +
      '<linearGradient id="hsSp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="hsAu" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7c5cff" stop-opacity=".55"/><stop offset="1" stop-color="#7c5cff" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<circle class="hs-aura" cx="50" cy="62" r="50" fill="url(#hsAu)"/>' +
      '<ellipse cx="50" cy="106" rx="36" ry="4" fill="rgba(0,0,0,.38)"/>' +
      '<polygon class="hs-spill" points="41,100 59,100 80,112 20,112" fill="url(#hsSp)"/>' +
      '<g class="hs-chim"><rect x="68" y="17" width="9" height="26" fill="#3a2f78"/><rect x="66" y="14" width="13" height="5" rx="1.5" fill="#5a4bc8"/>' +
      '<circle class="hs-smk s1" cx="72.5" cy="10" r="3.2" fill="rgba(255,255,255,.7)"/><circle class="hs-smk s2" cx="72.5" cy="10" r="3.2" fill="rgba(255,255,255,.7)"/><circle class="hs-smk s3" cx="72.5" cy="10" r="3.2" fill="rgba(255,255,255,.7)"/></g>' +
      '<rect x="16" y="46" width="68" height="56" rx="3" fill="url(#hsWall)" stroke="rgba(255,255,255,.28)" stroke-width="1.2"/>' +
      '<polygon points="5,52 50,12 95,52" fill="url(#hsRoof)"/>' +
      '<path d="M23 42H77M33 32H67" stroke="rgba(255,255,255,.2)" stroke-width="1.6" stroke-linecap="round"/>' +
      '<polyline points="5,52 50,12 95,52" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="3" y="50" width="94" height="5" rx="2.5" fill="#3f33b5"/>' +
      '<circle class="hs-win" cx="50" cy="34" r="5.2" fill="#ffe9a0"/>' +
      '<g class="hs-win"><rect x="22" y="62" width="15" height="15" rx="2" fill="#ffe9a0"/><path d="M29.5 62v15M22 69.5h15" stroke="#231d6e" stroke-width="1.4"/>' +
      '<rect x="63" y="62" width="15" height="15" rx="2" fill="#ffe9a0"/><path d="M70.5 62v15M63 69.5h15" stroke="#231d6e" stroke-width="1.4"/></g>' +
      '<rect x="40" y="64" width="20" height="38" rx="2.5" fill="#120d3d"/>' +
      '<rect class="hs-in" x="41.5" y="65.5" width="17" height="36.5" fill="url(#hsIn)"/>' +
      '<g class="hs-door"><rect x="41.5" y="65.5" width="17" height="36.5" fill="url(#hsDoor)"/><rect x="44" y="69" width="12" height="12" rx="1.5" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.2"/><rect x="44" y="85" width="12" height="13" rx="1.5" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.2"/><circle cx="55" cy="84" r="1.7" fill="#ffd978"/></g>' +
      '<rect x="37" y="101" width="26" height="3.5" rx="1.7" fill="#8fa3ff"/>' +
      '</svg>';
    burger.insertAdjacentHTML('afterbegin', HOUSE);
    burger.classList.add('hs-on');
    var wait = false;
    burger.addEventListener('click', function (e) {
      if (burger._go) { burger._go = false; return; }
      if (mn.classList.contains('open')) return;
      e.stopImmediatePropagation(); e.preventDefault();
      if (wait) return;
      wait = true;
      burger.classList.add('door-open');
      setTimeout(function () { wait = false; burger._go = true; burger.click(); }, reduce ? 0 : 620);
    }, true);
    new MutationObserver(function () {
      if (burger.getAttribute('aria-expanded') !== 'true') setTimeout(function () { if (!mn.classList.contains('open')) burger.classList.remove('door-open'); }, 350);
    }).observe(burger, { attributes: true, attributeFilter: ['aria-expanded'] });
  }
})();
