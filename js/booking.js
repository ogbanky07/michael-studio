/* ==========================================================
   BOOK A CALL
   ----------------------------------------------------------
   A real calendar. The visitor picks a day and a time, says how
   they want to talk, and the request goes to Michael on WhatsApp
   or by email. Michael confirms it. Nothing is stored anywhere.

   Change your days, hours and call length in js/data.js (booking).
   Put  <div id="bookCall"></div>  on any page and it appears.
   ========================================================== */
(function () {
  'use strict';
  var S = window.SITE || {};
  var B = S.booking || { offset: 1, tzName: 'Lagos time', days: [1, 2, 3, 4, 5], from: 9, to: 17, slot: 30, noticeHours: 12, weeks: 6 };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var TYPES = ['WhatsApp call', 'Google Meet', 'Zoom', 'Phone call'];
  var myTz = ''; try { myTz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}

  /* Michael's calendar days are Lagos days. A slot is stored as a real moment in time (UTC). */
  function slotsFor(y, m, d) {
    var out = [], mins = B.from * 60, end = B.to * 60;
    for (; mins + B.slot <= end; mins += B.slot) {
      var utc = Date.UTC(y, m, d, 0, mins - B.offset * 60);
      out.push(utc);
    }
    return out;
  }
  function usable(utc) { return utc > Date.now() + B.noticeHours * 3600 * 1000; }
  function dayOpen(y, m, d) {
    var wd = new Date(Date.UTC(y, m, d)).getUTCDay();
    if (B.days.indexOf(wd) < 0) return false;
    return slotsFor(y, m, d).some(usable);
  }
  function localTime(utc) { return new Date(utc).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
  function localDate(utc) { return new Date(utc).toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
  function lagosTime(utc) {
    var t = new Date(utc + B.offset * 3600 * 1000);
    var h = t.getUTCHours(), mm = t.getUTCMinutes(), ap = h >= 12 ? 'PM' : 'AM';
    return ((h % 12) || 12) + ':' + pad(mm) + ' ' + ap;
  }
  function lagosDate(utc) {
    var t = new Date(utc + B.offset * 3600 * 1000);
    return DAYS[t.getUTCDay()] + ' ' + t.getUTCDate() + ' ' + MONTHS[t.getUTCMonth()] + ' ' + t.getUTCFullYear();
  }
  function icsStamp(ms) { var d = new Date(ms); return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + 'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + '00Z'; }

  function mount(root) {
    if (!root || root.dataset.ready) return; root.dataset.ready = '1';
    var now = new Date();
    /* "today" in Lagos */
    var lagosNow = new Date(Date.now() + B.offset * 3600 * 1000);
    var ty = lagosNow.getUTCFullYear(), tm = lagosNow.getUTCMonth(), td = lagosNow.getUTCDate();
    var maxUtc = Date.UTC(ty, tm, td + B.weeks * 7);
    var view = { y: ty, m: tm }, pick = null, slot = null, type = TYPES[0];

    root.innerHTML =
      '<div class="bk">' +
        '<div class="bk-side"><div data-art="call"></div>' +
          '<h3>Pick a time that suits you</h3>' +
          '<p>A ' + B.slot + ' minute call, free. You choose the day and time, I confirm it by email or WhatsApp.</p>' +
          '<ul class="bk-facts"><li><b>Takes</b> ' + B.slot + ' minutes</li><li><b>Days</b> ' + (B.days.length === 7 ? 'Every day' : B.days.map(function (d) { return DAYS[d]; }).join(', ')) + '</li><li><b>My hours</b> ' + (B.from === 0 && B.to === 24 ? 'Always available' : (B.from > 12 ? B.from - 12 : B.from) + (B.from >= 12 ? ' PM' : ' AM') + ' to ' + (B.to > 12 ? B.to - 12 : B.to) + (B.to >= 12 ? ' PM' : ' AM') + ' ' + esc(B.tzName)) + '</li></ul>' +
        '</div>' +
        '<div class="bk-main">' +
          '<div class="bk-cal" aria-label="Calendar">' +
            '<div class="bk-head"><button type="button" class="bk-nav" id="bkPrev" aria-label="Previous month">&#8249;</button><b id="bkTitle"></b><button type="button" class="bk-nav" id="bkNext" aria-label="Next month">&#8250;</button></div>' +
            '<div class="bk-wd">' + DAYS.map(function (d) { return '<span>' + d[0] + '</span>'; }).join('') + '</div>' +
            '<div class="bk-grid" id="bkGrid"></div>' +
          '</div>' +
          '<div class="bk-slots"><div class="bk-slots-h" id="bkSlotsH">Choose a day first</div><div class="bk-times" id="bkTimes"></div>' +
            '<p class="bk-tz" id="bkTz"></p></div>' +
        '</div>' +
        '<form class="bk-form" id="bkForm" novalidate hidden>' +
          '<div class="bk-sum" id="bkSum"></div>' +
          '<label>Your name*<input name="name" type="text" required autocomplete="name" placeholder="Your name"></label>' +
          '<fieldset><legend>How should we talk?</legend><div class="chips" id="bkTypes">' + TYPES.map(function (t, i) { return '<button type="button" class="chip-opt" aria-pressed="' + (i === 0) + '">' + t + '</button>'; }).join('') + '</div></fieldset>' +
          '<label>Your email or WhatsApp number*<input name="contact" type="text" required autocomplete="email" placeholder="So I can confirm the time with you"></label>' +
          '<label>What is it about? (optional)<textarea name="about" rows="3" placeholder="A website, a book launch, a quick question..."></textarea></label>' +
          '<div class="bk-actions"><button type="submit" class="btn btn-primary" data-magnetic>Send my request</button><button type="button" class="btn btn-glass" id="bkWa">Send on WhatsApp instead</button></div>' +
          '<p class="form-note" id="bkNote" role="status"></p>' +
        '</form>' +
        '<div class="bk-done" id="bkDone" hidden></div>' +
      '</div>';
    if (window.ART) ART.init();

    var grid = $('#bkGrid', root), title = $('#bkTitle', root), times = $('#bkTimes', root), form = $('#bkForm', root);

    function renderCal() {
      title.textContent = MONTHS[view.m] + ' ' + view.y;
      var first = new Date(Date.UTC(view.y, view.m, 1)).getUTCDay(), dim = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
      var h = '';
      for (var i = 0; i < first; i++) h += '<span class="bk-pad"></span>';
      for (var d = 1; d <= dim; d++) {
        var open = Date.UTC(view.y, view.m, d) <= maxUtc && dayOpen(view.y, view.m, d);
        var isTd = view.y === ty && view.m === tm && d === td;
        var sel = pick && pick.y === view.y && pick.m === view.m && pick.d === d;
        h += '<button type="button" class="bk-d' + (open ? ' open' : '') + (isTd ? ' today' : '') + (sel ? ' sel' : '') + '" data-d="' + d + '"' + (open ? '' : ' disabled') + ' aria-pressed="' + !!sel + '" aria-label="' + d + ' ' + MONTHS[view.m] + (open ? '' : ', not available') + '">' + d + '</button>';
      }
      grid.innerHTML = h;
      $('#bkPrev', root).disabled = view.y === ty && view.m === tm;
      var lim = new Date(maxUtc); $('#bkNext', root).disabled = view.y > lim.getUTCFullYear() || (view.y === lim.getUTCFullYear() && view.m >= lim.getUTCMonth());
    }
    function renderTimes() {
      if (!pick) { times.innerHTML = ''; return; }
      var list = slotsFor(pick.y, pick.m, pick.d).filter(usable);
      $('#bkSlotsH', root).textContent = lagosDate(Date.UTC(pick.y, pick.m, pick.d)).replace(/ \d{4}$/, '') + ' : pick a time';
      times.innerHTML = list.map(function (u) { return '<button type="button" class="bk-t' + (slot === u ? ' sel' : '') + '" data-u="' + u + '">' + localTime(u) + '</button>'; }).join('') || '<span class="bk-none">No times left on this day.</span>';
      $('#bkTz', root).textContent = myTz ? 'Times are in your time zone (' + myTz.replace(/_/g, ' ') + ').' : 'Times are in your local time.';
    }
    function renderSum() {
      if (!slot) { form.hidden = true; return; }
      form.hidden = false;
      $('#bkSum', root).innerHTML = '<b>' + esc(localDate(slot)) + '</b> at <b>' + esc(localTime(slot)) + '</b><small>That is ' + esc(lagosTime(slot)) + ' ' + esc(B.tzName) + '</small>';
    }

    $('#bkPrev', root).addEventListener('click', function () { view.m--; if (view.m < 0) { view.m = 11; view.y--; } renderCal(); });
    $('#bkNext', root).addEventListener('click', function () { view.m++; if (view.m > 11) { view.m = 0; view.y++; } renderCal(); });
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('.bk-d.open'); if (!b) return;
      pick = { y: view.y, m: view.m, d: +b.dataset.d }; slot = null; renderCal(); renderTimes(); renderSum();
    });
    times.addEventListener('click', function (e) {
      var b = e.target.closest('.bk-t'); if (!b) return;
      slot = +b.dataset.u; renderTimes(); renderSum();
      if (!reduce) form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    $('#bkTypes', root).addEventListener('click', function (e) {
      var b = e.target.closest('.chip-opt'); if (!b) return;
      $$('.chip-opt', root).forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      type = b.textContent;
    });

    function message() {
      var f = new FormData(form), name = (f.get('name') || '').toString().trim(), about = (f.get('about') || '').toString().trim(), contact = (f.get('contact') || '').toString().trim();
      return 'Hi Michael, I would like to book a ' + B.slot + ' minute call.\n\n' +
        'Name: ' + name + '\n' +
        (contact ? 'Reach me on: ' + contact + '\n' : '') +
        'Date: ' + localDate(slot) + '\n' +
        'Time: ' + localTime(slot) + ' (my time' + (myTz ? ', ' + myTz.replace(/_/g, ' ') : '') + ')\n' +
        'That is: ' + lagosTime(slot) + ' ' + B.tzName + '\n' +
        'Talk on: ' + type + '\n' +
        (about ? 'About: ' + about + '\n' : '') +
        '\nPlease confirm if this time works.';
    }
    function valid(needContact) {
      var n = $('[name=name]', form), c = $('[name=contact]', form);
      if (!slot) return false;
      if (!n.value.trim()) { $('#bkNote', root).textContent = 'Please add your name.'; n.focus(); return false; }
      if (needContact && !c.value.trim()) { $('#bkNote', root).textContent = 'Please add your email or WhatsApp number so I can confirm the time.'; c.focus(); return false; }
      $('#bkNote', root).textContent = ''; return true;
    }
    function ics() {
      var end = slot + B.slot * 60000;
      var txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Michael Studio//Call//EN', 'BEGIN:VEVENT', 'UID:' + slot + '@michaelstudio', 'DTSTAMP:' + icsStamp(Date.now()), 'DTSTART:' + icsStamp(slot), 'DTEND:' + icsStamp(end),
        'SUMMARY:Call with Michael Studio (waiting for confirmation)', 'DESCRIPTION:Talk on ' + type + '. Michael will confirm this time with you.', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      return URL.createObjectURL(new Blob([txt], { type: 'text/calendar' }));
    }
    function done(via) {
      var url = ics();
      var d = $('#bkDone', root);
      d.hidden = false; form.hidden = true;
      var sent = via === 'email';
      d.innerHTML = '<div data-art="wave" class="bk-done-art"></div><div><h3>' + (sent ? 'Request sent. Thank you.' : 'Request ready. Just press send.') + '</h3>' +
        '<p>' + (sent ? 'I got your request and will reply to confirm ' : 'Your message is open in WhatsApp. Press send there, and I will reply to confirm ') + '<b>' + esc(localDate(slot)) + ' at ' + esc(localTime(slot)) + '</b>.</p>' +
        '<a class="btn btn-glass" href="' + url + '" download="call-with-michael.ics">Add to my calendar</a> <button type="button" class="btn btn-ghost" id="bkAgain">Pick another time</button></div>';
      if (window.ART) ART.init();
      $('#bkAgain', root).addEventListener('click', function () { d.hidden = true; slot = null; renderTimes(); renderSum(); });
      d.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    }
    function openWa() {
      var num = String(S.whatsapp || '').replace(/\D/g, '');
      if (!num) { $('#bkNote', root).textContent = 'WhatsApp is not set up yet. Please use the other button.'; return false; }
      window.open('https://wa.me/' + num + '?text=' + encodeURIComponent(message()), '_blank', 'noopener');
      return true;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (!valid(true)) return;
      var note = $('#bkNote', root), btn = $('button[type=submit]', form), old = btn.innerHTML, f = new FormData(form);
      var name = (f.get('name') || '').toString().trim(), contact = (f.get('contact') || '').toString().trim();
      if (!S.email) { note.textContent = 'Email is not set up yet. Please use the WhatsApp button.'; return; }
      btn.disabled = true; btn.innerHTML = 'Sending...'; note.textContent = '';
      fetch('https://formsubmit.co/ajax/' + encodeURIComponent(S.email), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'Call request from ' + name + ': ' + localDate(slot) + ' ' + localTime(slot),
          _replyto: /@/.test(contact) ? contact : undefined, _template: 'table', _captcha: 'false',
          Name: name, 'Reach them on': contact, 'Their date': localDate(slot), 'Their time': localTime(slot) + (myTz ? ' (' + myTz.replace(/_/g, ' ') + ')' : ''),
          'In Lagos that is': lagosDate(slot) + ', ' + lagosTime(slot) + ' ' + B.tzName, 'Talk on': type, 'About': (f.get('about') || '').toString().trim() || 'Not given',
          Page: location.href
        })
      }).then(function (r) { return r.json().catch(function () { return {}; }); }).then(function (d) {
        if (!(d && (d.success === true || d.success === 'true'))) throw new Error('not sent');
        done('email');
      }).catch(function () {
        note.textContent = 'I could not send it from here. Please press "Send on WhatsApp instead".';
      }).then(function () { btn.disabled = false; btn.innerHTML = old; });
    });
    $('#bkWa', root).addEventListener('click', function () {
      if (!valid(false)) return;
      if (openWa()) done('WhatsApp');
    });

    renderCal();
  }

  function init() { $$('#bookCall').forEach(mount); }
  window.BOOK = { mount: mount };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
