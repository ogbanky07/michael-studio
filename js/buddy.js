/* ==========================================================
   PIXEL - the studio robot
   ----------------------------------------------------------
   A small character who lives in the bottom left corner of
   every page. He watches the cursor, blinks, leans when you
   scroll, waves when you click him, and says something
   different depending on which part of the site you are in.

   Written in plain JavaScript with no libraries. Everything
   he does is a CSS transform driven by one shared animation
   frame, so he stays cheap to run on a phone.

   He switches himself off completely when the visitor has
   asked their system for reduced motion, and the visitor can
   send him away with the small x. That choice is remembered.
   ========================================================== */
(function () {
  'use strict';

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* Visitors who sent him away stay rid of him. */
  var dismissed = false;
  try { dismissed = localStorage.getItem('ms-buddy') === 'off'; } catch (e) {}
  if (reduce || dismissed) return;

  /* ---------------------------------------------------- what he says */
  var HELLO = [
    "Hi. I'm Pixel. I keep an eye on this place.",
    "Hey there. Have a look around.",
    "Welcome in. Ask Michael anything."
  ];

  var LINES = {
    home: ["Michael builds it, then he launches it.", "Scroll on. There is a lot down there."],
    proj: ["Hover a row. A preview follows you around."],
    halves: ["Two halves. Pick whichever one you need.", "Most studios only do one of these."],
    numbers: ["Real numbers. Not made up ones.", "Clients from all over the world."],
    statement: ["That is the whole promise, really."],
    services: ["Everything on the build side lives here.", "Tap any one of them to open it up."],
    stack: ["This is the stuff he actually writes in."],
    book: ["Got a book coming? This part is for you.", "Press, trailers, tours. The lot."],
    toolbox: ["Whatever your site runs on, he can work on it."],
    process: ["Five steps. No surprises."],
    work: ["Pick a filter to see just one kind of work.", "Click a card to open the details."],
    why: ["No account managers. Just Michael."],
    ways: ["Fixed price, hourly, launch or monthly."],
    reviews: ["Want references? Just ask Michael."],
    faq: ["Question not answered? Just ask him."],
    terminal: ["Try typing help. Go on.", "This one is a real terminal. Have a play."],
    contact: ["This is the part that matters. Say hello.", "He replies properly, not with a template."],
    cta: ["Go on. It is one message."]
  };

  var TIPS = [
    "Press Ctrl and K for the quick menu.",
    "There is a real terminal on the About page.",
    "The moon button up top switches the lights.",
    "He has worked in six countries so far.",
    "He does the marketing too, not just the code.",
    "Books, sites, stores. Same person.",
    "Click me again. I do not mind."
  ];

  /* ---------------------------------------------------- build him */
  var wrap = document.createElement('div');
  wrap.className = 'buddy';
  wrap.innerHTML =
    '<div class="buddy-say" id="buddySay" role="status" aria-live="polite"><span></span></div>' +
    '<button class="buddy-hide" id="buddyHide" aria-label="Hide Pixel">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
    '</button>' +
    '<button class="buddy-btn" id="buddyBtn" aria-label="Chat with Pixel the studio robot" aria-haspopup="dialog">' +
      '<svg class="buddy-svg" viewBox="0 0 120 150" aria-hidden="true">' +
        '<ellipse class="b-shadow" cx="60" cy="140" rx="30" ry="6"/>' +
        '<g class="b-all">' +
          '<g class="b-arm b-arm-l"><rect x="20" y="92" width="12" height="30" rx="6"/></g>' +
          '<g class="b-arm b-arm-r"><rect x="88" y="92" width="12" height="30" rx="6"/></g>' +
          '<rect class="b-body" x="32" y="86" width="56" height="44" rx="17"/>' +
          '<rect class="b-chest" x="50" y="100" width="20" height="14" rx="5"/>' +
          '<line class="b-ant" x1="60" y1="32" x2="60" y2="18"/>' +
          '<polygon class="b-star" points="60,6 62.6,13.4 70.4,13.8 64.3,18.6 66.4,26.1 60,21.6 53.6,26.1 55.7,18.6 49.6,13.8 57.4,13.4"/>' +
          '<rect class="b-head" x="26" y="32" width="68" height="52" rx="19"/>' +
          '<rect class="b-visor" x="34" y="44" width="52" height="28" rx="14"/>' +
          '<g class="b-eyes">' +
            '<circle class="b-eye" cx="49" cy="58" r="5.4"/>' +
            '<circle class="b-eye" cx="71" cy="58" r="5.4"/>' +
          '</g>' +
          '<path class="b-smile" d="M52 68q8 6 16 0"/>' +
        '</g>' +
      '</svg>' +
    '</button>';
  document.body.appendChild(wrap);

  var btn = wrap.querySelector('#buddyBtn');
  var all = wrap.querySelector('.b-all');
  var eyes = wrap.querySelector('.b-eyes');
  var say = wrap.querySelector('#buddySay');
  var sayText = say.querySelector('span');

  /* ---------------------------------------------------- speech */
  var sayTimer;
  var chatOpen = false;
  function speak(text, hold) {
    if (!text || chatOpen) return;
    sayText.textContent = text;
    say.classList.add('on');
    clearTimeout(sayTimer);
    sayTimer = setTimeout(function () { say.classList.remove('on'); }, hold || 4200);
  }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  /* ---------------------------------------------------- eyes + lean */
  var mx = 0, my = 0, haveMouse = false, lean = 0, raf = 0;
  if (fine) {
    window.addEventListener('pointermove', function (e) {
      mx = e.clientX; my = e.clientY; haveMouse = true;
      if (!raf) raf = requestAnimationFrame(frame);
    }, { passive: true });
  }
  window.addEventListener('scroll', function () {
    var h = document.documentElement.scrollHeight - innerHeight;
    lean = h > 0 ? (scrollY / h) * 2 - 1 : 0;
    if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });

  function frame() {
    raf = 0;
    if (haveMouse) {
      var r = btn.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height * 0.38;
      var dx = mx - cx, dy = my - cy;
      var d = Math.sqrt(dx * dx + dy * dy) || 1;
      var reach = Math.min(d, 260) / 260;
      eyes.style.transform = 'translate(' + (dx / d * 3.4 * reach).toFixed(2) + 'px,' +
                                            (dy / d * 2.6 * reach).toFixed(2) + 'px)';
      all.style.transform = 'rotate(' + (dx / d * 3 * reach + lean * 2).toFixed(2) + 'deg)';
    } else {
      all.style.transform = 'rotate(' + (lean * 2).toFixed(2) + 'deg)';
    }
  }

  /* ---------------------------------------------------- blinking */
  (function blink() {
    setTimeout(function () {
      eyes.classList.add('shut');
      setTimeout(function () { eyes.classList.remove('shut'); }, 130);
      blink();
    }, 2200 + Math.random() * 4200);
  })();

  /* ---------------------------------------------------- reactions */
  function wave() {
    wrap.classList.remove('waving');
    void wrap.offsetWidth;          /* restart the animation */
    wrap.classList.add('waving');
  }
  btn.addEventListener('click', function () {
    wave();
    toggleChat();
  });


  /* ---------------------------------------------------- chat helper
     A simple question-and-answer helper. No server, no cost.
     It only says things that are true about Michael's work, and
     anything it cannot answer goes to his WhatsApp.
     To change an answer, edit the KB list below. */
  var S = window.SITE || {};
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function waUrl(text) { return S.whatsapp ? 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(text) : 'contact.html'; }
  function pk(name) { return (S.packages || []).filter(function (p) { return p.name === name; })[0]; }
  var onHome = /(^|\/)(index\.html)?$/.test(location.pathname);
  var CALL = onHome ? '#book-call' : (/contact\.html$/.test(location.pathname) ? '#book-call' : 'contact.html#book-call');
  var bk = S.booking || {};
  var hours = (bk.from === 0 && bk.to === 24) ? 'any day, any time' : (bk.from != null ? 'Monday to Friday, ' + bk.from + ':00 to ' + bk.to + ':00 Lagos time' : 'on weekdays');
  var starter = pk('Starter Site'), biz = pk('Business Site');
  var times = (starter && biz) ? 'A simple starter site is usually ' + esc(starter.time.toLowerCase()) + '. A full business site is usually ' + esc(biz.time.toLowerCase()) + '. A launch campaign depends on your date.' : 'It depends on the size of the job. Most websites take a few weeks.';

  var KB = [
    { k: ['hello', 'hi ', 'hey', 'good morning', 'good evening', 'howdy'], a: "Hi! I'm Pixel. Ask me about Michael's work, or tap one of the buttons.", c: ['What do you do?', 'How much?', 'Book a call'] },
    { k: ['what do you do', 'services', 'offer', 'help with', 'what can', 'do you do', 'what does'], a: 'Michael builds <b>websites and online stores</b> (WordPress, Wix, Squarespace, Shopify and more), does <b>AI chat tools and automations</b>, and runs <b>book launches</b>: press releases, press kits, media kits, trailers and early reader campaigns.<br><a href="services.html">See the building side</a> · <a href="launch.html">See the launch side</a>', c: ['How much?', 'How long?', 'Book a call'] },
    { k: ['price', 'cost', 'how much', 'charge', 'rate', 'quote', 'budget', 'cheap', 'expensive', 'fee'], a: "Price depends on what you need, so Michael quotes each job properly. He can work for a fixed price, by the hour, as a launch package, or monthly. Tell him your idea and he will give you a clear number.", c: ['Book a call', 'Message Michael', 'How long?'] },
    { k: ['pay', 'payment', 'invoice', 'deposit', 'paypal', 'wise', 'bank', 'transfer'], a: "Payment is simple: just ask Michael. Message him on WhatsApp or email and he will explain how it works for your country and your project.", c: ['Message Michael', 'Book a call'] },
    { k: ['how long', 'time', 'deadline', 'fast', 'quick', 'when', 'turnaround', 'delivery', 'days', 'weeks', 'urgent'], a: times + ' If you are in a hurry, say so and he will tell you honestly what is possible.', c: ['Book a call', 'Message Michael'] },
    { k: ['book', 'call', 'meeting', 'schedule', 'appointment', 'talk', 'zoom', 'meet'], a: 'Yes! A 30 minute call, free. Pick a day and time that suits you, in your own time zone. Michael is free ' + hours + '.<br><a href="' + CALL + '">Open the calendar</a>', c: ['Message Michael', 'What do you do?'] },
    { k: ['app', 'mobile app', 'android', 'ios', 'flutter', 'react native'], a: 'Michael does not build mobile apps. He builds websites, online stores, AI tools and does launch work. If a website could solve your problem, he is the right person.', c: ['What do you do?', 'Message Michael'] },
    { k: ['author', 'novel', 'press release', 'press kit', 'media kit', 'trailer', 'arc', 'publicity', 'publicist', 'launch', 'my book'], a: 'Book launches are a big part of what Michael does: press releases, press kits, media kits, trailers, early reader (ARC) campaigns and author websites. You can even try the <a href="launch.html#planner-sec">launch planner</a>. Pick your release date and get a dated plan.', c: ['How much?', 'Book a call'] },
    { k: ['wordpress', 'wix', 'squarespace', 'shopify', 'woocommerce', 'bigcommerce', 'store', 'shop', 'ecommerce', 'e-commerce', 'website', 'site'], a: 'Yes, Michael works on all of those: WordPress, Wix, Squarespace, Shopify, WooCommerce and BigCommerce, or custom code when a job needs it. New builds, redesigns and fixes.<br><a href="services.html">See the packages</a>', c: ['How much?', 'How long?', 'Book a call'] },
    { k: ['ai', 'chatbot', 'automation', 'automate', 'openai', 'claude', 'gpt'], a: 'Yes. Michael builds AI chat assistants, search over your own documents, and automations that save repeat work. Tell him what you want to automate and he will say if it is a good fit.', c: ['Message Michael', 'Book a call'] },
    { k: ['where', 'country', 'countries', 'location', 'based', 'lagos', 'nigeria', 'time zone', 'timezone'], a: "Michael is in Lagos, Nigeria, and has worked with clients in more than 10 countries. He works over WhatsApp and email, so time zones are not a problem.", c: ['Book a call', 'Message Michael'] },
    { k: ['contact', 'whatsapp', 'email', 'phone', 'number', 'reach', 'message michael'], a: 'The quickest way is WhatsApp' + (S.whatsapp ? ' on +' + esc(S.whatsapp.replace(/^(\d{3})(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3 $4')) : '') + (S.email ? ', or email ' + esc(S.email) : '') + '.', c: ['Book a call'] , wa: true },
    { k: ['review', 'testimonial', 'reference', 'proof', 'trust', 'experience', 'portfolio', 'examples', 'past work'], a: 'You can see real projects on the <a href="work.html">Work page</a>. If you want references from past clients, ask Michael and he will put you in touch.', c: ['Message Michael', 'Book a call'] },
    { k: ['tip', 'advice', 'learn', 'free'], a: 'There is a page of free tips on websites, stores and book launches. <a href="tips.html">Open the tips</a>', c: ['What do you do?'] },
    { k: ['thank', 'thanks', 'great', 'cool', 'nice', 'ok', 'okay'], a: "You're welcome! Anything else you want to know?", c: ['What do you do?', 'Book a call'] },
    { k: ['bye', 'goodbye', 'later'], a: 'Bye! Come back any time.', c: [] }
  ];
  var CHIPS = ['What do you do?', 'How much?', 'How long?', 'Book a call', 'Message Michael'];

  var chat = document.createElement('div');
  chat.className = 'pxc'; chat.setAttribute('role', 'dialog'); chat.setAttribute('aria-label', 'Chat with Pixel'); chat.hidden = true;
  chat.innerHTML =
    '<div class="pxc-head"><span class="pxc-dot"></span><div><b>Pixel</b><small>Michael\'s helper. Replies right away.</small></div>' +
    '<button type="button" class="pxc-x" aria-label="Close chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>' +
    '<div class="pxc-log" id="pxcLog" aria-live="polite"></div>' +
    '<div class="pxc-chips" id="pxcChips"></div>' +
    '<form class="pxc-form" id="pxcForm" autocomplete="off"><input id="pxcIn" type="text" placeholder="Type your question..." aria-label="Type your question" maxlength="200"><button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>';
  wrap.appendChild(chat);
  var log = chat.querySelector('#pxcLog'), chipBox = chat.querySelector('#pxcChips'), inp = chat.querySelector('#pxcIn');

  function add(kind, html) {
    var d = document.createElement('div'); d.className = 'pxc-m ' + kind; d.innerHTML = html; log.appendChild(d);
    log.scrollTop = log.scrollHeight; return d;
  }
  function setChips(list) {
    chipBox.innerHTML = (list || []).map(function (c) { return '<button type="button">' + esc(c) + '</button>'; }).join('');
  }
  function find(q) {
    q = ' ' + q.toLowerCase().replace(/[^a-z0-9\s+-]/g, ' ') + ' ';
    var best = null, score = 0;
    KB.forEach(function (e) {
      var sc = 0;
      e.k.forEach(function (w) { if (q.indexOf(w.length < 4 ? ' ' + w.trim() + ' ' : w.trim()) > -1) sc += w.length; });
      if (sc > score) { score = sc; best = e; }
    });
    return best;
  }
  function reply(q) {
    var e = find(q), typing = add('bot typing', '<i></i><i></i><i></i>');
    setTimeout(function () {
      typing.remove();
      if (e) {
        var extra = e.wa ? '<br><a class="pxc-wa" target="_blank" rel="noopener" href="' + waUrl('Hi Michael, I would like to talk about a project.') + '">Open WhatsApp</a>' : '';
        add('bot', e.a + extra); setChips(e.c && e.c.length ? e.c : CHIPS);
      } else {
        add('bot', "I'm not sure about that one, and I would rather not guess. Michael can answer it properly.<br><a class=\"pxc-wa\" target=\"_blank\" rel=\"noopener\" href=\"" + waUrl('Hi Michael, I have a question: ' + q) + "\">Send my question on WhatsApp</a>");
        setChips(['What do you do?', 'How much?', 'Book a call']);
      }
    }, 450);
  }
  function ask(q) {
    q = (q || '').trim(); if (!q) return;
    add('me', esc(q)); setChips([]);
    if (/^message michael$/i.test(q)) {
      var t = add('bot typing', '<i></i><i></i><i></i>');
      setTimeout(function () { t.remove(); add('bot', 'Opening WhatsApp for you. Just press send.<br><a class="pxc-wa" target="_blank" rel="noopener" href="' + waUrl('Hi Michael, I found your website and I would like to talk about a project.') + '">Open WhatsApp</a>'); setChips(['Book a call', 'What do you do?']); }, 400);
      return;
    }
    reply(q);
  }
  chipBox.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ask(b.textContent); });
  chat.querySelector('#pxcForm').addEventListener('submit', function (e) { e.preventDefault(); var v = inp.value; inp.value = ''; ask(v); });
  chat.querySelector('.pxc-x').addEventListener('click', function () { toggleChat(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && chatOpen) toggleChat(false); });
  var started = false;
  function toggleChat(force) {
    chatOpen = typeof force === 'boolean' ? force : !chatOpen;
    chat.hidden = !chatOpen; wrap.classList.toggle('chatting', chatOpen); document.body.classList.toggle('pxc-open', chatOpen);
    btn.setAttribute('aria-expanded', chatOpen ? 'true' : 'false');
    if (chatOpen) {
      say.classList.remove('on');
      if (!started) {
        started = true;
        add('bot', "Hi, I'm Pixel! Ask me anything about Michael's work, or tap a button below.");
        setChips(CHIPS);
      }
      if (fine) setTimeout(function () { inp.focus(); }, 60);
    }
  }

  wrap.querySelector('#buddyHide').addEventListener('click', function (e) {
    e.stopPropagation();
    speak('Fair enough. See you around.', 1400);
    setTimeout(function () {
      wrap.classList.add('gone');
      setTimeout(function () { wrap.remove(); }, 600);
    }, 900);
    try { localStorage.setItem('ms-buddy', 'off'); } catch (err) {}
  });

  /* ---------------------------------------------------- section awareness */
  var lastKey = '';
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var key = en.target.dataset.buddy || en.target.id;
      if (!LINES[key] || key === lastKey) return;
      lastKey = key;
      speak(pick(LINES[key]));
    });
  }, { rootMargin: '-40% 0px -45% 0px' });

  Object.keys(LINES).forEach(function (k) {
    var el = document.getElementById(k);
    if (el) io.observe(el);
  });

  /* ---------------------------------------------------- arrival */
  setTimeout(function () {
    wrap.classList.add('in');
    wave();
    speak(pick(HELLO), 5200);
  }, 1500);
})();
