/* فولت — جيم قوة وتحمل */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------- 1. قائمة الموبايل ---------- */
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    document.body.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'فتح القائمة');
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      document.body.classList.toggle('nav-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'قفل القائمة' : 'فتح القائمة');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) closeNav();
    });
  }

  /* ---------- 2. ظل الهيدر ---------- */
  var topbar = document.getElementById('topbar');
  function onScroll() {
    if (!topbar) return;
    topbar.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 3. ظهور العناصر ---------- */
  var revealItems = document.querySelectorAll(
    '.why-item, .sec-head, .coach, .plan, .photo-strip figure, .place-copy, .place-side, .join-copy, .form, .slots'
  );
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

    revealItems.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 3) * 60 + 'ms';
      io.observe(el);
    });
  }

  /* ---------- 4. جدول الحصص ---------- */
  var DAYS = [
    { id: 6, name: 'السبت' },
    { id: 0, name: 'الأحد' },
    { id: 1, name: 'الاتنين' },
    { id: 2, name: 'التلات' },
    { id: 3, name: 'الأربع' },
    { id: 4, name: 'الخميس' },
    { id: 5, name: 'الجمعة' }
  ];

  var SCHEDULE = {
    6: [
      { t: '٧:٠٠', p: 'ص', name: 'قوة صباحية', coach: 'كابتن أحمد', dur: '٤٥ دقيقة', tag: 'قوة' },
      { t: '١٠:٠٠', p: 'ص', name: 'كارديو وحرق', coach: 'كابتن سارة', dur: '٤٥ دقيقة', tag: 'كارديو' },
      { t: '٦:٠٠', p: 'م', name: 'حديد حر', coach: 'كابتن محمود', dur: '٦٠ دقيقة', tag: 'قوة' },
      { t: '٨:٣٠', p: 'م', name: 'تحمل وظهور', coach: 'كابتن أحمد', dur: '٤٥ دقيقة', tag: 'تحمل' }
    ],
    0: [
      { t: '٧:٠٠', p: 'ص', name: 'كارديو صباحي', coach: 'كابتن سارة', dur: '٤٥ دقيقة', tag: 'كارديو' },
      { t: '٥:٠٠', p: 'م', name: 'قوة نساء', coach: 'كابتن سارة', dur: '٤٥ دقيقة', tag: 'جماعي' },
      { t: '٧:٠٠', p: 'م', name: 'حديد حر', coach: 'كابتن محمود', dur: '٦٠ دقيقة', tag: 'قوة' },
      { t: '٩:٠٠', p: 'م', name: 'حصص خاصة', coach: 'بالحجز', dur: '٦٠ دقيقة', tag: 'خاص' }
    ],
    1: [
      { t: '٧:٠٠', p: 'ص', name: 'قوة صباحية', coach: 'كابتن أحمد', dur: '٤٥ دقيقة', tag: 'قوة' },
      { t: '١١:٠٠', p: 'ص', name: 'كارديو', coach: 'كابتن سارة', dur: '٤٥ دقيقة', tag: 'كارديو' },
      { t: '٦:٠٠', p: 'م', name: 'تحمل وظهور', coach: 'كابتن محمود', dur: '٤٥ دقيقة', tag: 'تحمل' },
      { t: '٨:٣٠', p: 'م', name: 'حديد حر', coach: 'كابتن أحمد', dur: '٦٠ دقيقة', tag: 'قوة' }
    ],
    2: [
      { t: '٧:٠٠', p: 'ص', name: 'قوة صباحية', coach: 'كابتن أحمد', dur: '٤٥ دقيقة', tag: 'قوة' },
      { t: '٥:٠٠', p: 'م', name: 'قوة نساء', coach: 'كابتن سارة', dur: '٤٥ دقيقة', tag: 'جماعي' },
      { t: '٧:٠٠', p: 'م', name: 'كارديو وحرق', coach: 'كابتن سارة', dur: '٤٥ دقيقة', tag: 'كارديو' },
      { t: '٩:٠٠', p: 'م', name: 'تمدد واستشفاء', coach: 'كابتن محمود', dur: '٤٥ دقيقة', tag: 'استشفاء' }
    ],
    3: [
      { t: '٧:٠٠', p: 'ص', name: 'قوة صباحية', coach: 'كابتن أحمد', dur: '٤٥ دقيقة', tag: 'قوة' },
      { t: '١٠:٠٠', p: 'ص', name: 'حديد حر', coach: 'كابتن محمود', dur: '٦٠ دقيقة', tag: 'قوة' },
      { t: '٦:٠٠', p: 'م', name: 'تحمل وظهور', coach: 'كابتن محمود', dur: '٤٥ دقيقة', tag: 'تحمل' },
      { t: '٨:٣٠', p: 'م', name: 'كارديو', coach: 'كابتن سارة', dur: '٤٥ دقيقة', tag: 'كارديو' }
    ],
    4: [
      { t: '٧:٠٠', p: 'ص', name: 'قوة صباحية', coach: 'كابتن أحمد', dur: '٤٥ دقيقة', tag: 'قوة' },
      { t: '٥:٠٠', p: 'م', name: 'قوة نساء', coach: 'كابتن سارة', dur: '٤٥ دقيقة', tag: 'جماعي' },
      { t: '٧:٠٠', p: 'م', name: 'حديد حر', coach: 'كابتن أحمد', dur: '٦٠ دقيقة', tag: 'قوة' },
      { t: '٩:٠٠', p: 'م', name: 'حصص خاصة', coach: 'بالحجز', dur: '٦٠ دقيقة', tag: 'خاص' }
    ],
    5: [
      { t: '٢:٠٠', p: 'م', name: 'الجيم مفتوح — من غير حصص', coach: 'دخول حر', dur: 'لحد ١٠ م', tag: 'مفتوح' },
      { t: '٦:٠٠', p: 'م', name: 'كارديو خفيف', coach: 'كابتن سارة', dur: '٤٥ دقيقة', tag: 'كارديو' }
    ]
  };

  var tabsBox = document.getElementById('dayTabs');
  var slotsBox = document.getElementById('slots');
  var currentDay = 6;

  function cairoWeekday() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Cairo', weekday: 'short' })
        .formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return typeof days[map.weekday] === 'number' ? days[map.weekday] : 6;
    } catch (err) {
      return new Date().getDay();
    }
  }

  function renderSlots(day) {
    if (!slotsBox) return;
    currentDay = day;
    var list = SCHEDULE[day] || [];
    slotsBox.innerHTML = '';
    list.forEach(function (s) {
      var li = document.createElement('li');
      li.className = 'slot';
      var time = document.createElement('span');
      time.className = 'slot-time';
      var b = document.createElement('b');
      b.textContent = s.t;
      var i = document.createElement('i');
      i.textContent = s.p;
      time.appendChild(b);
      time.appendChild(i);

      var name = document.createElement('span');
      name.className = 'slot-name';
      name.textContent = s.name;
      var tag = document.createElement('span');
      tag.className = 'slot-tag';
      tag.textContent = s.tag;
      name.appendChild(tag);

      var meta = document.createElement('span');
      meta.className = 'slot-meta';
      meta.textContent = s.coach + ' · ' + s.dur;

      li.appendChild(time);
      li.appendChild(name);
      li.appendChild(meta);
      slotsBox.appendChild(li);
    });
    if (!list.length) {
      var empty = document.createElement('li');
      empty.className = 'slots-empty';
      empty.textContent = 'مفيش حصص النهاردة — الجيم مفتوح للدخول الحر.';
      slotsBox.appendChild(empty);
    }
    Array.prototype.forEach.call(tabsBox ? tabsBox.children : [], function (btn) {
      var active = Number(btn.dataset.day) === day;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.tabIndex = active ? 0 : -1;
    });
  }

  if (tabsBox && slotsBox) {
    DAYS.forEach(function (d) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.dataset.day = d.id;
      btn.textContent = d.name;
      btn.addEventListener('click', function () { renderSlots(d.id); });
      tabsBox.appendChild(btn);
    });
    var today = cairoWeekday();
    renderSlots(SCHEDULE[today] ? today : 6);
  }

  /* ---------- 5. تبديل مدة الاشتراك ---------- */
  var periodButtons = document.querySelectorAll('.period-switch button');
  function setPeriod(period) {
    Array.prototype.forEach.call(periodButtons, function (btn) {
      btn.classList.toggle('is-active', btn.dataset.period === String(period));
    });
    document.querySelectorAll('.plan .amount').forEach(function (el) {
      el.textContent = el.dataset['m' + period] || el.textContent;
    });
    document.querySelectorAll('.plan .plan-per').forEach(function (el) {
      el.textContent = el.dataset['m' + period] || el.textContent;
    });
  }
  if (periodButtons.length) {
    Array.prototype.forEach.call(periodButtons, function (btn) {
      btn.addEventListener('click', function () { setPeriod(btn.dataset.period); });
    });
  }

  /* ---------- 6. تعليم النهاردة في المواعيد ---------- */
  var hoursRows = document.querySelectorAll('.hours tr[data-day]');
  if (hoursRows.length) {
    var todayIdx = cairoWeekday();
    Array.prototype.forEach.call(hoursRows, function (row) {
      row.classList.toggle('is-today', Number(row.dataset.day) === todayIdx);
    });
  }

  /* ---------- 7. السنة ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- 8. فورم الحجز ---------- */
  var form = document.getElementById('joinForm');
  if (!form) return;

  function showDemoSuccess(scope) {
    if (scope.getAttribute('data-demo-done') === '1') return;
    scope.setAttribute('data-demo-done', '1');
    Array.prototype.forEach.call(scope.children, function (el) { el.style.display = 'none'; });
    var card = document.createElement('div');
    card.className = 'demo-success';
    card.setAttribute('role', 'status');
    card.style.cssText = 'text-align:center;padding:32px 24px;border:1px solid rgba(216,255,62,.28);border-radius:3px;background:#14160f';
    card.innerHTML =
      '<span style="display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;background:#d8ff3e;color:#0d0e0c;margin:0 auto 14px"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 12.5l5 5 11-11"/></svg></span>' +
      '<p style="margin:0 0 6px;font-family:var(--font-display);font-size:22px;font-weight:700;color:#f2f0e9">تم استلام طلبك</p>' +
      '<p style="margin:0;font-size:15px;line-height:1.85;color:#9ca294">هنكلمك على الرقم اللي كتبته لتأكيد الحصة التجريبية.</p>' +
      '<p style="margin:16px 0 0;font-size:12.5px;color:#6f7566">نموذج تجريبي — البيانات مش بتطلع من الصفحة.</p>';
    scope.appendChild(card);
    card.scrollIntoView({ block: 'center' });
  }

  var errorBox = document.getElementById('formError');
  var nameInput = document.getElementById('name');
  var phoneInput = document.getElementById('phone');

  function showError(message, field) {
    if (errorBox) {
      errorBox.textContent = message;
      errorBox.hidden = false;
    }
    if (field) field.focus();
  }

  function clearError() {
    if (errorBox) {
      errorBox.hidden = true;
      errorBox.textContent = '';
    }
  }

  [nameInput, phoneInput].forEach(function (input) {
    if (input) input.addEventListener('input', clearError);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearError();

    var name = nameInput ? nameInput.value.trim() : '';
    var phone = phoneInput ? phoneInput.value.replace(/[\s\-()]/g, '') : '';

    if (name.length < 2) {
      showError('اكتب اسمك الأول، عشان نعرف ننادي عليك.', nameInput);
      return;
    }
    if (!/^01\d{9}$/.test(phone)) {
      showError('رقم الموبايل مش مظبوط. اكتبه ١١ رقم زي 01012345678.', phoneInput);
      return;
    }

    var lines = [
      'حجز حصة تجريبية من موقع فولت',
      'الاسم: ' + name,
      'الموبايل: ' + phone,
      'الهدف: ' + (document.getElementById('goal') || {}).value,
      'الخطة: ' + (document.getElementById('plan') || {}).value,
      'الوقت المفضل: ' + (document.getElementById('slot') || {}).value
    ];
    var notes = (document.getElementById('notes') || {}).value || '';
    if (notes.trim()) lines.push('ملاحظات: ' + notes.trim());

    showDemoSuccess(form);
  });
})();
