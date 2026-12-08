/* ==========================================================
   SCROLL & PLAY  -  the extra life on every page
   ----------------------------------------------------------
   1. Headlines whose words rise out of a mask as you scroll
   2. Section numbers ("03 / 11") and a side counter
   3. Project rows with a preview card that follows the cursor
   4. A launch button that sends a rocket up the screen
   5. The round "start a project" badge turns as you scroll

   Plain JavaScript, no libraries. Everything waits until it
   is on screen, and calms down for reduced motion.
   ========================================================== */
(function () {
  'use strict';
  var S = window.SITE || {};
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  /* =====================================================
     1. WORDS RISE OUT OF A MASK
     ===================================================== */
  function splitHeads() {
    var heads = $$('.h2, .cta-title').filter(function (h) { return !h.closest('.hx') && !h.dataset.split; });
    if (!heads.length) return;
    heads.forEach(function (h) {
      h.dataset.split = '1';
      var i = 0;
      (function walk(node) {
        [].slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (p) {
              if (!p) return;
              if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
              var o = document.createElement('span'), w = document.createElement('span');
              o.className = 'wm'; w.className = 'wi'; w.textContent = p;
              w.style.transitionDelay = (i++ * 60) + 'ms';
              o.appendChild(w); frag.appendChild(o);
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
        });
      })(h);
      h.classList.remove('reveal'); h.classList.add('sr');
    });
    if (reduce || !('IntersectionObserver' in window)) { heads.forEach(function (h) { h.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
    heads.forEach(function (h) { io.observe(h); });
  }

  /* =====================================================
     2. SECTION NUMBERS + SIDE COUNTER
     ===================================================== */
  function counters() {
    var secs = $$('main > section.sec').filter(function (s) { return !s.classList.contains('phead') && !s.classList.contains('hi') && !s.classList.contains('hx'); });
    var list = [];
    secs.forEach(function (s) {
      var eb = $('.eyebrow', s);
      if (eb) list.push({ el: s, name: eb.textContent.replace(/^\s*\d+\s*\/\s*\d+/, '').trim(), eb: eb });
    });
    var total = list.length;
    if (!total) return;
    list.forEach(function (it, i) {
      if (!$('.sec-n', it.eb)) it.eb.insertAdjacentHTML('afterbegin', '<b class="sec-n">' + pad(i + 1) + ' / ' + pad(total) + '</b>');
    });
    if (!fine || reduce || window.innerWidth < 1100) return;

    var box = document.createElement('div');
    box.className = 'sidecount'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<b id="scN">01</b><i></i><span id="scT">/ ' + pad(total) + '</span><em id="scL"></em>';
    document.body.appendChild(box);
    var n = $('#scN', box), l = $('#scL', box), cur = -1, ticking = false;
    function update() {
      ticking = false;
      var y = window.innerHeight * 0.45, idx = -1;
      for (var i = 0; i < list.length; i++) { var r = list[i].el.getBoundingClientRect(); if (r.top <= y && r.bottom > y) { idx = i; break; } }
      box.classList.toggle('on', idx > -1 && !list[idx].el.classList.contains('pin'));
      if (idx > -1 && idx !== cur) { cur = idx; n.textContent = pad(idx + 1); l.textContent = list[idx].name; }
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* =====================================================
     3. PROJECT ROWS WITH A FOLLOWING PREVIEW
     ===================================================== */
  function rows() {
    var list = $('#projRows'), peek = $('#projPeek');
    if (!list || !peek) return;
    var items = (S.projects || []).slice(0, 6);
    if (!items.length) return;
    var names = { web: 'Website', mobile: 'Mobile app', wordpress: 'WordPress', book: 'Book & author', growth: 'Marketing', design: 'Design' };
    list.innerHTML = items.map(function (p, i) {
      var tag = names[(p.filters || [])[0]] || 'Project';
      return '<li class="reveal" style="--d:' + (i * 0.06) + 's"><a class="prow" href="work.html" data-i="' + i + '" data-cursor="Open">' +
        '<span class="prow-n">' + pad(i + 1) + ' / ' + esc(tag) + '</span>' +
        '<span class="prow-t">' + esc(p.title) + '</span>' +
        '<span class="prow-c">' + esc((p.label || '').split('·')[0].trim()) + '</span>' +
        '<svg class="ic"><use href="#i-arrow-ur"/></svg></a></li>';
    }).join('');
    if (!fine || reduce) return;

    var x = 0, y = 0, tx = 0, ty = 0, raf = 0, on = false;
    function fill(i) {
      var p = items[i], c = p.colors || ['#7c5cff', '#22d3ee'];
      peek.style.background = 'linear-gradient(145deg,' + c[0] + ',' + c[1] + ')';
      peek.innerHTML = '<svg class="ic"><use href="#i-' + esc(p.icon || 'layout') + '"/></svg><b>' + esc(p.title) + '</b><span>' + esc((p.tags || []).slice(0, 3).join(' · ')) + '</span>';
    }
    function loop() {
      x += (tx - x) * 0.16; y += (ty - y) * 0.16;
      peek.style.transform = 'translate3d(' + (x + 26).toFixed(1) + 'px,' + (y - 70).toFixed(1) + 'px,0) rotate(' + ((tx - x) * 0.06).toFixed(2) + 'deg)';
      if (on || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) raf = requestAnimationFrame(loop); else raf = 0;
    }
    list.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(loop); });
    list.addEventListener('pointerover', function (e) {
      var a = e.target.closest('.prow'); if (!a) return;
      fill(+a.dataset.i);
      if (!on) { x = tx = e.clientX; y = ty = e.clientY; }
      on = true; peek.classList.add('show'); if (!raf) raf = requestAnimationFrame(loop);
    });
    list.addEventListener('pointerleave', function () { on = false; peek.classList.remove('show'); });
  }

  /* =====================================================
     4. THE LAUNCH BUTTON
     ===================================================== */
  var ROCKET = '<svg viewBox="0 0 64 120" width="64" height="120" aria-hidden="true"><defs><linearGradient id="rk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8ecff"/><stop offset="1" stop-color="#8fa3ff"/></linearGradient></defs>' +
    '<path d="M32 4C46 20 50 44 48 74H16C14 44 18 20 32 4Z" fill="url(#rk)"/><circle cx="32" cy="38" r="8" fill="#0d1030"/><circle cx="32" cy="38" r="5" fill="#22d3ee"/>' +
    '<path d="M16 58 4 84l12-4zM48 58l12 26-12-4z" fill="#7c5cff"/><path d="M22 74h20l-4 10H26z" fill="#4a5be0"/>' +
    '<path class="flame" d="M24 84c4 16 4 26 8 34 4-8 4-18 8-34z" fill="#ffc857"/><path class="flame" d="M28 84c2 10 3 16 4 22 1-6 2-12 4-22z" fill="#fff4cf"/></svg>';

  function launch() {
    var holder = $('.cta-in');
    if (!holder || $('#launchBtn')) return;
    var title = $('.cta-title', holder) || holder.firstElementChild;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'launchBtn'; b.className = 'launch-btn reveal';
    b.innerHTML = '<span class="lb-ico">▲</span><span>Press to launch</span>';
    var left = document.createElement('div'); left.className = 'cta-left';
    title.parentNode.insertBefore(left, title); left.appendChild(title); left.appendChild(b);

    var busy = false;
    b.addEventListener('click', function () {
      if (busy) return; busy = true;
      var r = b.getBoundingClientRect(), x = r.left + r.width / 2;
      var wrap = document.createElement('div');
      wrap.className = 'rocket'; wrap.innerHTML = ROCKET;
      wrap.style.left = x + 'px'; wrap.style.top = (r.top + r.height / 2) + 'px';
      if (reduce) wrap.style.animation = 'none';
      document.body.appendChild(wrap);
      if (!reduce) {
        for (var i = 0; i < 26; i++) {
          var s = document.createElement('span'); s.className = 'spark';
          s.textContent = i % 3 ? '★' : '✦';
          s.style.left = x + 'px'; s.style.top = (r.top + r.height / 2) + 'px';
          s.style.setProperty('--sx', ((Math.random() - 0.5) * 360).toFixed(0) + 'px');
          s.style.setProperty('--sy', (Math.random() * 280 + 40).toFixed(0) + 'px');
          s.style.animationDelay = (Math.random() * 0.5).toFixed(2) + 's';
          s.style.fontSize = (10 + Math.random() * 14).toFixed(0) + 'px';
          document.body.appendChild(s);
          s.addEventListener('animationend', function () { this.remove(); });
        }
        document.body.classList.add('shake'); setTimeout(function () { document.body.classList.remove('shake'); }, 700);
      }
      var t = $('#toast');
      if (t) { t.textContent = 'Liftoff! Now tell me what you want to launch.'; t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 3400); }
      setTimeout(function () { wrap.remove(); busy = false; }, reduce ? 800 : 2300);
    });
  }

  /* =====================================================
     5. THE BADGE THAT TURNS WITH THE PAGE
     ===================================================== */
  function badge() {
    var svg = $('.cta-orb > svg');
    if (!svg || reduce) return;
    var vis = false, ticking = false;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(svg);
    window.addEventListener('scroll', function () {
      if (!vis || ticking) return; ticking = true;
      requestAnimationFrame(function () { ticking = false; svg.style.transform = 'rotate(' + (window.scrollY * 0.22).toFixed(1) + 'deg)'; });
    }, { passive: true });
  }

  /* =====================================================
     6. SHARED HELPERS
     ===================================================== */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function sparks(x, y, n, spread, up) {
    if (reduce) return;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span'); s.className = 'spark';
      s.textContent = i % 3 ? '★' : '✦';
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--sx', ((Math.random() - 0.5) * spread).toFixed(0) + 'px');
      s.style.setProperty('--sy', ((up ? -1 : 1) * (Math.random() * 160 + 30)).toFixed(0) + 'px');
      s.style.fontSize = (10 + Math.random() * 12).toFixed(0) + 'px';
      s.style.animationDelay = (Math.random() * 0.25).toFixed(2) + 's';
      document.body.appendChild(s);
      s.addEventListener('animationend', function () { this.remove(); });
    }
  }
  /* a character that only runs while the page is moving */
  function runner(el) {
    var t = 0;
    el.classList.add('runner');
    return function (moving, dir) {
      if (dir) el.style.setProperty('--flip', dir > 0 ? 1 : -1);
      if (moving) { el.classList.add('go'); clearTimeout(t); t = setTimeout(function () { el.classList.remove('go'); }, 170); }
    };
  }

  /* =====================================================
     7. "WHY" SLIDES SIDEWAYS WHILE YOU SCROLL DOWN,
        AND MIKE RUNS ALONG THE BOTTOM
     ===================================================== */
  function pinWhy() {
    var sec = $('#why'), grid = $('#whyGrid');
    if (!sec || !grid || reduce || !fine || window.innerWidth < 1000 || window.innerHeight < 640) return;
    var wrap = $('.wrap', sec);
    sec.classList.add('pin');
    var stick = document.createElement('div'); stick.className = 'why-stick';
    while (sec.firstChild) stick.appendChild(sec.firstChild);
    sec.appendChild(stick);
    stick.appendChild(grid); grid.classList.add('why-track');
    $$('.why-card', grid).forEach(function (c) { c.classList.remove('reveal'); c.classList.add('in'); });
    var run = document.createElement('div'); run.className = 'why-run';
    run.innerHTML = '<div class="why-ground"><i></i></div><div class="why-mike" data-art="run"></div><span class="why-hint">Keep scrolling. He runs when you do.</span>';
    stick.appendChild(run);
    var mikeEl = $('.why-mike', run); ART.mount(mikeEl);
    var go = runner(mikeEl), bar = $('.why-ground i', run);
    var maxX = 0, lastY = window.scrollY, ticking = false;
    function measure() {
      var padl = wrap.getBoundingClientRect().left + parseFloat(getComputedStyle(wrap).paddingLeft || 0);
      grid.style.paddingLeft = padl + 'px';
      maxX = Math.max(0, grid.scrollWidth - window.innerWidth + 40);
      sec.style.height = (window.innerHeight + maxX) + 'px';
      mikeEl.style.setProperty('--gw', (window.innerWidth - 2 * padl - 60) + 'px');
      mikeEl.style.setProperty('--gl', padl + 'px');
    }
    function update() {
      ticking = false;
      var r = sec.getBoundingClientRect(), span = sec.offsetHeight - window.innerHeight;
      var p = clamp(-r.top / (span || 1), 0, 1);
      grid.style.transform = 'translate3d(' + (-p * maxX).toFixed(1) + 'px,0,0)';
      bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
      mikeEl.style.setProperty('--p', p.toFixed(4));
      var dy = window.scrollY - lastY; lastY = window.scrollY;
      var inside = r.top < window.innerHeight && r.bottom > 0 && p > 0 && p < 1;
      if (Math.abs(dy) > 0 && inside) go(true, dy);
    }
    measure(); update();
    window.addEventListener('resize', function () { measure(); update(); });
    window.addEventListener('load', function () { measure(); update(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); update(); });
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  }

  /* =====================================================
     8. A LITTLE MIKE WALKS ALONG THE PROCESS LINE
     ===================================================== */
  function walker() {
    var box = $('#steps');
    if (!box || reduce || window.innerWidth < 1101) return;
    var el = document.createElement('div'); el.className = 'step-run'; el.setAttribute('data-art', 'run');
    box.appendChild(el); ART.mount(el);
    var go = runner(el), lastY = window.scrollY, ticking = false;
    function update() {
      ticking = false;
      var vh = window.innerHeight, r = box.getBoundingClientRect();
      var p = clamp((vh * 0.85 - r.top) / (vh * 0.45), 0, 1);
      el.style.setProperty('--p', p.toFixed(4));
      var dy = window.scrollY - lastY; lastY = window.scrollY;
      if (Math.abs(dy) > 0 && p > 0 && p < 1) go(true, dy);
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* =====================================================
     9. HUGE OUTLINE WORDS DRIFT BEHIND SECTIONS
     ===================================================== */
  function bgwords() {
    var secs = $$('[data-bg]');
    if (!secs.length) return;
    var items = secs.map(function (s) {
      var d = document.createElement('div'); d.className = 'bgword'; d.setAttribute('aria-hidden', 'true'); d.textContent = s.getAttribute('data-bg');
      s.insertBefore(d, s.firstChild); return { s: s, d: d, vis: false };
    });
    if (reduce || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { items.forEach(function (it) { if (it.s === e.target) it.vis = e.isIntersecting; }); }); });
    items.forEach(function (it) { io.observe(it.s); });
    var ticking = false;
    function update() {
      ticking = false;
      var vh = window.innerHeight;
      items.forEach(function (it) {
        if (!it.vis) return;
        var r = it.s.getBoundingClientRect();
        var k = (r.top + r.height / 2 - vh / 2) / vh;
        it.d.style.transform = 'translate3d(' + (k * -22).toFixed(1) + '%,-50%,0)';
      });
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* =====================================================
     10. CARDS TILT TOWARDS THE MOUSE
     ===================================================== */
  function tilt() {
    if (!fine || reduce) return;
    $$('.half, .way, .why-card, .stat').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', (x * 100).toFixed(0) + '%'); el.style.setProperty('--my', (y * 100).toFixed(0) + '%');
        el.style.transform = 'perspective(900px) rotateY(' + ((x - 0.5) * 9).toFixed(2) + 'deg) rotateX(' + ((0.5 - y) * 9).toFixed(2) + 'deg) translateY(-6px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* =====================================================
     11. THE NUMBERS POP WHEN THEY LAND
     ===================================================== */
  function pops() {
    var box = $('#stats');
    if (!box || reduce || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return; io.disconnect();
      setTimeout(function () {
        $$('.stat', box).forEach(function (st, i) {
          var r = st.getBoundingClientRect();
          setTimeout(function () { sparks(r.left + r.width / 2, r.top + 20, 9, 220, true); st.classList.add('pop'); setTimeout(function () { st.classList.remove('pop'); }, 700); }, i * 180);
        });
      }, 1500);
    }, { threshold: 0.6 });
    io.observe(box);
  }

  function init() { splitHeads(); counters(); rows(); launch(); badge(); if (window.ART) { ART.init(); } pinWhy(); walker(); bgwords(); tilt(); pops(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
