// Untuk mengganti placeholder dengan foto:
// ganti <div class="photo-placeholder ..."> di index.html menjadi:
// <img class="memory-photo" src="assets/images/memories/foto1.jpg" alt="Deskripsi foto">
const memoryCards = [...document.querySelectorAll(".memory-card")];
const modalNav = document.getElementById("modalNav");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");
let currentMemoryIdx = -1;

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

// Geser layar (swipe) di HP untuk pindah foto kenangan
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

// Ringkas galeri foto (tampil 6 dulu, klik untuk lihat semua 27 foto)
const memoryGrid = document.querySelector(".memory-grid");
const toggleMemoriesBtn = document.getElementById("toggleMemoriesBtn");
if (memoryGrid && toggleMemoriesBtn) {
  memoryGrid.classList.add("is-collapsed");
  toggleMemoriesBtn.addEventListener("click", () => {
    const collapsed = memoryGrid.classList.toggle("is-collapsed");
    toggleMemoriesBtn.textContent = collapsed
      ? `Lihat semua kenangan (${memoryCards.length} foto) ↓`
      : "Tampilkan lebih sedikit ↑";
    if (!collapsed && typeof checkReveals === "function") checkReveals();
  });
}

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
  if (toggleMemoriesBtn && memoryGrid.classList.contains("is-collapsed")) {
    toggleMemoriesBtn.textContent = `Lihat semua kenangan (${memoryCards.length} foto) ↓`;
  }
};
