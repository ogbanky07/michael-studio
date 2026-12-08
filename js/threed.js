/* ==========================================================
   THREE D
   ----------------------------------------------------------
   1. FLY-THROUGH  : the home page scrolls you through a tunnel
                     of service cards, with Mike on a jetpack.
   2. RING         : a spinning 3D ring you can drag.
                     Used for the review wall and the work page.

   No libraries. This is CSS 3D moved with transform and opacity
   only, so it stays light. Everything waits until it is on screen
   and falls back to a normal layout for reduced motion.
   ========================================================== */
(function () {
  'use strict';
  var S = window.SITE || {};
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ic(n) { return '<svg class="ic"><use href="#i-' + esc(n) + '"/></svg>'; }

  /* =====================================================
     1. FLY-THROUGH
     ===================================================== */
  function fly() {
    var sec = $('#fly'); if (!sec) return;
    var items = (S.services || []).slice(0, 12), n = items.length;
    if (!n) return;
    var tags = function (p) { return (p.tags || []).slice(0, 3).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join(''); };
    var card = function (p, i) {
      return '<article class="fly-card"><span class="fly-n">' + pad(i + 1) + '</span><span class="why-ico">' + ic(p.icon || 'star') + '</span><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p><div class="fly-tags">' + tags(p) + '</div></article>';
    };
    /* the plain version (phones in reduced motion, short screens) */
    $('#flyFallback').innerHTML = '<div class="why-grid">' + items.map(function (p, i) { return '<div class="why-card reveal" style="--d:' + (i * 0.05) + 's"><span class="why-ico">' + ic(p.icon || 'star') + '</span><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p></div>'; }).join('') + '</div>';
    if (reduce || window.innerHeight < 560) { sec.classList.add('flat'); return; }

    sec.classList.add('pin3d', 'pin');
    var world = $('#flyWorld'), stage = $('#flyStage'), intro = $('#flyIntro'), end = $('#flyEnd');
    var mikeEl = $('#flyMike'), hudN = $('#flyN'), hudT = $('#flyT'), bar = $('#flyBar');
    world.innerHTML = items.map(card).join('');
    var cards = $$('.fly-card', world);
    var stars = [];
    for (var i = 0; i < 44; i++) {
      var s = document.createElement('i'); s.className = 'fly-star';
      world.appendChild(s);
      stars.push({ el: s, x: (Math.random() * 2 - 1) * 1.3, y: (Math.random() * 2 - 1) * 0.9, z: Math.random() * 3600 });
    }
    var D = 520, START = 2600, SPEED = 2.4;
    var camMax = (n - 1) * D + START + 700;
    var vw = window.innerWidth, vh = window.innerHeight, scrollLen = 0, vis = false, raf = 0;
    var lastY = window.scrollY, bank = 0, bankT = 0;
    function measure() {
      vw = window.innerWidth; vh = window.innerHeight;
      scrollLen = camMax / SPEED;
      sec.style.height = (vh + scrollLen) + 'px';
    }
    function update() {
      raf = 0;
      var r = sec.getBoundingClientRect();
      var p = clamp(-r.top / (scrollLen || 1), 0, 1), c = p * camMax;
      var narrow = vw < 760, side = narrow ? 0.12 : 0.27;
      cards.forEach(function (el, i) {
        var rz = c - i * D - START;
        if (rz < -3100 || rz > 700) { el.style.opacity = 0; el.style.visibility = 'hidden'; return; }
        var sd = i % 2 ? 1 : -1;
        var x = sd * vw * side, y = Math.sin(i * 1.9) * vh * 0.1;
        var a = rz < -1600 ? clamp((rz + 3100) / 1500, 0, 1) : (rz > 150 ? clamp(1 - (rz - 150) / 450, 0, 1) : 1);
        el.style.visibility = 'visible';
        el.style.opacity = a.toFixed(3);
        el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + rz.toFixed(1) + 'px) rotateY(' + (-sd * 16) + 'deg) rotateZ(' + (sd * 2) + 'deg)';
      });
      stars.forEach(function (st) {
        var rz = ((st.z + c * 1.25) % 3600) - 3300;
        var a = rz < -2600 ? clamp((rz + 3300) / 700, 0, 1) : (rz > 300 ? clamp(1 - (rz - 300) / 400, 0, 1) : 1);
        st.el.style.opacity = (a * 0.9).toFixed(2);
        st.el.style.transform = 'translate3d(' + (st.x * vw).toFixed(0) + 'px,' + (st.y * vh).toFixed(0) + 'px,' + rz.toFixed(0) + 'px)';
      });
      intro.style.opacity = clamp(1 - p * 14, 0, 1).toFixed(2);
      intro.style.transform = 'translate3d(0,' + (-p * 400).toFixed(0) + 'px,0) scale(' + (1 + p * 3).toFixed(2) + ')';
      var ep = clamp((p - 0.9) / 0.1, 0, 1);
      end.style.opacity = ep.toFixed(2); end.style.transform = 'scale(' + (0.7 + ep * 0.3).toFixed(3) + ')'; end.style.pointerEvents = ep > 0.5 ? 'auto' : 'none';
      var idx = clamp(Math.round((c - START) / D), 0, n - 1);
      hudN.textContent = pad(idx + 1) + ' / ' + pad(n); hudT.textContent = items[idx].title;
      bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
      var dy = window.scrollY - lastY; lastY = window.scrollY;
      bankT = clamp(dy * 0.9, -16, 16);
    }
    /* Mike leans into turns, smoothly */
    function bankLoop() {
      if (!vis) return;
      bank += (bankT - bank) * 0.12; bankT *= 0.9;
      mikeEl.style.setProperty('--bank', bank.toFixed(2) + 'deg');
      requestAnimationFrame(bankLoop);
    }
    measure(); update();
    window.addEventListener('resize', function () { measure(); update(); });
    window.addEventListener('load', function () { measure(); update(); });
    window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        var was = vis; vis = en[0].isIntersecting;
        stage.classList.toggle('on', vis);
        if (vis && !was) bankLoop();
      }, { rootMargin: '100px' }).observe(sec);
    }
    if (window.ART) ART.mount(mikeEl);
  }

  /* =====================================================
     2. THE 3D RING
     ===================================================== */
  function ring(host, cards, o) {
    o = o || {};
    var n = cards.length; if (n < 3) return;
    var step = 360 / n, W = 260, R = 400;
    host.classList.add('ring3d');
    host.innerHTML = '<div class="ring-scene"><div class="ring-world"><div class="ring-spin">' +
      cards.map(function (c, i) { return '<div class="ring-card" data-i="' + i + '" style="--i:' + i + '">' + c + '</div>'; }).join('') +
      '</div>' + '</div></div>' + (o.center ? '<div class="ring-corner ring-corner-' + (o.side || 'r') + '" data-art="' + o.center + '"></div>' : '') +
      '<p class="ring-hint"><span class="hint-d">Drag to spin it</span><span class="hint-m">Swipe to spin it</span></p>';
    var scene = $('.ring-scene', host), spin = $('.ring-spin', host), els = $$('.ring-card', host);
    function layout() {
      var narrow = window.innerWidth < 700;
      W = narrow ? 200 : (o.w || 260);
      R = Math.round(W / 2 / Math.tan(Math.PI / n)) + (narrow ? 30 : 60);
      scene.style.setProperty('--w', W + 'px'); scene.style.setProperty('--r', R + 'px'); scene.style.setProperty('--step', step + 'deg');
      scene.style.height = (narrow ? 400 : (o.h || 470)) + 'px';
    }
    layout(); window.addEventListener('resize', layout);
    var ry = 0, vel = 0, drag = false, lastX = 0, moved = 0, vis = false, raf = 0, hover = false;
    function frame() {
      raf = 0; if (!vis) return;
      if (!drag) {
        vel *= 0.94; ry += vel;
        if (!reduce && !hover && Math.abs(vel) < 0.05) ry += (o.auto === undefined ? 0.14 : o.auto);
      }
      spin.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg)';
      els.forEach(function (el, i) {
        var a = (((i * step + ry) % 360) + 360) % 360, cs = Math.cos(a * Math.PI / 180);
        el.style.opacity = (0.16 + 0.84 * clamp((cs + 0.25) / 1.25, 0, 1)).toFixed(2);
        el.classList.toggle('front', cs > 0.7);
      });
      raf = requestAnimationFrame(frame);
    }
    function wake() { if (!raf) raf = requestAnimationFrame(frame); }
    scene.addEventListener('pointerdown', function (e) { drag = true; moved = 0; lastX = e.clientX; vel = 0; try { scene.setPointerCapture(e.pointerId); } catch (x) {} scene.classList.add('grab'); wake(); });
    scene.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
      ry += dx * 0.32; vel = dx * 0.32;
    });
    function up(e) {
      if (!drag) return; drag = false; scene.classList.remove('grab');
      if (moved < 6 && o.onClick) { var t = document.elementFromPoint(e.clientX, e.clientY), c = t && t.closest && t.closest('.ring-card'); if (c) o.onClick(+c.dataset.i); }
    }
    scene.addEventListener('pointerup', up); scene.addEventListener('pointercancel', up);
    scene.addEventListener('pointerenter', function () { hover = true; });
    scene.addEventListener('pointerleave', function () { hover = false; });
    scene.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') vel += 3; if (e.key === 'ArrowRight') vel -= 3; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { vis = en[0].isIntersecting; if (vis) wake(); }, { rootMargin: '100px' }).observe(host);
    } else { vis = true; wake(); }
    if (window.ART) ART.init();
  }

  /* the review wall on the home page */
  function wall() {
    var box = $('#wall'); if (!box) return;
    var list = S.reviews || [], cards;
    if (list.length) {
      cards = list.map(function (r) {
        var st = ''; for (var i = 0; i < (r.stars || 5); i++) st += ic('star');
        return '<div class="rw"><div class="rw-stars">' + st + '</div><p>' + esc(r.text) + '</p><div class="rw-who"><b>' + esc(r.name) + '</b><span>' + esc(r.service || r.role || '') + '</span></div></div>';
      });
      ring(box, cards, { center: 'wave', side: 'l', w: 300, h: 480 });
    } else {
      var names = (S.services || []).slice(0, 8).map(function (s) { return s.title; });
      cards = names.map(function (t) {
        return '<div class="rw rw-empty"><span class="rw-q">&ldquo;</span><small>' + esc(t) + '</small><p>A real review from a real client goes here.</p><div class="rw-who"><b>Your name</b><span>Could be here</span></div></div>';
      });
      ring(box, cards, { center: 'sign', side: 'l', w: 280, h: 500 });
    }
  }

  /* the project ring on the work page */
  function workRing() {
    var box = $('#workRing'); if (!box) return;
    var ps = S.projects || []; if (ps.length < 3) return;
    var cards = ps.map(function (p, i) {
      var c = p.colors || ['#7c5cff', '#22d3ee'];
      return '<div class="pr" style="background:linear-gradient(150deg,' + c[0] + ',' + c[1] + ')"><span class="pr-n">' + pad(i + 1) + '</span>' + ic(p.icon || 'layout') + '<small>' + esc(p.label || '') + '</small><b>' + esc(p.title) + '</b><span class="pr-t">' + (p.tags || []).slice(0, 3).map(esc).join(' · ') + '</span></div>';
    });
    ring(box, cards, {
      center: 'wave', side: 'r', w: 250, h: 470,
      onClick: function (i) {
        var t = ps[i].title, btn = $$('.proj').filter(function (b) { var h = $('h3', b); return h && h.textContent === t; })[0];
        if (btn) btn.click();
      }
    });
  }

  window.THREED = { ring: ring };
  function init() { fly(); wall(); workRing(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
