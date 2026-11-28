(function () {
  'use strict';

  /* ---------- Leistungen & Galerien ---------- */
  var SERVICES = [
    {
      id: 'zaeune', title: 'Zäune & Tore', cover: 'zaunwals.jpg',
      text: 'Ihr Gartenzaun ist nicht nur eine Abgrenzung Ihres Grundstücks, sondern auch ein optischer Blickfang – optimal auf Ihr Anwesen abgestimmt. Gerne fertigen wir auch das passende Gartentor, ob Standardzaun oder individuelle Anfertigung.',
      extra: 'Materialien: Stahl, Edelstahl, Cortenstahl, Alu, Lochblech und Glas – auf Wunsch auch weitere.',
      imgs: ['zaunwals.jpg', '20151002_110055.jpg', '20151210_100529.jpg', '20151210_162620.jpg']
    },
    {
      id: 'fenstergitter', title: 'Fenstergitter', cover: '1.jpg',
      text: 'Fenstergitter bieten einen sehr effizienten Schutz gegen Einbrecher und Diebe und können nebenbei ein schöner Blickfang sein. Verschiedene Ausführungen und Muster passen wir optimal an Ihr Haus und Ihre Fassade an.',
      imgs: ['1.jpg', '2.jpg', '3.jpg', '016.jpg', '20151127_102409.jpg', 'img-20190827-wa0003.jpg', 'img-20190927-wa0000.jpg']
    },
    {
      id: 'gelaender', title: 'Geländer', cover: 'gelaender5.jpg',
      text: 'Von individuellen Stiegengeländern im Innenbereich bis zu Brüstungs- und Balkongeländern im Außenbereich – aus Stahl oder Edelstahl, auf Wunsch kombiniert mit Glas, Lochblech, Funderplatten oder Holz.',
      imgs: ['gelaender5.jpg', 'gelaender6.jpg', 'gelaender1.jpg', 'gelaender2.jpg', 'gelaender4.jpg', 'ganzglas.jpg', 'gelnder40.jpg', 'gelnder60.jpg', 'gb4.jpg', '004.jpg', '025.jpg', '036.jpg', '20160421_191154.jpg', '20160421_191206.jpg', '20160920_151422.jpg', 'img-20190514-wa0005.jpg']
    },
    {
      id: 'balkone', title: 'Balkonanbau', cover: 'balkone1.jpg',
      text: 'Anbaubalkone stehen auf eigenen Stützen auf einem Betonfundament. Jeder Balkonanbau ist ein zusätzlicher Raum in der Sonne und steigert den Wert Ihrer Immobilie. Durch die Vorfertigung in unserer Werkstatt sind die Montagezeiten kurz.',
      imgs: ['balkone1.jpg', 'ba1.jpg', '20160719_115734.jpg']
    },
    {
      id: 'vordaecher', title: 'Überdachungen', cover: 'sommergarten.jpg',
      text: 'Überdachungen sind nicht nur ein Blickfang, sondern auch ein Schutz vor Wind und Wetter – und das nicht nur im Eingangsbereich: Vordächer, Terrassenüberdachungen und Sommergärten.',
      imgs: ['sommergarten.jpg', 'vordachkaigasse.jpg', 'vordachverzinkt.jpg', 'h1.jpg', 't1.jpg', 'v1.jpg', 'v2.jpg', '20161021_161108.jpg']
    },
    {
      id: 'carport', title: 'Carport', cover: 'c5.jpg',
      text: 'Ein Stahlcarport ist eine elegante Konstruktion mit hoher Stabilität und Beständigkeit – eine echte Alternative zum traditionellen Holzcarport.',
      list: ['Hohe Stabilität', 'Lange Beständigkeit', 'Komplett wartungsfrei', 'Fast jede Konstruktion realisierbar', 'Jedes Carport ein Unikat nach Kundenwunsch'],
      imgs: ['c5.jpg', 'c1.jpg', 'c2.jpg', 'c3.jpg', 'c4.jpg', 'c6.jpg', '20130906_124614.jpg']
    },
    {
      id: 'metalldesign', title: 'Metalldesign', cover: 'bad3.jpg',
      text: 'Gerne fertigen wir für Sie individuelle Einzelstücke wie Couchtische, Esstische, Waschtische und andere Einrichtungsgegenstände – oder auch Ihren ganz persönlichen Gartengrill.',
      imgs: ['bad3.jpg', 'bad1.jpg', 'bad2.jpg', 'bad4.jpg', 'bad5.jpg', 'b1.jpg', '007.jpg', '109.jpg', 'img_3619.jpg', 'brunnen.jpg', 'brunnenb.jpg', 'img_20190901_192345.jpg', 'img_20190901_192458.jpg', 'roller.jpg']
    }
  ];

  var src = function (s, f) { return 'assets/img/' + s.id + '/' + f; };
  var esc = function (t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  var grid = document.getElementById('services');
  if (grid) {
    grid.innerHTML = SERVICES.map(function (s, i) {
      return '<article class="service reveal">' +
        '<div class="service-img"><img src="' + src(s, s.cover) + '" alt="' + esc(s.title) + '" loading="lazy">' +
        '<span class="count">' + s.imgs.length + ' Bilder</span></div>' +
        '<div class="service-body"><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + (s.extra ? ' ' + esc(s.extra) : '') + '</p>' +
        (s.list ? '<ul>' + s.list.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' : '') +
        '<button type="button" data-gallery="' + i + '">Galerie ansehen ' + arrow + '</button></div></article>';
    }).join('');
    grid.addEventListener('click', function (e) {
      var card = e.target.closest('.service');
      if (!card) return;
      var btn = card.querySelector('[data-gallery]');
      var s = SERVICES[+btn.dataset.gallery];
      openLightbox(s.title, s.imgs.map(function (f) { return src(s, f); }), 0);
    });
  }

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('.lb-stage img');
  var lbThumbs = lb.querySelector('.lb-thumbs');
  var state = { imgs: [], i: 0, title: '', lastFocus: null };

  function show(i) {
    var n = state.imgs.length;
    state.i = (i + n) % n;
    lbImg.src = state.imgs[state.i];
    lbImg.alt = state.title + ' – Bild ' + (state.i + 1);
    lb.querySelector('.lb-count').textContent = (state.i + 1) + ' / ' + n;
    [].forEach.call(lbThumbs.children, function (b, j) { b.classList.toggle('active', j === state.i); });
    var t = lbThumbs.children[state.i];
    if (t) t.scrollIntoView({ block: 'nearest', inline: 'center' });
    var multi = n > 1;
    lb.querySelector('.lb-prev').hidden = !multi;
    lb.querySelector('.lb-next').hidden = !multi;
    lbThumbs.hidden = !multi;
  }
  function openLightbox(title, imgs, i) {
    state.imgs = imgs; state.title = title; state.lastFocus = document.activeElement;
    lb.querySelector('.lb-title').textContent = title;
    lbThumbs.innerHTML = imgs.map(function (u, j) {
      return '<button type="button" aria-label="Bild ' + (j + 1) + '"><img src="' + u + '" alt="" loading="lazy"></button>';
    }).join('');
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    show(i);
    lb.querySelector('.lb-close').focus();
  }
  function closeLightbox() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    if (state.lastFocus) state.lastFocus.focus();
  }
  lb.querySelector('.lb-close').addEventListener('click', closeLightbox);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(state.i - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(state.i + 1); });
  lbThumbs.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) show([].indexOf.call(lbThumbs.children, b));
  });
  lb.querySelector('.lb-stage').addEventListener('click', function (e) { if (e.target === this) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') show(state.i - 1);
    if (e.key === 'ArrowRight') show(state.i + 1);
  });
  var touchX = null;
  lb.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(state.i + (dx < 0 ? 1 : -1));
    touchX = null;
  });
  document.querySelectorAll('[data-lightbox-single]').forEach(function (img) {
    img.addEventListener('click', function () { openLightbox(img.alt, [img.src], 0); });
  });

  /* ---------- Header & Menü ---------- */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    });
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { header.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); });
    });
  }

  // aktiven Menüpunkt markieren
  var links = document.querySelectorAll('.nav-links a[href^="#"]');
  if ('IntersectionObserver' in window && links.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });
  }

  /* ---------- Reveal-Animation ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- E-Mail gegen Spambots ---------- */
  document.querySelectorAll('.js-mail').forEach(function (a) {
    var m = a.dataset.u + '@' + a.dataset.d;
    a.href = 'mailto:' + m;
    var t = a.querySelector('.js-mail-text');
    if (t) t.textContent = m;
  });
  document.querySelectorAll('.js-year').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Kontaktformular ---------- */
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var tel = form.elements.telefon, mail = form.elements.email;

  function setReqMarkers() {
    var art = form.elements.kontaktart.value;
    form.querySelectorAll('[data-req-for]').forEach(function (s) { s.hidden = s.dataset.reqFor !== art; });
  }
  form.querySelectorAll('input[name=kontaktart]').forEach(function (r) { r.addEventListener('change', setReqMarkers); });
  setReqMarkers();

  document.querySelectorAll('[data-subject]').forEach(function (a) {
    a.addEventListener('click', function () {
      var ta = form.elements.nachricht;
      if (!ta.value) ta.value = a.dataset.subject + '\n\n';
    });
  });

  function fieldError(input, msg) {
    var f = input.closest('.field');
    f.classList.toggle('invalid', !!msg);
    var e = f.querySelector('.err');
    if (e) e.textContent = msg || '';
    return !msg;
  }

  function validate() {
    var ok = true, first = null;
    var check = function (input, msg) {
      if (!fieldError(input, msg)) { ok = false; first = first || input; }
    };
    var art = form.elements.kontaktart.value;
    var name = form.elements.name.value.trim();
    check(form.elements.name, name.length < 3 ? 'Bitte geben Sie Ihren Namen an (mind. 3 Zeichen).' : '');
    var str = form.elements.strasse.value.trim();
    check(form.elements.strasse, str && str.length < 3 ? 'Bitte mindestens 3 Zeichen.' : '');
    var ort = form.elements.ort.value.trim();
    check(form.elements.ort, ort && ort.length < 3 ? 'Bitte mindestens 3 Zeichen.' : '');
    var t = tel.value.trim();
    check(tel, (art === 'Telefon' && !t) ? 'Bitte geben Sie Ihre Telefonnummer an.' :
      (t && !/^[+0-9 ()\/-]{6,}$/.test(t)) ? 'Bitte eine gültige Telefonnummer eingeben.' : '');
    var m = mail.value.trim();
    check(mail, (art === 'E-Mail' && !m) ? 'Bitte geben Sie Ihre E-Mail-Adresse an.' :
      (m && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) ? 'Bitte eine gültige E-Mail-Adresse eingeben.' : '');
    check(form.elements.nachricht, form.elements.nachricht.value.trim() ? '' : 'Bitte geben Sie eine Nachricht ein.');
    check(form.elements.datenschutz, form.elements.datenschutz.checked ? '' : 'Bitte stimmen Sie der Datenschutzerklärung zu.');
    if (first) first.focus();
    return ok;
  }

  form.addEventListener('input', function (e) {
    if (e.target.closest('.field.invalid')) fieldError(e.target, '');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'form-status';
    if (!validate()) return;
    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    // Versand über Web3Forms (GitHub Pages kann kein PHP ausführen)
    var data = new FormData(form);
    data.set('subject', 'Neue Anfrage über die Webseite – ' + form.elements.name.value.trim());
    data.delete('redirect');
    fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    }).then(function (r) {
      return r.json().catch(function () { return {}; });
    }).then(function (d) {
      if (!d.success) throw d;
      form.reset(); setReqMarkers();
      status.className = 'form-status ok';
      status.textContent = 'Vielen Dank für Ihre Nachricht! Wir melden uns schnellstmöglich bei Ihnen.';
    }).catch(function () {
      status.className = 'form-status fail';
      status.textContent = 'Die Nachricht konnte leider nicht gesendet werden. Bitte rufen Sie uns an (+49 8651 9657352) oder schreiben Sie eine E-Mail.';
    }).then(function () { btn.disabled = false; });
  });
})();
