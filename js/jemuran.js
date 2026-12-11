const people = [
  {
    n: "Melvin",
    r: "UI/UX Design",
    loc: "Bandung, Indonesian",
    bio: "Turning interesting ideas into things people remember.",
    pr: ["wa me : 082142781239", "Telkom University"],
    mail: "mlnaazmii67@gmail.com",
    img: "img/melvin1.jpeg", // Ganti dengan path foto kamu
    skin: "#f4b895",
    hair: "#a23cf0",
    shirt: "#b13fe0",
    bg: "#ecc8f5",
    style: "tall",
    len: 46,
    sag: 9.5,
    dur: 5.2
  },
  {
    n: "Example",
    r: "Motion Designer",
    loc: "Austin, US",
    bio: "Making interfaces move like they mean it.",
    pr: ["Motion / Pulse", "Launch / Loop"],
    mail: "leo@example.com",
    skin: "#f4ad8e",
    hair: "#2b2b30",
    shirt: "#8a7aa8",
    bg: "#d4ccff",
    style: "quiff",
    len: 122,
    sag: 13.5,
    dur: 7
  },
  {
    n: "Example",
    r: "Product Designer",
    loc: "Toronto, CA",
    bio: "Shaping products from the first sketch to the last pixel.",
    pr: ["App / Field", "System / Atlas"],
    mail: "noah@example.com",
    skin: "#a87250",
    hair: "#26232a",
    shirt: "#3fa89b",
    bg: "#ffd35e",
    style: "curl",
    len: 76,
    sag: 13.5,
    dur: 6
  },
  {
    n: "Example",
    r: "Brand Designer",
    loc: "Lagos, NG",
    bio: "Building brands with a clear voice and a steady hand.",
    pr: ["Brand / Tide", "Packaging / Kiln"],
    mail: "amina@example.com",
    skin: "#f4ad8e",
    hair: "#1f1d22",
    shirt: "#d070b8",
    bg: "#ffd0e6",
    style: "bob",
    len: 22,
    sag: 9.5,
    dur: 4.4
  }
];

function face(p) {
  if (p.img) {
    return `<img src="${p.img}" alt="${p.n}">`;
  }

  const h = {
    tall: `<ellipse cx="100" cy="62" rx="46" ry="50" fill="${p.hair}"/><path d="M62 70q-14 40 4 60h12V80zM138 70q14 40-4 60h-12V80z" fill="${p.hair}"/>`,
    quiff: `<path d="M58 86q-4-50 42-52 36-2 48 24-20-12-34-4-22 4-34 18z" fill="${p.hair}"/>`,
    curl: `<g fill="${p.hair}"><circle cx="78" cy="56" r="17"/><circle cx="102" cy="48" r="19"/><circle cx="124" cy="58" r="16"/><circle cx="64" cy="72" r="11"/><circle cx="138" cy="74" r="10"/></g>`,
    bob: `<path d="M56 100q-10-62 44-64t46 64l-4 44h-18V92H78v52H60z" fill="${p.hair}"/>`
  }[p.style];

  return `<svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="g${p.len}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></radialGradient></defs>
  <rect width="200" height="250" fill="${p.bg}"/>
  <path d="M10 250q6-54 54-62h72q48 8 54 62z" fill="${p.shirt}"/><rect x="86" y="148" width="28" height="34" rx="12" fill="${p.skin}"/>
  ${p.style === "bob" || p.style === "tall" ? h : ""}
  <ellipse cx="100" cy="102" rx="38" ry="46" fill="${p.skin}"/><ellipse cx="62" cy="108" rx="7" ry="10" fill="${p.skin}"/><ellipse cx="138" cy="108" rx="7" ry="10" fill="${p.skin}"/>
  <ellipse cx="100" cy="102" rx="38" ry="46" fill="url(#g${p.len})"/>
  ${p.style === "quiff" || p.style === "curl" ? h : ""}
  ${p.style === "bob" ? `<path d="M62 84q38-30 76 0q-12-18-38-20t-38 20z" fill="${p.hair}"/>` : ""}
  <circle cx="84" cy="100" r="3.4" fill="#2a2024"/><circle cx="116" cy="100" r="3.4" fill="#2a2024"/>
  <path d="M100 104q-6 12 0 14" stroke="#00000030" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M90 128q10 7 20 0" stroke="#7a3b3b" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
}

function qr(seed) {
  let s = seed, c = "";
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 9; x++) {
      const f = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
      if (f || r() > .5) c += `<rect x="${x * 6}" y="${y * 6}" width="6" height="6"/>`;
    }
  }
  return `<svg viewBox="0 0 54 54" fill="#14141a" aria-label="QR code">${c}</svg>`;
}

const row = document.getElementById("row");
if (row) {
  people.forEach((p, i) => {
    // Pembungkus khusus animasi masuk jatuh (staggered per kartu)
    const enterWrap = document.createElement("div");
    enterWrap.className = "hang-enter";
    enterWrap.style.setProperty("--enter-delay", `${0.25 + i * 0.13}s`);

    const w = document.createElement("div");
    w.className = "hang";
    w.style.cssText = `--len:${p.len}px;--sag:${p.sag}px;--dur:${p.dur}s;--d:${-i * 1.3}s`;
    w.innerHTML = `<div class="tilt"><div class="wall"></div>
     <button class="card" aria-label="${p.n}, ${p.r}. Flip card" aria-pressed="false">
      <i class="edge"></i><i class="edge"></i><i class="edge"></i><i class="edge"></i><i class="edge"></i>
      <div class="face front"><div class="photo">${face(p)}</div><div class="name">${p.n}</div><div class="role">${p.r}</div><div class="foot"><span>View profile</span><span class="dot">↗</span></div></div>
      <div class="face back"><div class="who"><i>${face(p)}</i><div><strong>${p.n}</strong><small>${p.r}</small></div></div>
       <span class="loc">${p.loc}</span><p>${p.bio}</p><h4>Selected projects</h4><ul>${p.pr.map(x => `<li>${x}</li>`).join("")}</ul>
       <div class="bottom"><span>Let’s connect<br><b style="color:var(--ink);font-weight:500">${p.mail}</b></span>${qr(7 + i * 13)}</div></div>
     </button></div>`;
    const c = w.querySelector(".card"), t = w.querySelector(".tilt");
    c.addEventListener("click", () => {
      const f = c.classList.toggle("flip");
      c.setAttribute("aria-pressed", f);
    });
    w.addEventListener("pointermove", e => {
      const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      t.style.setProperty("--ry", ((x - .5) * 16) + "deg");
      t.style.setProperty("--rx", (-(y - .5) * 12) + "deg");
      c.querySelectorAll(".face").forEach(f => f.style.setProperty("--mx", (x * 100) + "%"));
    });
    w.addEventListener("pointerleave", () => {
      t.style.setProperty("--ry", "0deg");
      t.style.setProperty("--rx", "0deg");
    });

    enterWrap.appendChild(w);
    row.appendChild(enterWrap);
  });
}

// Pemicu animasi masuk saat section jemuran masuk ke layar
const jemuranSection = document.querySelector(".jemuran-section");
if (jemuranSection) {
  const jemuranObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  jemuranObserver.observe(jemuranSection);
}