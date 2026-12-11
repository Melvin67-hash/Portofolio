(() => {
  const stage = document.getElementById("beamStage");
  const svg = document.getElementById("beamSvg");
  const centerNode = document.getElementById("beamCenter");
  if (!stage || !svg || !centerNode) return;

  let hasAnimated = false;
  let isOrbiting = false;

  // 1. Membangun garis SVG & menempatkan node pada koordinat tujuan
  function buildBeams() {
    svg.querySelectorAll(".beam-base-path, .beam-flow-path").forEach((el) => el.remove());

    const stageRect = stage.getBoundingClientRect();
    const w = stageRect.width;
    const h = stageRect.height;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

    const cx = w / 2;
    const cy = h / 2;

    const nodes = stage.querySelectorAll(".beam-node");
    nodes.forEach((node, index) => {
      const px = parseFloat(node.dataset.x || 50);
      const py = parseFloat(node.dataset.y || 50);

      // Jika belum mulai animasi atau sudah selesai orbit, pastikan posisi sesuai data-x & data-y
      if (!isOrbiting) {
        node.style.left = `${px}%`;
        node.style.top = `${py}%`;
      }

      const nx = (px / 100) * w;
      const ny = (py / 100) * h;

      const dx = cx - nx;
      const dy = cy - ny;
      let d = "";

      if (Math.abs(dx) < 10) {
        d = `M ${nx} ${ny} L ${cx} ${cy}`;
      } else {
        const c1x = nx + dx * 0.45;
        const c1y = ny;
        const c2x = cx - dx * 0.45;
        const c2y = cy;
        d = `M ${nx} ${ny} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${cx} ${cy}`;
      }

      const basePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      basePath.setAttribute("d", d);
      basePath.setAttribute("class", "beam-base-path");
      svg.appendChild(basePath);

      const flowPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      flowPath.setAttribute("d", d);
      flowPath.setAttribute("class", "beam-flow-path");
      svg.appendChild(flowPath);

      const totalLen = flowPath.getTotalLength();
      const beamSegment = Math.max(45, totalLen * 0.28);

      flowPath.style.strokeDasharray = `${beamSegment} ${totalLen + beamSegment}`;
      flowPath.style.setProperty("--dash-start", `${beamSegment}`);
      flowPath.style.setProperty("--dash-end", `${-totalLen}`);
      flowPath.style.setProperty("--dur", `${2.8 + (index % 3) * 0.55}s`);
      flowPath.style.setProperty("--delay", `${(index * 0.45) % 3}s`);
    });
  }

  // 2. Animasi Masuk: Semua logo di pinggir berputar mengorbit mengelilingi kotak pusat
  function playOrbitEntrance() {
    if (hasAnimated) return;
    hasAnimated = true;
    isOrbiting = true;

    stage.classList.add("is-visible");

    const nodes = Array.from(stage.querySelectorAll(".beam-node"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      nodes.forEach((n) => {
        n.style.opacity = "1";
        n.style.transform = "translate(-50%, -50%) scale(1)";
      });
      isOrbiting = false;
      stage.classList.add("orbit-done");
      return;
    }

    // Hitung koordinat polar (radius & sudut akhir) masing-masing node terhadap titik pusat (50%, 50%)
    const nodeTargets = nodes.map((node) => {
      const tx = parseFloat(node.dataset.x || 50) - 50;
      const ty = parseFloat(node.dataset.y || 50) - 50;
      const targetRadius = Math.hypot(tx, ty);
      const targetAngle = Math.atan2(ty, tx);
      return { node, targetRadius, targetAngle };
    });

    const ORBIT_DURATION = 1650; // Durasi putaran orbit (ms)
    const START_DELAY = 220;     // Jeda agar kotak pusat muncul terlebih dahulu
    const SWEEP_ANGLE = Math.PI * 1.5; // Total sudut putaran (270 derajat mengelilingi pusat)

    // Easing melambat dengan sangat halus saat mendekati posisi akhir
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const startTime = performance.now() + START_DELAY;

    function animateOrbit(now) {
      if (now < startTime) {
        requestAnimationFrame(animateOrbit);
        return;
      }

      const rawProgress = Math.min(1, (now - startTime) / ORBIT_DURATION);
      const ease = easeOutQuart(rawProgress);

      nodeTargets.forEach(({ node, targetRadius, targetAngle }) => {
        // Radius melebar dari dekat pusat (12%) menuju posisi aslinya
        const currentRadius = targetRadius * (0.15 + 0.85 * ease);
        // Sudut berputar searah jarum jam hingga tepat di targetAngle
        const currentAngle = targetAngle - SWEEP_ANGLE * (1 - ease);

        const currentX = 50 + currentRadius * Math.cos(currentAngle);
        const currentY = 50 + currentRadius * Math.sin(currentAngle);
        const currentScale = 0.4 + 0.6 * ease;
        const currentOpacity = Math.min(1, rawProgress * 2.2);

        node.style.left = `${currentX}%`;
        node.style.top = `${currentY}%`;
        node.style.opacity = `${currentOpacity}`;
        node.style.transform = `translate(-50%, -50%) scale(${currentScale})`;
      });

      if (rawProgress < 1) {
        requestAnimationFrame(animateOrbit);
      } else {
        // Pastikan semua node terkunci presisi di posisi akhir & aktifkan garis aliran merah
        nodeTargets.forEach(({ node }) => {
          node.style.left = `${node.dataset.x}%`;
          node.style.top = `${node.dataset.y}%`;
          node.style.opacity = "1";
          node.style.transform = "";
        });
        isOrbiting = false;
        stage.classList.add("orbit-done");
      }
    }

    requestAnimationFrame(animateOrbit);
  }

  buildBeams();
  window.addEventListener("resize", buildBeams);

  // 3. Jalankan animasi orbit begitu section terlihat saat di-scroll
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          playOrbitEntrance();
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );
  observer.observe(stage);
})();