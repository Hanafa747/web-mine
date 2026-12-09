// Edit, tambah, atau hapus pesan dalam daftar ini.
const gratitudeMessages = [
  "Kamu berhak untuk memiliki hidup yang lebih baik. ♡",
  "Jangan lupa istirahat yaa, ga semuanya harus kamu lakuin kok.",
  "Makasih ya udah jadi dirimu sendiri. Kamu itu spesial.",
  "Semoga kamu selalu dikelilingi orang-orang yang mendukungmu.",
  "Kamu udah ngelewatin banyak hal, jangan lupa untuk bangga sama dirimu sendiri.",
  "Gapapa kok kalau kamu lagi nggak baik-baik aja, itu wajar. Semoga kamu bisa lebih baik lagi.",
  "Jangan lupa untuk selalu bersyukur, karena kamu itu berharga.",
  "Makasih ya udah ngedukung aku selama ini, pokoknya kamu support terbaik-ku.",
  "Jangan lupa rutin olahraga ya, biar badan dan pikiran kamu sehat.",
  "Makin giat ya belajarnya, semoga kamu bisa mencapai semua cita-citamu.",
  "Kamu itu pinter banget, jangan lupa rajin belajar yaa.",
  "Jangan lupa jaga solat dan ibadahnya, semoga kamu masuk surga.",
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
  do {
    index = Math.floor(Math.random() * gratitudeMessages.length);
  } while (index === previousMessage && gratitudeMessages.length > 1);
  previousMessage = index;
  setTimeout(() => {
    jarMessage.textContent = gratitudeMessages[index];
    const rect = jar.getBoundingClientRect();
    if (typeof launchBurst === "function")
      launchBurst(rect.left + rect.width / 2, rect.top + 10, 16);
  }, 450);
});
