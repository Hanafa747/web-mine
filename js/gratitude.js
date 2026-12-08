// Edit, tambah, atau hapus pesan dalam daftar ini.
const gratitudeMessages = [
  "Kamu pantas mendapatkan hal-hal baik, bahkan saat harimu tidak berjalan sesuai rencana. ♡",
  "Jangan lupa beristirahat. Kamu tidak harus menyelesaikan semuanya sekaligus.",
  "Terima kasih sudah menjadi dirimu sendiri. Itu sudah berarti banyak.",
  "Semoga hari ini memberimu satu alasan kecil untuk tersenyum.",
  "Kamu sudah melewati banyak hal. Beri dirimu sedikit apresiasi.",
  "Tidak apa-apa berjalan pelan. Yang penting, kamu tetap menjaga dirimu.",
  "Di dunia yang ramai, semoga kamu selalu menemukan tempat untuk merasa tenang."
];
let previousMessage = -1;
const jarButton = document.getElementById("shakeJar");
const jar = document.querySelector(".jar-illustration");
const jarMessage = document.getElementById("jarMessage");
jar.addEventListener("click", () => jarButton.click());
jarButton.addEventListener("click", () => {
  jar.classList.remove("shake");
  void jar.offsetWidth;
  jar.classList.add("shake");
  let index;
  do { index = Math.floor(Math.random() * gratitudeMessages.length); } while (index === previousMessage && gratitudeMessages.length > 1);
  previousMessage = index;
  setTimeout(() => {
    jarMessage.textContent = gratitudeMessages[index];
    const rect = jar.getBoundingClientRect();
    if (typeof launchBurst === "function") launchBurst(rect.left + rect.width / 2, rect.top + 10, 16);
  }, 450);
});
