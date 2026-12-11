(() => {

  /* =========================================
     INITIALIZATION
  ========================================= */

  const wrapper = document.getElementById(
    'redGallery-marquee'
  );

  if (!wrapper) return;

  const track = wrapper.querySelector(
    '.redGallery-track'
  );

  if (!track || track.dataset.initialized === 'true') {
    return;
  }

  track.dataset.initialized = 'true';

  /* =========================================
     DUPLICATE CARDS
  ========================================= */

  const originalCards = Array.from(track.children);

  if (originalCards.length === 0) return;

  // Gandakan kartu menjadi 3 set
  for (let i = 0; i < 2; i++) {

    originalCards.forEach((card) => {

      track.appendChild(
        card.cloneNode(true)
      );

    });

  }

  /* =========================================
     MARQUEE SETTINGS
  ========================================= */

  let offset = null;

  const baseSpeed = 55;

  let currentSpeed = baseSpeed;

  let isHovered = false;

  let lastTime = performance.now();

  /* =========================================
     HOVER PAUSE
  ========================================= */

  wrapper.addEventListener('mouseenter', () => {

    isHovered = true;

  });

  wrapper.addEventListener('mouseleave', () => {

    isHovered = false;

  });

  /* =========================================
     CARD CLICK
  ========================================= */

  track.addEventListener('click', (e) => {

    const clickedCard = e.target.closest(
      '.redGallery-card'
    );

    if (!clickedCard) return;

    const alreadyActive =
      clickedCard.classList.contains(
        'redGallery-active'
      );

    // Tutup semua kartu sebelumnya
    track.querySelectorAll(
      '.redGallery-card.redGallery-active'
    ).forEach((card) => {

      card.classList.remove(
        'redGallery-active'
      );

    });

    // Buka kartu yang diklik
    if (!alreadyActive) {

      clickedCard.classList.add(
        'redGallery-active'
      );

    }

  });

  /* =========================================
     CLICK OUTSIDE TO CLOSE
  ========================================= */

  document.addEventListener('click', (e) => {

    if (
      !e.target.closest(
        '#redGallery-marquee .redGallery-card'
      )
    ) {

      track.querySelectorAll(
        '.redGallery-card.redGallery-active'
      ).forEach((card) => {

        card.classList.remove(
          'redGallery-active'
        );

      });

    }

  });

  /* =========================================
     INFINITE MARQUEE ANIMATION
  ========================================= */

  function animate(now) {

    const dt = (now - lastTime) / 1000;

    lastTime = now;

    const hasActiveCard =
      track.querySelector(
        '.redGallery-card.redGallery-active'
      ) !== null;

    // Berhenti ketika hover atau kartu aktif
    const targetSpeed =
      (isHovered || hasActiveCard)
        ? 0
        : baseSpeed;

    // Perubahan kecepatan halus
    currentSpeed +=
      (targetSpeed - currentSpeed) * 0.12;

    // Lebar satu set kartu
    const singleSetWidth =
      track.scrollWidth / 3;

    if (singleSetWidth > 0) {

      // Posisi awal
      if (offset === null) {

        offset = -singleSetWidth;

      }

      // Bergerak ke kanan
      offset += currentSpeed * dt;

      // Infinite loop
      if (offset >= 0) {

        offset -= singleSetWidth;

      }

      track.style.transform =
        `translate3d(${offset}px, 0, 0)`;

    }

    requestAnimationFrame(animate);

  }

  requestAnimationFrame(animate);

})();