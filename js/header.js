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

  /* 6. the menu button: the word Menu in a round button with every page icon circling it */
  var burger = document.getElementById('burger');
  if (burger) {
    var ORBIT = ['home', 'services', 'launch', 'work', 'about', 'tips', 'contact'];
    var HUES = { home: 262, services: 198, launch: 24, work: 330, about: 152, tips: 46, contact: 214 };
    var om = '<span class="om" aria-hidden="true"><span class="om-track"></span><span class="om-ring">';
    var NAMES = { home: 'Home', services: 'Building', launch: 'Launch', work: 'Work', about: 'About', tips: 'Tips', contact: 'Contact' };
    ORBIT.forEach(function (k, i) {
      var link = document.querySelector('#mnav a.mt[data-nav="' + k + '"]');
      var nm = link && link.querySelector('b') ? link.querySelector('b').textContent : NAMES[k];
      om += '<span class="om-i" data-k="' + k + '" style="--a:' + (i * 360 / ORBIT.length).toFixed(2) + 'deg;--h:' + HUES[k] + '"><span>' +
        ICONS[k].replace('width="20" height="20"', 'width="14" height="14"') + '<em class="om-t">' + nm + '</em></span></span>';
    });
    om += '</span><span class="om-core"></span></span>';
    burger.insertAdjacentHTML('afterbegin', om);
    burger.classList.add('om-on');
    /* with a mouse: hover an icon to see the page name, click it to go there. Touch screens just open the menu. */
    if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      Array.prototype.forEach.call(burger.querySelectorAll('.om-i'), function (el) {
        var bub = el.firstChild;
        bub.addEventListener('mouseenter', function () {
          var r = bub.getBoundingClientRect(), c = burger.getBoundingClientRect();
          el.classList.toggle('below', r.top + r.height / 2 > c.top + c.height / 2);
        });
        bub.addEventListener('click', function (e) {
          var link = document.querySelector('#mnav a.mt[data-nav="' + el.getAttribute('data-k') + '"]');
          if (!link) return;
          e.stopPropagation(); e.preventDefault();
          location.href = link.getAttribute('href');
        });
      });
    }
  }
})();
