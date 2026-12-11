
    const navbar = document.getElementById('navbar');
    const navLinks = navbar.querySelectorAll('a');
    let scrollTimeout;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      
      // Hitung persentase posisi scroll (0% - 100%) untuk menggerakkan coretan blur
      const scrollPercent = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;
      
      // Tingkatkan intensitas blur saat halaman di-scroll
      const dynamicBlur = Math.min(24, 14 + (scrollY * 0.03));

      document.documentElement.style.setProperty('--scroll-p', `${scrollPercent}%`);
      document.documentElement.style.setProperty('--scroll-blur', `${dynamicBlur}px`);

      if (scrollY > 20) {
        navbar.classList.add('scrolled');
        // Munculkan coretan cahaya blur saat sedang di-scroll
        document.documentElement.style.setProperty('--streak-opacity', '1');
      } else {
        navbar.classList.remove('scrolled');
        document.documentElement.style.setProperty('--streak-opacity', '0');
      }

      // Redupkan sedikit coretan cahaya saat berhenti scroll agar tetap elegan
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        if (window.scrollY > 20) {
          document.documentElement.style.setProperty('--streak-opacity', '0.45');
        }
      }, 250);
    }, { passive: true });

    // Aktifkan state tombol saat diklik
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
      });
    });

    const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksContainer.classList.toggle('show');
});

// Otomatis tutup menu mobile setelah salah satu link diklik
navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksContainer.classList.remove('show');
  });
});