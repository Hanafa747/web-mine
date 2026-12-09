// ==========================================================
// UBAH PIN DI SINI. PIN contoh: 1234
// Catatan: PIN sisi browser bukan sistem keamanan sungguhan.
// ==========================================================
const CONFIG = {
  pin: "321",
  petals: 18
};

const welcomeScreen = document.getElementById("welcomeScreen");
const pinScreen = document.getElementById("pinScreen");
const mainContent = document.getElementById("mainContent");
const startButton = document.getElementById("startButton");
const keypad = document.getElementById("keypad");
const pinDots = [...document.querySelectorAll("#pinDots span")];
const pinMessage = document.getElementById("pinMessage");
const musicFab = document.getElementById("musicFab");
let enteredPin = "";

// Pindah layar dengan animasi halus
function switchScreen(from, to, after) {
  from.classList.add("screen-out");
  setTimeout(() => {
    from.classList.add("hidden");
    from.classList.remove("screen-out");
    to.classList.remove("hidden");
    to.classList.remove("screen-in");
    void to.offsetWidth;
    to.classList.add("screen-in");
    window.scrollTo({ top: 0 });
    if (after) after();
  }, 340);
}

startButton.addEventListener("click", (e) => {
  const r = startButton.getBoundingClientRect();
  launchBurst(r.left + r.width / 2, r.top + r.height / 2, 20);
  switchScreen(welcomeScreen, pinScreen);
});

function updatePinDots() {
  pinDots.forEach((dot, index) => dot.classList.toggle("filled", index < enteredPin.length));
}
function submitPin() {
  if (enteredPin === CONFIG.pin) {
    pinMessage.textContent = "Berhasil ♡";
    launchBurst(window.innerWidth / 2, window.innerHeight / 2, 34);
    switchScreen(pinScreen, mainContent, () => {
      checkReveals();
      setTimeout(() => launchBurst(window.innerWidth / 2, window.innerHeight * 0.4, 28), 250);
      const bgAudio = document.getElementById("backgroundMusic");
      if (bgAudio && bgAudio.paused) {
        bgAudio.play().then(() => {
          const toast = document.getElementById("musicToast");
          if (toast) {
            toast.classList.remove("hidden");
            setTimeout(() => toast.classList.add("hidden"), 4200);
          }
        }).catch(() => {});
      }
    });
  } else {
    pinMessage.textContent = "Belum tepat, coba lagi ya ♡";
    document.querySelector(".pin-card").classList.remove("shake");
    void document.querySelector(".pin-card").offsetWidth;
    document.querySelector(".pin-card").classList.add("shake");
    enteredPin = "";
    updatePinDots();
  }
}
keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-key]");
  if (!button) return;
  const key = button.dataset.key;
  if (key === "clear") enteredPin = enteredPin.slice(0, -1);
  else if (key === "submit") { submitPin(); return; }
  else if (enteredPin.length < CONFIG.pin.length) enteredPin += key;
  updatePinDots();
  if (enteredPin.length === CONFIG.pin.length) {
    setTimeout(submitPin, 220);
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

// Decorative falling petals
const petalsContainer = document.getElementById("petals");
const petalSymbols = ["✿", "❀", "✧", "♡"];
for (let i = 0; i < CONFIG.petals; i++) {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = petalSymbols[Math.floor(Math.random() * petalSymbols.length)];
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.animationDuration = `${9 + Math.random() * 13}s`;
  petal.style.animationDelay = `${Math.random() * -20}s`;
  petal.style.fontSize = `${10 + Math.random() * 15}px`;
  petalsContainer.appendChild(petal);
}

// Modal helpers shared by interactive sections
const messageModal = document.getElementById("messageModal");
const modalText = document.getElementById("modalText");
const modalImage = document.getElementById("modalImage");
function showMessage(message, title = "Untukmu", imageSrc = "") {
  document.getElementById("modalTitle").textContent = title;
  modalText.textContent = message;
  const nav = document.getElementById("modalNav");
  if (nav && !imageSrc) nav.classList.add("hidden");
  if (modalImage) {
    if (imageSrc) {
      modalImage.src = imageSrc;
      modalImage.alt = title;
      modalImage.classList.remove("hidden");
    } else {
      modalImage.classList.add("hidden");
      modalImage.src = "";
    }
  }
  messageModal.classList.remove("hidden");
  document.body.classList.add("modal-open");
}
function closeMessage() {
  messageModal.classList.add("hidden");
  document.body.classList.remove("modal-open");
  const nav = document.getElementById("modalNav");
  if (nav) nav.classList.add("hidden");
}
document.getElementById("modalClose").addEventListener("click", closeMessage);
document.getElementById("modalOkay").addEventListener("click", closeMessage);
messageModal.addEventListener("click", (event) => { if (event.target === messageModal) closeMessage(); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMessage();
  if (!pinScreen.classList.contains("hidden")) {
    if (/^[0-9]$/.test(event.key) && enteredPin.length < CONFIG.pin.length) {
      enteredPin += event.key;
      updatePinDots();
      if (enteredPin.length === CONFIG.pin.length) {
        setTimeout(submitPin, 220);
      }
    } else if (event.key === "Backspace") {
      enteredPin = enteredPin.slice(0, -1);
      updatePinDots();
    } else if (event.key === "Enter" && !event.target.closest("button")) {
      submitPin();
    }
  }
});

// Efek "Dar Der Dor" (Confetti & Heart Burst)
function launchBurst(x, y, count = 14) {
  const symbols = ["♡", "✨", "✿", "★", "❀", "💖"];
  const colors = ["#ff528e", "#ff8fb1", "#ffb703", "#b583e6", "#ff3b7f", "#5a2a42"];
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "burst-particle";
    p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.color = colors[Math.floor(Math.random() * colors.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 50 + Math.random() * 130;
    p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    p.style.setProperty("--ty", `${Math.sin(angle) * dist - 25}px`);
    p.style.setProperty("--rot", `${(Math.random() - 0.5) * 360}deg`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 950);
  }
}

document.addEventListener("click", (e) => {
  const el = e.target.closest(".flower-card, .flip-card, .coupon-card");
  if (!el) return;
  let x = e.clientX, y = e.clientY;
  if (!x && !y) { const r = el.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
  launchBurst(x, y, 10);
});

// Elemen muncul halus saat di-scroll
const revealGroups = [".section-heading", ".flower-card", ".flip-card", ".envelope-wrap", ".memory-card", ".player-card", ".playlist-card", ".jar-illustration", "#shakeJar", ".jar-message", ".playbox", ".hug-card", ".footer > *"];
revealGroups.forEach((sel) => {
  document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add("reveal");
    el.style.setProperty("--d", `${Math.min(i, 5) * 0.09}s`);
  });
});
function checkReveals() {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && r.top < vh - 20) {
      el.classList.add("is-visible");
      revealObserver.unobserve(el);
    }
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Header: bayangan saat scroll + menu aktif sesuai bagian
const siteHeader = document.querySelector(".site-header");
const navLinks = [...document.querySelectorAll(".site-header nav a")];
window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 10);
  checkReveals();
}, { passive: true });
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach((a) => {
  const target = document.querySelector(a.getAttribute("href"));
  if (target) navObserver.observe(target);
});

// 1. Penghitung Hari Bersama sejak 3 Maret 2026
const counterText = document.getElementById("counterText");
const startDate = new Date("2026-03-03T00:00:00");
function updateLoveCounter() {
  if (!counterText) return;
  const diff = Math.max(0, Date.now() - startDate.getTime());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  counterText.textContent = `Sudah ${days} hari, ${hours} jam, ${mins} menit sejak 3 Maret 2026 ♡`;
}
updateLoveCounter();
setInterval(updateLoveCounter, 30000);

// 2. Flip Cards "Why I adore you"
document.querySelectorAll(".flip-card").forEach((card) => {
  card.addEventListener("click", () => {
    const flipped = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(flipped));
  });
});

// 3. Amplop Surat Interaktif
const envelopeWrap = document.getElementById("envelopeWrap");
const envelopeCover = document.getElementById("envelopeCover");
const envelopeClose = document.getElementById("envelopeClose");
if (envelopeCover && envelopeWrap) {
  envelopeCover.addEventListener("click", () => {
    envelopeWrap.classList.add("is-open");
    const r = envelopeWrap.getBoundingClientRect();
    launchBurst(r.left + r.width / 2, r.top + 80, 22);
  });
}
if (envelopeClose && envelopeWrap) {
  envelopeClose.addEventListener("click", () => {
    envelopeWrap.classList.remove("is-open");
    envelopeWrap.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

// 4. Tombol Kirim Peluk (Virtual Hug)
const hugButton = document.getElementById("hugButton");
const hugStatus = document.getElementById("hugStatus");
const hugMessages = [
  "Pelukan hangat sudah terkirim ke Hazim! 🤗♡",
  "Makasih pelukannya! Hazim juga kangen kamu 💖",
  "Peluk virtual diterima dengan penuh cinta ✨",
  "Satu pelukan lagi biar harimu makin manis 🌸"
];
let hugCount = 0;
if (hugButton && hugStatus) {
  hugButton.addEventListener("click", () => {
    hugCount++;
    const msg = hugMessages[(hugCount - 1) % hugMessages.length];
    hugStatus.textContent = `${msg} (${hugCount}x pelukan)`;
    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        launchBurst(Math.random() * window.innerWidth, window.innerHeight * (0.3 + Math.random() * 0.4), 14);
      }, i * 110);
    }
  });
}


// 5. Tombol Ganti Suasana (Strawberry Morning <-> Starry Night)
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const night = document.body.classList.toggle("night-mode");
    themeToggle.textContent = night ? "☀️" : "🌙";
  });
}

// 6. Jejak Kursor Berkilau (hanya saat pakai mouse agar scroll di Android tetap mulus)
let lastSparkle = 0;
document.addEventListener("pointermove", (e) => {
  if (e.pointerType && e.pointerType !== "mouse") return;
  const now = Date.now();
  if (now - lastSparkle < 110) return;
  lastSparkle = now;
  const dot = document.createElement("span");
  dot.className = "sparkle-dot";
  const icons = ["✦", "♡", "✿", "✧"];
  const colors = ["#ff528e", "#ffb703", "#b583e6", "#ff8fb1"];
  dot.textContent = icons[Math.floor(Math.random() * icons.length)];
  dot.style.left = `${e.clientX}px`;
  dot.style.top = `${e.clientY}px`;
  dot.style.color = colors[Math.floor(Math.random() * colors.length)];
  document.body.appendChild(dot);
  setTimeout(() => dot.remove(), 650);
});

// 7. Kotak Kejutan Tabs
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    document.querySelectorAll(".tab-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${target}`);
    });
  });
});

// 8. Kupon Cinta (tersimpan di localStorage)
const couponCards = [...document.querySelectorAll(".coupon-card")];
let claimedCoupons = [];
try {
  const savedCoupons = JSON.parse(localStorage.getItem("digital_gift_coupons") || "[]");
  if (Array.isArray(savedCoupons)) claimedCoupons = savedCoupons;
} catch {}
couponCards.forEach((card, idx) => {
  const status = card.querySelector(".coupon-status");
  if (claimedCoupons.includes(idx)) {
    card.classList.add("claimed");
    if (status) status.textContent = "Diklaim ✓";
  }
  card.addEventListener("click", () => {
    const claimed = card.classList.toggle("claimed");
    if (status) status.textContent = claimed ? "Diklaim ✓" : "Klik untuk klaim ♡";
    claimedCoupons = couponCards.map((c, i) => (c.classList.contains("claimed") ? i : -1)).filter((i) => i !== -1);
    try { localStorage.setItem("digital_gift_coupons", JSON.stringify(claimedCoupons)); } catch {}
  });
});

// 9. Mini Game "Tangkap Hati" (15 detik)
const startGameBtn = document.getElementById("startGameBtn");
const gameArena = document.getElementById("gameArena");
const gameScoreEl = document.getElementById("gameScore");
const gameTimeEl = document.getElementById("gameTime");
let gameTimer = null;
let spawnTimer = null;

function stopHeartGame(score) {
  clearInterval(gameTimer);
  clearInterval(spawnTimer);
  gameTimer = null;
  spawnTimer = null;
  if (!gameArena || !startGameBtn) return;
  gameArena.querySelectorAll(".game-heart").forEach((h) => h.remove());
  startGameBtn.disabled = false;
  startGameBtn.textContent = "Main Lagi ▶";
  const hint = document.createElement("p");
  hint.className = "game-hint";
  hint.textContent = score >= 10
    ? `Yeay ${score} hati tertangkap! Pesan rahasia: "Makasih udah selalu bikin Hazim bahagia, i love you more ♡"`
    : `Skor kamu ${score} hati! Tangkap minimal 10 hati untuk buka pesan rahasia ya ♡`;
  gameArena.appendChild(hint);
  if (score >= 10) launchBurst(window.innerWidth / 2, window.innerHeight / 2, 26);
}

if (startGameBtn && gameArena) {
  startGameBtn.addEventListener("click", () => {
    if (gameTimer) return;
    let score = 0;
    let timeLeft = 15;
    gameScoreEl.textContent = "0";
    gameTimeEl.textContent = "15";
    gameArena.innerHTML = "";
    startGameBtn.disabled = true;
    startGameBtn.textContent = "Semangat!";

    spawnTimer = setInterval(() => {
      const heart = document.createElement("button");
      heart.type = "button";
      heart.className = "game-heart";
      heart.textContent = ["💖", "♡", "💗", "🌸"][Math.floor(Math.random() * 4)];
      heart.style.left = `${8 + Math.random() * 78}%`;
      heart.style.top = `${10 + Math.random() * 70}%`;
      heart.addEventListener("click", (e) => {
        e.stopPropagation();
        score++;
        gameScoreEl.textContent = String(score);
        launchBurst(e.clientX, e.clientY, 6);
        heart.remove();
      });
      gameArena.appendChild(heart);
      setTimeout(() => heart.remove(), 1100);
    }, 550);

    gameTimer = setInterval(() => {
      timeLeft--;
      gameTimeEl.textContent = String(timeLeft);
      if (timeLeft <= 0) stopHeartGame(score);
    }, 1000);
  });
}

// 10. Pengukur Sayang (Love Meter)
const measureLoveBtn = document.getElementById("measureLoveBtn");
const meterFill = document.getElementById("meterFill");
const meterValue = document.getElementById("meterValue");
if (measureLoveBtn && meterFill && meterValue) {
  measureLoveBtn.addEventListener("click", () => {
    meterFill.style.width = "0%";
    meterValue.textContent = "Mengukur...";
    setTimeout(() => {
      meterFill.style.width = "100%";
    }, 50);
    setTimeout(() => {
      meterValue.textContent = "∞% (Kebanyakan Sayang! 💖)";
      launchBurst(window.innerWidth / 2, window.innerHeight * 0.55, 24);
    }, 1500);
  });
}

// 11. Bucket List Berdua
const wishlistItemsEl = document.getElementById("wishlistItems");
const wishlistForm = document.getElementById("wishlistForm");
const wishlistInput = document.getElementById("wishlistInput");
const defaultWishes = [
  { text: "Nonton bioskop bareng lagi 🎬", done: false },
  { text: "Liburan ke pantai berdua 🏖️", done: false },
  { text: "Jajan makanan favorit bareng 🍗", done: true },
  { text: "Foto bareng lebih banyak lagi 📸", done: false }
];
let wishes = defaultWishes;
try {
  const saved = JSON.parse(localStorage.getItem("digital_gift_wishes") || "null");
  if (Array.isArray(saved) && saved.length) wishes = saved;
} catch {}

function saveAndRenderWishes() {
  try { localStorage.setItem("digital_gift_wishes", JSON.stringify(wishes)); } catch {}
  if (!wishlistItemsEl) return;
  wishlistItemsEl.innerHTML = "";
  wishes.forEach((w, idx) => {
    const wrap = document.createElement("div");
    wrap.className = "wishlist-item-wrap";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "wishlist-row" + (w.done ? " done" : "");
    btn.textContent = `${w.done ? "☑" : "☐"} ${w.text}`;
    btn.addEventListener("click", () => {
      wishes[idx].done = !wishes[idx].done;
      saveAndRenderWishes();
    });
    const del = document.createElement("button");
    del.type = "button";
    del.className = "wishlist-del";
    del.setAttribute("aria-label", "Hapus rencana");
    del.textContent = "×";
    del.addEventListener("click", () => {
      wishes.splice(idx, 1);
      saveAndRenderWishes();
    });
    wrap.appendChild(btn);
    wrap.appendChild(del);
    wishlistItemsEl.appendChild(wrap);
  });
}
if (wishlistForm && wishlistInput) {
  wishlistForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = wishlistInput.value.trim();
    if (!val) return;
    wishes.push({ text: val, done: false });
    wishlistInput.value = "";
    saveAndRenderWishes();
  });
}
saveAndRenderWishes();


// 12. Efek Suara Kartun Lembut (Cute Pop Sound)
let sfxEnabled = true;
let sfxCtx = null;
const sfxToggle = document.getElementById("sfxToggle");
if (sfxToggle) {
  sfxToggle.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    sfxToggle.textContent = sfxEnabled ? "🔊" : "🔇";
  });
}
function playPop(freq = 540) {
  if (!sfxEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sfxCtx) sfxCtx = new AudioCtx();
    if (sfxCtx.state === "suspended") sfxCtx.resume();
    const osc = sfxCtx.createOscillator();
    const gain = sfxCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, sfxCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.45, sfxCtx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.06, sfxCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, sfxCtx.currentTime + 0.09);
    osc.connect(gain);
    gain.connect(sfxCtx.destination);
    osc.start();
    osc.stop(sfxCtx.currentTime + 0.09);
  } catch {}
}
document.addEventListener("click", (e) => {
  if (e.target.closest("button, .flower-card, .memory-card")) {
    playPop(480 + Math.random() * 180);
  }
});
