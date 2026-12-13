// Galeri Kenangan: 1 Foto Acak Bergantian (Spotlight) + Grid Lengkap + Lightbox
const memoryCards = [...document.querySelectorAll(".memory-card")];
const modalNav = document.getElementById("modalNav");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");
const memoryGrid = document.getElementById("memoryGrid") || document.querySelector(".memory-grid");
const toggleMemoriesBtn = document.getElementById("toggleMemoriesBtn");

const spotlightCard = document.getElementById("memorySpotlight");
const spotlightImg = document.getElementById("spotlightImg");
const spotlightTitle = document.getElementById("spotlightTitle");
const spotlightBadge = document.getElementById("spotlightBadge");
const spotlightBar = document.getElementById("spotlightBar");
const spotlightPhotoBtn = document.getElementById("spotlightPhotoBtn");
const spotlightShuffleBtn = document.getElementById("spotlightShuffleBtn");

let currentMemoryIdx = -1;
let spotlightIdx = -1;
let spotlightTimer = null;
let spotlightPaused = false;
const SPOTLIGHT_MS = 4000;

function openMemoryAt(idx) {
  if (!memoryCards.length) return;
  currentMemoryIdx = (idx + memoryCards.length) % memoryCards.length;
  const card = memoryCards[currentMemoryIdx];
  const img = card.querySelector("img");
  showMessage(card.dataset.caption || "Kenangan yang indah ♡", "A little memory", img ? img.src : "");
  if (modalNav) modalNav.classList.remove("hidden");
}

memoryCards.forEach((card, index) => {
  card.addEventListener("click", () => openMemoryAt(index));
});

if (modalPrev) modalPrev.addEventListener("click", () => openMemoryAt(currentMemoryIdx - 1));
if (modalNext) modalNext.addEventListener("click", () => openMemoryAt(currentMemoryIdx + 1));

document.addEventListener("keydown", (e) => {
  if (!modalNav || modalNav.classList.contains("hidden")) return;
  if (e.key === "ArrowLeft") openMemoryAt(currentMemoryIdx - 1);
  if (e.key === "ArrowRight") openMemoryAt(currentMemoryIdx + 1);
});

// Geser layar (swipe) di HP untuk pindah foto kenangan di lightbox
let touchStartX = 0;
const modalCardEl = document.querySelector(".modal-card");
if (modalCardEl) {
  modalCardEl.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  modalCardEl.addEventListener("touchend", (e) => {
    if (!modalNav || modalNav.classList.contains("hidden")) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) openMemoryAt(currentMemoryIdx + (dx < 0 ? 1 : -1));
  }, { passive: true });
}

// ==========================================================
// SPOTLIGHT: 1 Foto Random Bergantian dengan Animasi Polaroid
// ==========================================================
function restartSpotlightBar() {
  if (!spotlightBar) return;
  spotlightBar.classList.remove("running");
  void spotlightBar.offsetWidth;
  if (!spotlightPaused) spotlightBar.classList.add("running");
}

function showSpotlightAt(idx, animate = true) {
  if (!memoryCards.length || !spotlightImg) return;
  spotlightIdx = (idx + memoryCards.length) % memoryCards.length;
  const card = memoryCards[spotlightIdx];
  const img = card.querySelector("img");
  const titleEl = card.querySelector("strong");
  const titleText = titleEl ? titleEl.textContent : (card.dataset.caption || "Kenangan kita ♡");

  if (animate && spotlightCard) {
    spotlightCard.classList.remove("is-swapping");
    void spotlightCard.offsetWidth;
    spotlightCard.classList.add("is-swapping");
  }

  if (img) {
    spotlightImg.src = img.src;
    spotlightImg.alt = titleText;
  }
  if (spotlightTitle) spotlightTitle.textContent = titleText;
  if (spotlightBadge) {
    spotlightBadge.textContent = `#${String(spotlightIdx + 1).padStart(2, "0")} / ${memoryCards.length}`;
  }
  restartSpotlightBar();
}

function pickRandomSpotlight() {
  if (!memoryCards.length) return;
  if (memoryCards.length === 1) { showSpotlightAt(0, true); return; }
  let nextIdx;
  do {
    nextIdx = Math.floor(Math.random() * memoryCards.length);
  } while (nextIdx === spotlightIdx);
  showSpotlightAt(nextIdx, true);
}

function scheduleSpotlight() {
  clearInterval(spotlightTimer);
  spotlightTimer = setInterval(() => {
    const modalOpen = document.body.classList.contains("modal-open");
    if (!spotlightPaused && !modalOpen) pickRandomSpotlight();
  }, SPOTLIGHT_MS);
}

if (spotlightCard && memoryCards.length) {
  const firstRandom = Math.floor(Math.random() * memoryCards.length);
  showSpotlightAt(firstRandom, false);
  scheduleSpotlight();

  spotlightCard.addEventListener("mouseenter", () => {
    spotlightPaused = true;
    if (spotlightBar) spotlightBar.classList.remove("running");
  });
  spotlightCard.addEventListener("mouseleave", () => {
    spotlightPaused = false;
    restartSpotlightBar();
    scheduleSpotlight();
  });
}

if (spotlightPhotoBtn) {
  spotlightPhotoBtn.addEventListener("click", () => {
    if (spotlightIdx >= 0) openMemoryAt(spotlightIdx);
  });
}

if (spotlightShuffleBtn) {
  spotlightShuffleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    pickRandomSpotlight();
    scheduleSpotlight();
  });
}

// ==========================================================
// Tombol "Lihat Kenangan" (buka / tutup seluruh grid foto)
// ==========================================================
function updateToggleMemoriesLabel() {
  if (!toggleMemoriesBtn || !memoryGrid) return;
  const isHidden = memoryGrid.classList.contains("hidden");
  toggleMemoriesBtn.textContent = isHidden
    ? `🖼️ Lihat Kenangan (${memoryCards.length})`
    : "✕ Tutup Semua Kenangan";
}

if (memoryGrid && toggleMemoriesBtn) {
  memoryGrid.classList.remove("is-collapsed");
  memoryGrid.classList.add("hidden");
  updateToggleMemoriesLabel();

  toggleMemoriesBtn.addEventListener("click", () => {
    const willOpen = memoryGrid.classList.contains("hidden");
    memoryGrid.classList.toggle("hidden", !willOpen);
    memoryGrid.classList.toggle("is-open", willOpen);
    updateToggleMemoriesLabel();
    if (willOpen) {
      memoryGrid.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      if (typeof checkReveals === "function") checkReveals();
    }
  });
}

// Dipanggil oleh cloud.js saat memuat atau meng-upload foto baru dari Supabase
window.addMemoryCard = function (title, imageUrl) {
  if (!memoryGrid) return;
  const num = memoryCards.length + 1;
  const btn = document.createElement("button");
  btn.className = "memory-card";
  btn.dataset.caption = `${num}. ${title}`;
  const img = document.createElement("img");
  img.className = "memory-photo";
  img.src = imageUrl;
  img.alt = title;
  img.loading = "lazy";
  const tape = document.createElement("span");
  tape.className = "tape";
  const strong = document.createElement("strong");
  strong.textContent = title;
  const small = document.createElement("small");
  small.textContent = `#${String(num).padStart(2, "0")}`;
  btn.append(img, tape, strong, small);
  const idx = memoryCards.length;
  btn.addEventListener("click", () => openMemoryAt(idx));
  memoryCards.push(btn);
  memoryGrid.appendChild(btn);
  updateToggleMemoriesLabel();
  if (spotlightBadge && spotlightIdx >= 0) {
    spotlightBadge.textContent = `#${String(spotlightIdx + 1).padStart(2, "0")} / ${memoryCards.length}`;
  }
};
