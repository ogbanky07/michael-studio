/* ==========================================================
   FOOTER  -  live touches
   ----------------------------------------------------------
   Floating sparkles, Michael's speech bubble that changes its
   message, and the "Back to top" rocket arrow. Everything
   pauses when the footer is off screen.
   ========================================================== */
(function () {
  'use strict';
  var foot = document.getElementById('footer');
  if (!foot) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* sparkles drifting up behind the footer */
  var fx = document.getElementById('ftFx');
  if (fx && !reduce) {
    var n = window.innerWidth < 700 ? 9 : 18, html = '';
    for (var i = 0; i < n; i++) {
      html += '<span class="sp" style="left:' + (Math.random() * 100).toFixed(1) + '%;font-size:' + (8 + Math.random() * 12).toFixed(0) +
        'px;animation-duration:' + (9 + Math.random() * 9).toFixed(1) + 's;animation-delay:' + (-Math.random() * 14).toFixed(1) + 's">' + (i % 3 ? '★' : '✦') + '</span>';
    }
    fx.insertAdjacentHTML('beforeend', html);
  }

  /* speech bubble: a new line every few seconds */
  var say = document.getElementById('ftSay');
  var lines = ['Let’s talk!', 'Got a project?', 'Message me on WhatsApp', 'Let’s build it.'];
  var k = 0, timer = null;
  function next() {
    k = (k + 1) % lines.length;
    say.textContent = lines[k];
    say.classList.remove('sw'); void say.offsetWidth; say.classList.add('sw');
  }

  /* back to top: the arrow flies away */
  var top = foot.querySelector('.to-top');
  if (top && !reduce) top.addEventListener('click', function () {
    top.classList.add('fly'); setTimeout(function () { top.classList.remove('fly'); }, 1200);
  });

  /* run only while on screen */
  function set(on) {
    foot.classList.toggle('ft-on', on);
    if (say && !reduce) { clearInterval(timer); if (on) timer = setInterval(next, 3600); }
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { set(en[0].isIntersecting); }, { rootMargin: '60px' }).observe(foot);
  } else set(true);
})();
