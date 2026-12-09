/* ==========================================================
   MICHAEL STUDIO - PORTFOLIO SCRIPT
   Plain JavaScript. No libraries needed.
   ========================================================== */
(() => {
  'use strict';

  const S = window.SITE || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const ic = (n) => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad = (i) => String(i + 1).padStart(2, '0');
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  /* Page-safe element lookup. Each page carries only some of the sections,
     so a missing element is normal and must never throw. Assigning to the
     throwaway object simply does nothing. */
  const el$ = (sel) => $(sel) || {};

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
  }

  /* ---------- Contact links ---------- */
  const waNum = String(S.whatsapp || '').replace(/\D/g, '');
  const waLink = (text) =>
    waNum ? `https://wa.me/${waNum}?text=${encodeURIComponent(text || 'Hi Michael, I found your portfolio and I would like to talk about a project.')}` : '';

  function wireLinks() {
    $$('[data-wa]').forEach((a) => {
      if (waNum) { a.href = waLink(); a.target = '_blank'; a.rel = 'noopener'; }
      else a.href = '#contact';
    });
    if (S.email) {
      $$('[data-email]').forEach((e) => { e.textContent = S.email; if (e.tagName === 'A') e.href = 'mailto:' + S.email; });
      $$('[data-email-row]').forEach((a) => { a.hidden = false; a.href = 'mailto:' + S.email; });
      const am = $('#askMail'); if (am) am.hidden = false;
    }
    $$('[data-cv]').forEach((a) => { if (S.cv) { a.href = S.cv; a.hidden = false; } });
    const fp = $('#footProfiles');
    if (fp) fp.innerHTML = (S.profiles || []).filter((p) => p.url)
      .map((p) => `<a href="${esc(p.url)}" target="_blank" rel="noopener">${ic(p.icon || 'arrow-ur')}${esc(p.name)}</a>`).join('');
    el$('#year').textContent = new Date().getFullYear();
  }

  /* ---------- Photo fallback (shows the "D" monogram if no photo file) ---------- */
  function photos() {
    $$('img[data-photo]').forEach((img) => {
      const drop = () => img.remove();
      img.addEventListener('error', drop);
      if (img.complete && img.naturalWidth === 0) drop();
    });
  }

  /* ---------- Render content from data.js ---------- */
  function render() {
    /* stats */
    el$('#stats').innerHTML = (S.stats || []).map((s, i) =>
      `<div class="stat reveal" style="--d:${i * 0.08}s"><b data-count="${s.value}" data-suffix="${esc(s.suffix || '')}">0${esc(s.suffix || '')}</b><span>${esc(s.label)}</span></div>`
    ).join('');

    /* services */
    const svcEl = $('#svcList');
    const svcGroup = svcEl ? svcEl.dataset.group : '';
    const svcList = (S.services || []).filter((s) => !svcGroup || s.group === svcGroup);
    el$('#svcList').innerHTML = svcList.map((s, i) =>
      `<li class="svc-item reveal ${i === 0 ? 'open' : ''}" style="--d:${i * 0.05}s">
        <button class="svc-head" aria-expanded="${i === 0}">
          <span class="svc-no">${pad(i)}</span><span class="svc-name">${esc(s.title)}</span><span class="svc-ico">${ic('plus')}</span>
        </button>
        <div class="svc-body"><div><div class="svc-body-in">
          <span class="svc-bicon">${ic(s.icon || 'code')}</span>
          <div><p>${esc(s.text)}</p><div class="tags">${(s.tags || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>${s.link ? `<a class="btn btn-ghost" href="${esc(s.link)}" style="margin-top:16px">See the full page${ic('arrow-r')}</a>` : ''}</div>
        </div></div></div>
      </li>`).join('');

    /* why me */
    el$('#whyGrid').innerHTML = (S.why || []).map((w, i) =>
      `<div class="why-card reveal" style="--d:${i * 0.07}s"><span class="why-ico">${ic(w.icon || 'check')}</span><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div>`
    ).join('');

    /* book & author services */
    el$('#bookGrid').innerHTML = (S.book || []).map((w, i) =>
      `<div class="why-card reveal" style="--d:${i * 0.06}s"><span class="why-ico">${ic(w.icon || 'pen')}</span><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div>`
    ).join('');

    /* ways to work */
    el$('#waysGrid').innerHTML = (S.ways || []).map((w, i) =>
      `<article class="way reveal" style="--d:${i * 0.1}s">
        <span class="why-ico">${ic(w.icon || 'briefcase')}</span>
        <h3>${esc(w.title)}</h3><p>${esc(w.text)}</p>
        <ul>${(w.points || []).map((t) => `<li>${ic('check')}${esc(t)}</li>`).join('')}</ul>
        <a href="#contact" class="btn btn-ghost" data-magnetic>Get a quote${ic('arrow-r')}</a>
      </article>`).join('');

    /* process */
    const stepsEl = $('#steps');
    if (stepsEl && !stepsEl.hasAttribute('data-static')) stepsEl.insertAdjacentHTML('beforeend', (S.process || []).map((s, i) =>
      `<li class="step reveal" style="--d:${i * 0.08}s"><b>${pad(i)}</b><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>${(s.get || []).length ? `<div class="step-get"><small>You get</small><ul>${s.get.map((g) => `<li>${ic('check')}${esc(g)}</li>`).join('')}</ul></div>` : ''}</li>`
    ).join(''));

    /* filters + projects */
    const names = { web: 'Websites', wordpress: 'WordPress', book: 'Books & Authors', growth: 'Marketing', design: 'Design' };
    const projects = S.projects || [];
    const counts = { all: projects.length };
    projects.forEach((p) => (p.filters || []).forEach((f) => { counts[f] = (counts[f] || 0) + 1; }));
    const keys = ['all', ...Object.keys(names).filter((k) => counts[k])];
    el$('#filters').innerHTML = keys.map((k, i) =>
      `<button class="filter ${i === 0 ? 'on' : ''}" role="tab" aria-selected="${i === 0}" data-f="${k}">${k === 'all' ? 'All' : names[k]}<small>${counts[k]}</small></button>`
    ).join('');

    const play = '<span class="wk-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>';
    const mockup = (p, i) => {
      const f = p.filters || [], t = esc(p.title), short = esc(p.title.split(' ').slice(0, 2).join(' '));
      if (p.shot) {
        let host = p.host || ''; if (!host) { try { host = new URL(p.url).hostname.replace(/^www\./, ''); } catch (e) {} }
        return `<div class="mk mk-shot"><div class="mk-bar"><i></i><i></i><i></i><span>${esc(host)}</span></div><img src="${esc(p.shot)}" alt="" loading="lazy" decoding="async"></div>`;
      }
      if (p.poster || p.image) return `<img class="wk-img" src="${esc(p.poster || p.image)}" alt="" loading="lazy" decoding="async">${p.video ? play : ''}`;
      if (f.includes('web')) {
        let host = ''; try { host = new URL(p.url).hostname.replace(/^www\./, ''); } catch (e) {}
        return `<div class="mk mk-web v${i % 3}"><div class="mk-bar"><i></i><i></i><i></i><span>${esc(host)}</span></div><div class="mk-page"><div class="mk-nav"><b>${short}</b><u></u><u></u><u></u></div><div class="mk-hero"><div class="mk-copy"><h4>${t}</h4><s></s><s></s><em></em></div><div class="mk-img"></div></div><div class="mk-tiles"><s></s><s></s><s></s></div></div></div>`;
      }
      if (f.includes('book')) return `<div class="mk mk-book"><div class="mk-cover"><small>${esc((p.tags || [])[0] || '')}</small><h4>${t}</h4><i></i></div></div>`;
      if (f.includes('growth') || f.includes('marketing')) return `<div class="mk mk-mkt"><div class="mk-phone"><div class="mk-post"><span class="mk-av"></span><s></s></div><div class="mk-pic"></div><div class="mk-row"><i></i><i></i><s></s></div></div><div class="mk-chart"><b></b><b></b><b></b><b></b><b></b></div></div>`;
      return `<div class="mk mk-slide"><div class="mk-sl"><h4>${t}</h4><s></s><s></s><div class="mk-bars"><b></b><b></b><b></b><b></b></div></div></div>`;
    };
    el$('#workGrid').innerHTML = projects.map((p, i) =>
      `<article class="pw wk" data-filters="${(p.filters || []).join(' ')}">
        <button class="proj" data-i="${i}" style="--c1:${p.colors[0]};--c2:${p.colors[1]}" aria-label="${esc(p.title)} - open details">
          <div class="wk-art">
            ${mockup(p, i)}
            ${p.video ? '<span class="wk-chip">Trailer</span>' : (p.url ? '<span class="wk-chip"><i></i>Live site</span>' : '')}
          </div>
          <div class="wk-body">
            <small>${esc(p.label)}</small>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.text)}</p>
            <span class="wk-go">View details${ic('arrow-ur')}</span>
          </div>
        </button>
      </article>`).join('');

    /* packages */
    const pkEl = $('#pkGrid');
    if (pkEl) {
      const pkGroup = pkEl.dataset.group || '';
      pkEl.innerHTML = (S.packages || []).filter((p) => !pkGroup || p.group === pkGroup).map((p, i) =>
        `<article class="pk reveal ${p.popular ? 'pop' : ''}" style="--d:${i * 0.07}s">
          ${p.popular ? '<span class="pk-flag">Most asked for</span>' : ''}
          <h3>${esc(p.name)}</h3>
          <p class="pk-best">${esc(p.best)}</p>
          <div class="pk-price">${p.price ? esc(p.price) : '<em>Price on request</em>'}</div>
          <div class="pk-time">${ic('check')}${esc(p.time)}</div>
          <ul>${(p.points || []).map((t) => `<li>${ic('check')}${esc(t)}</li>`).join('')}</ul>
          <a href="contact.html" class="btn ${p.popular ? 'btn-primary' : 'btn-ghost'} wide" data-magnetic>Ask about this${ic('arrow-r')}</a>
        </article>`).join('');
    }

    /* industries */
    {
      const inds = S.industries || [];
      const chip = (g) => `<span class="ind-chip"><span class="ind-ico">${ic(g.icon || 'star')}</span><b>${esc(g.name)}</b><span class="ind-note">${esc(g.note)}</span></span>`;
      const row = (list, rev) => { const h = list.map(chip).join(''); return `<div class="marquee chips${rev ? ' rev' : ''}"><div class="marquee-track">${h}${h}</div></div>`; };
      const g = $('#indGrid');
      if (g) { g.classList.add('ind-marq'); g.innerHTML = row(inds, false) + row(inds.slice().reverse(), true); }
    }

    /* how I compare */
    const cmp = S.compare;
    if (cmp && $('#cmpTable')) {
      const cell = (v) => v === true ? `<span class="cmp-yes">${ic('check')}</span>`
        : v === false ? '<span class="cmp-no">&#8212;</span>'
          : `<span class="cmp-txt">${esc(v)}</span>`;
      el$('#cmpTable').innerHTML =
        `<div class="cmp-row cmp-head"><span></span>${cmp.cols.map((c, i) =>
          `<span class="${i === 0 ? 'mine' : ''}">${esc(c)}</span>`).join('')}</div>` +
        (cmp.rows || []).map((r, i) =>
          `<div class="cmp-row reveal" style="--d:${i * 0.05}s"><span class="cmp-label">${esc(r.label)}</span>${
            r.v.map((v, j) => `<span class="${j === 0 ? 'mine' : ''}">${cell(v)}</span>`).join('')}</div>`).join('');
    }

    /* what you get every time */
    el$('#trustGrid').innerHTML = (S.trust || []).map((w, i) =>
      `<div class="why-card reveal" style="--d:${i * 0.06}s"><span class="why-ico">${ic(w.icon || 'check')}</span><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div>`
    ).join('');

    /* code stack */
    el$('#stackGrid').innerHTML = (S.stack || []).map((g, i) =>
      `<div class="stk reveal" style="--d:${i * 0.06}s"><h3>${esc(g.group)}</h3>
        <div class="stk-tags">${(g.items || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div></div>`
    ).join('');

    /* website platforms */
    el$('#platGrid').innerHTML = (S.platforms || []).map((p, i) =>
      `<div class="plat reveal" style="--d:${i * 0.04}s"><b>${esc(p.name)}</b><span>${p.note || ''}</span></div>`
    ).join('');

    /* marquees */
    const fill = (id, items, copies) => {
      const half = Array.from({ length: copies }, () => items).flat();
      const html = half.map((t) => `<span class="m-item">${esc(t)}</span>`).join('');
      el$(id).innerHTML = html + html;
    };
    fill('#marqueeTop', ['Websites', 'E-commerce', 'AI Solutions', 'WordPress', 'Full Stack', 'Book Launches', 'Press Releases', 'Media Kits', 'Social Media Management', 'UI/UX Design', 'SEO'], 2);
    const tools = S.tools || [];
    fill('#toolsA', tools, 2);
    fill('#toolsB', tools.slice().reverse(), 2);
    fill('#footMarq', ["Let's build something great", "Let's talk"], 2);

    /* faq */
    if (!(el$('#faqList').hasAttribute && el$('#faqList').hasAttribute('data-static'))) el$('#faqList').innerHTML = (S.faqs || []).map((f, i) =>
      `<div class="faq-item reveal ${i === 0 ? 'open' : ''}" style="--d:${i * 0.06}s">
        <button class="faq-q" aria-expanded="${i === 0}"><span>${esc(f.q)}</span><span class="faq-ico">${ic('plus')}</span></button>
        <div class="faq-a"><div><p>${esc(f.a)}</p></div></div>
      </div>`).join('');

    /* contact chips */
    el$('#needChips').innerHTML = ['Website', 'E-commerce store', 'AI solution', 'Book launch', 'Press release', 'Media kit', 'Social media', 'UI/UX design', 'SEO / speed', 'Not sure yet']
      .map((t) => `<button type="button" class="chip-opt" aria-pressed="false">${t}</button>`).join('');
  }

  /* ---------- Preloader ---------- */
  let started = false;
  function afterLoad() {
    if (started) return;
    started = true;
    document.body.classList.remove('loading');
    const pre = $('#preloader');
    if (pre) { pre.classList.add('done'); setTimeout(() => pre.remove(), 1600); }
    if (window.FX && FX.afterLoad) FX.afterLoad();
    reveals();
    counters();
    typer();
  }
  function preloader() {
    const num = $('#preNum'), bar = $('#preBar');
    let seen = false; try { seen = !!sessionStorage.getItem('ms-seen'); sessionStorage.setItem('ms-seen', '1'); } catch (e) {}
    const dur = reduce ? 150 : (seen ? 260 : 1900);
    const t0 = performance.now();
    (function tick(t) {
      const p = clamp((t - t0) / dur, 0, 1);
      num.textContent = Math.round(ease(p) * 100);
      bar.style.transform = `scaleX(${p})`;
      if (p < 1) requestAnimationFrame(tick); else setTimeout(afterLoad, 180);
    })(t0);
    setTimeout(afterLoad, 4000); /* safety net */
  }

  /* ---------- Reveal on scroll ---------- */
  function reveals() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal').forEach((el) => io.observe(el));
    const cc = $('#codeCard');
    if (cc) {
      const io2 = new IntersectionObserver((en) => { if (en[0].isIntersecting) { cc.classList.add('in'); io2.disconnect(); } }, { threshold: 0.3 });
      io2.observe(cc);
    }
  }

  /* ---------- Counters ---------- */
  function counters() {
    const els = $$('[data-count]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '';
        if (reduce) { el.textContent = end + suf; return; }
        const t0 = performance.now(), dur = 1600;
        (function step(t) {
          const p = clamp((t - t0) / dur, 0, 1);
          el.textContent = Math.round(ease(p) * end) + suf;
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.5 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Typing roles ---------- */
  function typer() {
    const el = $('#typed'), roles = S.roles || [];
    if (!el || !roles.length) return;
    if (reduce) { el.textContent = roles[0]; return; }
    let i = 0, j = 0, del = false;
    (function step() {
      const word = roles[i];
      el.textContent = word.slice(0, j);
      let t = del ? 36 : 75;
      if (!del && j === word.length) { del = true; t = 1500; }
      else if (del && j === 0) { del = false; i = (i + 1) % roles.length; t = 350; }
      else j += del ? -1 : 1;
      setTimeout(step, t);
    })();
  }

  /* ---------- Hero particle network ---------- */
  function network() {
    const cv = $('#net'), hero = $('#home');
    if (!cv || !hero) return;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, pts = [], raf = 0, running = false;
    const mouse = { x: -999, y: -999 };

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(clamp((w * h) / 15000, 26, 90));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: Math.random() * 1.6 + 0.6
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      const light = document.documentElement.dataset.theme === 'light';
      const c = light ? '70,60,170' : '150,170,255';
      const m = light ? '8,145,178' : '34,211,238';
      for (const p of pts) {
        if (!reduce) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 14000) { const f = (1 - d2 / 14000) * 0.9; p.x += (dx / Math.sqrt(d2 || 1)) * f; p.y += (dy / Math.sqrt(d2 || 1)) * f; }
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = `rgba(${c},.7)`; ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = Math.hypot(dx, dy);
          if (d < 125) { ctx.strokeStyle = `rgba(${c},${(1 - d / 125) * 0.28})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
        }
        const dm = Math.hypot(pts[i].x - mouse.x, pts[i].y - mouse.y);
        if (dm < 170) { ctx.strokeStyle = `rgba(${m},${(1 - dm / 170) * 0.6})`; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
    }
    function loop() { if (!running) return; draw(); raf = requestAnimationFrame(loop); }
    function start() { if (running || reduce) return; running = true; loop(); }
    function stop() { running = false; cancelAnimationFrame(raf); }

    size(); draw();
    let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { size(); draw(); }, 200); });
    new IntersectionObserver((en) => { en[0].isIntersecting ? start() : stop(); }).observe(hero);
    hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
    document.addEventListener('visibilitychange', () => { document.hidden ? stop() : start(); });
  }

  /* ---------- 3D tilt, magnetic buttons, spotlight ---------- */
  function tilt(el, max) {
    if (!finePointer || reduce) return;
    let raf;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg)`;
        el.style.setProperty('--gx', x * 100 + '%');
        el.style.setProperty('--gy', y * 100 + '%');
      });
    });
    el.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); el.style.transform = ''; });
  }
  function interactions() {
    $$('[data-tilt]').forEach((el) => tilt(el, +el.dataset.tilt || 8));
    $$('.proj').forEach((el) => tilt(el, 6));
    if (finePointer && !reduce) {
      $$('[data-magnetic]').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.22}px,${(e.clientY - (r.top + r.height / 2)) * 0.3}px)`;
        });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
      });
      /* floating chips follow the mouse a little */
      const hero = $('#home'), chips = $$('.chip[data-depth]');
      if (hero) hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        const mx = (e.clientX - r.left) / r.width - 0.5, my = (e.clientY - r.top) / r.height - 0.5;
        chips.forEach((c) => { const d = +c.dataset.depth; c.style.setProperty('--px', mx * d + 'px'); c.style.setProperty('--py', my * d + 'px'); });
      }, { passive: true });
    }
    /* spotlight glow that follows the mouse */
    $$('.stat, .svc-item').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', e.clientX - r.left + 'px');
        el.style.setProperty('--my', e.clientY - r.top + 'px');
      }, { passive: true });
    });
  }

  /* ---------- Custom cursor ---------- */
  function cursor() {
    if (!finePointer || reduce) return;
    document.documentElement.classList.add('has-cursor');
    const dot = $('#cursorDot'), ring = $('#cursorRing'), lab = $('#cursorLabel');
    let x = -100, y = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; dot.style.transform = `translate(${x}px,${y}px)`; }, { passive: true });
    (function loop() {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('pointerover', (e) => {
      const t = e.target.closest ? e.target.closest('[data-cursor],a,button,input,textarea,label') : null;
      const l = t && t.dataset.cursor;
      ring.classList.toggle('hot', !!t && !l);
      ring.classList.toggle('label', !!l);
      lab.textContent = l || '';
    });
  }

  /* ---------- Navigation: indicator, scroll spy, mobile menu ---------- */
  function nav() {
    const pill = $('#navPill'), ind = $('#navInd'), links = $$('a[data-nav]', pill);
    let active = null;
    const moveTo = (a) => {
      if (!a || !a.offsetWidth) { ind.classList.remove('on'); return; }
      ind.style.width = a.offsetWidth + 'px';
      ind.style.transform = `translateX(${a.offsetLeft}px)`;
      ind.classList.add('on');
    };
    const setActive = (id) => {
      active = links.find((l) => l.dataset.nav === id) || null;
      links.forEach((l) => l.classList.toggle('active', l === active));
      moveTo(active);
    };
    links.forEach((l) => l.addEventListener('pointerenter', () => moveTo(l)));
    pill.addEventListener('pointerleave', () => moveTo(active));
    const map = { home: 'home', about: 'about', services: 'services', book: 'services', why: 'services', process: 'services', ways: 'toolbox', work: 'work', toolbox: 'toolbox', reviews: 'reviews', faq: 'reviews', terminal: null, cta: null, contact: null };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(map[e.target.id]); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    const page = document.body.dataset.page || '';
    if (page) setActive(page);
    else { Object.keys(map).forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); }); setActive('home'); }
    window.addEventListener('resize', () => moveTo(active));
    window.addEventListener('load', () => moveTo(active));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveTo(active));

    /* mobile menu */
    const burger = $('#burger'), mnav = $('#mnav');
    const setMenu = (open) => {
      mnav.classList.toggle('open', open);
      mnav.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', () => setMenu(!mnav.classList.contains('open')));
    $$('a', mnav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    return { closeMenu: () => setMenu(false), menuOpen: () => mnav.classList.contains('open') };
  }

  /* ---------- Scroll effects (progress bar, parallax, process line) ---------- */
  function scrollFx() {
    const bar = $('#progress'), fillEl = $('#stepsFill'), steps = $$('.step'), stepsBox = $('#steps');
    const par = $$('[data-parallax]');
    let ticking = false;
    function update() {
      ticking = false;
      const root = document.documentElement, vh = window.innerHeight;
      bar.style.transform = `scaleX(${root.scrollTop / ((root.scrollHeight - root.clientHeight) || 1)})`;
      if (!reduce) {
        par.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < -100 || r.top > vh + 100) return;
          el.style.translate = `0 ${((r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax)).toFixed(1)}px`;
        });
      }
      if (stepsBox) {
        const r = stepsBox.getBoundingClientRect();
        const p = clamp((vh * 0.85 - r.top) / (vh * 0.45), 0, 1);
        fillEl.style.setProperty('--p', p);
        steps.forEach((s, i) => s.classList.toggle('on', p > (i + 0.2) / steps.length));
      }
    }
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------- Services + FAQ accordions ---------- */
  function accordions() {
    const wire = (selector, headSel) => {
      const items = $$(selector);
      items.forEach((item) => {
        $(headSel, item).addEventListener('click', () => {
          const open = item.classList.contains('open');
          items.forEach((i) => { i.classList.remove('open'); $(headSel, i).setAttribute('aria-expanded', 'false'); });
          if (!open) { item.classList.add('open'); $(headSel, item).setAttribute('aria-expanded', 'true'); }
        });
      });
    };
    wire('.svc-item', '.svc-head');
    wire('.faq-item', '.faq-q');
  }

  /* ---------- Code card (typing effect) ---------- */
  function codeCard() {
    if (!$('#codeBody')) return;
    const lines = [
      [['c-k', 'const'], ' michael ', ['c-k', '='], ' {'],
      ['  role: ', ['c-s', '"Developer & Launch Partner"'], ','],
      ['  builds: [', ['c-s', '"websites"'], ', ', ['c-s', '"stores"'], '],'],
      ['  launches: [', ['c-s', '"books"'], ', ', ['c-s', '"brands"'], ', ', ['c-s', '"products"'], '],'],
      ['  stack: [', ['c-s', '"WordPress"'], ', ', ['c-s', '"Shopify"'], ', ', ['c-s', '"Divi"'], '],'],
      ['  ai: ', ['c-b', 'true'], ','],
      ['  openToWork: ', ['c-b', 'true']],
      ['};'],
      [['c-m', "// let's build something great"]]
    ];
    let delay = 0.2;
    $('#codeBody').innerHTML = lines.map((parts) => {
      let n = 0;
      const html = parts.map((p) => {
        if (Array.isArray(p)) { n += p[1].length; return `<span class="${p[0]}">${esc(p[1])}</span>`; }
        n += p.length; return esc(p);
      }).join('');
      const out = `<span class="tl" style="--n:${n};--d:${delay.toFixed(2)}s">${html}</span>`;
      delay += n * 0.028 + 0.12;
      return out;
    }).join('');
  }

  /* ---------- Projects: filters + modal ---------- */
  function work() {
    if (!$('#workGrid') || !$('#modal')) return { isOpen: () => false, close() {}, prev() {}, next() {} };
    const wraps = $$('.pw'), projects = S.projects || [];
    const LIMIT = 9; let curF = 'all', expanded = false;
    const more = $('#wkMore');
    function applyFilter(animate) {
      let shown = 0, total = 0;
      wraps.forEach((w) => {
        const match = curF === 'all' || w.dataset.filters.split(' ').includes(curF);
        if (match) total++;
        const show = match && (expanded || total <= LIMIT);
        w.classList.toggle('hide', !show);
        w.classList.remove('pop');
        if (show) { shown++; if (animate) { void w.offsetWidth; w.style.setProperty('--d', (shown * 0.05) + 's'); w.classList.add('pop'); } }
      });
      if (more) {
        more.hidden = total <= LIMIT;
        more.textContent = expanded ? 'Show fewer projects' : `Show all ${total} projects`;
        more.setAttribute('aria-expanded', String(expanded));
      }
    }
    $$('.filter').forEach((btn) => btn.addEventListener('click', () => {
      $$('.filter').forEach((b) => { b.classList.toggle('on', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
      curF = btn.dataset.f; expanded = false; applyFilter(true);
    }));
    if (more) more.addEventListener('click', () => {
      expanded = !expanded; applyFilter(expanded);
      if (!expanded) { const g = $('#work'); if (g) g.scrollIntoView({ block: 'start' }); }
    });
    applyFilter(false);

    const modal = $('#modal');
    let cur = 0, opener = null;
    function fill(i) {
      cur = (i + projects.length) % projects.length;
      const p = projects[cur];
      $('#mArt').style.background = p.poster ? `linear-gradient(180deg,rgba(5,6,22,.1),rgba(5,6,22,.55)),url(${p.poster}) center/cover` : `linear-gradient(135deg,${p.colors[0]},${p.colors[1]})`;
      $('#mArt').innerHTML = p.shot ? `<img class="m-shot" src="${esc(p.shot)}" alt="Home page of ${esc(p.title)}">` : `<span class="proj-ico">${ic(p.icon || 'layout')}</span>`;
      $('#mLabel').textContent = p.label;
      $('#mTitle').textContent = p.title;
      $('#mText').textContent = p.text;
      $('#mTags').innerHTML = (p.tags || []).map((t) => `<span>${esc(t)}</span>`).join('');
      $('#mCta').innerHTML =
        (p.video ? `<button type="button" class="btn btn-primary" data-trailer="${esc(p.video)}" data-poster="${esc(p.poster || '')}" data-title="${esc(p.title)}">Watch the trailer${ic('arrow-r')}</button>` : '') +
        (p.url ? `<a class="btn btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener">View live site${ic('arrow-ur')}</a>` : '') +
        `<a class="btn btn-ghost" href="#contact" data-go>Start a similar project</a>`;
    }
    function open(i, from) {
      opener = from || null; fill(i);
      modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      setTimeout(() => $('.modal-x', modal).focus(), 50);
    }
    function close() {
      modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (opener) opener.focus({ preventScroll: true });
    }
    $$('.proj').forEach((b) => b.addEventListener('click', () => open(+b.dataset.i, b)));
    $$('[data-close]', modal).forEach((el) => el.addEventListener('click', close));
    $('#mPrev').addEventListener('click', () => fill(cur - 1));
    $('#mNext').addEventListener('click', () => fill(cur + 1));
    $('#mCta').addEventListener('click', (e) => { if (e.target.closest('[data-go]')) close(); });
    return { isOpen: () => modal.classList.contains('open'), close, prev: () => fill(cur - 1), next: () => fill(cur + 1) };
  }

  /* ---------- Reviews: moving wall of cards, each with a small headshot slot ---------- */
  function reviews() {
    const box = $('#reviewsBox');
    if (!box) return;
    const list = (S.reviews || []).filter((r) => r && r.text);
    const camera = '<svg class="rvc-cam" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.5h3l1.6-2.2h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13.3" r="3.1"/></svg>';
    const starRow = (n) => Array.from({ length: n }, (_, i) => `<i style="--s:${i}">${ic('star')}</i>`).join('');
    const avatar = (r) => {
      if (r.photo) return `<span class="rvc-av"><img src="${esc(r.photo)}" alt="" loading="lazy" decoding="async"></span>`;
      if (r.name) return `<span class="rvc-av"><b>${esc(r.name.trim().charAt(0).toUpperCase())}</b></span>`;
      return `<span class="rvc-av empty">${camera}</span>`;
    };
    const slots = list.length
      ? list
      : (S.services || []).slice(0, 10).map((s) => ({ empty: true, label: s.title }));
    const card = (r, i) => r.empty
      ? `<article class="rvc empty" style="--i:${i}">
           <header>${avatar({})}<span class="rvc-who"><b>Your name</b><small>${esc(r.label)}</small></span></header>
           <div class="rvc-stars">${starRow(5)}</div>
           <p>A real review from a real client goes here.</p>
           <footer>Your headshot goes in the circle</footer>
         </article>`
      : `<article class="rvc" style="--i:${i}">
           <header>${avatar(r)}<span class="rvc-who"><b>${esc(r.name || '')}</b><small>${esc(r.service || r.meta || r.role || '')}</small></span></header>
           <div class="rvc-stars">${starRow(Math.max(1, Math.min(5, r.stars || 5)))}</div>
           <p>${esc(r.short || r.text)}</p>
         </article>`;
    const html = slots.map(card).join('');
    const rowB = slots.slice().reverse().map((r, i) => card(r, i + 3)).join('');

    const avg = list.length ? list.reduce((s, r) => s + (r.stars || 5), 0) / list.length : 0;
    const st = (S.stats || []);
    const sv = (i) => st[i] ? `${st[i].value}${st[i].suffix || ''}` : '';
    const big = list.length
      ? `<div class="rvf-stars">${starRow(5)}</div>
         <h3 class="rvf-q">Real clients. Real words.</h3>
         <p class="rvf-by">Every card above came from a real buyer on Fiverr, with the name they use there. Read them, then ask me anything.</p>
         <ul class="rvf-stats">
           <li><b>${avg.toFixed(1)}</b><span>Average rating</span></li>
           <li><b>${list.length}</b><span>Reviews on this wall</span></li>
           ${st[0] ? `<li><b>${sv(0)}</b><span>${esc(st[0].label)}</span></li>` : ''}
           ${st[1] ? `<li><b>${sv(1)}</b><span>${esc(st[1].label)}</span></li>` : ''}
         </ul>
         <div class="rvf-btns"><a class="btn btn-primary" data-wa>Talk to me${ic('arrow-ur')}</a><a class="btn btn-glass" href="#book-call">Book a call</a></div>`
      : `<div class="rvf-av"><span class="rvc-av empty big">${camera}</span></div>
         <div class="rvf-stars">${starRow(5)}</div>
         <h3 class="rvf-q">Your words could be right here.</h3>
         <p class="rvf-by">These spots are empty on purpose. I would rather show you real words from real clients than write fake ones. Ask me and I will put you in touch with people I have worked for.</p>
         <div class="rvf-btns"><a class="btn btn-primary" data-wa>Ask for references${ic('arrow-ur')}</a><a class="btn btn-glass" href="#book-call">Book a call</a></div>`;

    const kcard = (r, i) => {
      const txt = r.short || r.text, L = txt.length;
      const cls = L <= 110 ? 's' : L <= 210 ? 'm' : L <= 300 ? 'l' : 'x';
      const stars = Math.max(1, Math.min(5, r.stars || 5));
      return `<article class="rvk len-${cls}" style="--h:${(i * 47) % 360}" aria-label="Review ${i + 1} of ${list.length}">
          <i class="rvk-q" aria-hidden="true">&ldquo;</i>
          <div class="rvk-stars" role="img" aria-label="${stars} out of 5 stars">${starRow(stars)}</div>
          <p>${esc(txt)}</p>
          <footer>${avatar(r)}<span class="rvk-who"><b>${esc(r.name || '')}</b><small>${esc(r.service || '')}</small></span></footer>
        </article>`;
    };
    const reel = `<div class="rvs" id="rvScene" style="--n:${list.length}">
        <div class="rvs-stick">
          <div class="rvs-glow" aria-hidden="true"></div>
          <div class="rvs-side">
            <div class="rvs-count"><b class="rvs-num">01</b><span>/ ${String(list.length).padStart(2, '0')}</span></div>
            <div class="rvs-bar" aria-hidden="true"><i></i></div>
            <p class="rvs-lab"><b>${avg.toFixed(1)}</b> average<br>from Fiverr buyers</p>
          </div>
          <div class="rvs-deck">${list.map(kcard).join('')}</div>
          <div class="rvs-rail" aria-label="Jump to a review">${list.map((r, i) => `<button class="rvs-dot${i ? '' : ' on'}" type="button" aria-label="Review ${i + 1}"></button>`).join('')}</div>
          <p class="rvs-hint" aria-hidden="true"><i></i>Keep scrolling</p>
          <a class="rvs-skip" href="#rvAfter">Skip reviews</a>
        </div>
      </div>`;
    const wall = `<div class="rvw" aria-label="Client reviews">
        <div class="rvw-row a">${html}${html}</div>
        <div class="rvw-row b">${rowB}${rowB}</div>
      </div>`;
    box.innerHTML = `${list.length ? reel : wall}
      <div class="wrap" id="rvAfter">
        <div class="rvf reveal${list.length ? '' : ' is-empty'}">
          <i class="rvf-fl f1">${ic('star')}</i><i class="rvf-fl f2">${ic('star')}</i><i class="rvf-fl f3">${ic('star')}</i><i class="rvf-fl f4">${ic('star')}</i><i class="rvf-fl f5">${ic('star')}</i>
          <span class="rvf-badge">Real reviews only</span>
          <div class="rvf-art" data-art="${list.length ? 'wave' : 'sign'}" aria-hidden="true"></div>
          <div class="rvf-body">${big}</div>
        </div>
      </div>`;
    if (window.initReviewScene) window.initReviewScene(box);
    wireLinks();
    if (window.ART && ART.init) ART.init();
    const sec = $('#reviews');
    if (sec && 'IntersectionObserver' in window) {
      new IntersectionObserver((en) => sec.classList.toggle('rv-on', en[0].isIntersecting), { rootMargin: '120px' }).observe(sec);
    } else if (sec) sec.classList.add('rv-on');
  }

  /* ---------- Theme ---------- */
  function theme() {
    const meta = $('meta[name="theme-color"]');
    const sync = (t) => {
      $$('#themeSwitch button').forEach((b) => b.classList.toggle('on', b.dataset.set === t));
      if (meta) meta.setAttribute('content', t === 'light' ? '#f5f5fb' : '#07070b');
    };
    const current = () => document.documentElement.getAttribute('data-theme') || 'dark';
    function set(t, origin) {
      const apply = () => {
        document.documentElement.setAttribute('data-theme', t);
        try { localStorage.setItem('dt-theme', t); } catch (e) { /* ignore */ }
        sync(t);
      };
      if (document.startViewTransition && !reduce && origin) {
        const { x, y } = origin;
        const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        const vt = document.startViewTransition(apply);
        vt.ready.then(() => document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
          { duration: 750, easing: 'cubic-bezier(.2,.8,.2,1)', pseudoElement: '::view-transition-new(root)' }
        )).catch(() => {});
      } else apply();
    }
    sync(current());
    const toggle = (el) => {
      const r = el.getBoundingClientRect();
      set(current() === 'dark' ? 'light' : 'dark', { x: r.left + r.width / 2, y: r.top + r.height / 2 });
    };
    $('#themeBtn').addEventListener('click', (e) => toggle(e.currentTarget));
    $$('#themeSwitch button').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.set === current()) return;
      const r = b.getBoundingClientRect();
      set(b.dataset.set, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
    }));
    return { toggle: () => toggle($('#themeBtn')) };
  }

  /* ---------- Contact form ---------- */
  function form() {
    if (!$('#form')) return;
    const f = $('#form'), note = $('#formNote');
    $$('.chip-opt').forEach((c) => c.addEventListener('click', () => {
      const on = c.classList.toggle('on'); c.setAttribute('aria-pressed', String(on));
    }));
    $$('input,textarea', f).forEach((el) => el.addEventListener('input', () => el.classList.remove('bad')));
    const say = (msg, cls) => { note.textContent = msg; note.className = 'form-note ' + (cls || ''); };
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = (n) => f.elements[n].value.trim();
      const name = v('name'), email = v('email'), link = v('link'), msg = v('msg');
      let bad = false;
      [['name', !name], ['email', !/^\S+@\S+\.\S+$/.test(email)], ['msg', !msg]].forEach(([n, isBad]) => {
        f.elements[n].classList.toggle('bad', isBad); if (isBad) bad = true;
      });
      if (bad) { say('Please fill in the highlighted fields.', 'err'); return; }
      const needs = $$('.chip-opt.on').map((c) => c.textContent).join(', ') || 'Not sure yet';
      const text = `Hi Michael, I'm ${name}.\nWhat I need: ${needs}\n${link ? 'My current site: ' + link + '\n' : ''}About my project: ${msg}\nMy email: ${email}`;
      const btn = $('button[type=submit]', f), old = btn.innerHTML;
      const old2 = $('#formAfter'); if (old2) old2.remove();
      /* fallback if the email service cannot be reached: the old way, through WhatsApp or the email app */
      const fallback = () => {
        if (waNum) { window.open(waLink(text), '_blank', 'noopener'); say('I could not send it from here, so I opened WhatsApp. Just press send and I will reply soon.', 'ok'); }
        else if (S.email) { location.href = `mailto:${S.email}?subject=${encodeURIComponent('New project request from ' + name)}&body=${encodeURIComponent(text)}`; say('Opening your email app. Just press send.', 'ok'); }
        else say('Something went wrong. Please try again in a moment.', 'err');
      };
      if (f.elements._honey && f.elements._honey.value) { say('Thank you. Your message was sent.', 'ok'); return; }
      if (!S.email) { fallback(); return; }
      btn.disabled = true; btn.innerHTML = 'Sending...'; say('', '');
      fetch('https://formsubmit.co/ajax/' + encodeURIComponent(S.email), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'New project request from ' + name,
          _replyto: email, _template: 'table', _captcha: 'false',
          Name: name, Email: email, 'What they need': needs, 'Their current site': link || 'Not given', 'About the project': msg,
          Page: location.href
        })
      }).then((r) => r.json().catch(() => ({}))).then((d) => {
        const ok = d && (d.success === true || d.success === 'true');
        if (!ok) throw new Error('not sent');
        say('Thank you, ' + name.split(' ')[0] + '. Your message is sent and I will reply by email soon.', 'ok');
        toast('Message sent');
        f.reset(); $$('.chip-opt.on').forEach((c) => { c.classList.remove('on'); c.setAttribute('aria-pressed', 'false'); });
        if (waNum) {
          const p = document.createElement('p'); p.id = 'formAfter'; p.className = 'form-after';
          p.innerHTML = `Want a faster answer? <a href="${waLink(text)}" target="_blank" rel="noopener">Send the same message on WhatsApp</a>`;
          note.after(p);
        }
      }).catch(() => fallback()).finally(() => { btn.disabled = false; btn.innerHTML = old; });
    });
  }

  /* ---------- Floating WhatsApp bubble ---------- */
  function fab() {
    if (!$('#fabWrap')) return;
    const bubble = $('#fabBubble');
    let dismissed = false;
    try { dismissed = sessionStorage.getItem('dt-fab') === '1'; } catch (e) { /* ignore */ }
    if (!dismissed) {
      setTimeout(() => { bubble.classList.add('show'); requestAnimationFrame(() => requestAnimationFrame(() => bubble.classList.add('in'))); }, 6000);
      setTimeout(() => bubble.classList.remove('in'), 17000);
    }
    $('#fabClose').addEventListener('click', () => {
      bubble.classList.remove('in', 'show');
      try { sessionStorage.setItem('dt-fab', '1'); } catch (e) { /* ignore */ }
    });
  }

  /* ---------- Quick menu (Ctrl/Cmd + K) ---------- */
  function palette(api) {
    const box = $('#cmdk'), input = $('#cmdInput'), listEl = $('#cmdList');
    const go = (id) => () => document.getElementById(id).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    const all = [
      { t: 'Go to Home', k: 'Section', run: go('home') },
      { t: 'Go to About', k: 'Section', run: go('about') },
      { t: 'Go to Services', k: 'Section', run: go('services') },
      { t: 'Go to My Work', k: 'Section', run: go('work') },
      { t: 'Go to Toolbox', k: 'Section', run: go('toolbox') },
      { t: 'Go to Reviews', k: 'Section', run: go('reviews') },
      { t: 'Go to FAQ', k: 'Section', run: go('faq') },
      { t: 'Start a project (Contact)', k: 'Section', run: go('contact') },
      { t: 'Switch light / dark mode', k: 'Action', run: () => api.theme.toggle() }
    ];
    if (waNum) all.push({ t: 'Chat on WhatsApp', k: 'Action', run: () => window.open(waLink(), '_blank', 'noopener') });
    if (S.email) all.push({ t: 'Send me an email', k: 'Action', run: () => { location.href = 'mailto:' + S.email; } });
    let shown = [], sel = 0;
    const draw = () => {
      listEl.innerHTML = shown.length
        ? shown.map((c, i) => `<li class="${i === sel ? 'sel' : ''}" data-i="${i}">${ic(c.k === 'Section' ? 'arrow-r' : 'zap')}${esc(c.t)}<small>${c.k}</small></li>`).join('')
        : '<li class="none">Nothing found</li>';
      const s = $('.sel', listEl); if (s) s.scrollIntoView({ block: 'nearest' });
    };
    const filter = () => {
      const q = input.value.trim().toLowerCase();
      shown = all.filter((c) => c.t.toLowerCase().includes(q)); sel = 0; draw();
    };
    const open = () => { box.classList.add('open'); box.setAttribute('aria-hidden', 'false'); input.value = ''; filter(); setTimeout(() => input.focus(), 50); };
    const close = () => { box.classList.remove('open'); box.setAttribute('aria-hidden', 'true'); };
    const run = (i) => { const c = shown[i]; if (!c) return; close(); setTimeout(c.run, 120); };
    input.addEventListener('input', filter);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); draw(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); draw(); }
      else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
    });
    listEl.addEventListener('click', (e) => { const li = e.target.closest('li[data-i]'); if (li) run(+li.dataset.i); });
    listEl.addEventListener('pointermove', (e) => { const li = e.target.closest('li[data-i]'); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; draw(); } });
    $$('[data-close]', box).forEach((el) => el.addEventListener('click', close));
    $('#cmdBtn').addEventListener('click', open);
    return { open, close, isOpen: () => box.classList.contains('open') };
  }

  /* ---------- Boot ---------- */
  function init() {
    wireLinks();
    photos();
    render();
    codeCard();
    wireLinks();            /* links created by render() */
    photos();
    const navApi = nav();
    const themeApi = theme();
    const workApi = work();
    reviews();
    accordions();
    form();
    fab();
    cursor();
    interactions();
    scrollFx();
    const pal = palette({ theme: themeApi });
    if (window.FX) FX.init({ theme: themeApi });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.isOpen() ? pal.close() : pal.open(); return; }
      if (e.key === 'Escape') {
        if (pal.isOpen()) pal.close();
        else if (workApi.isOpen()) workApi.close();
        else if (navApi.menuOpen()) navApi.closeMenu();
      }
      if (workApi.isOpen()) {
        if (e.key === 'ArrowLeft') workApi.prev();
        if (e.key === 'ArrowRight') workApi.next();
      }
    });

    preloader();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
