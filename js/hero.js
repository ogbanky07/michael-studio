/* ==========================================================
   HERO MOTION
   ----------------------------------------------------------
   - letters lean away from the cursor
   - portrait tilts toward the cursor, glow follows it
   - the name splits and the portrait sinks as you scroll
   - click the portrait for a burst of stars
   Runs only while the hero is on screen. Switches itself off
   for reduced motion and for touch screens (no cursor).
   ========================================================== */
(function () {
  'use strict';
  var hero = document.getElementById('home');
  if (!hero || !hero.classList.contains('hx')) return;

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var letters = [].slice.call(hero.querySelectorAll('.hx-l'));
  var photo = document.getElementById('hxPhoto');
  var orb = document.getElementById('hxOrb');
  var words = hero.querySelectorAll('.hx-w');
  var serif = hero.querySelector('.hx-serif');
  var visible = true, raf = 0;

  /* letters may only escape their mask once they have risen */
  setTimeout(function () { hero.classList.add('hx-done'); }, 2600);

  /* stop every loop when the hero is not on screen */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
      hero.classList.toggle('hx-off', !visible);
    }, { threshold: 0 }).observe(hero);
  }

  if (reduce) return;

  /* ---------------- scroll: the name splits, portrait sinks ---------------- */
  var sp = 0, spTarget = 0;
  function onScroll() {
    if (!visible) return;
    var h = hero.offsetHeight || 1;
    spTarget = Math.min(1, Math.max(0, window.scrollY / (h * 0.85)));
    kick();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------- pointer ---------------- */
  var mx = 0, my = 0, tx = 0, ty = 0, px = -9999, py = -9999, centers = [], measured = false;
  function measure() {
    var r = hero.getBoundingClientRect();
    centers = letters.map(function (l) {
      var b = l.getBoundingClientRect();
      return { x: b.left - r.left + b.width / 2, y: b.top - r.top + b.height / 2 };
    });
    measured = true;
  }
  window.addEventListener('resize', function () { measured = false; });

  if (fine) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top;
      mx = px / r.width - 0.5; my = py / r.height - 0.5;
      kick();
    }, { passive: true });
    hero.addEventListener('pointerleave', function () { px = py = -9999; mx = my = 0; kick(); });
  }

  /* ---------------- one shared frame ---------------- */
  function kick() { if (!raf && visible) raf = requestAnimationFrame(frame); }
  function frame() {
    raf = 0;
    if (!visible) return;
    if (!measured && fine) measure();

    /* ease the tilt and the glow toward the pointer */
    tx += (mx - tx) * 0.09; ty += (my - ty) * 0.09; sp += (spTarget - sp) * 0.14;
    if (photo) { photo.style.setProperty('--tx', tx.toFixed(3)); photo.style.setProperty('--ty', ty.toFixed(3)); }
    if (orb) { orb.style.setProperty('--ox', (tx * 90).toFixed(1) + 'px'); orb.style.setProperty('--oy', (ty * 60).toFixed(1) + 'px'); }

    /* letters lean away from the pointer */
    if (fine && centers.length) {
      var R = 230;
      for (var i = 0; i < letters.length; i++) {
        var c = centers[i], dx = c.x - px, dy = c.y - py, d = Math.sqrt(dx * dx + dy * dy), k = d < R ? 1 - d / R : 0, l = letters[i];
        if (k > 0.001) {
          l.style.translate = (dx / (d || 1) * k * 14).toFixed(1) + 'px ' + (-k * 26).toFixed(1) + 'px';
          l.style.scale = (1 + k * 0.16).toFixed(3);
          l.style.rotate = (dx / R * k * 9).toFixed(2) + 'deg';
        } else if (l.style.translate) { l.style.translate = ''; l.style.scale = ''; l.style.rotate = ''; }
      }
    }

    /* scroll split */
    if (words.length === 2) {
      words[0].style.transform = 'translateX(' + (-sp * 16).toFixed(2) + 'vw)';
      words[1].style.transform = 'translateX(' + (sp * 16).toFixed(2) + 'vw)';
    }
    if (photo) { photo.style.opacity = (1 - sp * 0.85).toFixed(3); photo.style.translate = '0 ' + (sp * 70).toFixed(1) + 'px'; }
    if (serif) serif.style.opacity = (1 - sp * 1.3).toFixed(3);

    if (Math.abs(mx - tx) > 0.002 || Math.abs(my - ty) > 0.002 || Math.abs(spTarget - sp) > 0.002) raf = requestAnimationFrame(frame);
  }
  /* entrance animation owns "translate" on the photo until it ends */
  if (photo) photo.addEventListener('animationend', function () { photo.style.animation = 'none'; photo.style.opacity = '1'; });
  onScroll(); kick();

  /* ---------------- click burst ---------------- */
  if (photo) {
    photo.addEventListener('click', function (e) {
      var r = hero.getBoundingClientRect(), n = 16;
      for (var i = 0; i < n; i++) {
        var s = document.createElement('span'), a = Math.PI * 2 * i / n + Math.random() * 0.5, d = 90 + Math.random() * 150;
        s.className = 'hx-burst'; s.textContent = i % 3 ? '★' : '✦';
        s.style.left = (e.clientX - r.left) + 'px'; s.style.top = (e.clientY - r.top) + 'px';
        s.style.setProperty('--bx', (Math.cos(a) * d).toFixed(0) + 'px');
        s.style.setProperty('--by', (Math.sin(a) * d).toFixed(0) + 'px');
        s.style.setProperty('--br', (Math.random() * 280 - 140).toFixed(0) + 'deg');
        s.style.fontSize = (12 + Math.random() * 16).toFixed(0) + 'px';
        if (i % 4 === 0) s.style.color = '#7fe3ff';
        hero.appendChild(s);
        s.addEventListener('animationend', function () { this.remove(); });
      }
    });
  }
})();
