/* js/horizon.js — detektor selesai loading (#pre) + garis cahaya & partikel merah */
(() => {
  // 1. Pemicu animasi masuk tepat setelah Loading Screen (#pre) selesai
  function triggerPageLoaded() {
    if (!document.body.classList.contains("page-loaded")) {
      document.body.classList.add("page-loaded");
    }
  }

  const preloader = document.getElementById("pre");

  if (!preloader) {
    triggerPageLoaded();
  } else {
    const checkPreloaderState = () => {
      if (!document.body.contains(preloader)) return true;
      const style = window.getComputedStyle(preloader);
      return (
        style.display === "none" ||
        style.visibility === "hidden" ||
        parseFloat(style.opacity) <= 0.05 ||
        preloader.classList.contains("hide") ||
        preloader.classList.contains("hidden") ||
        preloader.classList.contains("loaded") ||
        preloader.classList.contains("done") ||
        preloader.classList.contains("fade-out")
      );
    };

    if (checkPreloaderState()) {
      triggerPageLoaded();
    } else {
      const preObserver = new MutationObserver(() => {
        if (checkPreloaderState()) {
          setTimeout(triggerPageLoaded, 120);
          preObserver.disconnect();
        }
      });

      preObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["style", "class", "hidden"]
      });

      // Fallback keamanan jika loading screen tertahan lebih dari 5 detik
      setTimeout(() => {
        triggerPageLoaded();
        preObserver.disconnect();
      }, 5000);
    }
  }

  // 2. Animasi Canvas Background (Garis Cahaya & Partikel Merah)
  const canvas = document.getElementById("horizonCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let dpr = 1;
  let beams = [];
  let sparks = [];

  const palettes = [
    { head: [255, 72, 72],  tail: [190, 18, 60]  },
    { head: [239, 68, 68],  tail: [153, 27, 27]  },
    { head: [244, 63, 94],  tail: [190, 18, 60]  },
    { head: [255, 99, 71],  tail: [185, 28, 28]  }
  ];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createBeam(initial = false) {
    const spread = (Math.random() + Math.random()) / 2;
    const x = spread * width;
    const pal = palettes[Math.floor(Math.random() * palettes.length)];
    const maxLen = height * (0.18 + Math.random() * 0.58);
    const speed = 1.2 + Math.random() * 2.4;

    return {
      x,
      y: initial ? height - Math.random() * height * 0.75 : height + Math.random() * 40,
      len: maxLen,
      speed,
      lineWidth: Math.random() < 0.25 ? 1.5 : 0.9,
      alpha: 0.25 + Math.random() * 0.65,
      pal,
      hasHeadGlow: Math.random() < 0.45
    };
  }

  function createSpark(initial = false) {
    const spread = (Math.random() + Math.random()) / 2;
    const pal = palettes[Math.floor(Math.random() * palettes.length)];
    return {
      x: spread * width,
      y: initial ? height - Math.random() * height * 0.85 : height,
      vy: 0.4 + Math.random() * 1.1,
      vx: (Math.random() - 0.5) * 0.25,
      radius: 1.2 + Math.random() * 1.6,
      alpha: 0.3 + Math.random() * 0.6,
      pal
    };
  }

  function init() {
    resize();
    const beamCount = Math.max(45, Math.floor(width / 14));
    const sparkCount = Math.max(25, Math.floor(width / 28));

    beams = Array.from({ length: beamCount }, () => createBeam(true));
    sparks = Array.from({ length: sparkCount }, () => createSpark(true));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const horizonGlow = ctx.createLinearGradient(0, height * 0.55, 0, height);
    horizonGlow.addColorStop(0, "rgba(255, 255, 255, 0)");
    horizonGlow.addColorStop(0.65, "rgba(239, 68, 68, 0.05)");
    horizonGlow.addColorStop(1, "rgba(220, 38, 38, 0.16)");
    ctx.fillStyle = horizonGlow;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < beams.length; i++) {
      const b = beams[i];
      b.y -= b.speed;

      const heightRatio = Math.max(0, Math.min(1, b.y / (height * 0.85)));
      const currentAlpha = b.alpha * heightRatio;

      const tailY = Math.min(height, b.y + b.len);
      if (tailY > b.y && currentAlpha > 0.01) {
        const [hr, hg, hb] = b.pal.head;
        const [tr, tg, tb] = b.pal.tail;
        const grad = ctx.createLinearGradient(b.x, b.y, b.x, tailY);
        grad.addColorStop(0, `rgba(${hr}, ${hg}, ${hb}, ${currentAlpha})`);
        grad.addColorStop(
          0.35,
          `rgba(${Math.round((hr + tr) / 2)}, ${Math.round((hg + tg) / 2)}, ${Math.round((hb + tb) / 2)}, ${currentAlpha * 0.5})`
        );
        grad.addColorStop(1, `rgba(${tr}, ${tg}, ${tb}, 0)`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = b.lineWidth;
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x, tailY);
        ctx.stroke();

        if (b.hasHeadGlow && b.y < height) {
          const dotGlow = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, 6);
          dotGlow.addColorStop(0, `rgba(${hr}, ${hg}, ${hb}, ${currentAlpha * 0.9})`);
          dotGlow.addColorStop(1, `rgba(${hr}, ${hg}, ${hb}, 0)`);
          ctx.fillStyle = dotGlow;
          ctx.beginPath();
          ctx.arc(b.x, b.y, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (b.y + b.len < 0) {
        beams[i] = createBeam(false);
      }
    }

    for (let i = 0; i < sparks.length; i++) {
      const s = sparks[i];
      s.y -= s.vy;
      s.x += s.vx;

      const heightRatio = Math.max(0, Math.min(1, s.y / (height * 0.9)));
      const a = s.alpha * heightRatio;

      if (a > 0.01) {
        const [r, g, bl] = s.pal.head;
        const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius * 3.5);
        glow.addColorStop(0, `rgba(${r}, ${g}, ${bl}, ${a})`);
        glow.addColorStop(1, `rgba(${r}, ${g}, ${bl}, 0)`);

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (s.y < -10) {
        sparks[i] = createSpark(false);
      }
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  init();
  draw();
})();