/* Review reel: scroll down and the next review slides up. Built for the home page. */
(function () {
  'use strict';
  window.initReviewScene = function (box) {
    var sc = box && box.querySelector('.rvs');
    if (!sc) return;
    var cards = [].slice.call(sc.querySelectorAll('.rvk'));
    var dots = [].slice.call(sc.querySelectorAll('.rvs-dot'));
    var num = sc.querySelector('.rvs-num');
    var bar = sc.querySelector('.rvs-bar i');
    var stick = sc.querySelector('.rvs-stick');
    var n = cards.length;
    if (!n) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) { sc.classList.add('static'); return; }

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function ease(t) { return t * t * (3 - 2 * t); }
    /* each review rests for a moment, then slides to the next one */
    function eased(pos) {
      var f = Math.floor(pos), k = clamp((pos - f - 0.32) / 0.36, 0, 1);
      return f + ease(k);
    }
    var raf = 0, lastKey = '', lastAct = -1;

    function render() {
      raf = 0;
      var r = sc.getBoundingClientRect(), total = sc.offsetHeight - innerHeight;
      var p = total > 0 ? clamp(-r.top / total, 0, 1) : 0;
      var pos = n > 1 ? eased(p * (n - 1)) : 0;
      var key = pos.toFixed(3) + '|' + innerHeight;
      if (key === lastKey) return;
      lastKey = key;
      var act = Math.round(pos);
      for (var i = 0; i < n; i++) {
        var c = cards[i], d = i - pos, ad = Math.abs(d);
        if (ad >= 1.15) {
          if (c._v !== 0) { c.style.opacity = 0; c.style.visibility = 'hidden'; c.classList.remove('on'); c._v = 0; }
          continue;
        }
        c._v = 1;
        c.style.visibility = 'visible';
        c.style.opacity = clamp(1 - ad * 1.7, 0, 1).toFixed(3);
        c.style.transform = 'translate(-50%,-50%) translate3d(0,' + (d * 40).toFixed(2) + 'vh,0) rotateX(' + (d * -16).toFixed(2) + 'deg) scale(' + (1 - ad * 0.1).toFixed(3) + ')';
        c.style.zIndex = String(10 - Math.round(ad * 4));
        c.classList.toggle('on', ad < 0.5);
      }
      if (act !== lastAct) {
        lastAct = act;
        if (num) num.textContent = (act + 1 < 10 ? '0' : '') + (act + 1);
        for (var j = 0; j < dots.length; j++) dots[j].classList.toggle('on', j === act);
        stick.style.setProperty('--gh', String((act * 47) % 360));
      }
      if (bar) bar.style.transform = 'scaleY(' + p.toFixed(3) + ')';
      sc.classList.toggle('rvs-start', p < 0.02);
    }
    function queue() { if (!raf) raf = requestAnimationFrame(render); }
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', function () { lastKey = ''; queue(); });
    dots.forEach(function (b, i) {
      b.addEventListener('click', function () {
        var r = sc.getBoundingClientRect(), total = sc.offsetHeight - innerHeight;
        scrollTo({ top: scrollY + r.top + (n > 1 ? i / (n - 1) : 0) * total + 2, behavior: 'smooth' });
      });
    });
    render();
  };
})();
