(() => {
  const wrapper = document.getElementById('galeriMarquee');
  if (!wrapper) return;

  const track = wrapper.querySelector('.gm-track');
  const originalCards = Array.from(track.children);

  // Gandakan kartu 2 kali (total 3 set) untuk infinite loop tanpa celah
  for (let i = 0; i < 2; i++) {
    originalCards.forEach((card) => {
      track.appendChild(card.cloneNode(true));
    });
  }

  let offset = 0;
  let baseSpeed = 55; // Kecepatan geser (piksel per detik)
  let currentSpeed = baseSpeed;
  let isHovered = false;
  let lastTime = performance.now();

  // Berhenti saat kursor masuk, jalan lagi saat kursor keluar
  wrapper.addEventListener('mouseenter', () => {
    isHovered = true;
  });

  wrapper.addEventListener('mouseleave', () => {
    isHovered = false;
  });

  // Klik kartu untuk membesar & memanjang ke bawah
  track.addEventListener('click', (e) => {
    const clickedCard = e.target.closest('.gm-card');
    if (!clickedCard) return;

    const alreadyActive = clickedCard.classList.contains('is-active');

    // Tutup kartu lain yang sedang terbuka
    track.querySelectorAll('.gm-card.is-active').forEach((card) => {
      card.classList.remove('is-active');
    });

    if (!alreadyActive) {
      clickedCard.classList.add('is-active');
    }
  });

  // Tutup kartu jika klik di luar area kartu
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#galeriMarquee .gm-card')) {
      track.querySelectorAll('.gm-card.is-active').forEach((card) => {
        card.classList.remove('is-active');
      });
    }
  });

  function animate(now) {
    const dt = (now - lastTime) / 1000;
    lastTime = now;

    const hasActiveCard = track.querySelector('.gm-card.is-active') !== null;
    const targetSpeed = (isHovered || hasActiveCard) ? 0 : baseSpeed;

    // Transisi perlambatan dan percepatan yang halus
    currentSpeed += (targetSpeed - currentSpeed) * 0.12;

    const singleSetWidth = track.scrollWidth / 3;
    if (singleSetWidth > 0) {
      offset += currentSpeed * dt;
      if (offset >= singleSetWidth) {
        offset -= singleSetWidth;
      }
      track.style.transform = `translate3d(-${offset}px, 0, 0)`;
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();