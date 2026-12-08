/* ==========================================================
   PAGES 3D
   ----------------------------------------------------------
   Extra features for the inner pages. Light on purpose:
   transform and opacity only, and everything sleeps while
   it is off screen.

   SERVICES : service finder (3 questions) + package ring
   LAUNCH   : scroll-driven rocket liftoff + launch date planner
   ABOUT    : skills sphere you can drag
   CONTACT  : globe with lines flying in to Lagos
   ========================================================== */
(function () {
  'use strict';
  var S = window.SITE || {};
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ic(n) { return '<svg class="ic"><use href="#i-' + esc(n) + '"/></svg>'; }
  function wa(text) { return S.whatsapp ? 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(text) : 'contact.html'; }
  function art() { if (window.ART) ART.init(); }
  function whenVisible(el, on, off) {
    if (!('IntersectionObserver' in window)) { on(); return; }
    new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? on() : off && off(); }); }, { rootMargin: '120px' }).observe(el);
  }
  function pkg(name) { return (S.packages || []).filter(function (p) { return p.name === name; })[0]; }

  /* =====================================================
     SERVICES: service finder
     ===================================================== */
  var Q = [
    { q: 'What are you working on?', o: [['site', 'A website for my business'], ['store', 'An online store'], ['book', 'Launching a book'], ['other', 'Something else']] },
    { q: 'Where are you right now?', o: [['fresh', 'Starting from nothing'], ['fix', 'I have one and it needs work']] },
    { q: 'How soon do you need it?', o: [['fast', 'As soon as possible'], ['month', 'Within a month'], ['later', 'No rush']] }
  ];
  var LABEL = {};
  Q.forEach(function (q) { q.o.forEach(function (o) { LABEL[o[0]] = o[1]; }); });

  function finder() {
    var box = $('#finder'); if (!box) return;
    var step = 0, ans = [];
    function head() {
      return '<div class="fd-dots">' + Q.map(function (_, i) { return '<i class="' + (i < step ? 'done' : i === step ? 'now' : '') + '"></i>'; }).join('') + '</div>';
    }
    function ask() {
      var q = Q[step];
      box.innerHTML = '<div class="fd"><div class="fd-art" data-art="wave"></div><div class="fd-main">' + head() +
        '<h3 class="fd-q">' + esc(q.q) + '</h3><div class="fd-opts">' +
        q.o.map(function (o) { return '<button type="button" class="fd-opt" data-v="' + o[0] + '">' + esc(o[1]) + '</button>'; }).join('') +
        '</div>' + (step ? '<button type="button" class="fd-back">Back</button>' : '') + '</div></div>';
      art();
      $$('.fd-opt', box).forEach(function (b) { b.addEventListener('click', function () { ans[step] = b.dataset.v; step++; step < Q.length ? ask() : done(); }); });
      var back = $('.fd-back', box); if (back) back.addEventListener('click', function () { step--; ask(); });
    }
    function pick() {
      if (ans[0] === 'store') return 'Online Store';
      if (ans[0] === 'book') return ans[2] === 'later' ? 'Press Push' : 'Launch Campaign';
      if (ans[0] === 'other') return 'Custom Website Build';
      return ans[1] === 'fix' ? 'Business Site' : (ans[2] === 'fast' ? 'Starter Site' : 'Business Site');
    }
    function done() {
      var p = pkg(pick());
      var name = p ? p.name : 'a custom plan';
      var msg = 'Hi Michael, I used the service finder on your site. I am working on: ' + LABEL[ans[0]] + '. Right now: ' + LABEL[ans[1]] + '. Timing: ' + LABEL[ans[2]] + '. It suggested ' + name + '. Can we talk?';
      step = Q.length;
      box.innerHTML = '<div class="fd fd-res"><div class="fd-art" data-art="wave"></div><div class="fd-main">' + head() +
        '<span class="fd-tag">Best fit for you</span><h3 class="fd-q">' + esc(name) + '</h3>' +
        (p ? '<p class="fd-best">' + esc(p.best) + '</p><ul class="fd-list">' + p.points.slice(0, 4).map(function (x) { return '<li>' + ic('check') + esc(x) + '</li>'; }).join('') + '</ul><p class="fd-time">Usual time: ' + esc(p.time) + '</p>' : '') +
        '<div class="fd-btns"><a class="btn btn-primary" target="_blank" rel="noopener" href="' + wa(msg) + '">Ask about this' + ic('arrow-ur') + '</a>' +
        '<a class="btn btn-glass" href="contact.html#book-call">Book a call</a>' +
        '<button type="button" class="fd-back">Start again</button></div></div></div>';
      art();
      $('.fd-back', box).addEventListener('click', function () { step = 0; ans = []; ask(); });
    }
    ask();
  }

  /* =====================================================
     SERVICES: package ring
     ===================================================== */
  function pkRing() {
    var box = $('#pkRing'); if (!box || !window.THREED) return;
    var ps = (S.packages || []); if (ps.length < 3) return;
    var cards = ps.map(function (p, i) {
      return '<div class="pk3' + (p.popular ? ' hot' : '') + '"><small>' + (p.group === 'launch' ? 'Book launch' : 'Website') + (p.popular ? ' · most asked' : '') + '</small><b>' + esc(p.name) + '</b><p>' + esc(p.best) + '</p><ul>' +
        p.points.slice(0, 3).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><span class="pk3-t">' + esc(p.time) + '</span></div>';
    });
    THREED.ring(box, cards, { center: 'build', side: 'l', w: 270, h: 480,
      onClick: function (i) { window.open(wa('Hi Michael, I am interested in the ' + ps[i].name + ' package. Can we talk about it?'), '_blank', 'noopener'); } });
    art();
  }

  /* =====================================================
     LAUNCH: rocket liftoff, driven by scroll
     ===================================================== */
  var ROCKET = '<svg viewBox="0 0 120 240" aria-hidden="true"><defs><linearGradient id="rkb" x1="0" x2="1"><stop offset="0" stop-color="#dfe6ff"/><stop offset="1" stop-color="#9fb0ee"/></linearGradient></defs>' +
    '<g class="rk-flame"><path d="M44 170 Q60 236 76 170Z" fill="#ffb347"/><path d="M50 170 Q60 214 70 170Z" fill="#fff3b0"/></g>' +
    '<path d="M60 4 C92 40 96 100 90 168 H30 C24 100 28 40 60 4Z" fill="url(#rkb)"/>' +
    '<path d="M30 120 L6 168 L30 160Z M90 120 L114 168 L90 160Z" fill="#7c5cff"/>' +
    '<circle cx="60" cy="82" r="15" fill="#162056"/><circle cx="60" cy="82" r="10" fill="#22d3ee"/><circle cx="56" cy="78" r="3" fill="#fff" opacity=".7"/>' +
    '<rect x="30" y="150" width="60" height="18" rx="4" fill="#7c5cff"/></svg>';
  var PHASES = [
    ['Before launch', 'The cover, the site and the press kit are done. Early readers are ready.'],
    ['Launch week', 'Trailer, posts and press go out together so your book gets noticed.'],
    ['Launch day', 'Everything lands on the same day. You enjoy it. I run the rest.'],
    ['After launch', 'Reviews, follow ups and a plan to keep the book selling.']
  ];
  function liftoff() {
    var sec = $('#liftoff'); if (!sec) return;
    var stage = $('#liftStage'), rocket = $('#liftRocket'), sky = $('#liftSky'), stars = $('#liftStars'), ground = $('#liftGround'),
      count = $('#liftCount'), title = $('.lift-title', sec), ph = $('#liftPhases'), bar = $('#liftBar'), smoke = $('#liftSmoke');
    rocket.innerHTML = ROCKET;
    /* Michael: waves on the pad, then flies up beside the rocket on a jetpack */
    var mg = document.createElement('div'); mg.className = 'lift-mike g'; mg.setAttribute('data-art', 'ftmike'); mg.setAttribute('aria-hidden', 'true');
    var mf = document.createElement('div'); mf.className = 'lift-mike f'; mf.setAttribute('data-art', 'fly'); mf.setAttribute('aria-hidden', 'true');
    stage.insertBefore(mg, ground); stage.insertBefore(mf, ground);
    ph.innerHTML = PHASES.map(function (p, i) { return '<div class="lf-ph lf-' + (i % 2 ? 'r' : 'l') + '"><span>0' + (i + 1) + '</span><b>' + esc(p[0]) + '</b><p>' + esc(p[1]) + '</p></div>'; }).join('');
    var s = ''; for (var i = 0; i < 46; i++) s += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 100).toFixed(1) + '%;--s:' + (1 + Math.random() * 2).toFixed(1) + 'px"></i>';
    stars.innerHTML = s;
    var pf = $$('.lf-ph', ph), puffs = []; var h = ''; for (var j = 0; j < 7; j++) h += '<b style="--x:' + (j - 3) + '"></b>'; smoke.innerHTML = h; puffs = $$('b', smoke);
    if (reduce || window.innerHeight < 560) { sec.classList.add('flat'); return; }
    sec.classList.add('pin');
    var vh = innerHeight, top = 0, ticking = false, live = false;
    function size() { vh = innerHeight; sec.style.height = Math.round(vh * 3.6) + 'px'; top = sec.getBoundingClientRect().top + scrollY; }
    function paint() {
      ticking = false;
      var p = clamp((scrollY - top) / (sec.offsetHeight - vh), 0, 1);
      var pre = clamp(p / 0.2, 0, 1), fly = clamp((p - 0.2) / 0.8, 0, 1);
      var n = Math.max(0, 10 - Math.floor(pre * 10.9));
      count.textContent = p < 0.2 ? 'T-' + (n < 10 ? '0' + n : n) : (p < 0.3 ? 'Liftoff!' : '');
      count.style.opacity = p < 0.32 ? 1 : 0;
      title.style.opacity = clamp(1 - (p - 0.12) / 0.14, 0, 1);
      var shake = p < 0.2 ? Math.sin(p * 900) * pre * 3 : 0;
      var ease = fly * fly * (3 - 2 * fly);
      rocket.style.transform = 'translate3d(' + shake + 'px,' + (-ease * (vh * 0.78)) + 'px,0) scale(' + (1 - ease * 0.22) + ')';
      rocket.classList.toggle('burn', p > 0.05);
      var hop = p > 0.15 && p < 0.22 ? Math.sin((p - 0.15) / 0.07 * Math.PI) * 26 : 0;
      mg.style.opacity = clamp(1 - (p - 0.2) / 0.03, 0, 1);
      mg.style.transform = 'translate3d(0,' + (-hop) + 'px,0)';
      var fm = clamp((p - 0.2) / 0.04, 0, 1);
      mf.style.opacity = fm;
      mf.style.transform = 'translate3d(' + (Math.sin(fly * 14) * 10) + 'px,' + (-ease * (vh * 0.6)) + 'px,0) rotate(' + (Math.sin(fly * 9) * 4) + 'deg) scale(' + (1 - ease * 0.12) + ')';
      sky.style.opacity = clamp(fly * 1.5, 0, 1);
      stars.style.opacity = clamp((fly - 0.15) * 1.6, 0, 1);
      stars.style.transform = 'translate3d(0,' + (fly * 90) + 'px,0)';
      ground.style.transform = 'translate3d(0,' + (fly * 140) + 'px,0)';
      puffs.forEach(function (b, k) { var t = clamp(p * 5 - 0.15, 0, 1); b.style.opacity = (1 - t) * (p > 0.1 ? 1 : pre); b.style.transform = 'translate3d(' + ((k - 3) * (30 + t * 120)) + 'px,' + (-t * 20) + 'px,0) scale(' + (0.5 + t * 2.4) + ')'; });
      pf.forEach(function (el, k) { var a = 0.3 + k * 0.17; el.classList.toggle('on', (p > a && p < a + 0.17) || (k === 3 && p > a)); });
      bar.style.transform = 'scaleX(' + p + ')';
    }
    function tick() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }
    size(); paint();
    addEventListener('resize', function () { size(); tick(); });
    addEventListener('scroll', function () { if (live) tick(); }, { passive: true });
    whenVisible(sec, function () { live = true; stage.classList.add('on'); tick(); }, function () { live = false; stage.classList.remove('on'); });
  }

  /* =====================================================
     LAUNCH: date planner
     ===================================================== */
  var STEPS = [
    [-84, 'Cover and book page details', 'Lock the cover, the blurb and the keywords so everything after it matches.'],
    [-70, 'Author website goes live', 'A home for the book: story, pre-order link, sign-up and press page.'],
    [-56, 'Recruit early readers', 'Build the ARC reader team so reviews are ready for day one.'],
    [-42, 'Press kit is finished', 'Bio, story angles, cover and headshot, all in one place for journalists.'],
    [-28, 'Pre-order push starts', 'Start telling people, with a clear link and a reason to order now.'],
    [-14, 'Trailer and teasers', 'Short videos and posts so the countdown feels real.'],
    [-3, 'Press and podcast pitches go out', 'Pitches land a few days early so editors can plan.'],
    [0, 'Launch day', 'Everything goes live together. Share, post, email, repeat.'],
    [7, 'Review push', 'Ask early readers to post reviews while the book is fresh.'],
    [30, 'Follow up and keep going', 'Look at what worked and plan the next month.']
  ];
  function planner() {
    var box = $('#planner'); if (!box) return;
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var min = today.toISOString().slice(0, 10);
    box.innerHTML = '<div class="pl"><div class="pl-side"><div class="pl-art" data-art="launch"></div>' +
      '<label for="plDate">When does your book come out?</label><input id="plDate" type="date" min="' + min + '"><button type="button" class="btn btn-primary" id="plGo">Build my plan</button>' +
      '<p class="pl-note">Not sure yet? Pick a date you would like. You can change it later.</p></div>' +
      '<div class="pl-out" id="plOut"><p class="pl-empty">Pick your date and your plan will appear here, step by step.</p></div></div>';
    art();
    var out = $('#plOut'), inp = $('#plDate');
    function fmt(d) { return d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); }
    $('#plGo').addEventListener('click', function () {
      if (!inp.value) { inp.focus(); out.innerHTML = '<p class="pl-empty">Pick a date first.</p>'; return; }
      var parts = inp.value.split('-'), rel = new Date(+parts[0], +parts[1] - 1, +parts[2]);
      var days = Math.round((rel - today) / 864e5);
      var lines = [];
      var html = STEPS.map(function (s, i) {
        var d = new Date(rel); d.setDate(d.getDate() + s[0]);
        var late = d < today;
        lines.push((late ? 'Start now' : fmt(d)) + ': ' + s[1]);
        return '<li class="' + (late ? 'late' : '') + (s[0] === 0 ? ' day' : '') + '" style="--d:' + (i * 70) + 'ms"><i></i><div><time>' + (late ? 'Start right away' : fmt(d)) + '</time><b>' + esc(s[1]) + '</b><p>' + esc(s[2]) + '</p></div></li>';
      }).join('');
      var warn = days < 84 ? '<p class="pl-warn">Your date is ' + days + ' days away, so some early steps are squeezed together. It can still work. Tell me and I will adjust it.</p>' : '';
      var msg = 'Hi Michael, I planned my book launch on your site for ' + fmt(rel) + '. Can you help me run it?\n\n' + lines.join('\n');
      out.innerHTML = warn + '<ol class="pl-list">' + html + '</ol><div class="pl-btns"><a class="btn btn-primary" target="_blank" rel="noopener" href="' + wa(msg) + '">Send this plan to Michael' + ic('arrow-ur') + '</a></div>';
    });
  }

  /* =====================================================
     ABOUT: skills sphere
     ===================================================== */
  function sphere() {
    var box = $('#sphere'); if (!box) return;
    var groups = S.stack || [], words = [];
    groups.forEach(function (g, gi) { g.items.forEach(function (it) { words.push([it, gi]); }); });
    var n = words.length; if (n < 8) return;
    box.innerHTML = '<div class="sp-scene" tabindex="0" aria-label="Skills sphere, drag to spin">' +
      words.map(function (w) { return '<span class="sp-w g' + (w[1] % 6) + '">' + esc(w[0]) + '</span>'; }).join('') + '</div>' +
      '<p class="ring-hint"><span class="hint-d">Drag to spin it</span><span class="hint-m">Swipe to spin it</span></p>';
    var scene = $('.sp-scene', box), els = $$('.sp-w', box), pts = [], R = 200;
    for (var i = 0; i < n; i++) {
      var y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
      pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    function size() { R = Math.min(scene.clientWidth, scene.clientHeight) * 0.4; }
    size(); addEventListener('resize', size);
    var ax = 0.3, ay = 0, vx = 0, vy = 0.004, drag = false, lx = 0, ly = 0, vis = false, raf = 0, hover = false;
    function frame() {
      raf = 0; if (!vis) return;
      if (!drag) { vx *= 0.95; vy += (hover ? 0 : (0.003 - vy) * 0.03); vy *= 0.985; ax += vx; ay += vy; }
      var ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay);
      for (var i = 0; i < n; i++) {
        var p = pts[i], x = p[0] * cb + p[2] * sb, z0 = -p[0] * sb + p[2] * cb, y2 = p[1] * ca - z0 * sa, z = p[1] * sa + z0 * ca;
        var sc = 0.62 + (z + 1) * 0.28;
        els[i].style.transform = 'translate3d(' + (x * R).toFixed(1) + 'px,' + (y2 * R).toFixed(1) + 'px,0) translate(-50%,-50%) scale(' + sc.toFixed(3) + ')';
        els[i].style.opacity = (0.2 + (z + 1) * 0.4).toFixed(2);
        els[i].style.zIndex = Math.round((z + 1) * 50);
      }
      raf = requestAnimationFrame(frame);
    }
    function go() { if (!raf && vis) raf = requestAnimationFrame(frame); }
    if (reduce) { vis = true; frame(); vis = false; }
    scene.addEventListener('pointerdown', function (e) { drag = true; lx = e.clientX; ly = e.clientY; scene.setPointerCapture(e.pointerId); scene.classList.add('grab'); });
    scene.addEventListener('pointermove', function (e) { if (!drag) return; vy = (e.clientX - lx) * 0.006; vx = -(e.clientY - ly) * 0.006; ay += vy; ax += vx; lx = e.clientX; ly = e.clientY; });
    var up = function () { drag = false; scene.classList.remove('grab'); };
    scene.addEventListener('pointerup', up); scene.addEventListener('pointercancel', up);
    scene.addEventListener('mouseenter', function () { hover = true; }); scene.addEventListener('mouseleave', function () { hover = false; });
    if (!reduce) whenVisible(box, function () { vis = true; go(); }, function () { vis = false; });
  }

  /* =====================================================
     CONTACT: globe
     ===================================================== */
  function globe() {
    var cv = $('#globeCv'); if (!cv) return;
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2);
    var cs = getComputedStyle(document.documentElement);
    var col = (cs.getPropertyValue('--a2') || '#22d3ee').trim() || '#22d3ee', col2 = (cs.getPropertyValue('--a1') || '#7c5cff').trim() || '#7c5cff';
    function size() { var w = cv.clientWidth; W = H = w; cv.width = w * dpr; cv.height = w * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var N = 620, dots = [], i;
    for (i = 0; i < N; i++) { var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963; dots.push([Math.cos(th) * r, y, Math.sin(th) * r]); }
    function ll(lat, lon) { lat *= Math.PI / 180; lon *= Math.PI / 180; return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)]; }
    var home = ll(6.5, 3.4);
    var far = [[40, -74], [51, 0], [-33, 151], [35, 139], [-23, -46], [25, 55], [19, 72], [45, -100], [52, 13], [1, 103], [-26, 28], [60, 25]].map(function (a) { return ll(a[0], a[1]); });
    var rot = 0, vis = false, raf = 0, t0 = performance.now();
    function proj(p, a, tilt) {
      var ca = Math.cos(a), sa = Math.sin(a), x = p[0] * ca - p[2] * sa, z = p[0] * sa + p[2] * ca;
      var ct = Math.cos(tilt), st = Math.sin(tilt), y = p[1] * ct - z * st; z = p[1] * st + z * ct;
      return [x, y, z];
    }
    function frame(now) {
      raf = 0; if (!vis) return;
      var R = W * 0.4, cx = W / 2, cy = H / 2, tilt = 0.35;
      rot = -0.06 + (now - t0) * 0.00011;
      ctx.clearRect(0, 0, W, H);
      var g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R * 1.05);
      g.addColorStop(0, 'rgba(124,92,255,.22)'); g.addColorStop(1, 'rgba(124,92,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.05, 0, 6.2832); ctx.fill();
      ctx.fillStyle = col;
      for (var k = 0; k < N; k++) {
        var q = proj(dots[k], rot, tilt); if (q[2] < 0) continue;
        ctx.globalAlpha = 0.18 + q[2] * 0.6; ctx.fillRect(cx + q[0] * R, cy - q[1] * R, 1.8, 1.8);
      }
      var h = proj(home, rot, tilt), hx = cx + h[0] * R, hy = cy - h[1] * R;
      for (var m = 0; m < far.length; m++) {
        var f = proj(far[m], rot, tilt); if (f[2] < -0.1 || h[2] < -0.1) continue;
        var fx = cx + f[0] * R, fy = cy - f[1] * R, mx = (fx + hx) / 2, my = (fy + hy) / 2 - R * 0.32;
        ctx.globalAlpha = 0.5; ctx.strokeStyle = col2; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.quadraticCurveTo(mx, my, hx, hy); ctx.stroke();
        var t = ((now * 0.0004 + m * 0.37) % 1), u = 1 - t;
        var px = u * u * fx + 2 * u * t * mx + t * t * hx, py = u * u * fy + 2 * u * t * my + t * t * hy;
        ctx.globalAlpha = 1; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(px, py, 2.4, 0, 6.2832); ctx.fill();
        ctx.fillStyle = col2; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(fx, fy, 3, 0, 6.2832); ctx.fill(); ctx.fillStyle = col;
      }
      if (h[2] > 0) {
        var pulse = (now * 0.002) % 1;
        ctx.globalAlpha = 1 - pulse; ctx.strokeStyle = '#ffc857'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(hx, hy, 5 + pulse * 22, 0, 6.2832); ctx.stroke();
        ctx.globalAlpha = 1; ctx.fillStyle = '#ffc857'; ctx.beginPath(); ctx.arc(hx, hy, 5, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }
    if (reduce) { vis = true; frame(performance.now()); vis = false; return; }
    whenVisible(cv, function () { vis = true; if (!raf) raf = requestAnimationFrame(frame); }, function () { vis = false; });
  }

  function init() { finder(); pkRing(); liftoff(); planner(); sphere(); globe(); art(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
