/* ==========================================================
   TIPS PAGE
   Flip cards (3D) with a topic filter. All tips are plain,
   practical advice. Edit the TIPS list below to add or change.
   ========================================================== */
(function () {
  'use strict';
  var S = window.SITE || {};
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function wa(text) { return S.whatsapp ? 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(text) : 'contact.html'; }

  var TOPICS = [['all', 'All tips'], ['web', 'Websites'], ['shop', 'Online stores'], ['book', 'Books and launch'], ['biz', 'Working with me']];
  var TIPS = [
    ['web', 'Say what you do in your first line', 'Visitors decide fast. If the top of your page does not tell them what you offer and who it is for, many will leave without scrolling.', 'Read your top line to a friend. If they cannot repeat what you sell, rewrite it.'],
    ['web', 'Put a contact button where thumbs reach', 'Most people will open your site on a phone. A button they have to hunt for is a lost customer.', 'Add a WhatsApp or call button that stays visible while people scroll.'],
    ['web', 'Small images, fast site', 'Huge photos are the most common reason a site feels slow. A slow site loses visitors before they read a word.', 'Shrink every image before you upload it. If it still looks sharp, it is small enough.'],
    ['web', 'Test on your own phone first', 'A site can look perfect on a laptop and fall apart on a small screen. Your phone shows you what many visitors see.', 'Open every page on your phone and tap every button once.'],
    ['web', 'One page, one job', 'A page that asks people to do five things gets none of them done. Each page works best with one clear next step.', 'Decide the single action for each page and make that button the loudest thing on it.'],
    ['shop', 'Show price and delivery early', 'Surprise costs at checkout are one of the quickest ways to lose a sale. People hate finding them at the last step.', 'Show shipping cost or delivery time on the product page, not only at checkout.'],
    ['shop', 'Photograph from more than one side', 'Shoppers cannot touch your product, so photos do the touching. One picture is rarely enough to trust.', 'Add at least three photos: the whole product, a close up, and the product in use.'],
    ['shop', 'Keep checkout short', 'Every extra box to fill is another chance for someone to give up and close the tab.', 'Let people buy as a guest and ask only for what you need to deliver the order.'],
    ['shop', 'Answer questions before they are asked', 'People leave when they cannot find size, material, returns or delivery details. Most will not message you to ask.', 'List the five questions customers ask most and put the answers on the product page.'],
    ['book', 'Start your launch early', 'A good launch is built over weeks, not the weekend before release. The people you reach early are the ones who talk about it later.', 'Pick your release date, then count back twelve weeks and plan from there. The planner on my Launch page can do it for you.'],
    ['book', 'Build a small team of early readers', 'Honest reviews on day one help new readers trust a book they have never heard of. Early readers make that possible.', 'Ask a few readers who like your genre. Never pay for reviews or write them yourself. Honest ones last.'],
    ['book', 'Make a one page press kit', 'Journalists and podcast hosts are busy. If they have to chase you for a bio or a cover, they move on.', 'Put your short bio, the cover, the blurb, a headshot and your contact details on one page.'],
    ['book', 'Pitch the story, not just the book', 'Editors ask why this, why now. A book on its own is not news. A story around it can be.', 'Write one sentence that starts with "Why now:" and use it as the first line of every pitch.'],
    ['book', 'Give readers a way to stay in touch', 'Social media followers belong to the platform. An email list belongs to you, and it is the best place to announce your next book.', 'Put a sign up box on your author website and offer a small free thing for joining.'],
    ['book', 'Show the mood of your book in a short video', 'A few seconds of the right music and images can make someone feel your book before they read a word.', 'Make a 15 second clip with your cover, one strong line, and where to get the book.'],
    ['biz', 'Reply quickly, even with a short answer', 'People usually pick the first person who answers them well. A quick "got it, I will come back to you today" already helps.', 'Set a time each day to answer messages, and stick to it.'],
    ['biz', 'Write down what is included', 'Most arguments about a project come from two people imagining different things. A short written list stops that.', 'Before any work starts, list what you get, how many changes are included, and the delivery date.'],
    ['biz', 'Ask happy clients for a review right away', 'A client is happiest the day they get the finished work. That is the best time to ask, and the review will be honest and fresh.', 'Send a short thank you message with a direct link to where you would like the review.'],
    ['biz', 'Use AI to draft, then add your own voice', 'AI is great for a first version. It is not great at sounding like you. People can usually tell when a page has no person behind it.', 'Let AI write the rough draft, then change it until it sounds like you talking.'],
    ['biz', 'Automate the boring thing you do every week', 'If you copy the same details between places every week, a simple automation can do it for you and save hours a month.', 'Write down the task you repeat most. That is the first thing to automate.']
  ];

  var grid = $('#tipGrid'), filter = $('#tipFilter'); if (!grid) return;
  var cur = 'all';
  filter.innerHTML = TOPICS.map(function (t) { return '<button type="button" class="tip-chip' + (t[0] === 'all' ? ' on' : '') + '" data-t="' + t[0] + '">' + esc(t[1]) + '</button>'; }).join('');
  var NAME = {}; TOPICS.forEach(function (t) { NAME[t[0]] = t[1]; });
  grid.innerHTML = TIPS.map(function (t, i) {
    return '<article class="tip" data-t="' + t[0] + '" style="--i:' + i + '"><button type="button" class="tip-in" aria-pressed="false" aria-label="Flip card: ' + esc(t[1]) + '">' +
      '<span class="tip-f tip-front"><small>' + esc(NAME[t[0]]) + '</small><span class="tip-n">' + (i < 9 ? '0' : '') + (i + 1) + '</span><b>' + esc(t[1]) + '</b><em>Tap to flip</em></span>' +
      '<span class="tip-f tip-back"><small>The tip</small><p>' + esc(t[2]) + '</p><span class="tip-do"><i>Try this</i>' + esc(t[3]) + '</span></span></button>' +
      '<a class="tip-ask" target="_blank" rel="noopener" href="' + wa('Hi Michael, I read your tip: "' + t[1] + '". Can you help me with this?') + '">Ask me about this</a></article>';
  }).join('');

  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.tip-in'); if (!b) return;
    var on = b.parentNode.classList.toggle('flip'); b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  filter.addEventListener('click', function (e) {
    var c = e.target.closest('.tip-chip'); if (!c) return;
    cur = c.dataset.t; $$('.tip-chip', filter).forEach(function (x) { x.classList.toggle('on', x === c); });
    var k = 0;
    $$('.tip', grid).forEach(function (el) {
      var show = cur === 'all' || el.dataset.t === cur;
      el.hidden = !show; el.classList.remove('flip');
      if (show) { el.style.setProperty('--i', k++); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
    });
  });
  if (window.ART) ART.init();
})();
