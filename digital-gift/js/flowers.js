// Ubah pesan setiap bunga pada atribut data-message di index.html.
document.querySelectorAll(".flower-card").forEach((flower, index) => {
  flower.addEventListener("click", () => {
    const message = flower.dataset.message || "Ada pesan kecil untukmu ♡";
    showMessage(message, `Bunga kecil #${index + 1}`);
  });
});
