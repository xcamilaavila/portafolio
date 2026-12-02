/* CamiStudio — script.js
   Menú, filtros, carrusel 3D de proyectos, ventana de detalle y animaciones suaves.
   Lee tus tarjetas originales de #projectsGrid: para agregar un proyecto solo editas el index.html. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Menú ---------- */
  var nav = $('.nav');
  var toggle = $('#navToggle');
  if (nav && toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('nav--open');
      toggle.setAttribute('aria-expanded', open);
    });
    $$('.nav__links a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('nav--open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Enlace activo según la sección visible */
  var links = $$('.nav__links a');
  var secs = links.map(function (a) { return $(a.getAttribute('href')); });
  function markActive() {
    var y = window.scrollY + window.innerHeight * 0.35, cur = -1;
    secs.forEach(function (s, i) { if (s && s.offsetTop <= y) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === cur); });
  }
  window.addEventListener('scroll', markActive, { passive: true });
  markActive();

  /* ---------- Aparecer al desplazarse ---------- */
  var revealSel = '.hero__text, .hero__board, .section__eyebrow, .section__title, .about__photo, .about__text, .about__stats, .skills__label, .skill-card, .filters, .stage, .tool-group, .contact__text, .contact__links';
  var revealEls = $$(revealSel);
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Estrella 3D que sigue el mouse ---------- */
  var star = $('#star3d'), art = $('#heroArt');
  if (star && art && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('mousemove', function (e) {
      var x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
      star.style.setProperty('--ry', (x * 26) + 'deg');
      star.style.setProperty('--rx', (-y * 20) + 'deg');
    }, { passive: true });
  }

  /* ---------- Mini carrusel de fotos dentro de una tarjeta ---------- */
  function initMini(carousel) {
    var track = $('.mini-track', carousel);
    if (!track) return;
    var items = $$('img, video', track);
    var prev = $('.mini-prev', carousel), next = $('.mini-next', carousel), cap = $('.mini-caption', carousel);
    var idx = 0;
    function go(i) {
      idx = Math.max(0, Math.min(i, items.length - 1));
      var w = items[0].getBoundingClientRect().width;
      track.style.transform = 'translateX(-' + (idx * w) + 'px)';
      if (prev) prev.disabled = idx === 0;
      if (next) next.disabled = idx === items.length - 1;
      if (cap) cap.textContent = items[idx].dataset.caption || '';
    }
    if (prev) prev.addEventListener('click', function (e) { e.stopPropagation(); go(idx - 1); });
    if (next) next.addEventListener('click', function (e) { e.stopPropagation(); go(idx + 1); });
    var sx = 0;
    carousel.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', function (e) {
      var d = sx - e.changedTouches[0].clientX;
      if (d > 40) go(idx + 1); else if (d < -40) go(idx - 1);
    });
    window.addEventListener('resize', function () { go(idx); });
    go(0);
    setTimeout(function () { go(0); }, 120);
  }

  /* ---------- Datos de tus tarjetas ---------- */
  var cards = $$('#projectsGrid .pin-card');
  cards.forEach(function (c) {
    $$('video', c).forEach(function (v) {
      if (v.hasAttribute('autoplay')) { v.setAttribute('data-auto', ''); v.removeAttribute('autoplay'); }
      v.setAttribute('preload', 'none');
    });
  });
  var items = cards.map(function (c) {
    var t = function (s) { var e = $(s, c); return e ? e.textContent.trim() : ''; };
    var m = $('.pin-card__media', c), first = m ? $('img, video', m) : null, a = $('.pin-card__link', c);
    return {
      card: c, cats: (c.dataset.cat || '').split(/\s+/), solo: c.hasAttribute('data-solo'),
      first: first, badge: t('.pin-card__badge'), tag: t('.pin-card__tag'), title: t('.pin-card__title'),
      desc: t('.pin-card__desc'), href: a ? a.getAttribute('href') : ''
    };
  });

  /* ---------- Carrusel 3D ---------- */
  var track = $('#track'), stage = $('#stage'), counter = $('#counter');
  var prevBtn = $('#prevBtn'), nextBtn = $('#nextBtn');
  var slides = [], visible = [], cur = 0;
  var GO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  items.forEach(function (it, i) {
    var el = document.createElement('div');
    el.className = 'slide';
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '-1');
    el.setAttribute('aria-label', 'Ver proyecto: ' + it.title);
    var cover = '';
    if (it.first) {
      if (it.first.tagName === 'VIDEO') {
        var src = it.first.getAttribute('src') || (it.first.querySelector('source') || {}).src || '';
        cover = '<video src="' + esc(src) + '#t=1.5" muted playsinline loop preload="metadata"></video>';
      } else {
        cover = '<img src="' + esc(it.first.getAttribute('src')) + '" alt="' + esc(it.first.getAttribute('alt') || it.title) + '" loading="lazy">';
      }
    }
    el.innerHTML = '<div class="slide__card">' + cover + '<div class="slide__shade"></div>' +
      (it.badge ? '<span class="slide__badge">' + esc(it.badge) + '</span>' : '') +
      '<div class="slide__info"><span class="tag">' + esc(it.tag) + '</span>' +
      '<h3 class="slide__title">' + esc(it.title) + '</h3><p class="slide__desc">' + esc(it.desc) + '</p></div>' +
      '<span class="slide__go">' + GO + '</span></div>';
    $$('video', el).forEach(function (v) { v.muted = true; v.defaultMuted = true; });
    el.addEventListener('click', function () {
      var pos = visible.indexOf(it);
      if (pos === cur) openModal(it); else if (pos > -1) { cur = pos; layout(); }
    });
    it.slide = el;
    track.appendChild(el);
  });

  function layout() {
    var w = stage.clientWidth;
    var gap = w < 560 ? w * 0.34 : Math.min(300, w * 0.24);
    var n = visible.length;
    items.forEach(function (it) {
      var pos = visible.indexOf(it), s = it.slide, v = $('video', s);
      if (pos < 0) { s.style.display = 'none'; s.classList.remove('is-active'); if (v) v.pause(); return; }
      s.style.display = '';
      var off = pos - cur, ab = Math.abs(off);
      var far = ab > 3;
      s.style.transform = ab === 0 ? 'none' : 'translateX(' + (off * gap) + 'px) translateZ(' + (-ab * 130) + 'px) rotateY(' + (off * -22) + 'deg) scale(' + (ab === 0 ? 1 : 0.94) + ')';
      s.style.opacity = far ? 0 : (ab === 0 ? 1 : Math.max(0.35, 1 - ab * 0.28));
      s.style.pointerEvents = far ? 'none' : 'auto';
      s.style.zIndex = 100 - ab;
      s.classList.toggle('is-active', ab === 0);
      if (v) v.pause(); /* en el carrusel los videos quedan quietos; se reproducen al abrir la tarjeta */
    });
    counter.textContent = n ? (('0' + (cur + 1)).slice(-2) + ' / ' + ('0' + n).slice(-2)) : '';
    prevBtn.disabled = cur <= 0;
    nextBtn.disabled = cur >= n - 1;
  }

  function applyFilter(f) {
    visible = items.filter(function (it) { return f === 'all' ? !it.solo : it.cats.indexOf(f) > -1; });
    cur = 0;
    layout();
  }

  var fbtns = $$('.filter-btn');
  fbtns.forEach(function (b) {
    b.addEventListener('click', function () {
      fbtns.forEach(function (x) { x.classList.toggle('active', x === b); });
      applyFilter(b.dataset.filter);
    });
  });

  function move(d) { cur = Math.max(0, Math.min(visible.length - 1, cur + d)); layout(); }
  prevBtn.addEventListener('click', function () { move(-1); });
  nextBtn.addEventListener('click', function () { move(1); });
  stage.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { move(-1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { move(1); e.preventDefault(); }
    else if (e.key === 'Enter' && visible[cur]) openModal(visible[cur]);
  });

  /* Arrastrar con el dedo o el mouse */
  var dragX = null, dragY = 0, moved = false;
  stage.addEventListener('pointerdown', function (e) {
    if (e.target.closest('.arrow')) return;
    dragX = e.clientX; dragY = e.clientY; moved = false;
  });
  stage.addEventListener('pointermove', function (e) {
    if (dragX === null) return;
    var d = e.clientX - dragX, dy = Math.abs(e.clientY - dragY);
    if (Math.abs(d) > 60 && Math.abs(d) > dy * 1.5) { move(d < 0 ? 1 : -1); dragX = e.clientX; moved = true; }
  });
  function endDrag() { dragX = null; }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointerleave', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  stage.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  window.addEventListener('resize', layout);

  /* ---------- Ventana de detalle ---------- */
  var modal = $('#modal'), mMedia = $('#modalMedia'), lastFocus = null;
  function openModal(it) {
    lastFocus = document.activeElement;
    mMedia.innerHTML = '';
    var src = $('.pin-card__media', it.card);
    if (src) {
      var clone = src.cloneNode(true);
      $$('video', clone).forEach(function (v) {
        if (v.hasAttribute('data-auto')) { v.setAttribute('autoplay', ''); v.muted = true; }
        v.setAttribute('preload', 'metadata'); v.setAttribute('playsinline', '');
      });
      mMedia.appendChild(clone);
      if (clone.classList.contains('mini-carousel')) initMini(clone);
      $$('video', clone).forEach(function (v) { if (v.hasAttribute('autoplay') && !reduceMotion) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } });
    }
    $('#modalTag').textContent = it.tag;
    $('#modalTitle').textContent = it.title;
    $('#modalDesc').textContent = it.desc;
    var l = $('#modalLink'); l.innerHTML = '';
    var orig = $('.pin-card__link', it.card);
    if (orig) l.appendChild(orig.cloneNode(true));
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    $('.modal__close', modal).focus();
  }
  function closeModal() {
    modal.hidden = true;
    mMedia.innerHTML = '';
    document.body.classList.remove('no-scroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('[data-close]', modal).forEach(function (el) { el.addEventListener('click', closeModal); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  var fy = $('#footerYear'); if (fy) fy.textContent = new Date().getFullYear();

  /* Formulario de contacto */
  (function () {
    var form = $('#contactForm'); if (!form) return;
    var status = $('#cformStatus'), btn = form.querySelector('button[type=submit]');
    var TO = 'camiavilapaz@gmail.com';
    function say(t, cls) { status.textContent = t; status.className = 'cform__status ' + (cls || ''); }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements, ok = true;
      ['name', 'email', 'message'].forEach(function (n) {
        var el = f[n], v = (el.value || '').trim(), bad = !v || (n === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        el.classList.toggle('is-bad', bad); if (bad) ok = false;
      });
      if (!ok) { say('Revisa los campos marcados.', 'is-err'); return; }
      if (f.botcheck.checked) return;
      var key = f.access_key.value;
      if (!key || key.indexOf('PEGA_AQUI') === 0) {
        window.location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent('Mensaje desde tu portafolio') +
          '&body=' + encodeURIComponent(f.message.value + '\n\n' + f.name.value + ' (' + f.email.value + ')');
        return;
      }
      btn.disabled = true; say('Enviando…');
      fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ access_key: key, subject: f.subject.value, from_name: f.from_name.value,
          name: f.name.value.trim(), email: f.email.value.trim(), message: f.message.value.trim() }) })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d && d.success) { form.reset(); say('¡Gracias! Tu mensaje llegó, te respondo pronto ✦', 'is-ok'); }
          else { say('No se pudo enviar. Escríbeme a ' + TO, 'is-err'); }
        })
        .catch(function () { say('No se pudo enviar. Escríbeme a ' + TO, 'is-err'); })
        .then(function () { btn.disabled = false; });
    });
    form.addEventListener('input', function (e) { e.target.classList && e.target.classList.remove('is-bad'); });
  })();
  applyFilter('all');
})();