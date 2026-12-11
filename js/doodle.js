(() => {
  const canvas = document.getElementById("doodleDrawingCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const image = new Image();
  image.src = canvas.dataset.src || "portrait.png";

  let animationFrame = null;
  let loopInterval = null;
  const baseCanvas = document.createElement("canvas");
  const maskCanvas = document.createElement("canvas");
  let maskCtx = maskCanvas.getContext("2d");

  let strokes = [];
  let strokeIndex = 0;
  let pointIndex = 0;
  let lastPoint = null;

  function makeStrokes() {
    strokes = [];
    const cols = 18;
    const rows = 34;
    const cellW = canvas.width / cols;
    const cellH = canvas.height / rows;

    for (let row = 0; row < rows; row++) {
      const direction = row % 2 === 0 ? 1 : -1;
      const y = (row + 0.5) * cellH;
      const points = [];
      for (let col = 0; col <= cols; col++) {
        const actualCol = direction === 1 ? col : cols - col;
        points.push({
          x: actualCol * cellW + (Math.random() - 0.5) * cellW * 0.6,
          y: y + (Math.random() - 0.5) * cellH * 0.8
        });
      }
      strokes.push(points);
    }
  }

  function renderFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(baseCanvas, 0, 0);
    ctx.drawImage(maskCanvas, 0, 0);
  }

  function revealDot(x, y, radius) {
    maskCtx.save();
    maskCtx.globalCompositeOperation = "destination-out";
    maskCtx.fillStyle = "#000";
    maskCtx.beginPath();
    maskCtx.arc(x, y, radius, 0, Math.PI * 2);
    maskCtx.fill();
    maskCtx.restore();
    renderFrame();
  }

  function animateDrawing() {
    const brush = Math.max(12, canvas.width * 0.055);
    let steps = 0;

    while (strokeIndex < strokes.length && steps < 5) {
      const stroke = strokes[strokeIndex];
      const point = stroke[pointIndex];

      if (!point) {
        strokeIndex++;
        pointIndex = 0;
        lastPoint = null;
        continue;
      }

      if (lastPoint) {
        const distance = Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y);
        const count = Math.max(1, Math.ceil(distance / (brush * 0.35)));
        for (let i = 0; i <= count; i++) {
          const t = i / count;
          revealDot(
            lastPoint.x + (point.x - lastPoint.x) * t,
            lastPoint.y + (point.y - lastPoint.y) * t,
            brush * (0.65 + Math.random() * 0.35)
          );
        }
      } else {
        revealDot(point.x, point.y, brush);
      }

      lastPoint = point;
      pointIndex++;
      steps++;
    }

    if (strokeIndex < strokes.length) {
      animationFrame = requestAnimationFrame(animateDrawing);
    }
  }

  function startAnimation() {
    if (!image.complete || !image.naturalWidth) return;
    if (animationFrame) cancelAnimationFrame(animationFrame);

    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    baseCanvas.width = canvas.width;
    baseCanvas.height = canvas.height;
    maskCanvas.width = canvas.width;
    maskCanvas.height = canvas.height;

    const baseCtx = baseCanvas.getContext("2d");
    baseCtx.fillStyle = "#fff";
    baseCtx.fillRect(0, 0, baseCanvas.width, baseCanvas.height);

    const scale = Math.min(baseCanvas.width / image.naturalWidth, baseCanvas.height / image.naturalHeight);
    const w = image.naturalWidth * scale;
    const h = image.naturalHeight * scale;
    const x = (baseCanvas.width - w) / 2;
    const y = (baseCanvas.height - h) / 2;
    baseCtx.drawImage(image, x, y, w, h);

    maskCtx = maskCanvas.getContext("2d");
    maskCtx.globalCompositeOperation = "source-over";
    maskCtx.fillStyle = "#fff";
    maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);

    renderFrame();
    makeStrokes();
    strokeIndex = 0;
    pointIndex = 0;
    lastPoint = null;
    animateDrawing();
  }

  function startLoop() {
    startAnimation();
    if (loopInterval) clearInterval(loopInterval);
    // Ulangi animasi setiap 6 detik (6000 ms)
    loopInterval = setInterval(startAnimation, 6000);
  }

  image.onload = startLoop;

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(startLoop, 180);
  });
})();