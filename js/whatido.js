document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.getElementById("timelineWrapper");
  const track = document.getElementById("timelineTrack");
  
  // Hentikan eksekusi jika elemen timeline tidak ada di halaman saat ini
  if (!wrapper || !track) return;

  const introText = wrapper.querySelector(".anim-on-view");
  const popElements = wrapper.querySelectorAll(".scroll-pop");

  function handleHorizontalScroll() {
    const wrapperRect = wrapper.getBoundingClientRect();
    const wrapperTop = wrapperRect.top;
    const maxScrollDistance = wrapper.offsetHeight - window.innerHeight;

    let progress = -wrapperTop / maxScrollDistance;
    progress = Math.max(0, Math.min(1, progress));

    const maxTranslateX = track.scrollWidth - window.innerWidth;
    const currentTranslateX = progress * maxTranslateX;

    track.style.transform = `translate3d(-${currentTranslateX}px, 0, 0)`;
    checkElementsInView();
  }

  function checkElementsInView() {
    const triggerPoint = window.innerWidth * 0.88;

    if (introText) {
      const introRect = introText.getBoundingClientRect();
      if (introRect.top < window.innerHeight * 0.85 && introRect.bottom > 0) {
        introText.classList.add("is-visible");
      }
    }

    popElements.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0 && rect.left < triggerPoint) {
        setTimeout(() => {
          el.classList.add("is-visible");
        }, (index % 2) * 100);
      }
    });
  }

  window.addEventListener("scroll", handleHorizontalScroll, { passive: true });
  window.addEventListener("resize", handleHorizontalScroll);
  handleHorizontalScroll();
});