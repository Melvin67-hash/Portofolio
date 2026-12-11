(() => {
  function initConnectSection() {
    const section = document.getElementById("chat-section");
    if (!section) return;

    // --- PEMICU ANIMASI MASUK SAAT DI-SCROLL (.in-view) ---
    function checkConnectScroll() {
      const rect = section.getBoundingClientRect();
      // Mulai animasi saat bagian atas section sudah naik masuk 75% tinggi layar
      if (rect.top <= window.innerHeight * 0.75) {
        section.classList.add("in-view");
        window.removeEventListener("scroll", checkConnectScroll);
      }
    }

    window.addEventListener("scroll", checkConnectScroll, { passive: true });
    // Cek langsung jika pengguna kebetulan me-refresh halaman tepat di bagian bawah
    checkConnectScroll();
    // ------------------------------------------------------

    const TARGET_EMAIL = (section.dataset.targetEmail || "").trim();
    const COOLDOWN_MS = 60 * 1000; // Anti-spam: jeda 60 detik per pengiriman

    // Helper membuat soal matematika acak untuk verifikasi manusia
    function generateMathChallenge(labelEl) {
      const a = Math.floor(Math.random() * 8) + 2;
      const b = Math.floor(Math.random() * 8) + 1;
      labelEl.textContent = `Verifikasi: Berapa ${a} + ${b}?`;
      return a + b;
    }

    // Helper sanitasi teks agar aman dari injeksi HTML
    function escapeHTML(str) {
      const map = {
        "&": "&",
        "<": "<",
        ">": ">",
        '"': """,
        "'": "'"
      };
      return str.replace(/[&<>"']/g, (m) => map[m]);
    }

    // Helper deteksi spam tautan / teks berulang
    function isLikelySpam(text) {
      const urlCount = (text.match(/https?:\/\/|www\./gi) || []).length;
      if (urlCount > 1) return true;
      if (/(.)\1{7,}/.test(text)) return true;
      return false;
    }

    // Helper cek cooldown rate limit
    function getRemainingCooldown(storageKey) {
      const lastSent = Number(localStorage.getItem(storageKey) || 0);
      const diff = Date.now() - lastSent;
      return diff < COOLDOWN_MS ? Math.ceil((COOLDOWN_MS - diff) / 1000) : 0;
    }

    // Kirim data ke Gmail menggunakan FormSubmit AJAX endpoint
    async function sendToGmail(payload) {
      if (!TARGET_EMAIL || TARGET_EMAIL.includes("GANTI_DENGAN_EMAIL_KAMU")) {
        throw new Error("Alamat Gmail tujuan belum diisi pada atribut data-target-email.");
      }

      const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(TARGET_EMAIL)}`;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Gagal mengirim ke server email. Coba beberapa saat lagi.");
      }
      return response.json();
    }

    /* =========================================================
       1. LOGIKA GRID KIRI: DIRECT CHAT KE GMAIL
       ========================================================= */
    const chatForm = document.getElementById("directChatForm");
    const chatCaptchaLabel = document.getElementById("chatCaptchaLabel");
    const chatCaptchaInput = document.getElementById("chatCaptcha");
    const chatStatus = document.getElementById("chatStatus");
    const chatSubmitBtn = document.getElementById("chatSubmitBtn");
    let chatExpectedAnswer = generateMathChallenge(chatCaptchaLabel);

    chatForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      chatStatus.className = "form-status";
      chatStatus.textContent = "";

      if (chatForm._honey.value !== "") return;

      const waitSec = getRemainingCooldown("last_direct_chat_ts");
      if (waitSec > 0) {
        chatStatus.className = "form-status error";
        chatStatus.textContent = `Mohon tunggu ${waitSec} detik sebelum mengirim pesan lagi.`;
        return;
      }

      const name = document.getElementById("chatName").value.trim();
      const email = document.getElementById("chatEmail").value.trim();
      const message = document.getElementById("chatMessage").value.trim();
      const userAnswer = Number(chatCaptchaInput.value);

      if (name.length < 2) {
        chatStatus.className = "form-status error";
        chatStatus.textContent = "Nama minimal 2 karakter.";
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        chatStatus.className = "form-status error";
        chatStatus.textContent = "Masukkan alamat Gmail / email yang valid.";
        return;
      }
      if (message.length < 5 || isLikelySpam(message)) {
        chatStatus.className = "form-status error";
        chatStatus.textContent = "Pesan terlalu pendek atau terdeteksi sebagai spam.";
        return;
      }
      if (userAnswer !== chatExpectedAnswer) {
        chatStatus.className = "form-status error";
        chatStatus.textContent = "Jawaban verifikasi salah. Silakan coba lagi.";
        chatExpectedAnswer = generateMathChallenge(chatCaptchaLabel);
        chatCaptchaInput.value = "";
        return;
      }

      chatSubmitBtn.disabled = true;
      chatSubmitBtn.textContent = "Mengirim...";

      try {
        await sendToGmail({
          _subject: `[Direct Chat Portofolio] Pesan baru dari ${name}`,
          _replyto: email,
          _template: "table",
          Nama: name,
          Email_Pengirim: email,
          Pesan: message
        });

        localStorage.setItem("last_direct_chat_ts", String(Date.now()));
        chatForm.reset();
        chatExpectedAnswer = generateMathChallenge(chatCaptchaLabel);
        chatStatus.className = "form-status success";
        chatStatus.textContent = "Terkirim! Pesan kamu sudah masuk ke Gmail saya.";
      } catch (err) {
        chatStatus.className = "form-status error";
        chatStatus.textContent = err.message;
      } finally {
        chatSubmitBtn.disabled = false;
        chatSubmitBtn.textContent = "Kirim ke Gmail";
      }
    });

    /* =========================================================
       2. LOGIKA GRID KANAN: KOMENTAR WEB / PRIBADI -> GMAIL
       ========================================================= */
    const commentForm = document.getElementById("commentForm");
    const commentCaptchaLabel = document.getElementById("commentCaptchaLabel");
    const commentCaptchaInput = document.getElementById("commentCaptcha");
    const commentStatus = document.getElementById("commentStatus");
    const commentSubmitBtn = document.getElementById("commentSubmitBtn");
    const commentFeed = document.getElementById("commentFeed");
    let commentExpectedAnswer = generateMathChallenge(commentCaptchaLabel);

    const STORAGE_COMMENTS_KEY = "portfolio_guestbook_comments_v1";
    const defaultComments = [
      {
        name: "Pengunjung",
        category: "Untuk Website",
        text: "Animasi dan tampilan portofolionya bersih banget!"
      }
    ];

    function loadComments() {
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_COMMENTS_KEY));
        return Array.isArray(saved) && saved.length ? saved : defaultComments;
      } catch {
        return defaultComments;
      }
    }

    function renderComments() {
      const list = loadComments();
      commentFeed.innerHTML = list.map((item) => {
        const isPersonal = item.category === "Untuk Pribadi";
        return `
          <div class="comment-item">
            <div class="comment-meta">
              <span class="comment-author">${escapeHTML(item.name)}</span>
              <span class="comment-tag ${isPersonal ? "personal" : ""}">${escapeHTML(item.category)}</span>
            </div>
            <p class="comment-text">${escapeHTML(item.text)}</p>
          </div>
        `;
      }).join("");
    }

    renderComments();

    commentForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      commentStatus.className = "form-status";
      commentStatus.textContent = "";

      if (commentForm._honey.value !== "") return;

      const waitSec = getRemainingCooldown("last_comment_ts");
      if (waitSec > 0) {
        commentStatus.className = "form-status error";
        commentStatus.textContent = `Mohon tunggu ${waitSec} detik sebelum mengirim komentar lagi.`;
        return;
      }

      const name = document.getElementById("commentName").value.trim();
      const category = document.getElementById("commentTarget").value;
      const text = document.getElementById("commentBody").value.trim();
      const userAnswer = Number(commentCaptchaInput.value);

      if (name.length < 2) {
        commentStatus.className = "form-status error";
        commentStatus.textContent = "Nama minimal 2 karakter.";
        return;
      }
      if (text.length < 4 || isLikelySpam(text)) {
        commentStatus.className = "form-status error";
        commentStatus.textContent = "Komentar terlalu pendek atau terdeteksi sebagai spam.";
        return;
      }
      if (userAnswer !== commentExpectedAnswer) {
        commentStatus.className = "form-status error";
        commentStatus.textContent = "Jawaban verifikasi salah. Silakan coba lagi.";
        commentExpectedAnswer = generateMathChallenge(commentCaptchaLabel);
        commentCaptchaInput.value = "";
        return;
      }

      commentSubmitBtn.disabled = true;
      commentSubmitBtn.textContent = "Mengirim...";

      try {
        await sendToGmail({
          _subject: `[Komentar Portofolio - ${category}] dari ${name}`,
          _template: "table",
          Nama: name,
          Kategori_Komentar: category,
          Isi_Komentar: text
        });

        const currentList = loadComments();
        currentList.unshift({ name, category, text });
        localStorage.setItem(STORAGE_COMMENTS_KEY, JSON.stringify(currentList.slice(0, 20)));
        localStorage.setItem("last_comment_ts", String(Date.now()));

        renderComments();
        commentForm.reset();
        commentExpectedAnswer = generateMathChallenge(commentCaptchaLabel);
        commentStatus.className = "form-status success";
        commentStatus.textContent = "Komentar terkirim ke Gmail dan ditampilkan!";
      } catch (err) {
        commentStatus.className = "form-status error";
        commentStatus.textContent = err.message;
      } finally {
        commentSubmitBtn.disabled = false;
        commentSubmitBtn.textContent = "Kirim Komentar";
      }
    });
  }

  // Pastikan script berjalan setelah struktur HTML selesai dimuat
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initConnectSection);
  } else {
    initConnectSection();
  }
})();