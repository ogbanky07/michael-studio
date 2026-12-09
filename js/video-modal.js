/* Trailer player: any button with data-trailer="video.mp4" opens a full-screen player. */
(function () {
  'use strict';
  var box, vid, opener;
  function build() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'vm'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<div class="vm-bg" data-vm-close></div><div class="vm-box"><button class="vm-x" type="button" data-vm-close aria-label="Close video">&times;</button><video class="vm-v" controls playsinline preload="none"></video><p class="vm-t"></p></div>';
    document.body.appendChild(box);
    vid = box.querySelector('video');
    box.addEventListener('click', function (e) { if (e.target.closest('[data-vm-close]')) close(); });
  }
  function open(src, poster, title, from) {
    build(); opener = from || null;
    vid.poster = poster || ''; vid.src = src;
    box.querySelector('.vm-t').textContent = title || '';
    box.classList.add('open'); box.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var p = vid.play(); if (p && p.catch) p.catch(function () {});
    box.querySelector('.vm-x').focus({ preventScroll: true });
  }
  function close() {
    if (!box) return;
    vid.pause(); vid.removeAttribute('src'); vid.load();
    box.classList.remove('open'); box.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-trailer]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    open(b.getAttribute('data-trailer'), b.getAttribute('data-poster'), b.getAttribute('data-title'), b);
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box && box.classList.contains('open')) close(); });
})();
