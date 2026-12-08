/* ==========================================================
   INSPIRE - three small playful things
   ----------------------------------------------------------
   1. Tool chips you can grab and throw   (Services page)
   2. A tiny car you can drive            (Contact page)
   3. "Book a call" button                (Contact page)

   Plain JavaScript, no libraries. Each part only runs on the
   page that has it, and only while it is on screen, so the
   site stays light. Everything switches to a calm version
   when the visitor has asked for reduced motion.
   ========================================================== */
(function () {
  'use strict';
  var S = window.SITE || {};
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  function onScreen(el, cb) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver(function (e) { cb(e[0].isIntersecting); }, { threshold: 0.15 }).observe(el);
  }

  /* =====================================================
     1. THROWABLE TOOL CHIPS
     ===================================================== */
  function chips() {
    var box = $('#dragBox');
    if (!box) return;
    var names = [];
    (S.stack || []).forEach(function (g) { (g.items || []).slice(0, 4).forEach(function (t) { names.push(t); }); });
    if (!names.length) return;

    var items = names.map(function (n, i) {
      var el = document.createElement('button');
      el.type = 'button';
      el.className = 'dchip c' + (i % 4);
      el.textContent = n;
      el.setAttribute('aria-label', n + ' (drag me)');
      box.appendChild(el);
      return { el: el, x: 0, y: 0, vx: 0, vy: 0, w: 0, h: 0, drag: false };
    });

    var W = 0, H = 0, started = false, running = false, raf = 0, grab = null;
    var GRAV = 0.55, BOUNCE = 0.35, FRIC = 0.985;

    function measure() {
      W = box.clientWidth; H = box.clientHeight;
      items.forEach(function (c) { c.w = c.el.offsetWidth; c.h = c.el.offsetHeight; });
    }

    function place() {
      items.forEach(function (c) { c.el.style.transform = 'translate3d(' + c.x.toFixed(1) + 'px,' + c.y.toFixed(1) + 'px,0)'; });
    }

    function layoutStill() {
      /* calm version: neat rows at the bottom, still draggable */
      var x = 12, y = 14, rowH = 0;
      items.forEach(function (c) {
        if (x + c.w > W - 12) { x = 12; y += rowH + 10; rowH = 0; }
        c.x = x; c.y = y; x += c.w + 10; rowH = Math.max(rowH, c.h);
      });
      place();
    }

    function drop() {
      items.forEach(function (c, i) {
        c.x = 12 + Math.random() * Math.max(10, W - c.w - 24);
        c.y = -c.h - Math.random() * 360;
        c.vx = (Math.random() - 0.5) * 3; c.vy = 0; c.drag = false;
      });
      place(); wake();
    }

    function step() {
      var moving = false, i, j, a, b;
      for (i = 0; i < items.length; i++) {
        a = items[i];
        if (a.drag) { moving = true; continue; }
        a.vy += GRAV; a.vx *= FRIC; a.x += a.vx; a.y += a.vy;
        if (a.x < 0) { a.x = 0; a.vx = -a.vx * BOUNCE; }
        if (a.x > W - a.w) { a.x = W - a.w; a.vx = -a.vx * BOUNCE; }
        if (a.y > H - a.h) { a.y = H - a.h; a.vy = -a.vy * BOUNCE; a.vx *= 0.9; if (Math.abs(a.vy) < 1.2) a.vy = 0; }
      }
      /* chips push each other apart, so they stack like real objects */
      for (i = 0; i < items.length; i++) {
        for (j = i + 1; j < items.length; j++) {
          a = items[i]; b = items[j];
          var ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
          var oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
          if (ox > 0 && oy > 0) {
            if (oy < ox) {
              var up = a.y < b.y ? -1 : 1, mv = oy / 2;
              if (!a.drag) a.y += up * mv; if (!b.drag) b.y -= up * mv;
              if (!a.drag) a.vy *= 0.5; if (!b.drag) b.vy *= 0.5;
            } else {
              var lf = a.x < b.x ? -1 : 1, mx = ox / 2;
              if (!a.drag) a.x += lf * mx; if (!b.drag) b.x -= lf * mx;
            }
          }
        }
      }
      for (i = 0; i < items.length; i++) {
        a = items[i];
        if (!a.drag) { if (a.y > H - a.h) { a.y = H - a.h; if (a.vy > 0) a.vy = 0; } if (a.x < 0) a.x = 0; if (a.x > W - a.w) a.x = W - a.w; }
        if (a.drag || Math.abs(a.vx) > 0.08 || Math.abs(a.vy) > 0.2 || a.y < H - a.h - 1) moving = true;
      }
      place();
      if (moving) raf = requestAnimationFrame(step); else { running = false; }
    }

    function wake() { if (reduce || running) return; running = true; raf = requestAnimationFrame(step); }

    /* grab and throw */
    box.addEventListener('pointerdown', function (e) {
      var el = e.target.closest('.dchip'); if (!el) return;
      var c = items.filter(function (k) { return k.el === el; })[0]; if (!c) return;
      var r = box.getBoundingClientRect();
      grab = { c: c, dx: e.clientX - r.left - c.x, dy: e.clientY - r.top - c.y, lx: e.clientX, ly: e.clientY, t: performance.now() };
      c.drag = true; c.vx = c.vy = 0; el.classList.add('held');
      try { el.setPointerCapture(e.pointerId); } catch (x) {}
      wake(); e.preventDefault();
    });
    box.addEventListener('pointermove', function (e) {
      if (!grab) return;
      var r = box.getBoundingClientRect(), c = grab.c, now = performance.now(), dt = Math.max(8, now - grab.t);
      c.x = Math.min(Math.max(0, e.clientX - r.left - grab.dx), W - c.w);
      c.y = Math.min(Math.max(0, e.clientY - r.top - grab.dy), H - c.h);
      c.vx = (e.clientX - grab.lx) / dt * 16; c.vy = (e.clientY - grab.ly) / dt * 16;
      grab.lx = e.clientX; grab.ly = e.clientY; grab.t = now;
      if (reduce) place();
    });
    function release() {
      if (!grab) return;
      var c = grab.c; c.drag = false; c.el.classList.remove('held');
      c.vx = Math.max(-28, Math.min(28, c.vx)); c.vy = Math.max(-28, Math.min(28, c.vy));
      grab = null; wake();
    }
    box.addEventListener('pointerup', release);
    box.addEventListener('pointercancel', release);

    var again = $('#dragAgain');
    if (again) again.addEventListener('click', function () { measure(); if (reduce) layoutStill(); else drop(); });

    measure();
    window.addEventListener('resize', function () { measure(); if (reduce) layoutStill(); else wake(); });
    onScreen(box, function (v) {
      if (v && !started) { started = true; measure(); if (reduce) layoutStill(); else drop(); }
    });
  }

  /* =====================================================
     2. THE LITTLE CAR
     ===================================================== */
  function car() {
    var wrap = $('#driveBox');
    if (!wrap) return;
    var cv = $('#driveCanvas'), over = $('#driveOver'), goBtn = $('#driveGo'), msg = $('#driveMsg'), hud = $('#driveHud');
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, dpr = 1, raf = 0, live = false, visible = false;
    var keys = {}, pointer = null, col = {};
    var TOTAL = 8;
    var best = 0; try { best = parseFloat(localStorage.getItem('ms-car-best')) || 0; } catch (e) {}
    var s = { x: 0, y: 0, a: -Math.PI / 2, v: 0, stars: [], got: 0, t0: 0, t: 0, trail: [] };

    function colors() {
      var cs = getComputedStyle(document.documentElement);
      col.a1 = cs.getPropertyValue('--a1').trim() || '#7c5cff';
      col.a2 = cs.getPropertyValue('--a2').trim() || '#22d3ee';
      col.a3 = cs.getPropertyValue('--a3').trim() || '#ffc857';
      col.bg = cs.getPropertyValue('--bg2').trim() || '#0d0d15';
      col.txt = cs.getPropertyValue('--text').trim() || '#fff';
    }
    new MutationObserver(colors).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    colors();

    function size() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = wrap.clientWidth; H = Math.round(Math.min(380, Math.max(260, W * 0.5)));
      cv.style.height = H + 'px'; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function spawn() {
      var m = 34;
      return { x: m + Math.random() * (W - 2 * m), y: m + Math.random() * (H - 2 * m), r: 12 };
    }

    function reset() {
      s.x = W / 2; s.y = H / 2; s.a = -Math.PI / 2; s.v = 0; s.got = 0; s.trail = [];
      s.stars = []; for (var i = 0; i < TOTAL; i++) s.stars.push(spawn());
      s.t0 = performance.now(); s.t = 0;
    }

    function bgGrid() {
      ctx.fillStyle = col.bg; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = col.a1; ctx.globalAlpha = 0.5; ctx.lineWidth = 1.2;
      for (var x = 20; x < W; x += 40) for (var y = 20; y < H; y += 40) {
        ctx.beginPath(); ctx.moveTo(x - 3, y - 3); ctx.lineTo(x + 3, y + 3); ctx.moveTo(x + 3, y - 3); ctx.lineTo(x - 3, y + 3); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function star(x, y, R, rot) {
      ctx.beginPath();
      for (var i = 0; i < 10; i++) {
        var r = i % 2 ? R * 0.42 : R, an = rot - Math.PI / 2 + i * Math.PI / 5;
        ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r);
      }
      ctx.closePath(); ctx.fill();
    }

    function draw() {
      bgGrid();
      /* tyre trail */
      ctx.lineWidth = 3; ctx.lineCap = 'round';
      for (var i = 1; i < s.trail.length; i++) {
        ctx.strokeStyle = col.a2; ctx.globalAlpha = i / s.trail.length * 0.35;
        ctx.beginPath(); ctx.moveTo(s.trail[i - 1][0], s.trail[i - 1][1]); ctx.lineTo(s.trail[i][0], s.trail[i][1]); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      /* stars */
      ctx.fillStyle = col.a3;
      var pulse = performance.now() / 400;
      s.stars.forEach(function (st) { star(st.x, st.y, st.r + Math.sin(pulse + st.x) * 1.5, pulse * 0.3); });
      /* car */
      ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.a);
      ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(-15, -8, 34, 20);
      ctx.fillStyle = col.a2;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-16, -10, 34, 20, 6) : ctx.rect(-16, -10, 34, 20); ctx.fill();
      ctx.fillStyle = col.a1; ctx.fillRect(-4, -8, 12, 16);
      ctx.fillStyle = '#fff'; ctx.fillRect(13, -8, 4, 5); ctx.fillRect(13, 3, 4, 5);
      ctx.restore();
    }

    function finish() {
      live = false;
      var t = s.t / 1000, nb = !best || t < best;
      if (nb) { best = t; try { localStorage.setItem('ms-car-best', String(t)); } catch (e) {} }
      msg.innerHTML = '<b>All ' + TOTAL + ' stars in ' + t.toFixed(1) + 's.</b>' + (nb ? ' New best.' : ' Best: ' + best.toFixed(1) + 's.') + '<br>Now tell Michael about your project.';
      goBtn.textContent = 'Drive again';
      over.hidden = false;
    }

    function tick() {
      if (!live) return;
      var dt = 1;
      var turn = 0, gas = 0;
      if (keys.left) turn -= 1; if (keys.right) turn += 1;
      if (keys.up) gas += 1; if (keys.down) gas -= 1;
      if (pointer) {
        var want = Math.atan2(pointer.y - s.y, pointer.x - s.x), d = want - s.a;
        while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        turn = Math.max(-1, Math.min(1, d * 2.2));
        gas = Math.hypot(pointer.x - s.x, pointer.y - s.y) > 24 ? 1 : 0;
      }
      s.a += turn * 0.058 * Math.min(1, Math.abs(s.v) / 1.2 + 0.25) * (s.v < -0.1 ? -1 : 1);
      s.v += gas * 0.16 * dt; s.v *= 0.985;
      s.v = Math.max(-2.2, Math.min(5.2, s.v));
      s.x += Math.cos(s.a) * s.v; s.y += Math.sin(s.a) * s.v;
      if (s.x < 8) { s.x = 8; s.v *= -0.4; } if (s.x > W - 8) { s.x = W - 8; s.v *= -0.4; }
      if (s.y < 8) { s.y = 8; s.v *= -0.4; } if (s.y > H - 8) { s.y = H - 8; s.v *= -0.4; }
      if (Math.abs(s.v) > 0.5) { s.trail.push([s.x - Math.cos(s.a) * 12, s.y - Math.sin(s.a) * 12]); if (s.trail.length > 26) s.trail.shift(); }
      else if (s.trail.length) s.trail.shift();
      for (var i = s.stars.length - 1; i >= 0; i--) {
        if (Math.hypot(s.stars[i].x - s.x, s.stars[i].y - s.y) < 22) { s.stars.splice(i, 1); s.got++; }
      }
      s.t = performance.now() - s.t0;
      hud.textContent = s.got + ' / ' + TOTAL + '   ' + (s.t / 1000).toFixed(1) + 's';
      draw();
      if (s.got >= TOTAL) { finish(); return; }
      raf = requestAnimationFrame(tick);
    }

    function start() {
      reset(); over.hidden = true; live = true; hud.textContent = '0 / ' + TOTAL;
      cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
      cv.focus({ preventScroll: true });
    }
    goBtn.addEventListener('click', start);

    /* keyboard, only while the game is running and on screen */
    var map = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', a: 'left', d: 'right', w: 'up', s: 'down', A: 'left', D: 'right', W: 'up', S: 'down' };
    window.addEventListener('keydown', function (e) {
      if (!live || !visible) return;
      var k = map[e.key]; if (!k) return;
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      keys[k] = true; e.preventDefault();
    });
    window.addEventListener('keyup', function (e) { var k = map[e.key]; if (k) keys[k] = false; });

    function pt(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
    cv.addEventListener('pointerdown', function (e) { if (!live) return; pointer = pt(e); try { cv.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
    cv.addEventListener('pointermove', function (e) { if (pointer) pointer = pt(e); });
    cv.addEventListener('pointerup', function () { pointer = null; });
    cv.addEventListener('pointercancel', function () { pointer = null; });

    onScreen(wrap, function (v) {
      visible = v;
      if (!v && live) { live = false; cancelAnimationFrame(raf); msg.innerHTML = '<b>Paused.</b><br>Press the button to carry on.'; goBtn.textContent = 'Start again'; over.hidden = false; }
    });
    window.addEventListener('resize', size);
    msg.innerHTML = '<b>Take a spin while you wait.</b><br>Collect all ' + TOTAL + ' stars. Arrow keys or WASD on a computer, touch and hold on a phone.' + (best ? '<br>Your best: ' + best.toFixed(1) + 's' : '');
    size();
  }

  /* =====================================================
     3. BOOK A CALL
     ===================================================== */
  function call() {
    var num = String(S.whatsapp || '').replace(/\D/g, '');
    document.querySelectorAll('[data-call]').forEach(function (a) {
      if (!num) { a.hidden = true; return; }
      a.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent('Hi Michael, I would like to book a quick call about my project. The best days and times for me are: ');
      a.target = '_blank'; a.rel = 'noopener';
    });
  }

  function init() { chips(); car(); call(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
