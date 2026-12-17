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

  /* ---------- 8. فورم الحجز → واتساب ---------- */
  var form = document.getElementById('joinForm');
  if (!form) return;

  function showDemoNotice(scope) {
    var box = scope.querySelector('.demo-notice');
    if (!box) {
      box = document.createElement('p');
      box.className = 'demo-notice';
      box.setAttribute('role', 'status');
      box.style.cssText = 'margin-top:16px;padding:14px 16px;border-radius:12px;border:1px solid rgba(127,127,127,.45);background:rgba(127,127,127,.14);font-size:14px;line-height:1.8;text-align:center';
      scope.appendChild(box);
    }
    box.innerHTML = 'ده نموذج تجريبي — مفيش رسالة بتتبعت.<br>للتواصل الحقيقي: <span dir="ltr">casanovastudio.github.io</span>';
    box.scrollIntoView({ block: 'nearest' });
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

    showDemoNotice(form);
  });
})();
