/* =========================================================
   IT-куб — логика одностраничного сайта
   ========================================================= */
(function () {
  'use strict';

  /* -----------------------------------------------------
     1. НАСТРОЙКА ОТПРАВКИ ФОРМЫ
     Укажите здесь заранее настроенную ссылку-приёмник
     (Formspree, Google Forms, Webhook и т.п.).
     Если ссылка не заполнена, сайт работает в демо-режиме:
     валидация и сообщение об успехе показываются как обычно.
     ----------------------------------------------------- */
  var FORM_ENDPOINT = ''; // например: 'https://formspree.io/f/xxxxxxx'

  /* -----------------------------------------------------
     2. ДАННЫЕ МЕРОПРИЯТИЙ
     ----------------------------------------------------- */
  var EVENTS = [
    {
      id: 'hack-tpit',
      title: 'Хакатон «Ты в профессии ИТ» (6–8 классы)',
      date: '2026-12-04', time: '4–5 декабря, 10:00–17:00',
      ageMin: 11, ageMax: 15,
      format: 'офлайн', dir: 'Хакатоны и конкурсы',
      place: 'ул. Морозова, 92Б',
      desc: 'Региональный хакатон ЦЦОД «IT-куб». Команда из трёх: менеджер, дизайнер, разработчик. Решаем кейс, показываем прототип за 5 минут. Заявку подают до 2 декабря 23:59. Победители в номинациях — дипломы и призы, остальные — сертификаты.'
    },
    {
      id: 'hack-tpit-911',
      title: 'Хакатон «Ты в профессии ИТ» (9–11 классы)',
      date: '2026-12-04', time: '4–5 декабря, 10:00–17:00',
      ageMin: 14, ageMax: 17,
      format: 'офлайн', dir: 'Хакатоны и конкурсы',
      place: 'ул. Морозова, 92Б',
      desc: 'Старшая возрастная категория того же хакатона. Тоже команда из трёх человек, свой кейс. Итоги — 5 декабря, публикуют на сайте itcube.kco27.ru.'
    },
    {
      id: 'cases-genial',
      title: 'Кейс-турнир «Гениальное решение»: средняя группа',
      date: '2026-12-12', time: 'защита работ, 10:00–13:00',
      ageMin: 10, ageMax: 13,
      format: 'офлайн', dir: '3D-моделирование',
      place: 'ул. Морозова, 92Б',
      desc: 'Кейс № 2 «Нестандартный дизайн бытовой техники»: делаем модель или 3D-модель. Работа + презентация до 12 слайдов, приём заявок до 6 декабря.'
    },
    {
      id: 'design-afisha',
      title: 'Графический дизайн: афиша мероприятия',
      date: '2026-12-19', time: '14:00–16:00',
      ageMin: 9, ageMax: 16,
      format: 'офлайн', dir: 'Графический дизайн',
      place: 'ул. Морозова, 92Б',
      desc: 'Делаем афишу для школьного мероприятия: композиция, цвет, шрифты. Работаем в графическом редакторе, в конце — мини-защита.'
    },
    {
      id: 'alg-start',
      title: 'Открытый урок: основы алгоритмики и логики',
      date: '2027-01-16', time: '11:00–12:30',
      ageMin: 8, ageMax: 13,
      format: 'офлайн', dir: 'Основы алгоритмики и логики',
      place: 'ул. Морозова, 92Б',
      desc: 'Первое занятие для тех, кто ни разу не программировал: пишем игру в Scratch и анимацию. Опыт не нужен.'
    },
    {
      id: 'web-first',
      title: 'Web-разработка: первая страница',
      date: '2027-02-27', time: '14:00–16:00',
      ageMin: 11, ageMax: 17,
      format: 'онлайн', dir: 'Web-разработка',
      place: 'онлайн',
      desc: 'HTML и CSS на практике: делаем страницу о себе и публикуем её. Подходит тем, кто ещё не программировал.'
    },
    {
      id: 'robots-start',
      title: 'Программирование роботов: старт',
      date: '2027-03-06', time: '11:00–13:00',
      ageMin: 9, ageMax: 12,
      format: 'офлайн', dir: 'Программирование роботов',
      place: 'ул. Морозова, 92Б',
      desc: 'Собираем и программируем робота — он сам объезжает препятствия. Опыт не нужен, оборудование предоставляем.'
    },
    {
      id: '3d-print',
      title: '3D-моделирование: печатаем свою модель',
      date: '2027-02-20', time: '11:00–14:00',
      ageMin: 10, ageMax: 15,
      format: 'офлайн', dir: '3D-моделирование',
      place: 'ул. Морозова, 92Б',
      desc: 'Придумываем объект, моделируем в 3D-редакторе и печатаем на 3D-принтере (аддитивные технологии). Забираешь свою модель домой.'
    },
    {
      id: 'vr-scene',
      title: 'VR/AR: собираем свою VR-сцену',
      date: '2027-03-13', time: '12:00–15:00',
      ageMin: 11, ageMax: 17,
      format: 'офлайн', dir: 'VR/AR-разработка',
      place: 'ул. Морозова, 92Б',
      desc: 'Основы VR/AR-разработки: 3D-модели и игровой движок. В конце — можно надеть шлем и погулять по своей сцене.'
    }
  ];

  var MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
                'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  var MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн',
                      'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  var YEAR_SHORT = ['г.', 'г.', 'г.', 'г.', 'г.'];

  function d(str) {
    var p = str.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function longDate(ev) {
    var dt = d(ev.date);
    return dt.getDate() + ' ' + MONTHS[dt.getMonth()] + ' ' + dt.getFullYear();
  }
  function shortDate(ev) {
    var dt = d(ev.date);
    return dt.getDate() + ' ' + MONTHS_SHORT[dt.getMonth()];
  }
  function plural(n, one, few, many) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&', '<': '<', '>': '>', '"': '"' }[c];
    });
  }

  /* -----------------------------------------------------
     3. ШАПКА: тень + мобильное меню
     ----------------------------------------------------- */
  var header = $('#header');
  var burger = $('#burger');
  var nav = $('#nav');

  function onScroll() {
    header.classList.toggle('is-stuck', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('#nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* -----------------------------------------------------
     4. МЕРОПРИЯТИЯ: рендер + фильтры
     ----------------------------------------------------- */
  var listEl = $('#events-list');
  var emptyEl = $('#events-empty');
  var countEl = $('#events-count');
  var fAge = $('#f-age');
  var fDir = $('#f-dir');
  var fDate = $('#f-date');

  // наполнение списка направлений (фильтр)
  var dirs = [];
  EVENTS.forEach(function (e) { if (dirs.indexOf(e.dir) === -1) dirs.push(e.dir); });
  dirs.sort().forEach(function (name) {
    var o = document.createElement('option');
    o.value = name;
    o.textContent = name;
    fDir.appendChild(o);
  });

  // наполнение списка мероприятий в форме записи
  var eventSelect = $('#event');
  EVENTS.slice().sort(function (a, b) { return d(a.date) - d(b.date); })
    .forEach(function (e) {
      var o = document.createElement('option');
      o.value = e.id;
      o.textContent = e.title + ' — ' + longDate(e);
      eventSelect.appendChild(o);
    });

  function inAgeRange(ev, range) {
    if (!range) return true;
    var p = range.split('-');
    var lo = +p[0], hi = +p[1];
    return ev.ageMin <= hi && ev.ageMax >= lo;
  }

  function getFiltered() {
    var now = new Date();
    var arr = EVENTS.filter(function (e) {
      if (!inAgeRange(e, fAge.value)) return false;
      if (fDir.value && e.dir !== fDir.value) return false;
      if (fDate.value === 'month') {
        var dt = d(e.date);
        if (dt.getFullYear() !== now.getFullYear() || dt.getMonth() !== now.getMonth()) return false;
      }
      return true;
    });
    arr.sort(function (a, b) {
      return fDate.value === 'desc' ? d(b.date) - d(a.date) : d(a.date) - d(b.date);
    });
    return arr;
  }

  function cardHTML(e) {
    var online = e.format.toLowerCase().indexOf('онлайн') === 0;
    return '' +
      '<article class="event-card reveal">' +
        '<div class="event-card__top">' +
          '<span class="event-card__date">' + esc(longDate(e)) + '</span>' +
          '<span class="badge ' + (online ? 'badge--online' : '') + '">' + esc(e.format) + '</span>' +
        '</div>' +
        '<div class="event-card__body">' +
          '<h3>' + esc(e.title) + '</h3>' +
          '<div class="event-card__meta">' +
            '<span class="meta-chip">' + esc(e.time) + '</span>' +
            '<span class="meta-chip">' + e.ageMin + '–' + e.ageMax + ' лет</span>' +
            '<span class="meta-chip">' + esc(e.dir) + '</span>' +
            '<span class="meta-chip">' + esc(e.place) + '</span>' +
          '</div>' +
          '<p>' + esc(e.desc) + '</p>' +
        '</div>' +
        '<div class="event-card__foot">' +
          '<button type="button" class="btn btn--primary" data-signup="' + e.id + '">Записаться</button>' +
        '</div>' +
      '</article>';
  }

  function render() {
    var items = getFiltered();
    listEl.innerHTML = items.map(cardHTML).join('');
    emptyEl.hidden = items.length !== 0;
    countEl.textContent = items.length + ' ' + plural(items.length, 'мероприятие', 'мероприятия', 'мероприятий');
    $$('.reveal', listEl).forEach(function (el, i) {
      setTimeout(function () { el.classList.add('is-visible'); }, 40 * i);
    });
  }

  [fAge, fDir, fDate].forEach(function (sel) {
    sel.addEventListener('change', render);
  });
  function resetFilters() {
    fAge.value = '';
    fDir.value = '';
    fDate.value = 'asc';
    render();
  }
  $('#reset-filters').addEventListener('click', resetFilters);
  $('#empty-reset').addEventListener('click', resetFilters);

  render();

  /* -----------------------------------------------------
     5. КНОПКИ «Записаться» — открыть форму с мероприятием
     ----------------------------------------------------- */
  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-signup]');
    if (!btn) return;
    var id = btn.getAttribute('data-signup');
    eventSelect.value = id;
    clearError(eventSelect);
    $('#register').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () {
      eventSelect.classList.add('is-invalid');
      eventSelect.focus({ preventScroll: true });
      setTimeout(function () { eventSelect.classList.remove('is-invalid'); }, 1400);
    }, 620);
  });

  /* -----------------------------------------------------
     6. ФОРМА РЕГИСТРАЦИИ: валидация и отправка
     ----------------------------------------------------- */
  var form = $('#reg-form');
  var alertBox = $('#form-alert');
  var successBox = $('#form-success');
  var submitBtn = $('#submit-btn');
  var spinner = $('.btn__spinner', submitBtn);
  var btnLabel = $('.btn__label', submitBtn);

  function errorEl(name) {
    return document.querySelector('.error[data-for="' + name + '"]');
  }
  function setError(field, msg) {
    var el = errorEl(field.id);
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    field.classList.add('is-invalid');
    field.setAttribute('aria-invalid', 'true');
  }
  function clearError(field) {
    var el = errorEl(field.id);
    if (el) { el.classList.remove('is-visible'); el.textContent = ''; }
    field.classList.remove('is-invalid');
    field.removeAttribute('aria-invalid');
  }

  function validate() {
    var ok = true;
    var fio = $('#fio'), age = $('#age'), phone = $('#phone'),
        email = $('#email'), evt = $('#event'), agree = $('#agree');

    [fio, age, phone, email, evt].forEach(clearError);
    document.querySelector('.check__box').classList.remove('is-invalid');
    $('#agree-error') && $('#agree-error').classList.remove('is-visible');
    var agreeErr = errorEl('agree');
    if (agreeErr) { agreeErr.classList.remove('is-visible'); agreeErr.textContent = ''; }

    // ФИО
    if (fio.value.trim().length < 3) {
      setError(fio, 'Фамилия и имя обязательны'); ok = false;
    } else if (fio.value.trim().split(/\s+/).length < 2) {
      setError(fio, 'Введи фамилию и имя через пробел'); ok = false;
    }

    // Возраст
    var a = parseInt(age.value, 10);
    if (!age.value.trim()) { setError(age, 'Возраст обязателен'); ok = false; }
    else if (isNaN(a) || a < 7 || a > 17) { setError(age, 'Мероприятия для школьников 7–17 лет'); ok = false; }

    // Телефон
    var digits = phone.value.replace(/\D/g, '');
    if (!phone.value.trim()) { setError(phone, 'Телефон родителя обязателен'); ok = false; }
    else if (digits.length < 10 || digits.length > 15) { setError(phone, 'Номер неполный, пример: +7 (900) 123-45-67'); ok = false; }

    // E-mail
    if (!email.value.trim()) { setError(email, 'Почта обязательна'); ok = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[a-zA-Zа-яА-Я]{2,}$/.test(email.value.trim())) {
      setError(email, 'Проверь адрес, например parent@mail.ru'); ok = false;
    }

    // Мероприятие
    if (!evt.value) { setError(evt, 'Выбери мероприятие из списка'); ok = false; }

    // Согласие
    if (!agree.checked) {
      var ae = errorEl('agree');
      if (ae) { ae.textContent = 'Без галочки заявка не отправится'; ae.classList.add('is-visible'); }
      document.querySelector('.check__box').classList.add('is-invalid');
      ok = false;
    }

    alertBox.hidden = ok;
    return ok;
  }

  // снимаем ошибку при вводе
  ['fio', 'age', 'phone', 'email', 'event'].forEach(function (id) {
    var f = document.getElementById(id);
    f.addEventListener('input', function () { clearError(f); });
    f.addEventListener('change', function () { clearError(f); });
  });
  $('#agree').addEventListener('change', function () {
    if (this.checked) {
      document.querySelector('.check__box').classList.remove('is-invalid');
      var ae = errorEl('agree');
      if (ae) { ae.classList.remove('is-visible'); ae.textContent = ''; }
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      var bad = form.querySelector('.is-invalid');
      if (bad) bad.focus({ preventScroll: false });
      return;
    }

    submitBtn.disabled = true;
    spinner.hidden = false;
    btnLabel.textContent = 'Отправляем…';

    var data = new FormData(form);
    var request;

    if (FORM_ENDPOINT) {
      request = fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      }).then(function (r) {
        if (!r.ok) throw new Error('Ошибка отправки');
      });
    } else {
      // демо-режим: ссылка-приёмник ещё не настроена
      request = new Promise(function (res) { setTimeout(res, 700); });
    }

    request.then(function () {
      try { localStorage.removeItem(DRAFT_KEY); } catch (err) { /* приватный режим */ }
      form.hidden = true;
      successBox.hidden = false;
      successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }).catch(function () {
      alertBox.hidden = false;
      alertBox.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам: +7 (4212) 47-36-27';
    }).finally(function () {
      submitBtn.disabled = false;
      spinner.hidden = true;
      btnLabel.textContent = 'Отправить заявку';
    });
  });

  $('#form-again').addEventListener('click', function () {
    form.reset();
    try { localStorage.removeItem(DRAFT_KEY); } catch (err) { /* приватный режим */ }
    form.hidden = false;
    successBox.hidden = true;
    alertBox.hidden = true;
    $('#fio').focus();
  });

  /* -----------------------------------------------------
     6.2. ФОРМА СООБЩЕНИЯ НА ПОЧТУ (блок «Контакты»)
     Письмо уходит на адрес, указанный в контактах сайта.
     Если заполнен FORM_ENDPOINT — отправляем POST на него,
     иначе открываем почтовый клиент с уже готовым письмом.
     ----------------------------------------------------- */
  var MAIL_TO = 'it-cube.KCO@yandex.ru';
  var mailForm = $('#mail-form');
  var mailAlert = $('#mail-alert');
  var mailSuccess = $('#mail-success');
  var mailBtn = $('#mail-btn');
  var mailSpinner = $('.btn__spinner', mailBtn);
  var mailLabel = $('.btn__label', mailBtn);
  var mailName = $('#mail-name'), mailEmail = $('#mail-email'), mailText = $('#mail-text');
  var mailFields = [mailName, mailEmail, mailText];

  function mailValidate() {
    var ok = true;
    mailFields.forEach(clearError);

    if (mailName.value.trim().length < 2) {
      setError(mailName, 'Напиши, как к тебе обращаться'); ok = false;
    }

    if (!mailEmail.value.trim()) {
      setError(mailEmail, 'Почта для ответа обязательна'); ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[a-zA-Zа-яА-Я]{2,}$/.test(mailEmail.value.trim())) {
      setError(mailEmail, 'Проверь адрес, например you@mail.ru'); ok = false;
    }

    var txt = mailText.value.trim();
    if (!txt) { setError(mailText, 'Текст сообщения обязателен'); ok = false; }
    else if (txt.length < 10) { setError(mailText, 'Сообщение слишком короткое — напиши пару предложений'); ok = false; }

    mailAlert.hidden = ok;
    return ok;
  }

  mailFields.forEach(function (f) {
    f.addEventListener('input', function () { clearError(f); });
  });

  mailForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!mailValidate()) {
      var bad = mailForm.querySelector('.is-invalid');
      if (bad) bad.focus({ preventScroll: false });
      return;
    }

    mailBtn.disabled = true;
    mailSpinner.hidden = false;
    mailLabel.textContent = 'Отправляем…';

    var subject = 'Сообщение с сайта IT-куб — ' + mailName.value.trim();
    var body = [
      'Имя: ' + mailName.value.trim(),
      'Почта для ответа: ' + mailEmail.value.trim(),
      '',
      mailText.value.trim(),
      '',
      '---',
      'Отправлено с формы сайта ЦЦОД «IT-куб» (Хабаровск)'
    ].join('\r\n');

    var request;

    if (FORM_ENDPOINT) {
      var data = new FormData(mailForm);
      data.append('_subject', subject);
      data.append('_replyto', mailEmail.value.trim());
      request = fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      }).then(function (r) {
        if (!r.ok) throw new Error('Ошибка отправки');
      });
    } else {
      // адресата не трогаем: открываем почтовый клиент с готовым письмом
      request = new Promise(function (res) {
        window.location.href = 'mailto:' + MAIL_TO +
          '?subject=' + encodeURIComponent(subject) +
          '&body=' + encodeURIComponent(body);
        setTimeout(res, 600);
      });
    }

    request.then(function () {
      $('#mail-success-text').textContent = FORM_ENDPOINT
        ? 'Сообщение отправлено на ' + MAIL_TO + '. Мы ответим в рабочее время: Пн–Сб с 8:00 до 17:00.'
        : 'Письмо подготовлено на ' + MAIL_TO + ' — открылась твоя почта, осталось нажать «Отправить».';
      mailForm.hidden = true;
      mailSuccess.hidden = false;
      mailSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }).catch(function () {
      mailAlert.hidden = false;
      mailAlert.textContent = 'Не удалось отправить сообщение. Позвоните нам: +7 (4212) 47-36-27 или напишите на ' + MAIL_TO;
    }).finally(function () {
      mailBtn.disabled = false;
      mailSpinner.hidden = true;
      mailLabel.textContent = 'Отправить сообщение';
    });
  });

  $('#mail-again').addEventListener('click', function () {
    mailForm.reset();
    mailFields.forEach(clearError);
    mailForm.hidden = false;
    mailSuccess.hidden = true;
    mailAlert.hidden = true;
    mailAlert.textContent = 'Что-то не заполнено. Янтарной подсвечены поля, которые надо дописать.';
    setTimeout(function () { mailName.focus({ preventScroll: true }); }, 350);
  });

  /* -----------------------------------------------------
     6.1. ЧЕРНОВИК ЗАЯВКИ
     Если родитель заполнил половину и ушёл — вернувшись,
     всё останется на месте: значения лежат в localStorage
     этого устройства и никуда не отправляются.
     ----------------------------------------------------- */
  var DRAFT_KEY = 'itcube-form-draft-v1';
  var draftTimer = null;
  var draftFields = ['fio', 'age', 'phone', 'email', 'event'];

  function draftSave() {
    var out = { agree: $('#agree').checked };
    draftFields.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) out[id] = el.value;
    });
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(out)); } catch (err) { /* приватный режим */ }
  }

  function draftLoad() {
    var raw = null;
    try { raw = localStorage.getItem(DRAFT_KEY); } catch (err) { return; }
    if (!raw) return;
    var out;
    try { out = JSON.parse(raw); } catch (err) { return; }
    draftFields.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && out[id]) el.value = out[id];
    });
    if (out.agree) $('#agree').checked = true;
  }

  function draftQueue() {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(draftSave, 300);
  }

  form.addEventListener('input', draftQueue);
  form.addEventListener('change', draftQueue);
  draftLoad();

  /* -----------------------------------------------------
     7. МИНИ-ТЕСТ «КАКОЕ МЕРОПРИЯТИЕ ТЕБЕ ПОДХОДИТ»
     ----------------------------------------------------- */
  var QUIZ = [
    {
      q: 'Что бы хотелось делать на мероприятии?',
      a: [
        { t: 'Писать код, делать сайты и игры', dir: 'Web-разработка' },
        { t: 'Собирать и программировать робота', dir: 'Программирование роботов' },
        { t: 'Моделировать в 3D и печатать на 3D-принтере', dir: '3D-моделирование' },
        { t: 'Придумывать оформление: афиши, картинки, стиль', dir: 'Графический дизайн' }
      ]
    },
    {
      q: 'Как тебе удобнее заниматься?',
      a: [
        { t: 'Прийти в центр, к ребятам', format: 'офлайн' },
        { t: 'Сидеть дома, онлайн', format: 'онлайн' },
        { t: 'Мне всё равно, главное — интересно', format: '' }
      ]
    },
    {
      q: 'Сколько тебе лет?',
      a: [
        { t: '7–9', age: [7, 9] },
        { t: '10–13', age: [10, 13] },
        { t: '14–17', age: [14, 17] }
      ]
    }
  ];

  var quizBody = $('#quiz-body');
  var quizStep = $('#quiz-step');
  var quizBar = $('#quiz-bar');
  var quizResult = $('#quiz-result');
  var quizTitle = $('#quiz-title');
  var quizDesc = $('#quiz-desc');
  var qIndex = 0, qDir = '', qFormat = '', qAge = null, qEvent = null;

  function quizRender() {
    var cur = QUIZ[qIndex];
    quizStep.textContent = 'Вопрос ' + (qIndex + 1) + ' из ' + QUIZ.length;
    quizBar.style.width = Math.round(((qIndex) / QUIZ.length) * 100) + '%';
    quizBody.innerHTML =
      '<div class="quiz__q"><h3>' + esc(cur.q) + '</h3>' +
      '<div class="quiz__opts">' +
      cur.a.map(function (o, i) {
        return '<button type="button" class="quiz__opt" data-i="' + i + '">' + esc(o.t) + '</button>';
      }).join('') +
      '</div></div>';
  }

  function quizPick() {
    var list = EVENTS.filter(function (e) { return e.dir === qDir; });
    if (!list.length) list = EVENTS.slice();
    list.sort(function (a, b) { return d(a.date) - d(b.date); });

    // сначала подбираем по возрасту
    var best = qAge ? list.filter(function (e) {
      return e.ageMin <= qAge[1] && e.ageMax >= qAge[0];
    }) : [];
    if (!best.length) best = list;

    // потом, если получится, по формату
    if (qFormat) {
      var byFormat = best.filter(function (e) { return e.format === qFormat; });
      if (byFormat.length) best = byFormat;
    }
    return best[0];
  }

  function quizFinish() {
    qEvent = quizPick();
    quizBar.style.width = '100%';
    quizBody.hidden = true;
    quizStep.textContent = 'Готово';
    quizResult.hidden = false;
    quizTitle.textContent = qEvent.title;
    quizDesc.textContent = longDate(qEvent) + ', ' + qEvent.time + ' · ' +
      qEvent.ageMin + '–' + qEvent.ageMax + ' лет · ' + qEvent.format +
      ' · ' + qEvent.place + '. ' + qEvent.desc;
  }

  quizBody.addEventListener('click', function (e) {
    var btn = e.target.closest('.quiz__opt');
    if (!btn) return;
    var ans = QUIZ[qIndex].a[+btn.getAttribute('data-i')];
    if (ans.dir) qDir = ans.dir;
    if (typeof ans.format === 'string') qFormat = ans.format;
    if (ans.age) qAge = ans.age;
    qIndex++;
    if (qIndex < QUIZ.length) quizRender(); else quizFinish();
  });

  $('#quiz-signup').addEventListener('click', function () {
    if (!qEvent) return;
    eventSelect.value = qEvent.id;
    clearError(eventSelect);
    $('#register').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  $('#quiz-again').addEventListener('click', function () {
    qIndex = 0; qDir = ''; qFormat = ''; qAge = null; qEvent = null;
    quizResult.hidden = true;
    quizBody.hidden = false;
    quizRender();
  });

  $('#quiz-skip').addEventListener('click', function () {
    $('#events').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  quizRender();

  /* -----------------------------------------------------
     8. МОДАЛЬНОЕ ОКНО ПОЛИТИКИ
     ----------------------------------------------------- */
  var modal = $('#policy');
  function openModal(e) { if (e) e.preventDefault(); modal.hidden = false; document.body.style.overflow = 'hidden'; }
  function closeModal() { modal.hidden = true; document.body.style.overflow = ''; }

  $('#policy-link').addEventListener('click', openModal);
  $('#policy-link-2').addEventListener('click', openModal);
  $$('[data-close]', modal).forEach(function (el) { el.addEventListener('click', closeModal); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  /* -----------------------------------------------------
     9. ПОЯВЛЕНИЕ БЛОКОВ ПРИ ПРОКРУТКЕ
     ----------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
