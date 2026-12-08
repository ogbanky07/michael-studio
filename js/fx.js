/* ==========================================================
   MICHAEL STUDIO - EXTRA EFFECTS (v2)
   3D orb, letter hover, cursor trail, speed marquees,
   scroll-lit words, pinned work showcase, terminal, matrix.
   Plain JavaScript. No libraries.
   ========================================================== */
(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const FX = (window.FX = {});
  let S = {}, api = {};

  /* one shared scroll ticker so effects stay smooth */
  const scrollFns = [];
  let ticking = false;
  const onScroll = (fn) => scrollFns.push(fn);
  const runScroll = () => { ticking = false; scrollFns.forEach((f) => f()); };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(runScroll); } }, { passive: true });
  window.addEventListener('resize', () => requestAnimationFrame(runScroll));

  /* =====================================================
     1. THE 3D ORB (raw WebGL, ray-marched in a shader)
     ===================================================== */
  function orb() {
    const cv = $('#orb');
    if (!cv) return;
    let gl = null;
    try { gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
    const fail = () => { document.documentElement.classList.add('no-webgl'); };
    if (!gl) return fail();

    const vsrc = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}';
    const fsrc = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;
uniform float uSteps;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;

float hash(vec3 p){
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 x){
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i + vec3(0.0,0.0,0.0)), hash(i + vec3(1.0,0.0,0.0)), f.x),
        mix(hash(i + vec3(0.0,1.0,0.0)), hash(i + vec3(1.0,1.0,0.0)), f.x), f.y),
    mix(mix(hash(i + vec3(0.0,0.0,1.0)), hash(i + vec3(1.0,0.0,1.0)), f.x),
        mix(hash(i + vec3(0.0,1.0,1.0)), hash(i + vec3(1.0,1.0,1.0)), f.x), f.y),
    f.z);
}
mat2 rot(float a){ float c = cos(a); float s = sin(a); return mat2(c, -s, s, c); }

float map(vec3 p){
  p.xz = rot(uMouse.x * 1.3 + uTime * 0.18) * p.xz;
  p.yz = rot(uMouse.y * 0.9 + uScroll * 1.4) * p.yz;
  float t = uTime * 0.55;
  float d = length(p) - 1.0;
  d += (noise(p * 1.7 + vec3(t, t * 0.7, -t)) - 0.5) * (0.55 + uScroll * 0.35);
  d += sin(p.x * 4.0 + t * 2.0) * sin(p.y * 4.0 - t) * sin(p.z * 4.0 + t * 1.5) * 0.05;
  return d * 0.7;
}
vec3 nrm(vec3 p){
  vec2 e = vec2(0.003, 0.0);
  return normalize(vec3(
    map(p + e.xyy) - map(p - e.xyy),
    map(p + e.yxy) - map(p - e.yxy),
    map(p + e.yyx) - map(p - e.yyx)));
}
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  vec3 ro = vec3(0.0, 0.0, 3.6);
  vec3 rd = normalize(vec3(uv * 1.7, -1.7));
  float t = 0.0;
  float md = 10.0;
  bool hit = false;
  vec3 p = ro;
  for(int i = 0; i < 60; i++){
    if(float(i) >= uSteps) break;
    p = ro + rd * t;
    float d = map(p);
    md = min(md, d);
    if(d < 0.003){ hit = true; break; }
    t += d;
    if(t > 8.0) break;
  }
  float glow = exp(-max(md, 0.0) * 4.0) * (1.0 - smoothstep(0.30, 0.49, length(uv)));
  vec3 col = vec3(0.0);
  float a = 0.0;
  if(hit){
    vec3 n = nrm(p);
    vec3 L = normalize(vec3(-0.6 + uMouse.x * 1.6, 0.8 + uMouse.y * 1.2, 1.0));
    float dif = max(dot(n, L), 0.0);
    float fres = pow(1.0 - max(dot(n, -rd), 0.0), 2.4);
    float k = n.y * 0.5 + 0.5 + 0.35 * sin(uTime * 0.6 + n.x * 3.0);
    col = mix(uC1, uC2, smoothstep(0.1, 0.95, k));
    col = mix(col, uC3, fres * 0.95);
    col *= 0.32 + 0.95 * dif;
    vec3 h = normalize(L - rd);
    col += pow(max(dot(n, h), 0.0), 50.0) * 0.95;
    col += fres * uC2 * 0.55;
    col *= 0.93 + 0.07 * sin(p.y * 36.0 - uTime * 2.4);
    a = 1.0;
  }
  vec3 g = uC2 * glow * 0.45 + uC1 * glow * glow * 0.55;
  float ha = clamp(glow * 0.6, 0.0, 0.75);
  col += g * (1.0 - a);
  float alpha = a + (1.0 - a) * ha;
  gl_FragColor = vec4(col, alpha);
}`;
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    };
    const vs = sh(gl.VERTEX_SHADER, vsrc), fs = sh(gl.FRAGMENT_SHADER, fsrc);
    if (!vs || !fs) return fail();
    const pr = gl.createProgram();
    gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return fail();
    gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(pr, n);
    const uRes = U('uRes'), uTime = U('uTime'), uMouse = U('uMouse'), uScroll = U('uScroll'), uSteps = U('uSteps'), uC1 = U('uC1'), uC2 = U('uC2'), uC3 = U('uC3');

    const small = innerWidth < 760;
    const quality = small ? 0.42 : 0.58;
    const steps = small ? 40 : 54;
    function size() {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * quality;
      cv.width = Math.max(8, Math.floor(r.width * dpr));
      cv.height = Math.max(8, Math.floor(r.height * dpr));
      gl.viewport(0, 0, cv.width, cv.height);
    }
    function colors() {
      const light = document.documentElement.dataset.theme === 'light';
      if (light) {
        gl.uniform3f(uC1, 0.36, 0.24, 0.96); gl.uniform3f(uC2, 0.03, 0.57, 0.70); gl.uniform3f(uC3, 0.93, 0.28, 0.60);
      } else {
        gl.uniform3f(uC1, 0.49, 0.36, 1.0); gl.uniform3f(uC2, 0.13, 0.83, 0.93); gl.uniform3f(uC3, 1.0, 0.47, 0.85);
      }
    }
    let tx = 0, ty = 0, mx = 0, my = 0, running = false, raf = 0;
    window.addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth) * 2 - 1; ty = -((e.clientY / innerHeight) * 2 - 1); }, { passive: true });
    function frame(now) {
      mx = lerp(mx, tx, 0.05); my = lerp(my, ty, 0.05);
      gl.uniform2f(uRes, cv.width, cv.height);
      gl.uniform1f(uTime, now / 1000);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uScroll, clamp(window.scrollY / innerHeight, 0, 1));
      gl.uniform1f(uSteps, steps);
      colors();
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    function loop(now) { if (!running) return; frame(now); raf = requestAnimationFrame(loop); }
    const start = () => { if (running || reduce) return; running = true; raf = requestAnimationFrame(loop); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    size();
    frame(3000);
    let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { size(); frame(performance.now()); }, 200); });
    new IntersectionObserver((en) => { en[0].isIntersecting ? start() : stop(); }).observe(cv);
    document.addEventListener('visibilitychange', () => { document.hidden ? stop() : start(); });
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); fail(); });
  }

  /* =====================================================
     2. HEADLINE LETTERS THAT REACT TO THE MOUSE
     ===================================================== */
  function heroChars() {
    $$('.hero-title .ln > span:not(.grad)').forEach((line) => {
      const txt = line.textContent;
      line.textContent = '';
      txt.split(' ').forEach((w, wi, arr) => {
        const wd = document.createElement('span');
        wd.className = 'wd';
        Array.from(w).forEach((c) => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; wd.appendChild(s); });
        line.appendChild(wd);
        if (wi < arr.length - 1) line.appendChild(document.createTextNode(' '));
      });
    });
    if (!fine || reduce) return;
    const chars = $$('.hero-title .ch'), hero = $('#home');
    if (!hero || !chars.length) return;
    let raf = 0, mx = 0, my = 0;
    const frame = () => {
      raf = 0;
      chars.forEach((c) => {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        const k = clamp(1 - d / 150, 0, 1);
        c.style.setProperty('--k', (k * k).toFixed(3));
      });
    };
    hero.addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(frame); }, { passive: true });
    hero.addEventListener('pointerleave', () => chars.forEach((c) => c.style.setProperty('--k', 0)));
  }

  /* =====================================================
     3. SCRAMBLE TEXT ON SMALL LABELS
     ===================================================== */
  function scramble() {
    if (reduce) return;
    const glyphs = '!<>-_/[]{}=+*^?#0123456789';
    const run = (el) => {
      const fin = el.dataset.final;
      let f = 0; const T = 26;
      const id = setInterval(() => {
        let o = '';
        for (let i = 0; i < fin.length; i++) o += (fin[i] === ' ' || i < (fin.length * f) / T) ? fin[i] : glyphs[(Math.random() * glyphs.length) | 0];
        el.textContent = o;
        if (++f > T) { clearInterval(id); el.textContent = fin; }
      }, 32);
    };
    const io = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }), { threshold: 0.8 });
    $$('.eyebrow').forEach((el) => { el.dataset.final = el.textContent; io.observe(el); });
  }

  /* =====================================================
     4. CURSOR SPOTLIGHT + COLOURFUL TRAIL
     ===================================================== */
  function trail() {
    if (!fine || reduce) return;
    const cv = $('#trail'), spot = $('#spot'), ctx = cv.getContext('2d');
    let w, h, raf = 0;
    const pts = [];
    const size = () => { const d = Math.min(window.devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    size(); window.addEventListener('resize', size);
    function draw() {
      raf = 0;
      const now = performance.now();
      ctx.clearRect(0, 0, w, h);
      while (pts.length && now - pts[0].t > 520) pts.shift();
      if (pts.length < 2) return;
      ctx.lineCap = 'round';
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i];
        const life = 1 - (now - b.t) / 520, m = i / pts.length;
        ctx.strokeStyle = `rgba(${Math.round(lerp(34, 124, m))},${Math.round(lerp(211, 92, m))},${Math.round(lerp(238, 255, m))},${(life * 0.6).toFixed(3)})`;
        ctx.lineWidth = life * 6 + 0.5;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    }
    window.addEventListener('pointermove', (e) => {
      pts.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (pts.length > 44) pts.shift();
      spot.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      if (!raf) raf = requestAnimationFrame(draw);
    }, { passive: true });
  }

  /* =====================================================
     5. MARQUEES THAT SPEED UP (AND REVERSE) WITH SCROLLING
     ===================================================== */
  function marquees() {
    if (reduce) return;
    document.documentElement.classList.add('js-marq');
    const byParent = new Map();
    const items = $$('.marquee-track').map((el) => {
      const it = { el, x: 0, half: 0, vis: true, hover: false, base: (el.closest('.rev') ? -1 : 1) * (el.closest('.big') ? 0.9 : 0.7) };
      byParent.set(el.parentElement, it);
      el.parentElement.addEventListener('pointerenter', () => { it.hover = true; });
      el.parentElement.addEventListener('pointerleave', () => { it.hover = false; });
      return it;
    });
    const measure = () => items.forEach((it) => { it.half = it.el.scrollWidth / 2; });
    measure(); window.addEventListener('resize', measure); window.addEventListener('load', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    const io = new IntersectionObserver((en) => en.forEach((e) => { const it = byParent.get(e.target); if (it) it.vis = e.isIntersecting; }));
    byParent.forEach((_, p) => io.observe(p));
    let lastY = window.scrollY, vel = 0, dir = 1, prev = performance.now();
    (function loop(now) {
      const dt = Math.min(3, (now - prev) / 16.67); prev = now;
      const dy = window.scrollY - lastY; lastY = window.scrollY;
      vel = lerp(vel, dy, 0.1);
      if (Math.abs(vel) > 0.4) dir = vel > 0 ? 1 : -1;
      const boost = 1 + Math.min(Math.abs(vel) * 0.5, 9);
      items.forEach((it) => {
        if (!it.vis || !it.half) return;
        it.x -= it.base * dir * boost * (it.hover ? 0.25 : 1) * dt;
        if (it.x <= -it.half) it.x += it.half;
        if (it.x > 0) it.x -= it.half;
        it.el.style.transform = `translate3d(${it.x.toFixed(2)}px,0,0) skewX(${Math.max(-14, Math.min(14, -vel * 0.9)).toFixed(2)}deg)`;
      });
      requestAnimationFrame(loop);
    })(prev);
  }

  /* =====================================================
     6. STATEMENT: WORDS LIGHT UP AS YOU SCROLL
     ===================================================== */
  function statement() {
    const el = $('#stmt');
    if (!el) return;
    let hl = false;
    el.innerHTML = el.dataset.text.split(' ').map((t) => {
      let w = t;
      if (w.startsWith('**')) { hl = true; w = w.slice(2); }
      const cur = hl;
      if (w.endsWith('**')) { w = w.slice(0, -2); hl = false; }
      return `<span class="w${cur ? ' hl' : ''}">${esc(w)}</span>`;
    }).join(' ');
    const ws = $$('.w', el);
    const upd = () => {
      if (reduce) { ws.forEach((w) => w.classList.add('on')); return; }
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const p = clamp((vh * 0.82 - r.top) / (vh * 0.45 + r.height * 0.5), 0, 1);
      const n = Math.round(p * ws.length);
      ws.forEach((w, i) => w.classList.toggle('on', i < n));
    };
    onScroll(upd); upd();
  }

  /* =====================================================
     7. PINNED HORIZONTAL WORK SHOWCASE
     ===================================================== */
  let showcaseApi = null;
  function showcase() {
    const hs = $('#hs'), track = $('#workGrid'), bar = $('#hsBar'), now = $('#hsNow'), all = $('#hsAll'), sec = $('#work'), vp = $('.hs-viewport');
    if (!hs || !track) return;
    const root = document.documentElement;
    let max = 0, pinned = false, lastIdx = -1, wasIn = false;
    const cards = () => $$('.pw:not(.hide)', track);
    const colorsOf = (c) => { const p = $('.proj', c); return [p.style.getPropertyValue('--c1'), p.style.getPropertyValue('--c2')]; };

    function layout() {
      pinned = innerWidth > 900 && !reduce;
      all.textContent = String(cards().length).padStart(2, '0');
      if (!pinned) { hs.style.height = ''; track.style.transform = ''; lastIdx = -1; update(); return; }
      max = Math.max(0, track.scrollWidth - innerWidth);
      /* Scroll distance is compressed so a long portfolio does not turn into a
         very long pinned section. The transform is driven by progress, so the
         cards simply travel a little faster per pixel scrolled. */
      hs.style.height = (Math.min(max, max * 0.6 + 700) + innerHeight) + 'px';
      lastIdx = -1;
      update();
    }
    function update() {
      const cs = cards();
      if (!cs.length) return;
      const vw = innerWidth, hr = hs.getBoundingClientRect();
      if (pinned) {
        const p = clamp(-hr.top / Math.max(1, hs.offsetHeight - innerHeight), 0, 1);
        track.style.transform = `translate3d(${(-p * max).toFixed(1)}px,0,0)`;
        bar.style.transform = `scaleX(${p})`;
      }
      const inView = hr.top < innerHeight * 0.6 && hr.bottom > innerHeight * 0.4;
      let best = 0, bd = 1e9;
      cs.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        if (r.right < -250 || r.left > vw + 250) return;
        const cx = r.left + r.width / 2;
        c.style.setProperty('--dx', ((cx - vw / 2) / vw).toFixed(3));
        const d = Math.abs(cx - vw * (pinned ? 0.4 : 0.5));
        if (d < bd) { bd = d; best = i; }
      });
      if (best !== lastIdx || (inView && !wasIn)) {
        lastIdx = best;
        cs.forEach((c, i) => c.classList.toggle('active', i === best));
        now.textContent = String(best + 1).padStart(2, '0');
        const [c1, c2] = colorsOf(cs[best]);
        sec.style.setProperty('--pc1', c1); sec.style.setProperty('--pc2', c2);
        if (inView) { root.style.setProperty('--bg1', c1); root.style.setProperty('--bg2', c2); }
      }
      wasIn = inView;
    }
    onScroll(update);
    if (vp) vp.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    window.addEventListener('resize', () => { clearTimeout(showcase.t); showcase.t = setTimeout(layout, 150); });
    window.addEventListener('load', layout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    layout();
    showcaseApi = {
      refresh(reset) {
        layout();
        if (reset && pinned) {
          const top = hs.getBoundingClientRect().top + window.scrollY;
          if (window.scrollY > top) window.scrollTo({ top, behavior: 'auto' });
        }
        if (reset && vp) vp.scrollLeft = 0;
      }
    };
  }
  FX.refreshShowcase = (reset) => { if (showcaseApi) showcaseApi.refresh(reset); };

  /* =====================================================
     8. BACKGROUND COLOURS THAT CHANGE PER SECTION
     ===================================================== */
  function bgShift() {
    const pal = {
      home: ['#5b3df5', '#0891b2'], numbers: ['#7c3aed', '#0ea5e9'], statement: ['#c026d3', '#6366f1'],
      about: ['#db2777', '#6366f1'], services: ['#0ea5e9', '#6366f1'], book: ['#c8820b', '#7c5cff'], process: ['#14b8a6', '#6366f1'],
      toolbox: ['#10b981', '#0ea5e9'], reviews: ['#f59e0b', '#ec4899'], faq: ['#6366f1', '#22d3ee'],
      terminal: ['#16a34a', '#22d3ee'], cta: ['#ec4899', '#7c5cff'], contact: ['#22d3ee', '#7c5cff']
    };
    const root = document.documentElement;
    const io = new IntersectionObserver((en) => en.forEach((e) => {
      const c = pal[e.target.id];
      if (e.isIntersecting && c) { root.style.setProperty('--bg1', c[0]); root.style.setProperty('--bg2', c[1]); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(pal).forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* =====================================================
     9. MATRIX RAIN (type "matrix" in the terminal)
     ===================================================== */
  function matrix() {
    if ($('#matrix')) return;
    const cv = document.createElement('canvas');
    cv.id = 'matrix';
    document.body.appendChild(cv);
    const ctx = cv.getContext('2d');
    cv.width = innerWidth; cv.height = innerHeight;
    const fs = 16, cols = Math.ceil(cv.width / fs);
    const drops = Array.from({ length: cols }, () => Math.random() * -40);
    const chars = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ0123456789<>/{}$#MICHAEL'.split('');
    let raf, end = performance.now() + 7000;
    const close = () => { cancelAnimationFrame(raf); cv.remove(); window.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    cv.addEventListener('click', close);
    window.addEventListener('keydown', onKey);
    (function draw(now) {
      ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.font = fs + 'px monospace';
      drops.forEach((y, i) => {
        ctx.fillStyle = Math.random() > 0.97 ? '#ffffff' : (i % 3 ? '#22d3ee' : '#7c5cff');
        ctx.fillText(chars[(Math.random() * chars.length) | 0], i * fs, y * fs);
        if (y * fs > cv.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 1;
      });
      if (now > end) { cv.style.transition = 'opacity .8s'; cv.style.opacity = 0; setTimeout(close, 850); return; }
      raf = requestAnimationFrame(draw);
    })(performance.now());
  }

  /* =====================================================
     10. THE TERMINAL
     ===================================================== */
  function terminal() {
    const body = $('#termBody'), input = $('#termIn'), form = $('#termForm'), sug = $('#termSug');
    if (!body) return;
    const hist = []; let hi = 0;
    const line = (t, cls) => { const d = document.createElement('div'); if (cls) d.className = cls; d.textContent = t; body.appendChild(d); body.scrollTop = body.scrollHeight; };
    const sections = ['home', 'about', 'services', 'book', 'work', 'toolbox', 'reviews', 'faq', 'terminal', 'contact'];
    const go = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
    const cmds = {
      help() {
        line('Commands:', 't-hl');
        ['about       who I am', 'services    what I do', 'book        book and author services', 'projects    things I have built', 'stack       tools I use', 'contact     how to reach me', 'hire        take me to the contact form', 'cd <name>    jump to a section (try: cd work)', 'theme       switch light / dark', 'matrix      try it', 'coffee      fuel', 'clear       clean the screen'].forEach((l) => line('  ' + l));
      },
      about() { line("I'm Michael. I build it, then I launch it.", 't-ok'); line('Websites and online stores.'); line('Plus the launch side: press, media kits, social and strategy.'); line('WordPress, Shopify, JavaScript and AI.'); },
      book() { (S.book || []).forEach((b, i) => line(String(i + 1).padStart(2, '0') + '  ' + b.title + '  -  ' + b.text)); line("Type 'cd book' to see the section.", 't-dim'); },
      services() { (S.services || []).forEach((s, i) => line(String(i + 1).padStart(2, '0') + '  ' + s.title)); },
      projects() { (S.projects || []).forEach((p, i) => line(String(i + 1).padStart(2, '0') + '  ' + p.title + '  [' + p.label + ']')); line("Type 'cd work' to see them.", 't-dim'); },
      stack() { line((S.tools || []).join('  /  ')); },
      contact() {
        const wa = String(S.whatsapp || '').replace(/\D/g, '');
        line('WhatsApp  : ' + (wa ? '+' + wa : '(not set yet)'));
        line('Email     : ' + (S.email || '(not set yet)'));
        line("Or type 'hire' to open the form.", 't-dim');
      },
      hire() { line('Great choice. Taking you to the contact form...', 't-ok'); setTimeout(() => go('contact'), 500); },
      theme() { if (api.theme) api.theme.toggle(); line('Theme switched.', 't-ok'); },
      cd(a) {
        const t = String(a[0] || '').replace('/', '').toLowerCase();
        if (sections.includes(t)) { line('Going to ' + t + '...', 't-ok'); setTimeout(() => go(t), 300); }
        else line('cd: no such section: ' + (a[0] || '') + '  (try: ls)', 't-err');
      },
      ls() { line(sections.join('   ')); },
      whoami() { line('A curious visitor. Welcome!', 't-ok'); },
      date() { line(new Date().toString()); },
      coffee() { line('Brewing... Done. Ideas now run 40% faster.', 't-ok'); },
      matrix() { if (reduce) { line('Animations are turned off on your device.', 't-dim'); return; } line('Wake up, visitor...', 't-ok'); matrix(); },
      clear() { body.textContent = ''; },
      sudo(a) {
        if (a.join(' ').toLowerCase() === 'hire michael') { line('[sudo] permission granted. Opening contact...', 't-ok'); setTimeout(() => go('contact'), 500); }
        else line('Nice try. Maybe: sudo hire michael', 't-err');
      }
    };
    cmds.open = cmds.cd;
    function run(raw) {
      const t = raw.trim();
      if (!t) return;
      const d = document.createElement('div'); d.className = 't-cmd';
      const b = document.createElement('b'); b.textContent = 'visitor@michael:~$ ';
      d.appendChild(b); d.appendChild(document.createTextNode(t)); body.appendChild(d);
      const parts = t.split(/\s+/), c = parts.shift().toLowerCase();
      if (Object.prototype.hasOwnProperty.call(cmds, c)) cmds[c](parts);
      else line("command not found: " + c + ". Type 'help'.", 't-err');
      body.scrollTop = body.scrollHeight;
    }
    form.addEventListener('submit', (e) => { e.preventDefault(); const v = input.value; if (v.trim()) { hist.push(v); hi = hist.length; } input.value = ''; run(v); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) { hi--; input.value = hist[hi] || ''; } }
      else if (e.key === 'ArrowDown') { e.preventDefault(); if (hi < hist.length - 1) { hi++; input.value = hist[hi]; } else { hi = hist.length; input.value = ''; } }
    });
    ['help', 'services', 'book', 'projects', 'stack', 'cd work', 'coffee', 'matrix', 'sudo hire michael'].forEach((c) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = c;
      b.addEventListener('click', () => run(c));
      sug.appendChild(b);
    });
    $('#term').addEventListener('click', (e) => { if (!e.target.closest('button') && !window.getSelection().toString()) input.focus({ preventScroll: true }); });
    line('Welcome to Michael\'s terminal.', 't-ok');
    line("Type 'help' to see what you can do.", 't-dim');
  }

  /* =====================================================
     11. SMALL TOUCHES
     ===================================================== */
  function touches() {
    document.addEventListener('pointerdown', (e) => {
      const b = e.target.closest ? e.target.closest('.btn') : null;
      if (!b || reduce) return;
      const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
      const s = document.createElement('span');
      s.className = 'rip';
      s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      b.appendChild(s); setTimeout(() => s.remove(), 750);
    });
    const t0 = document.title;
    document.addEventListener('visibilitychange', () => { document.title = document.hidden ? "Come back, let's build something" : t0; });
  }

  /* ---------- public hooks used by main.js ---------- */
  FX.init = (a) => {
    api = a || {}; S = window.SITE || {};
    statement();
    marquees();
    showcase();
    terminal();
    touches();
  };
  FX.afterLoad = () => { setTimeout(() => document.body.classList.add('hero-done'), 1800); };
})();
