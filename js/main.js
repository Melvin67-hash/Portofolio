(function () {
  const heroContainer = document.getElementById('heroContainer');
  if (!heroContainer) return;

  // --- PEMICU ANIMASI MASUK SAAT DI-SCROLL ---
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 } // Muncul saat 20% area heroContainer masuk layar
  );
  revealObserver.observe(heroContainer);
  // -------------------------------------------

  const toggleBtns = heroContainer.querySelectorAll('.toggle-btn');
  const sliderTrack = heroContainer.querySelector('#heroSliderTrack');

  /* ===== PENGATURAN PUTARAN KARAKTER 3D ===== */
  const ROTATE_MS = 1100;   // lama putaran 180° (ms). Makin besar = makin lambat
  /* ========================================== */

  const mv = document.getElementById('mv');
  const TAU = Math.PI * 2;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let tween = null;       // id requestAnimationFrame putaran yang sedang berjalan
  let baseDecay = null;   // nilai asli interpolation-decay milik model-viewer

  function stopTween() {
    if (tween) cancelAnimationFrame(tween);
    tween = null;
    if (mv && baseDecay != null) mv.interpolationDecay = baseDecay;
  }

  // Putar karakter ke sudut tujuan (0 = hadap depan, Math.PI = membelakangi / teks About Me).
  // Selalu dimulai dari posisi karakter SAAT INI, jadi tetap mulus walau pengguna sudah memutarnya sendiri.
  function rotateCharacter(targetBase) {
    if (!mv || typeof mv.getCameraOrbit !== 'function') return;

    const cur = mv.getCameraOrbit().theta;
    // pilih sudut tujuan yang setara (kelipatan 360°) dan paling dekat dari posisi sekarang
    const target = targetBase + Math.round((cur - targetBase) / TAU) * TAU;
    const delta = target - cur;

    stopTween();
    if (Math.abs(delta) < 0.01) return;

    if (baseDecay == null) baseDecay = mv.interpolationDecay || 50;

    if (reduceMotion.matches) {                      // tanpa animasi bagi yang menonaktifkan gerakan
      mv.cameraOrbit = `${target}rad 90deg auto`;
      return;
    }

    const duration = Math.max(450, ROTATE_MS * Math.abs(delta) / Math.PI);
    const t0 = performance.now();
    mv.interpolationDecay = 8;                       // supaya kamera mengikuti tiap frame tanpa tertinggal

    const step = now => {
      const p = Math.min(1, (now - t0) / duration);
      mv.cameraOrbit = `${cur + delta * easeInOut(p)}rad 90deg auto`;
      if (p < 1) {
        tween = requestAnimationFrame(step);
      } else {
        tween = null;
        mv.interpolationDecay = baseDecay;
      }
    };
    tween = requestAnimationFrame(step);
  }

  // kalau pengguna menyentuh / menggeser karakter di tengah putaran, putaran otomatis berhenti
  if (mv) {
    mv.addEventListener('camera-change', e => {
      if (tween && e.detail && e.detail.source === 'user-interaction') stopTween();
    });
  }

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Ubah status tombol aktif
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const showAbout = btn.dataset.tab === 'about';

      // Swipe ke kiri saat About Me ditekan, swipe kembali ke kanan saat TALENT ditekan
      if (showAbout) {
        sliderTrack.classList.add('show-about');
      } else {
        sliderTrack.classList.remove('show-about');
      }

      // About Me -> karakter berbalik; TALENT -> kembali menghadap depan
      rotateCharacter(showAbout ? Math.PI : 0);
    });
  });
})();