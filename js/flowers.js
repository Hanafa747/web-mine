// Ubah pesan setiap bunga pada atribut data-message di index.html.
const flowerCards = [...document.querySelectorAll(".flower-card")];
const flowerProgress = document.getElementById("flowerProgress");
let celebratedAllFlowers = false;

flowerCards.forEach((flower, index) => {
  flower.addEventListener("click", () => {
    flower.classList.add("opened");
    const openedCount = flowerCards.filter((c) => c.classList.contains("opened")).length;
    if (flowerProgress) {
      flowerProgress.textContent = openedCount === flowerCards.length
        ? `${openedCount}/${flowerCards.length} semua terbuka! ✨`
        : `${openedCount}/${flowerCards.length} dibuka`;
    }
    if (openedCount === flowerCards.length && !celebratedAllFlowers) {
      celebratedAllFlowers = true;
      if (typeof launchBurst === "function") launchBurst(window.innerWidth / 2, window.innerHeight * 0.45, 28);
    }
    const message = flower.dataset.message || "Ada pesan kecil untukmu ♡";
    showMessage(message, `Bunga kecil #${index + 1}`);
  });
});
