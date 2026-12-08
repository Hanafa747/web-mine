// ==========================================================
// UBAH PIN DI SINI. PIN contoh: 1234
// Catatan: PIN sisi browser bukan sistem keamanan sungguhan.
// ==========================================================
const CONFIG = {
  pin: "1234",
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
  else if (enteredPin.length < 4) enteredPin += key;
  updatePinDots();
  if (enteredPin.length === 4) pinMessage.textContent = "Tekan tombol ♡ untuk membuka.";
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
function showMessage(message, title = "Untukmu") {
  document.getElementById("modalTitle").textContent = title;
  modalText.textContent = message;
  messageModal.classList.remove("hidden");
}
function closeMessage() { messageModal.classList.add("hidden"); }
document.getElementById("modalClose").addEventListener("click", closeMessage);
document.getElementById("modalOkay").addEventListener("click", closeMessage);
messageModal.addEventListener("click", (event) => { if (event.target === messageModal) closeMessage(); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMessage();
  if (!pinScreen.classList.contains("hidden")) {
    if (/^[0-9]$/.test(event.key) && enteredPin.length < 4) {
      enteredPin += event.key;
      updatePinDots();
      if (enteredPin.length === 4) pinMessage.textContent = "Tekan tombol ♡ untuk membuka.";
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
  const el = e.target.closest("button, .flower-card, .memory-card");
  if (!el || el.matches("#startButton, .key-enter")) return;
  let x = e.clientX, y = e.clientY;
  if (!x && !y) { const r = el.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
  launchBurst(x, y, 12);
});

// Elemen muncul halus saat di-scroll
const revealGroups = [".section-heading", ".flower-card", ".letter-paper", ".memory-card", ".timeline-item", ".player-card", ".playlist-card", ".jar-illustration", "#shakeJar", ".jar-message", ".footer > *"];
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
