DIGITAL GIFT — CARA MENJALANKAN

1. Ekstrak folder digital-gift.zip.
2. Buka index.html dengan browser (Chrome, Edge, Firefox).
3. Tekan "Buka hadiah". PIN contoh adalah 1234.
4. Untuk mengubah warna, buka css/style.css lalu edit variabel di bagian :root.
5. Untuk mengubah PIN, edit CONFIG.pin di js/main.js.
6. Untuk mengubah pesan bunga, edit atribut data-message pada tombol .flower-card di index.html.
7. Untuk mengganti surat, edit teks pada bagian <article class="letter-paper"> di index.html.
8. Untuk foto:
   - Simpan foto di assets/images/memories/
   - Di index.html, ganti elemen .photo-placeholder dengan:
     <img class="memory-photo" src="assets/images/memories/foto1.jpg" alt="Kenangan">
   - Tambahkan CSS untuk .memory-photo bila diperlukan:
     .memory-photo { width: 100%; height: 220px; object-fit: cover; }
9. Untuk musik:
   - Simpan file MP3 milikmu di assets/music/
   - Buka js/music.js dan isi array tracks, contoh:
     const tracks = [
       { title: "Judul Lagu", artist: "Nama Artis", src: "assets/music/lagu-favorit.mp3" }
     ];
10. Website ini masih frontend statis. PIN di JavaScript hanya pengunci sederhana, bukan keamanan sungguhan.

File utama:
- index.html       = struktur halaman dan teks
- css/style.css    = desain dan warna
- js/main.js       = PIN, efek kelopak, modal
- js/flowers.js    = pesan bunga
- js/gallery.js    = interaksi kartu kenangan
- js/music.js      = pemutar musik
- js/gratitude.js  = toples pesan acak
