// Untuk mengganti placeholder dengan foto:
// ganti <div class="photo-placeholder ..."> di index.html menjadi:
// <img class="memory-photo" src="assets/images/memories/foto1.jpg" alt="Deskripsi foto">
document.querySelectorAll(".memory-card").forEach((card) => {
  card.addEventListener("click", () => {
    showMessage(card.dataset.caption || "Kenangan yang indah ♡", "A little memory");
  });
});
