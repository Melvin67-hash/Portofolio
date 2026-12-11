(() => {
  const LOAD_TEXT = "loading my portofolio.";
  const LOAD_MIN_MS = 1800;
  const LOAD_MAX_MS = 25000;

  function initLoader() {
    const pre = document.getElementById("pre");
    if (!pre) return;

    const root = document.documentElement;
    root.classList.add("is-loading");
    pre.querySelector("p").textContent = LOAD_TEXT;
    requestAnimationFrame(() => requestAnimationFrame(() => pre.classList.add("show")));

    const t0 = performance.now();
    let ready = false, revealed = false;

    function reveal() {
      if (revealed) return;
      revealed = true;
      pre.classList.add("out");
      setTimeout(() => pre.classList.add("go"), 450);
      setTimeout(() => {
        pre.remove();
        root.classList.remove("is-loading");
      }, 2300);
    }

    function onReady() {
      if (ready) return;
      ready = true;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTimeout(reveal, Math.max(0, LOAD_MIN_MS - (performance.now() - t0)));
        });
      });
    }

    const mv = document.getElementById("mv");
    if (mv) {
      if (mv.loaded && mv.modelIsVisible) {
        onReady();
      } else {
        mv.addEventListener("model-visibility", (e) => {
          if (e.detail.visible) onReady();
        });
        mv.addEventListener("load", onReady);
        mv.addEventListener("error", onReady);
      }
    } else {
      onReady();
    }

    setTimeout(onReady, LOAD_MAX_MS);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLoader);
  } else {
    initLoader();
  }
})();