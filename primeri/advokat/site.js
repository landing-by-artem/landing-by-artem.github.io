(function () {
  'use strict';
  var A = window.AREAS, L = window.LAWYERS;
  var qs = new URLSearchParams(location.search);
  var id = (qs.get('a') || '').toLowerCase();
  var isDemo = !L[id];
  var p = L[id] || L.demo;
  var $ = function (s) { return document.getElementById(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var V = { criminal: 'уголовные дела', family: 'семейные споры', civil: 'споры о долгах и договорах', housing: 'дела о недвижимости и наследстве', dtp: 'страховые споры и дела о ДТП', admin: 'административные дела', business: 'арбитражные споры', bankrot: 'банкротство граждан', labor: 'трудовые споры' };
  var areas = (p.areas || []).filter(function (k) { return A[k]; });
  if (!areas.length) areas = ['criminal', 'family', 'civil', 'housing'];

  /* имя */
  var parts = String(p.fio).trim().split(/\s+/);
  var person = parts.length === 3 || parts.length === 2;
  var h1 = person
    ? '<span class="f">' + esc(parts[0]) + '</span><span class="io">' + esc(parts.slice(1).join(' ')) + '</span>'
    : esc(p.fio);
  $('fio').innerHTML = h1;
  $('mono').textContent = (parts[0] || 'А').charAt(0);
  $('mark').textContent = person ? 'Адвокат ' + parts[0] : p.fio;
  $('kCity').textContent = 'Адвокат · ' + p.city;
  document.title = 'Адвокат ' + p.fio + ' — ' + p.city;
  var pal = p.palata ? 'Член Адвокатской палаты ' + p.palata : 'Адвокат';
  $('status').textContent = pal;
  $('fPalata').textContent = pal;

  var list = areas.map(function (k) { return V[k]; });
  var joined = list.length > 1 ? list.slice(0, -1).join(', ') + ' и ' + list[list.length - 1] : list[0];
  $('lead').textContent = 'Веду ' + joined + '. На первой встрече разбираю вашу ситуацию: какие есть варианты, чем рискуете в каждом и сколько будет стоить работа.';

  $('demoText').textContent = isDemo
    ? 'Пример сайта адвоката. Имя и контакты вымышленные.'
    : 'Пример сайта для адвоката ' + p.fio + '. Контакты взяты из открытой карточки на Яндекс Картах.';

  /* практика */
  $('areas').innerHTML = areas.map(function (k, i) {
    return '<li><span class="an">1.' + (i + 1) + '</span><h3>' + esc(A[k].t) + '</h3><p>' + esc(A[k].d) + '</p></li>';
  }).join('');

  /* контакты */
  var tel = String(p.phone || '').replace(/[^\d+]/g, '');
  var telHref = tel ? 'tel:' + tel : '#kontakty';
  $('cTel').textContent = p.phone || '';
  $('cTel').href = telHref;
  $('topTel').textContent = p.phone || '';
  $('topTel').href = telHref;
  $('ctaCall').href = telHref;
  $('mCall').href = telHref;
  var ic = {
    tg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg>',
    vk: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h3.5c.5 3 1.8 5.4 3.5 6V7H13v4c1.5-.2 3-2 3.6-4H20c-.6 2.6-2.4 4.6-3.7 5.4C17.6 13 19.6 14.8 20.5 17h-3.7c-.8-1.6-2.3-3-3.8-3.2V17h-.5C7 17 3.7 13.2 3 7z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.2-5.4A8.4 8.4 0 1 1 21 11.5z"/></svg>',
    max: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
  };
  var msg = [];
  if (p.tg) msg.push(['Telegram', 'https://t.me/' + p.tg.replace(/^@/, ''), ic.tg]);
  if (p.wa) msg.push(['WhatsApp', 'https://wa.me/' + String(p.wa).replace(/\D/g, ''), ic.wa]);
  if (p.max) msg.push(['MAX', p.max, ic.max]);
  if (p.vk) msg.push(['ВКонтакте', /^https?:/.test(p.vk) ? p.vk : 'https://vk.com/' + p.vk, ic.vk]);
  $('cMsg').innerHTML = msg.map(function (m) {
    return '<a href="' + esc(m[1]) + '" target="_blank" rel="noopener">' + m[2] + '<span>' + m[0] + '</span></a>';
  }).join('');
  if (msg.length) { $('mMsg').href = msg[0][1]; $('mMsg').target = '_blank'; $('mMsg').rel = 'noopener'; }
  $('cAddr').textContent = p.address || p.city;
  $('cHours').textContent = p.hours || 'По предварительной записи';
  $('map').src = 'https://yandex.ru/map-widget/v1/?text=' + encodeURIComponent(p.address || p.city) + '&z=16';
  $('footName').textContent = '© ' + new Date().getFullYear() + ' Адвокат ' + p.fio;

  /* что взять на встречу */
  var store = {};
  try { store = JSON.parse(localStorage.getItem('kit:' + (id || 'demo')) || '{}'); } catch (e) { store = {}; }
  var save = function () { try { localStorage.setItem('kit:' + (id || 'demo'), JSON.stringify(store)); } catch (e) {} };
  var cur = areas[0];
  var tabs = $('kitTabs');
  tabs.innerHTML = areas.map(function (k) {
    return '<button type="button" role="tab" id="t-' + k + '" data-k="' + k + '" aria-controls="kitPanel">' + esc(A[k].t) + '</button>';
  }).join('');

  function render() {
    var docs = A[cur].docs, st = store[cur] || [];
    tabs.querySelectorAll('button').forEach(function (b) {
      var on = b.dataset.k === cur;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
    });
    $('kitPanel').setAttribute('aria-labelledby', 't-' + cur);
    $('kitTitle').textContent = A[cur].t;
    $('kitDocs').innerHTML = docs.map(function (d, i) {
      return '<li><label><input type="checkbox" data-i="' + i + '"' + (st[i] ? ' checked' : '') + '><span>' + esc(d) + '</span></label></li>';
    }).join('');
    count();
  }
  function count() {
    var docs = A[cur].docs, st = store[cur] || [], n = 0;
    for (var i = 0; i < docs.length; i++) if (st[i]) n++;
    $('kitN').textContent = n === docs.length ? 'Всё собрано' : 'Собрано ' + n + ' из ' + docs.length;
    $('kitBar').style.width = (n / docs.length * 100) + '%';
  }
  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    cur = b.dataset.k; render();
  });
  tabs.addEventListener('keydown', function (e) {
    if (['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].indexOf(e.key) < 0) return;
    e.preventDefault();
    var i = areas.indexOf(cur), d = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : -1;
    cur = areas[(i + d + areas.length) % areas.length]; render();
    $('t-' + cur).focus();
  });
  $('kitDocs').addEventListener('change', function (e) {
    var i = +e.target.dataset.i;
    store[cur] = store[cur] || [];
    store[cur][i] = e.target.checked;
    save(); count();
  });
  $('kitShare').addEventListener('click', function () {
    var docs = A[cur].docs, st = store[cur] || [];
    var txt = 'На встречу с адвокатом ' + p.fio + ' (' + A[cur].t.toLowerCase() + '):\n' +
      docs.map(function (d, i) { return (st[i] ? '✓ ' : '☐ ') + d; }).join('\n') +
      '\n\n' + (p.phone || '') + (p.address ? ', ' + p.address : '');
    var b = this;
    if (navigator.share) { navigator.share({ text: txt }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () {
      b.textContent = 'Список скопирован'; setTimeout(function () { b.textContent = 'Сохранить список себе'; }, 2200);
    });
  });
  render();

  /* демо-плашка и подсказки */
  document.body.classList.add('notes');
  $('notesBtn').addEventListener('click', function () {
    var on = document.body.classList.toggle('notes');
    this.setAttribute('aria-pressed', on);
  });
  $('demoX').addEventListener('click', function () {
    $('demo').classList.add('off'); document.body.classList.remove('notes');
  });
})();
