/* ==========================================================================
   بحري — سكربت بسيط: قائمة الموبايل، ظل الهيدر، ظهور العناصر،
   حالة الفتح والقفل، وفورم الحجز اللي بيفتح واتساب.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. ظل الهيدر عند التمرير ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- 2. قائمة الموبايل ---------- */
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
      if (e.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) closeNav();
    });
  }

  /* ---------- 3. ظهور العناصر مع التمرير ---------- */
  var revealItems = document.querySelectorAll('[data-reveal]');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

    revealItems.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- 4. مفتوح دلوقتي ولا مقفول ---------- */
  /* 0 = الأحد … 5 = الجمعة … 6 = السبت. القيم: [ساعة الفتح، ساعة القفل] */
  var HOURS = {
    0: [12, 1], 1: [12, 1], 2: [12, 1], 3: [12, 1], 4: [12, 1],
    5: [13, 2],
    6: [12, 1]
  };
  var DAY_NAMES = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
  var statusBox = document.getElementById('openStatus');
  var statusText = statusBox ? statusBox.querySelector('.status-text') : null;

  function toArabicDigits(n) {
    return String(n).replace(/[0-9]/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[d];
    });
  }

  function hourLabel(h) {
    var suffix;
    if (h === 0) suffix = 'منتصف الليل';
    else if (h === 12) suffix = 'الظهر';
    else if (h > 12 && h < 18) suffix = 'بعد الظهر';
    else if (h >= 18) suffix = 'بالليل';
    else suffix = 'الصبح';
    var h12 = h % 12;
    if (h12 === 0) h12 = 12;
    return toArabicDigits(h12) + ':٠٠ ' + suffix;
  }

  function cairoTime() {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Cairo',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date());

    var map = {};
    parts.forEach(function (p) { map[p.type] = p.value; });

    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var day = days[map.weekday];
    var hour = parseInt(map.hour, 10) % 24;
    var minute = parseInt(map.minute, 10);
    return { day: day, minutes: hour * 60 + minute };
  }

  function renderOpenState() {
    if (!statusBox || !statusText || !('Intl' in window)) return;

    var now;
    try {
      now = cairoTime();
    } catch (err) {
      statusBox.hidden = true;
      return;
    }
    if (typeof now.day !== 'number' || isNaN(now.minutes)) {
      statusBox.hidden = true;
      return;
    }

    var today = HOURS[now.day];
    var startMin = today[0] * 60;
    var closeMin = today[1] < today[0] ? (today[1] + 24) * 60 : today[1] * 60;
    var openToday = now.minutes >= startMin && now.minutes < closeMin;

    var yesterday = HOURS[(now.day + 6) % 7];
    var spill = yesterday[1] < yesterday[0] && now.minutes < yesterday[1] * 60;

    if (openToday || spill) {
      var closingHour = today[1];
      statusBox.classList.remove('is-closed');
      statusText.textContent = 'مفتوح دلوقتي — لحد ' + hourLabel(closingHour);
      return;
    }

    statusBox.classList.add('is-closed');
    if (now.minutes < startMin) {
      statusText.textContent = 'مقفول دلوقتي — بنفتح النهارده الساعة ' + hourLabel(today[0]);
    } else {
      var tomorrow = HOURS[(now.day + 1) % 7];
      statusText.textContent = 'مقفول دلوقتي — بنفتح بكرة ' + DAY_NAMES[(now.day + 1) % 7] +
        ' الساعة ' + hourLabel(tomorrow[0]);
    }
  }

  renderOpenState();
  window.setInterval(renderOpenState, 60000);

  /* ---------- 5. السنة في الفوتر ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- 6. فورم الحجز → واتساب ---------- */
  var form = document.getElementById('bookingForm');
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
    if (field) {
      field.setAttribute('aria-invalid', 'true');
      field.focus();
    }
  }

  function clearError() {
    if (errorBox) {
      errorBox.hidden = true;
      errorBox.textContent = '';
    }
    [nameInput, phoneInput].forEach(function (el) {
      if (el) el.removeAttribute('aria-invalid');
    });
  }

  [nameInput, phoneInput].forEach(function (el) {
    if (el) el.addEventListener('input', clearError);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearError();

    var name = (nameInput && nameInput.value || '').trim();
    var phone = (phoneInput && phoneInput.value || '').trim();
    var digits = phone.replace(/\D/g, '');

    if (name.length < 2) {
      showError('اكتب اسمك الأول عشان نعرف نحجز لمين.', nameInput);
      return;
    }
    if (digits.length < 10) {
      showError('رقم الموبايل ناقص. اكتب رقم صحيح زي 01012345678.', phoneInput);
      return;
    }

    var type = document.getElementById('type');
    var guests = document.getElementById('guests');
    var when = document.getElementById('when');
    var notes = document.getElementById('notes');

    var lines = [
      'حجز من موقع بحري',
      'الاسم: ' + name,
      'الموبايل: ' + phone,
      'نوع الطلب: ' + (type ? type.value : ''),
      'عدد الأفراد: ' + (guests ? guests.value : ''),
      'الميعاد المطلوب: ' + ((when && when.value.trim()) || 'لسه مش محدد'),
      'ملاحظات: ' + ((notes && notes.value.trim()) || 'مفيش')
    ];

    showDemoNotice(form);
  });
})();
