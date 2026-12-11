/* js/cards.js — kartu 3D swipe tak terbatas. Seret kartu depan ke arah mana pun. */
(() => {
  /* ====== PENGATURAN ====== */
  const VISIBLE   = 4;      // jumlah kartu terlihat di tumpukan
  const THROW_PX  = 90;     // jarak seret minimum agar kartu terlempar
  const THROW_VEL = 0.5;    // atau kecepatan (px/ms) minimum
  const AUTO_MS   = 3200;   // jeda autoplay (tombol kanan atas)
  /* ======================== */

  document.querySelectorAll(".cswap").forEach(init);

  function init(root){
    const stage = root.querySelector(".cswap-stage");
    const cards = [...stage.children];
    let order = cards.map((_, i) => i);      // order[0] = kartu paling depan
    let auto = null, busy = false;
    const cs = getComputedStyle(root);
    const px = n => parseFloat(cs.getPropertyValue(n));
    const val = n => cs.getPropertyValue(n).trim();

    function slot(d){                         // d = kedalaman (0 = depan)
      const t = `translate3d(${d*px("--step-x")}px,${d*px("--step-y")}px,${d*px("--step-z")}px) rotateX(${val("--tilt-x")}) rotateY(${val("--tilt-y")})`;
      return t;
    }
    function place(card, d, extra = ""){
      card.style.setProperty("--t", extra + slot(d));
      card.style.setProperty("--o", d < VISIBLE ? 1 : 0);
      card.style.setProperty("--b", Math.max(.9, 1 - d * .025));
      card.style.zIndex = cards.length - d;
      card.style.pointerEvents = d === 0 ? "auto" : "none";
      card.tabIndex = d === 0 ? 0 : -1;
    }
    function layout(skip){
      order.forEach((ci, d) => { if (cards[ci] !== skip) place(cards[ci], d); });
    }

    function sendBack(card, dx, dy){           // lempar lalu pindah ke belakang
      if (busy) return; busy = true;
      const L = Math.hypot(dx, dy) || 1;
      const fx = dx / L * Math.max(innerWidth, 700), fy = dy / L * Math.max(innerHeight, 700);
      order.push(order.shift());               // kartu berikutnya langsung maju
      layout(card);
      card.classList.remove("drag"); card.classList.add("fly");
      card.style.setProperty("--t", `translate(${fx}px,${fy}px) rotate(${dx * .08}deg) ` + slot(0));
      card.style.setProperty("--o", 0);
      card.style.pointerEvents = "none";
      setTimeout(() => {                       // teleport ke posisi paling belakang, lalu muncul halus
        card.classList.remove("fly"); card.classList.add("snap");
        place(card, cards.length - 1); card.style.setProperty("--o", 0);
        void card.offsetWidth;
        card.classList.remove("snap");
        layout(); busy = false;
      }, 520);
    }
    const next = (dx = 0, dy = -1) => sendBack(cards[order[0]], dx, dy);

    // ---------- seret / swipe ----------
    cards.forEach(card => {
      let sx, sy, id = null, last, vx = 0, vy = 0, lt;
      card.addEventListener("pointerdown", e => {
        if (order[0] !== cards.indexOf(card) || busy) return;
        id = e.pointerId; card.setPointerCapture(id);
        sx = e.clientX; sy = e.clientY; last = [sx, sy]; lt = e.timeStamp; vx = vy = 0;
        card.classList.add("drag"); stopAuto();
      });
      card.addEventListener("pointermove", e => {
        if (id !== e.pointerId) return;
        const dx = e.clientX - sx, dy = e.clientY - sy, dt = Math.max(1, e.timeStamp - lt);
        vx = .7 * vx + .3 * (e.clientX - last[0]) / dt; vy = .7 * vy + .3 * (e.clientY - last[1]) / dt;
        last = [e.clientX, e.clientY]; lt = e.timeStamp;
        card.style.setProperty("--t", `translate(${dx}px,${dy}px) rotate(${dx * .04}deg) ` + slot(0));
      });
      const end = e => {
        if (id !== e.pointerId) return;
        id = null;
        const dx = e.clientX - sx, dy = e.clientY - sy, dist = Math.hypot(dx, dy), v = Math.hypot(vx, vy);
        if (dist > THROW_PX || (v > THROW_VEL && dist > 20)) sendBack(card, v > .2 ? vx : dx, v > .2 ? vy : dy);
        else { card.classList.remove("drag"); place(card, 0); }   // kembali pegas
      };
      card.addEventListener("pointerup", end);
      card.addEventListener("pointercancel", end);
      card.addEventListener("keydown", e => {
        const k = { ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1] }[e.key];
        if (k) { e.preventDefault(); next(k[0], k[1]); stopAuto(); }
      });
    });

    // ---------- autoplay (tombol) ----------
    const btn = root.querySelector(".cs-reset");
    function startAuto(){ auto = setInterval(() => next(.6, -1), AUTO_MS); btn && btn.setAttribute("aria-pressed", "true"); }
    function stopAuto(){ clearInterval(auto); auto = null; btn && btn.setAttribute("aria-pressed", "false"); }
    btn && btn.addEventListener("click", () => auto ? stopAuto() : (next(.6, -1), startAuto()));

    cards.forEach(c => c.classList.add("snap")); layout(); void root.offsetWidth;
    cards.forEach(c => c.classList.remove("snap"));
    addEventListener("resize", () => layout());
  }
})();
