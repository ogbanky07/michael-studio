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

  var sec = document.querySelector('[data-scene="build"]');
  if (sec) build(sec);
})();
