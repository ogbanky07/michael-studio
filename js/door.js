/* Michael Studio - the door scene on the home page.
   Scroll down: the door opens, the camera walks into the studio,
   shows the "build" side, then the "launch" side, then ends with a hello. */
(function () {
  'use strict';
  var sec = document.getElementById('door');
  if (!sec) return;
  var world = document.getElementById('drWorld'), door = document.getElementById('drDoor'),
      opening = document.getElementById('drOpening'), room = document.getElementById('drRoom'),
      scale = sec.querySelectorAll('.dr-scale'), stageA = document.getElementById('drStageA'), stageB = sec.querySelector('.dr-stage.b'), worldB = document.getElementById('drWorldB'), hint = sec.querySelector('.dr-hint');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var S = window.SITE || {};

  /* floating service chips inside the room */
  var spots = [[-570, -200, -700], [-330, -300, -900], [330, -290, -880], [580, -180, -720], [-620, 90, -640], [620, 70, -660], [-250, -330, -990], [0, -340, -990]];
  (S.services || []).slice(0, spots.length).forEach(function (s, i) {
    var c = document.createElement('div');
    c.className = 'dr-bb dr-chip';
    c.style.cssText = '--x:' + spots[i][0] + 'px;--y:' + spots[i][1] + 'px;--z:' + spots[i][2] + 'px;--i:' + i;
    c.innerHTML = '<span>' + String(s.title).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }) + '</span>';
    room.appendChild(c);
  });

  /* floating dust in the light */
  (function () {
    var box = document.createElement('div'); box.className = 'dr-dust'; box.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 26; i++) {
      var s = document.createElement('i');
      s.style.cssText = 'left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 100).toFixed(1) + '%;--d:' + (6 + Math.random() * 9).toFixed(1) + 's;--w:' + (Math.random() * -9).toFixed(1) + 's;--s:' + (1.5 + Math.random() * 3).toFixed(1) + 'px;--dx:' + ((Math.random() - .5) * 60).toFixed(0) + 'px';
      box.appendChild(s);
    }
    var st = sec.querySelector('.dr-sticky'); if (st) st.appendChild(box);
  })();

  var K = .8, SW = 1000, SH = 700;
  function size() {
    var w = window.innerWidth, h = window.innerHeight;
    var k = w < 700 ? Math.min(w / 560, h / 760) : Math.min(w / 1000, h / 800);
    K = Math.max(.4, k);
    Array.prototype.forEach.call(scale, function (s) { s.style.setProperty('--k', K.toFixed(3)); });
    SW = stageA.offsetWidth; SH = stageA.offsetHeight;
  }
  function ease(t) { t = Math.max(0, Math.min(1, t)); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  var last = -1;
  function render(p) {
    var open = ease(p / .22);
    var push = ease((p - .18) / .34) * 940;
    var pan = ease((p - .5) / .08) * 300 - ease((p - .68) / .08) * 600 + ease((p - .86) / .07) * 300;
    world.style.transform = 'translate3d(0,0,' + push.toFixed(1) + 'px)';
    worldB.style.transform = 'translate3d(0,0,' + push.toFixed(1) + 'px)';
    room.style.transform = 'translate3d(' + pan.toFixed(1) + 'px,0,0)';
    /* the room is only seen through the doorway: clip it to the doorway's size on screen */
    var s = 1000 / (1000 - push), hw = (150 + 7) * s * K, hh = (230 + 7) * s * K, cx = SW / 2, cy = SH * .40;
    stageA.style.clipPath = 'inset(' + Math.max(0, cy - hh).toFixed(1) + 'px ' + Math.max(0, SW - cx - hw).toFixed(1) + 'px ' + Math.max(0, SH - cy - hh).toFixed(1) + 'px ' + Math.max(0, cx - hw).toFixed(1) + 'px)';
    door.style.transform = 'rotateY(' + (open * 112).toFixed(1) + 'deg)';
    opening.style.setProperty('--lit', (open * .9 * (1 - ease((p - .18) / .2))).toFixed(2));
    stageB.style.opacity = (1 - ease((p - .3) / .14)).toFixed(2);
    var beat = p < .5 ? 'a' : p < .7 ? 'b' : p < .86 ? 'c' : 'd';
    if (sec.getAttribute('data-beat') !== beat) sec.setAttribute('data-beat', beat);
    sec.style.setProperty('--ps', p.toFixed(3));
    if (hint) hint.style.opacity = p < .04 ? 1 : 0;
  }

  var vis = true, ticking = false;
  function update() {
    ticking = false;
    var r = sec.getBoundingClientRect();
    var total = r.height - window.innerHeight;
    var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    if (Math.abs(p - last) < .0005) return;
    last = p;
    render(p);
  }
  function req() { if (!ticking && vis) { ticking = true; requestAnimationFrame(update); } }

  size();
  if (reduce) {
    sec.classList.add('static');
    render(.9);
  } else {
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', function () { size(); last = -1; req(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { vis = en[0].isIntersecting; sec.classList.toggle('dr-on', vis); if (vis) req(); }, { rootMargin: '200px' }).observe(sec);
    }
    render(0);
    req();
  }
})();
