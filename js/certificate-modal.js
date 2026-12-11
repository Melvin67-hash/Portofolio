/* js/certificate-modal.js
   1) Popup sertifikat penuh saat tombol "Lihat sertifikat" ditekan
      (sertifikat utuh -> logo -> deskripsi -> item/chip), tombol silang di kanan atas.
   2) Demo hover otomatis pada kartu paling atas, berulang tiap beberapa detik.
   File ini TIDAK mengubah certificate.js: semua data dibaca dari kartu yang sudah tampil. */
(() => {
  const root = document.getElementById('certShowcaseSection');
  const grid = document.getElementById('csGrid');
  if (!root || !grid) return;

  /* ===== PENGATURAN DEMO HOVER ===== */
  const DEMO_ENABLED  = true;
  const DEMO_FIRST_MS = 3000;   // jeda sebelum demo pertama (ms)
  const DEMO_ON_MS    = 3200;   // lama efek hover bertahan (ms)
  const DEMO_EVERY_MS = 5000;   // jarak antar demo (ms), dihitung setelah demo selesai
  /* ================================= */

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const text = (card, sel) => { const n = $(sel, card); return n ? n.textContent.trim() : ''; };

  /* ---------- Baca data dari kartu ---------- */
  function readCard(card) {
    const thumb = $('.cs-thumb', card);
    const img = thumb && $('img', thumb);
    return {
      src: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : '',
      grad: thumb ? thumb.style.getPropertyValue('--cs-g').trim() : '',
      logo: $('.cs-logo', card),
      uni: text(card, '.cs-uni'),
      title: text(card, '.cs-title'),
      desc: text(card, '.cs-desc'),
      badge: text(card, '.cs-badge'),
      meta: [...card.querySelectorAll('.cs-meta span')].map(s => s.textContent.trim()),
      chips: [...card.querySelectorAll('.cs-chip')].map(c => ({
        t: c.textContent.trim(),
        cls: (c.className.match(/cs-c-\w+/) || [''])[0]
      }))
    };
  }

  /* ---------- Modal ---------- */
  let m = null;           // referensi elemen modal
  let isOpen = false;
  let lastCard = null;

  function mk(tag, cls, txt) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }

  function buildModal() {
    const modal = mk('div', 'cs-modal');
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="cs-modal-backdrop" data-close></div>
      <div class="cs-modal-panel" role="dialog" aria-modal="true" aria-labelledby="csModalTitle">
        <button type="button" class="cs-modal-close" data-close aria-label="Tutup">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
        </button>
        <div class="cs-modal-scroll" tabindex="0">
          <div class="cs-modal-stage">
            <div class="cs-modal-spinner"></div>
            <img class="cs-modal-img" alt="">
            <div class="cs-modal-missing">Gambar sertifikat tidak ditemukan.</div>
          </div>
          <div class="cs-modal-info">
            <div class="cs-modal-head">
              <div class="cs-modal-logo"></div>
              <div class="cs-modal-headtext">
                <div class="cs-modal-uni"></div>
                <h3 class="cs-modal-title" id="csModalTitle"></h3>
                <div class="cs-modal-meta"></div>
              </div>
            </div>
            <p class="cs-modal-desc"></p>
            <div class="cs-modal-chips"></div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);

    m = {
      root: modal,
      close: $('.cs-modal-close', modal),
      scroll: $('.cs-modal-scroll', modal),
      stage: $('.cs-modal-stage', modal),
      img: $('.cs-modal-img', modal),
      logo: $('.cs-modal-logo', modal),
      uni: $('.cs-modal-uni', modal),
      title: $('.cs-modal-title', modal),
      meta: $('.cs-modal-meta', modal),
      desc: $('.cs-modal-desc', modal),
      chips: $('.cs-modal-chips', modal)
    };

    modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
    document.addEventListener('keydown', e => {
      if (!isOpen) return;
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key === 'Tab') {            // fokus tetap di dalam popup
        const f = [m.close, m.scroll];
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
  }

  function lockScroll() {
    const sw = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.classList.add('cs-modal-open');
    if (sw > 0) document.body.style.paddingRight = sw + 'px';
  }
  function unlockScroll() {
    document.documentElement.classList.remove('cs-modal-open');
    document.body.style.paddingRight = '';
  }

  function openModal(card) {
    if (!m) buildModal();
    const d = readCard(card);
    lastCard = card;

    // sertifikat penuh (tidak terpotong)
    m.stage.classList.remove('is-loaded', 'is-error');
    if (d.grad) m.stage.style.setProperty('--cs-g', d.grad); else m.stage.style.removeProperty('--cs-g');
    m.img.onload = () => m.stage.classList.add('is-loaded');
    m.img.onerror = () => m.stage.classList.add('is-error');
    m.img.alt = d.alt || d.title;
    if (d.src) {
      m.img.src = d.src;
      if (m.img.complete && m.img.naturalWidth) m.stage.classList.add('is-loaded'); // gambar sudah ada di cache
    } else {
      m.img.removeAttribute('src');
      m.stage.classList.add('is-error');
    }

    // logo + nama + judul + info
    m.logo.replaceChildren(...(d.logo ? [...d.logo.childNodes].map(n => n.cloneNode(true)) : []));
    m.uni.textContent = d.uni;
    m.title.textContent = d.title;
    m.meta.replaceChildren(...[d.badge, ...d.meta].filter(Boolean).map(t => mk('span', '', t)));

    // deskripsi
    m.desc.textContent = d.desc;

    // item/chip (hanya tampilan, tidak melayang)
    m.chips.replaceChildren(...d.chips.map(c => mk('span', `cs-modal-chip ${c.cls}`, c.t)));

    m.scroll.scrollTop = 0;
    m.root.classList.add('is-open');
    m.root.setAttribute('aria-hidden', 'false');
    isOpen = true;
    lockScroll();
    demoEnd(false);
    m.close.focus({ preventScroll: true });
  }

  function closeModal() {
    if (!isOpen) return;
    isOpen = false;
    m.root.classList.remove('is-open');
    m.root.setAttribute('aria-hidden', 'true');
    unlockScroll();
    if (lastCard && document.contains(lastCard)) lastCard.focus({ preventScroll: true });
    demoEnd(true);
  }

  // klik "Lihat sertifikat" (event delegation: tetap jalan walau kartu dirender ulang)
  grid.addEventListener('click', e => {
    const cta = e.target.closest('.cs-cta');
    if (!cta) return;
    const card = cta.closest('.cs-card');
    if (card) openModal(card);
  });
  // keyboard: Enter / Spasi pada kartu yang sedang fokus
  grid.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('cs-card')) {
      e.preventDefault();
      openModal(e.target);
    }
  });

  /* ---------- Demo hover otomatis di kartu paling atas ---------- */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let demoTimer = null;
  let demoCard = null;
  let userHover = false;

  function inViewport(el) {
    const r = el.getBoundingClientRect();
    return r.bottom > innerHeight * 0.15 && r.top < innerHeight * 0.85;
  }

  function demoEnd(reschedule) {
    clearTimeout(demoTimer);
    if (demoCard) { demoCard.classList.remove('cs-demo'); demoCard = null; }
    if (reschedule && DEMO_ENABLED) demoTimer = setTimeout(demoStart, DEMO_EVERY_MS);
  }

  function demoStart() {
    const card = $('.cs-card', grid);   // selalu kartu paling atas yang sedang tampil
    const blocked = !card || document.hidden || isOpen || userHover || reduceMotion.matches ||
                    document.getElementById('pre') /* tunggu layar loading selesai */ || !inViewport(card);
    if (blocked) { demoTimer = setTimeout(demoStart, 1500); return; }
    demoCard = card;
    card.classList.add('cs-demo');
    demoTimer = setTimeout(() => demoEnd(true), DEMO_ON_MS);
  }

  // kalau pengunjung mulai menyentuh/menghover kartu, demo berhenti dulu
  grid.addEventListener('pointerover', e => {
    if (e.pointerType === 'touch') return;
    userHover = !!e.target.closest('.cs-card');
    if (userHover && demoCard) demoEnd(true);
  });
  grid.addEventListener('pointerleave', () => { userHover = false; });
  grid.addEventListener('pointerdown', () => { if (demoCard) demoEnd(true); });

  if (DEMO_ENABLED) demoTimer = setTimeout(demoStart, DEMO_FIRST_MS);
})();
