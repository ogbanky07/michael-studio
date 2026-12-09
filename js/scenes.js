/* Michael Studio - pinned scroll scenes for the inner pages.
   Each scene is a tall section with a sticky stage inside. As you scroll,
   progress p (0 to 1) drives the picture and the words.
   Scenes: build (Building page). More are added below as they are made. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var S = window.SITE || {};
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  var ease = function (t) { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var seg = function (p, a, b) { return ease((p - a) / (b - a)); };

  /* runs render(p) while the section is near the screen */
  function pin(sec, render, staticP) {
    var last = -1, vis = true, ticking = false;
    function update() {
      ticking = false;
      var r = sec.getBoundingClientRect(), total = r.height - window.innerHeight;
      var p = total > 0 ? clamp(-r.top / total) : 0;
      if (Math.abs(p - last) < .0005) return;
      last = p; render(p);
    }
    function req() { if (!ticking && vis) { ticking = true; requestAnimationFrame(update); } }
    if (reduce) { sec.classList.add('static'); render(staticP); return; }
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', function () { last = -1; req(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { vis = en[0].isIntersecting; sec.classList.toggle('scn-on', vis); if (vis) req(); }, { rootMargin: '200px' }).observe(sec);
    } else sec.classList.add('scn-on');
    render(0); req();
  }
  function beat(sec, b) { if (sec.getAttribute('data-beat') !== b) sec.setAttribute('data-beat', b); }

  /* ---------- BUILD: a website assembles itself ---------- */
  function build(sec) {
    var rig = document.getElementById('bwRig'), site = document.getElementById('bwSite'), chipBox = document.getElementById('bwChips');
    var hint = sec.querySelector('.scn-hint');
    var layers = ['l1', 'l2', 'l3', 'l4', 'l5'].map(function (c) { return site.querySelector('.' + c); });
    /* start, end, from-x, from-y, from-z, from-rotation */
    var plan = [[.16, .34, 0, -170, 170, -4], [.30, .52, -240, 40, 220, 5], [.50, .76, 0, 190, 260, -3], [.70, .84, 0, 170, 200, 2], [.84, .94, 0, -60, 320, 0]];
    var plats = (S.platforms || []).filter(function (x) { return /WordPress|Shopify|Wix|Squarespace|Webflow|Figma/.test(x.name); }).slice(0, 6);
    var pos = [[-470, -150, 140], [470, -170, 200], [-500, 110, 260], [480, 120, 120], [-330, -260, 320], [340, 250, 300]];
    plats.forEach(function (x, i) {
      var c = document.createElement('div');
      c.className = 'bw-chip';
      c.style.cssText = '--x:' + pos[i][0] + 'px;--y:' + pos[i][1] + 'px;--z:' + pos[i][2] + 'px;--i:' + i;
      c.innerHTML = '<span>' + esc(x.name) + '</span>';
      chipBox.appendChild(c);
    });
    function render(p) {
      layers.forEach(function (el, i) {
        var q = plan[i], t = seg(p, q[0], q[1]);
        el.style.opacity = t.toFixed(3);
        el.style.transform = 'translate3d(' + (q[2] * (1 - t)).toFixed(1) + 'px,' + (q[3] * (1 - t)).toFixed(1) + 'px,' + (q[4] * (1 - t) + (i + 1) * 8).toFixed(1) + 'px) rotate(' + (q[5] * (1 - t)).toFixed(2) + 'deg)';
      });
      var turn = 1 - seg(p, .04, .86);
      site.style.transform = 'rotateX(' + (10 * turn).toFixed(2) + 'deg) rotateY(' + (-24 * turn).toFixed(2) + 'deg) scale(' + (1 + .05 * seg(p, .86, 1)).toFixed(3) + ')';
      sec.style.setProperty('--wire', (1 - seg(p, .3, .6) * .6).toFixed(2));
      beat(sec, p < .22 ? 'a' : p < .5 ? 'b' : p < .78 ? 'c' : 'd');
      if (hint) hint.style.opacity = p < .04 ? 1 : 0;
    }
    function fit() {
      var w = window.innerWidth, h = window.innerHeight;
      var k = w < 700 ? Math.min(w / 700, h / 760) : Math.min(w / 900, h / 780);
      sec.style.setProperty('--k', Math.max(.4, k).toFixed(3));
    }
    fit(); window.addEventListener('resize', fit);
    pin(sec, render, .95);
  }


  /* ---------- SOCIAL: a month of posts comes together on a phone ---------- */
  function social(sec) {
    var phone = document.getElementById('swPhone'), cal = document.getElementById('swCal'), chipBox = document.getElementById('swChips');
    var lb = sec.querySelector('.sw-b'), lc = sec.querySelector('.sw-c'), ld = sec.querySelector('.sw-d');
    var posts = [].slice.call(sec.querySelectorAll('.sw-post')), cms = [].slice.call(sec.querySelectorAll('.sw-cm')), bars = [].slice.call(sec.querySelectorAll('.sw-bars b'));
    var badge = sec.querySelector('.sw-badge'), hint = sec.querySelector('.scn-hint');
    var cols = ['#7c5cff', '#22d3ee', '#ff7aa8', '#ffc857', '#4ade80'];
    var cells = [];
    for (var i = 0; i < 28; i++) {
      var c = document.createElement('i');
      if (i % 3 === 1 || i % 7 === 4) { c.className = 'p'; c.style.setProperty('--c', cols[i % cols.length]); }
      cal.appendChild(c); cells.push(c);
    }
    var names = ['Instagram', 'TikTok', 'Facebook', 'YouTube', 'LinkedIn'];
    var wide = window.innerWidth >= 700;
    var pos = wide ? [[-330, -170, 140], [340, -120, 200], [-360, 90, 240], [350, 140, 120], [-250, 250, 300]] : [[-165, -190, 140], [170, -130, 200], [-170, 120, 240], [170, 190, 120], [-110, 250, 300]];
    names.forEach(function (n, i) {
      var c = document.createElement('div');
      c.className = 'bw-chip';
      c.style.cssText = '--x:' + pos[i][0] + 'px;--y:' + pos[i][1] + 'px;--z:' + pos[i][2] + 'px;--i:' + i;
      c.innerHTML = '<span>' + n + '</span>';
      chipBox.appendChild(c);
    });
    var barH = [34, 52, 44, 70, 62];
    function fade(el, t, dy) { el.style.opacity = t.toFixed(3); el.style.transform = 'translateY(' + (dy * (1 - t)).toFixed(1) + 'px)'; }
    function render(p) {
      var turn = 1 - seg(p, .04, .84);
      phone.style.transform = 'rotateX(' + (6 * turn).toFixed(2) + 'deg) rotateY(' + (-26 * turn).toFixed(2) + 'deg) scale(' + (1 + .04 * seg(p, .86, 1)).toFixed(3) + ')';
      cells.forEach(function (c, i) {
        var t = seg(p, .05 + i * .005, .12 + i * .005);
        c.style.opacity = (.25 + .75 * t).toFixed(3); c.style.transform = 'scale(' + (.7 + .3 * t).toFixed(3) + ')';
      });
      var tb = seg(p, .24, .42) * (1 - seg(p, .48, .56));
      lb.style.opacity = tb.toFixed(3); lb.style.transform = 'translateY(' + (36 * (1 - seg(p, .24, .42))).toFixed(1) + 'px)';
      var tc = 1 - seg(p, .74, .8);
      lc.style.opacity = tc.toFixed(3);
      posts.forEach(function (el, i) { fade(el, seg(p, .46 + i * .06, .58 + i * .06), 40); });
      cms.forEach(function (el, i) { fade(el, seg(p, .74 + i * .05, .84 + i * .05), 30); });
      ld.style.opacity = seg(p, .74, .8).toFixed(3);
      bars.forEach(function (b, i) { b.style.height = (barH[i] * seg(p, .8 + i * .02, .94)).toFixed(1) + 'px'; });
      badge.style.opacity = seg(p, .86, .94).toFixed(3);
      badge.style.transform = 'translateY(' + (20 * (1 - seg(p, .86, .94))).toFixed(1) + 'px)';
      beat(sec, p < .22 ? 'a' : p < .46 ? 'b' : p < .74 ? 'c' : 'd');
      if (hint) hint.style.opacity = p < .04 ? 1 : 0;
    }
    function fit() {
      var w = window.innerWidth, h = window.innerHeight;
      var k = w < 700 ? Math.min(w / 520, h / 1000) : Math.min(w / 900, h / 1000);
      sec.style.setProperty('--k', Math.max(.4, k).toFixed(3));
    }
    fit(); window.addEventListener('resize', fit);
    pin(sec, render, .95);
  }


  /* ---------- GALLERY: Michael walks past the projects ---------- */
  function gallery(sec) {
    var track = document.getElementById('gwTrack'), wall = document.getElementById('gwWall'), mike = document.getElementById('gwMike'),
        info = document.getElementById('gwInfo'), dots = document.getElementById('gwDots'), hint = sec.querySelector('.scn-hint');
    var list = (S.projects || []).slice(0, 8);
    var n = list.length;
    if (!n) { sec.style.display = 'none'; return; }
    sec.style.height = (100 + n * 44) + 'vh';
    track.innerHTML = list.map(function (p, i) {
      var c = p.colors || ['#7c5cff', '#22d3ee'];
      var bg = p.poster ? 'linear-gradient(180deg,rgba(5,6,22,.15),rgba(5,6,22,.78)),url(' + esc(p.poster) + ') center/cover' : 'linear-gradient(150deg,' + c[0] + ',' + c[1] + ')';
      return '<button type="button" class="gw-frame" data-i="' + i + '" aria-label="' + esc(p.title) + '" style="background:' + bg + '">' +
        '<svg class="ic"><use href="#i-' + esc(p.icon || 'layout') + '"/></svg><small>' + esc(p.label || '') + '</small><b>' + esc(p.title) + '</b></button>';
    }).join('');
    dots.innerHTML = list.map(function () { return '<i></i>'; }).join('');
    var frames = Array.prototype.slice.call(track.children), dotEls = Array.prototype.slice.call(dots.children);
    var cur = -1, fw = 300, gap = 360, X0 = 700, vw = 1000;
    function fit() {
      vw = window.innerWidth;
      var f = frames[0].getBoundingClientRect();
      fw = f.width; gap = fw * 1.28;
      X0 = vw < 700 ? vw * .5 : vw * .64;
    }
    function setInfo(i, done) {
      if (done) {
        info.innerHTML = '<div class="gw-i"><h2>Want yours next?</h2><p>Tell me what you are making and I will tell you how I would do it.</p><a class="btn btn-primary" href="index.html#book-call">Start a project<svg class="ic"><use href="#i-arrow-r"/></svg></a></div>';
        return;
      }
      var p = list[i];
      info.innerHTML = '<div class="gw-i"><span class="gw-lab">' + esc(p.label || '') + '</span><h2>' + esc(p.title) + '</h2><p>' + esc(p.text || '') + '</p>' +
        '<div class="gw-tags">' + (p.tags || []).slice(0, 4).map(function (t) { return '<em>' + esc(t) + '</em>'; }).join('') + '</div>' +
        (p.video ? '<button type="button" class="btn btn-primary gw-live" data-trailer="' + esc(p.video) + '" data-poster="' + esc(p.poster || '') + '" data-title="' + esc(p.title) + '">Watch the trailer<svg class="ic"><use href="#i-arrow-r"/></svg></button>' : '') +
        (p.url ? '<a class="btn btn-primary gw-live" href="' + esc(p.url) + '" target="_blank" rel="noopener">View live site<svg class="ic"><use href="#i-arrow-ur"/></svg></a>' : '') + '</div>';
    }
    track.addEventListener('click', function (e) {
      var b = e.target.closest('.gw-frame'); if (!b) return;
      var t = list[+b.getAttribute('data-i')].title;
      var btn = Array.prototype.slice.call(document.querySelectorAll('.proj')).filter(function (x) { var h = x.querySelector('h3'); return h && h.textContent === t; })[0];
      if (btn) btn.click();
    });
    var walkT;
    function render(p) {
      var u = Math.min(1, p / .92) * (n - 1);
      var done = p > .94;
      var a = Math.max(0, Math.min(n - 1, Math.round(u)));
      frames.forEach(function (el, i) {
        var d = i - u, x = X0 + d * gap;
        var on = Math.abs(d) < .5 && !done;
        el.style.transform = 'translate3d(' + (x - fw / 2).toFixed(1) + 'px,0,0) scale(' + (on ? 1.1 : .92).toFixed(2) + ')';
        el.classList.toggle('on', on);
      });
      wall.style.transform = 'translate3d(' + (-u * gap * .3).toFixed(1) + 'px,0,0)';
      var key = done ? 'done' : String(a);
      if (key !== cur) { cur = key; info.classList.remove('in'); setInfo(a, done); void info.offsetWidth; info.classList.add('in'); }
      dotEls.forEach(function (el, i) { el.classList.toggle('on', i === a && !done); el.classList.toggle('past', i < a || done); });
      mike.classList.add('walk'); clearTimeout(walkT); walkT = setTimeout(function () { mike.classList.remove('walk'); }, 180);
      if (hint) hint.style.opacity = p < .03 ? 1 : 0;
    }
    if (reduce) {
      sec.style.height = 'auto';
      info.style.display = 'none'; mike.style.display = 'none'; dots.style.display = 'none';
      sec.classList.add('static');
      frames.forEach(function (el) { el.classList.add('on'); });
      return;
    }
    fit(); window.addEventListener('resize', function () { fit(); });
    pin(sec, render, 0);
  }

  /* ---------- ABOUT: Michael's desk, shelf fills up ---------- */
  function about(sec) {
    var room = document.getElementById('abRoom'), cap = document.getElementById('abCap'), list = document.getElementById('abList'), hint = sec.querySelector('.scn-hint');
    var its = Array.prototype.slice.call(room.querySelectorAll('.ab-it'));
    var T = [
      ['Hi, I\u2019m Michael.', 'A one person studio. The person you message is the person who does the work.'],
      ['Clients in six countries.', 'The United States, the UAE, India, Australia, Germany and Portugal.'],
      ['Book launches.', 'Press releases, media kits, trailers, tours, radio and podcast bookings.'],
      ['Websites that work.', 'WordPress, Shopify, Webflow, Framer, or plain code when a builder would only get in the way.'],
      ['One person to talk to.', 'Message me on WhatsApp. I reply myself.'],
      ['AI where it earns its place.', 'I add it to products that need it, not ones that only want to say they have it.']
    ];
    var starts = [.12, .27, .42, .57, .72];
    var cur = -1;
    function show(i) {
      if (i === cur) return; cur = i;
      cap.classList.remove('in');
      if (i === 6) cap.innerHTML = '<div class="ab-c"><h2>Want to work together?</h2><p>Tell me what you are making and I will tell you how I would do it.</p><a class="btn btn-primary" href="contact.html">Book a Free Consultation<svg class="ic"><use href="#i-arrow-r"/></svg></a></div>';
      else cap.innerHTML = '<div class="ab-c"><h2>' + esc(T[i][0]) + '</h2><p>' + esc(T[i][1]) + '</p></div>';
      void cap.offsetWidth; cap.classList.add('in');
    }
    function render(p) {
      var last = -1;
      its.forEach(function (el, i) {
        var t = seg(p, starts[i], starts[i] + .1);
        el.style.setProperty('--t', t.toFixed(3));
        if (p >= starts[i]) last = i;
      });
      its.forEach(function (el, i) { el.classList.toggle('on', i === last); });
      show(p > .9 ? 6 : last + 1);
      if (hint) hint.style.opacity = p < .04 ? 1 : 0;
    }
    function fit() {
      var w = window.innerWidth, h = window.innerHeight;
      var k = w < 700 ? Math.min(w / 560, h * .56 / 640) : Math.min(w / 1040, h * .58 / 560);
      sec.style.setProperty('--k', Math.max(.3, k).toFixed(3));
    }
    if (reduce) {
      its.forEach(function (el) { el.style.setProperty('--t', 1); });
      cap.style.display = 'none';
      list.innerHTML = T.slice(1).map(function (t) { return '<div><h3>' + esc(t[0]) + '</h3><p>' + esc(t[1]) + '</p></div>'; }).join('');
      sec.classList.add('static'); fit(); window.addEventListener('resize', fit);
      return;
    }
    sec.style.height = '420vh';
    fit(); window.addEventListener('resize', fit);
    pin(sec, render, 0);
  }
  var asec = document.querySelector('[data-scene="about"]');
  if (asec) about(asec);


  /* ---------- CONTACT: a message flies to Michael and a reply comes back ---------- */
  function contact(sec) {
    var env = document.getElementById('ctEnv'), envR = document.getElementById('ctEnvR'), trail = document.getElementById('ctTrail'),
        flag = document.getElementById('ctFlag'), ok = document.getElementById('ctOk'), typing = document.getElementById('ctTyping'),
        cap = document.getElementById('ctCap'), list = document.getElementById('ctList'), hint = sec.querySelector('.scn-hint');
    var wa = S.whatsapp ? 'https://wa.me/' + S.whatsapp : '#contact';
    var T = [
      ['Tell me what you need.', 'A few lines is enough. What you are making, and when you need it.'],
      ['It lands straight with me.', 'Your message goes to me. No call centre, no ticket number.'],
      ['You get a clear reply.', 'Next steps, and an honest idea of time and cost.']
    ];
    /* the two flight paths: start x,y  control x,y  end x,y (room units, 1000 x 560) */
    var A = [262, 196, 520, 20, 790, 300], B = [790, 300, 520, 10, 262, 196];
    function paths(m) { A = m ? [178, 200, 290, 40, 400, 335] : [262, 196, 520, 20, 790, 300]; B = [A[4], A[5], A[2], A[3] - 10, A[0], A[1]]; }
    function bez(P, t) { var u = 1 - t; return [u * u * P[0] + 2 * u * t * P[2] + t * t * P[4], u * u * P[1] + 2 * u * t * P[3] + t * t * P[5]]; }
    var dots = [];
    for (var i = 0; i < 6; i++) { var d = document.createElement('i'); trail.appendChild(d); dots.push(d); }
    var cur = -1;
    function show(i) {
      if (i === cur) return; cur = i; cap.classList.remove('in');
      if (i === 3) cap.innerHTML = '<div class="ab-c"><h2>Send me the first line.</h2><p>I will take it from there.</p><div class="ct-btns"><a class="btn btn-primary" href="' + wa + '" target="_blank" rel="noopener">WhatsApp me<svg class="ic"><use href="#i-chat"/></svg></a><a class="btn btn-ghost" href="#book-call">Book a call</a></div></div>';
      else cap.innerHTML = '<div class="ab-c"><h2>' + esc(T[i][0]) + '</h2><p>' + esc(T[i][1]) + '</p></div>';
      void cap.offsetWidth; cap.classList.add('in');
    }
    function place(el, P, t, sc, rot) {
      var xy = bez(P, t);
      el.style.transform = 'translate3d(' + (xy[0] - 36).toFixed(1) + 'px,' + (xy[1] - 24).toFixed(1) + 'px,0) rotate(' + rot.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
    }
    function render(p) {
      var t1 = seg(p, .16, .5), t2 = seg(p, .64, .88);
      /* message out */
      var inFlight = p > .14 && p < .52;
      var land = seg(p, .46, .54);
      env.style.opacity = p < .14 ? 0 : (1 - land);
      place(env, A, t1, (.4 + .6 * seg(p, .14, .2)) * (1 - .6 * land), -12 + 24 * t1);
      dots.forEach(function (d, i) {
        var tt = Math.max(0, t1 - (i + 1) * .035), xy = bez(A, tt);
        d.style.transform = 'translate3d(' + xy[0].toFixed(1) + 'px,' + xy[1].toFixed(1) + 'px,0) scale(' + (1 - i * .13).toFixed(2) + ')';
        d.style.opacity = inFlight ? (.7 - i * .1).toFixed(2) : 0;
      });
      typing.style.opacity = p < .14 ? 1 : 0;
      /* flag goes up when it lands */
      flag.style.transform = 'rotate(' + (-70 + 70 * seg(p, .5, .58) - 70 * seg(p, .6, .66) * 0).toFixed(1) + 'deg)';
      /* reply back */
      var back = p > .62 && p < .9;
      envR.style.opacity = back ? Math.min(1, seg(p, .62, .68)) * (1 - seg(p, .86, .9)) : 0;
      place(envR, B, t2, .9, 10 - 22 * t2);
      ok.style.opacity = seg(p, .88, .93); ok.style.transform = 'translate3d(0,' + (-14 * seg(p, .88, .96)).toFixed(1) + 'px,0) scale(' + (.6 + .4 * seg(p, .88, .93)).toFixed(2) + ')';
      show(p > .92 ? 3 : p > .62 ? 2 : p > .14 ? 1 : 0);
      if (hint) hint.style.opacity = p < .04 ? 1 : 0;
    }
    function fit() {
      var w = window.innerWidth, h = window.innerHeight;
      var m = w < 700; paths(m);
      var k = m ? Math.min(w / 580, h * .55 / 600) : Math.min(w / 1040, h * .58 / 560);
      sec.style.setProperty('--k', Math.max(.3, k).toFixed(3));
    }
    if (reduce) {
      env.style.display = 'none'; envR.style.display = 'none'; trail.style.display = 'none'; typing.style.display = 'none';
      flag.style.transform = 'rotate(0deg)'; ok.style.opacity = 1; cap.style.display = 'none';
      list.innerHTML = T.map(function (t) { return '<div><h3>' + esc(t[0]) + '</h3><p>' + esc(t[1]) + '</p></div>'; }).join('');
      sec.classList.add('static'); fit(); window.addEventListener('resize', fit);
      return;
    }
    sec.style.height = '380vh';
    fit(); window.addEventListener('resize', fit);
    pin(sec, render, 0);
  }
  var csec = document.querySelector('[data-scene="contact"]');
  if (csec) contact(csec);


  /* ---------- TIPS: ideas pop out of a lightbulb ---------- */
  function tips(sec) {
    var cards = document.getElementById('tpCards'), cap = document.getElementById('tpCap'), list = document.getElementById('tpList'),
        glow = document.getElementById('tpGlow'), bulb = document.getElementById('tpBulb'), hint = sec.querySelector('.scn-hint');
    var T = [
      ['Say what you do in your first line', 'Read your top line to a friend. If they cannot repeat what you sell, rewrite it.'],
      ['Put a contact button where thumbs reach', 'Add a WhatsApp or call button that stays visible while people scroll.'],
      ['Small images, fast site', 'Shrink every image before you upload it. If it still looks sharp, it is small enough.'],
      ['Start your launch early', 'Pick your release date, then count back twelve weeks and plan from there.'],
      ['Reply quickly, even with a short answer', 'Set a time each day to answer messages, and stick to it.']
    ];
    var starts = [.14, .28, .42, .56, .70];
    var POS = { d: [[470, 40], [730, 70], [470, 190], [730, 220], [600, 345]], m: [[20, 20], [290, 36], [20, 150], [290, 166], [260, 290]] };
    var ORG = { d: [200, 120], m: [95, 255] };
    var mode = 'd';
    cards.innerHTML = T.map(function (t, i) { return '<div class="tp-c"><span>' + (i + 1) + '</span><b>' + esc(t[0]) + '</b></div>'; }).join('');
    var els = Array.prototype.slice.call(cards.children);
    var cur = -1;
    function layout() { els.forEach(function (el, i) { el.style.left = POS[mode][i][0] + 'px'; el.style.top = POS[mode][i][1] + 'px'; }); }
    function show(i) {
      if (i === cur) return; cur = i; cap.classList.remove('in');
      if (i === 0) cap.innerHTML = '<div class="ab-c"><h2>A few ideas, free.</h2><p>Here are five I give people most often.</p></div>';
      else if (i === 6) cap.innerHTML = '<div class="ab-c"><h2>There are more.</h2><p>Flip the cards below, or ask me about your own project.</p><div class="ct-btns"><a class="btn btn-primary" href="#tips">See all the tips<svg class="ic"><use href="#i-arrow-r"/></svg></a></div></div>';
      else cap.innerHTML = '<div class="ab-c"><h2>' + esc(T[i - 1][0]) + '</h2><p>' + esc(T[i - 1][1]) + '</p></div>';
      void cap.offsetWidth; cap.classList.add('in');
    }
    function render(p) {
      var o = ORG[mode], last = -1, pulse = 0;
      els.forEach(function (el, i) {
        var t = seg(p, starts[i], starts[i] + .1), q = POS[mode][i];
        var dx = (o[0] - q[0] - 115) * (1 - t), dy = (o[1] - q[1] - 40) * (1 - t);
        el.style.opacity = t.toFixed(3);
        el.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0) rotate(' + ((1 - t) * -14).toFixed(1) + 'deg) scale(' + (.25 + .75 * t).toFixed(3) + ')';
        if (p >= starts[i]) last = i;
        var d = p - starts[i]; if (d > 0 && d < .1) pulse = Math.max(pulse, Math.sin(d / .1 * Math.PI));
      });
      els.forEach(function (el, i) { el.classList.toggle('on', i === last && p < .9); el.classList.toggle('old', i < last || p >= .9); });
      var lit = .25 + .75 * Math.min(1, (last + 1) / 5);
      sec.style.setProperty('--lit', lit.toFixed(2));
      bulb.style.transform = 'scale(' + (1 + pulse * .1).toFixed(3) + ')';
      glow.style.opacity = (lit * .9 + pulse * .1).toFixed(2);
      show(p > .92 ? 6 : last + 1);
      if (hint) hint.style.opacity = p < .04 ? 1 : 0;
    }
    function fit() {
      var w = window.innerWidth, h = window.innerHeight;
      var m = w < 700; mode = m ? 'm' : 'd'; layout();
      var k = m ? Math.min(w / 580, h * .56 / 640) : Math.min(w / 1040, h * .58 / 560);
      sec.style.setProperty('--k', Math.max(.3, k).toFixed(3));
      sec.setAttribute('data-m', m ? '1' : '0');
    }
    if (reduce) {
      fit(); window.addEventListener('resize', fit);
      els.forEach(function (el) { el.style.opacity = 1; el.classList.add('old'); });
      sec.style.setProperty('--lit', 1); glow.style.opacity = .9; cap.style.display = 'none';
      list.innerHTML = T.map(function (t) { return '<div><h3>' + esc(t[0]) + '</h3><p>' + esc(t[1]) + '</p></div>'; }).join('');
      sec.classList.add('static');
      return;
    }
    sec.style.height = '400vh';
    fit(); window.addEventListener('resize', function () { fit(); });
    pin(sec, render, 0);
  }
  var tsec = document.querySelector('[data-scene="tips"]');
  if (tsec) tips(tsec);

  var gsec = document.querySelector('[data-scene="gallery"]');
  if (gsec) gallery(gsec);

  var sec = document.querySelector('[data-scene="build"]');
  if (sec) build(sec);

  var ssec = document.querySelector('[data-scene="social"]');
  if (ssec) social(ssec);
})();
