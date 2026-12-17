/* عيادة أثير — سكربت بسيط: قائمة الموبايل، إظهار تدريجي، تظليل النهاردة، ونموذج الحجز */
(function () {
  'use strict';

  var body = document.body;
  var header = document.getElementById('siteHeader');
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  /* ---------- القائمة على الموبايل ---------- */
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var open = body.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        body.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('nav-open')) {
        body.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  /* ---------- ظل الهيدر عند النزول ---------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- إظهار تدريجي ---------- */
  var revealables = document.querySelectorAll('[data-reveal], .service, .doctor-card, .hours-card, .map-card, .book-card');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---------- تظليل يوم النهاردة في جدول المواعيد ---------- */
  var dayRows = document.querySelectorAll('.hours tr[data-day]');
  if (dayRows.length) {
    var today = new Date().getDay(); // 0 = الأحد
    dayRows.forEach(function (row) {
      if (Number(row.dataset.day) === today) row.classList.add('is-today');
    });
  }

  /* ---------- تحويل أرقام عربية ---------- */
  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function toAr(value) {
    return String(value).replace(/[0-9]/g, function (d) { return AR[Number(d)]; });
  }

  var WEEKDAYS = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];

  /* ---------- نموذج الحجز ---------- */
  var form = document.getElementById('bookForm');
  if (!form) return;

  function showDemoSuccess(scope) {
    if (scope.getAttribute('data-demo-done') === '1') return;
    scope.setAttribute('data-demo-done', '1');
    Array.prototype.forEach.call(scope.children, function (el) { el.style.display = 'none'; });
    var card = document.createElement('div');
    card.className = 'demo-success';
    card.setAttribute('role', 'status');
    card.style.cssText = 'text-align:center;padding:32px 26px;border:1px solid #e3ddd2;border-radius:20px;background:#ffffff;box-shadow:0 18px 40px -28px rgba(43,39,51,.35)';
    card.innerHTML =
      '<span style="display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;background:#23453b;color:#ffffff;margin:0 auto 14px"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 12.5l5 5 11-11"/></svg></span>' +
      '<p style="margin:0 0 6px;font-family:var(--font-display);font-size:23px;font-weight:600;color:#2b2733">تم استلام طلبك</p>' +
      '<p style="margin:0;font-size:15px;line-height:1.85;color:#7a7484">هنكلمك على الرقم اللي كتبته لتأكيد الميعاد.</p>' +
      '<p style="margin:16px 0 0;font-size:12.5px;color:#9a94a4">نموذج تجريبي — البيانات مش بتطلع من الصفحة.</p>';
    scope.appendChild(card);
    card.scrollIntoView({ block: 'center' });
  }

  var status = document.getElementById('formStatus');
  var dayInput = document.getElementById('day');

  if (dayInput) {
    var t = new Date();
    var iso = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    dayInput.min = iso;
  }

  /* اختيار الخدمة من زرار "احجز الخدمة" */
  document.querySelectorAll('[data-service]').forEach(function (link) {
    link.addEventListener('click', function () {
      var select = document.getElementById('service');
      if (!select) return;
      select.value = link.dataset.service;
      select.closest('.field').classList.remove('has-error');
    });
  });

  function setError(field, message) {
    var wrap = field.closest('.field');
    var slot = wrap.querySelector('.err');
    if (message) {
      wrap.classList.add('has-error');
      if (slot) slot.textContent = message;
      return false;
    }
    wrap.classList.remove('has-error');
    if (slot) slot.textContent = '';
    return true;
  }

  function validate() {
    var ok = true;
    var name = form.name;
    var phone = form.phone;
    var service = form.service;
    var day = form.day;

    ok = setError(name, name.value.trim().length < 2 ? 'اكتب اسمك.' : '') && ok;

    var digits = phone.value.replace(/[\s\-()]/g, '');
    ok = setError(phone, /^01\d{9}$/.test(digits) ? '' : 'رقم الموبايل لازم ١١ رقم ويبدأ بـ ٠١.') && ok;

    ok = setError(service, service.value ? '' : 'اختار الخدمة.') && ok;

    if (!day.value) {
      ok = setError(day, 'اختار اليوم اللي يناسبك.') && ok;
    } else {
      var picked = new Date(day.value + 'T12:00:00');
      if (picked.getDay() === 5) {
        ok = setError(day, 'العيادة مقفولة الجمعة — اختار يوم تاني.') && ok;
      } else {
        var todayMid = new Date();
        todayMid.setHours(0, 0, 0, 0);
        if (picked < todayMid) {
          ok = setError(day, 'اليوم ده عدّى — اختار يوم جاي.') && ok;
        } else {
          ok = setError(day, '') && ok;
        }
      }
    }
    return ok;
  }

  function formatDay(value) {
    if (!value) return '';
    var d = new Date(value + 'T12:00:00');
    var parts = value.split('-');
    return WEEKDAYS[d.getDay()] + ' ' + toAr(parts[2]) + '/' + toAr(parts[1]) + '/' + toAr(parts[0]);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      if (status) status.textContent = 'فيه خانة ناقصة أو غلط — شوف الرسالة الحمرا.';
      var firstBad = form.querySelector('.has-error input, .has-error select');
      if (firstBad) firstBad.focus();
      return;
    }

    var lines = [
      'طلب ميعاد من موقع أثير',
      'الاسم: ' + form.name.value.trim(),
      'الموبايل: ' + form.phone.value.trim(),
      'الخدمة: ' + form.service.value,
      'اليوم المفضل: ' + formatDay(form.day.value),
      'الوقت المفضل: ' + form.slot.value
    ];
    var notes = form.notes.value.trim();
    if (notes) lines.push('ملاحظات: ' + notes);

    if (status) status.textContent = '';
    showDemoSuccess(form);
  });

  /* مسح الخطأ أول ما المستخدم يصلّح الخانة */
  ['name', 'phone', 'service', 'day'].forEach(function (key) {
    var el = form[key];
    if (!el) return;
    el.addEventListener('input', function () {
      el.closest('.field').classList.remove('has-error');
    });
    el.addEventListener('change', function () {
      el.closest('.field').classList.remove('has-error');
    });
  });

  /* ---------- السنة في الفوتر ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = toAr(new Date().getFullYear());
})();
