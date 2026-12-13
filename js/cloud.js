// ==========================================================
// SUPABASE CLOUD SYNC: UPLOAD & TAMPILKAN FOTO + LAGU ONLINE
// ==========================================================
const SUPABASE_URL = "https://vnxxtrgalompwgqrrjbb.supabase.co";
const SUPABASE_KEY = "sb_publishable_ln_bMxqf4dDk4cy6qMyqgQ_xVCXaXUD";

const sb = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

function safeFileName(name) {
  return name.toLowerCase().replace(/[^a-z0-9.\-_]/g, "-");
}

// 1. Toggle form upload foto & lagu
const togglePhotoUploadBtn = document.getElementById("togglePhotoUploadBtn");
const photoUploadForm = document.getElementById("photoUploadForm");
if (togglePhotoUploadBtn && photoUploadForm) {
  togglePhotoUploadBtn.addEventListener("click", () => photoUploadForm.classList.toggle("hidden"));
}

const toggleSongUploadBtn = document.getElementById("toggleSongUploadBtn");
const songUploadForm = document.getElementById("songUploadForm");
if (toggleSongUploadBtn && songUploadForm) {
  toggleSongUploadBtn.addEventListener("click", () => songUploadForm.classList.toggle("hidden"));
}

// 2. Muat foto & lagu dari Supabase saat web dibuka
async function loadCloudContent() {
  if (!sb) return;
  try {
    const { data: mems } = await sb.from("memories").select("*").order("created_at", { ascending: true });
    if (Array.isArray(mems) && typeof window.addMemoryCard === "function") {
      mems.forEach((m) => window.addMemoryCard(m.title, m.image_url));
    }
  } catch {}
  try {
    const { data: songs } = await sb.from("songs").select("*").order("created_at", { ascending: true });
    if (Array.isArray(songs) && typeof tracks !== "undefined" && typeof renderPlaylist === "function") {
      songs.forEach((s) => {
        if (!tracks.some((t) => t.src === s.audio_url)) {
          tracks.push({ title: s.title, artist: s.artist || "Lagu spesial untukmu ♡", src: s.audio_url });
        }
      });
      renderPlaylist();
    }
  } catch {}
}
loadCloudContent();

// 3. Upload foto ke Kenangan
const photoTitleInput = document.getElementById("photoTitleInput");
const photoFileInput = document.getElementById("photoFileInput");
const photoUploadSubmit = document.getElementById("photoUploadSubmit");
const photoUploadStatus = document.getElementById("photoUploadStatus");

async function uploadMemoryBlob(blob, ext, title, statusEl) {
  if (!sb) {
    if (statusEl) statusEl.textContent = "Koneksi Supabase belum siap.";
    return false;
  }
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
  const { error: upErr } = await sb.storage.from("memories").upload(path, blob, { contentType: blob.type || "image/jpeg" });
  if (upErr) {
    if (statusEl) statusEl.textContent = `Gagal upload: ${upErr.message}`;
    return false;
  }
  const { data: pub } = sb.storage.from("memories").getPublicUrl(path);
  const imageUrl = pub.publicUrl;
  const { error: dbErr } = await sb.from("memories").insert([{ title, image_url: imageUrl }]);
  if (dbErr) {
    if (statusEl) statusEl.textContent = `Gagal simpan data: ${dbErr.message}`;
    return false;
  }
  if (typeof window.addMemoryCard === "function") window.addMemoryCard(title, imageUrl);
  if (typeof launchBurst === "function") launchBurst(window.innerWidth / 2, window.innerHeight * 0.5, 20);
  return true;
}

if (photoUploadForm) {
  photoUploadForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const file = photoFileInput.files[0];
    const title = photoTitleInput.value.trim();
    if (!file || !title) return;
    if (file.size > 12 * 1024 * 1024) {
      photoUploadStatus.textContent = "Ukuran foto maksimal 12 MB ya ♡";
      return;
    }
    photoUploadSubmit.disabled = true;
    photoUploadStatus.textContent = "Mengupload foto... ♡";
    const ext = safeFileName(file.name).split(".").pop() || "jpg";
    const ok = await uploadMemoryBlob(file, ext, title, photoUploadStatus);
    photoUploadSubmit.disabled = false;
    if (ok) {
      photoUploadStatus.textContent = "Berhasil! Foto sudah masuk ke Kenangan ♡";
      photoUploadForm.reset();
    }
  });
}

// 4. Upload hasil Photobooth langsung ke Kenangan
const cloudBoothBtn = document.getElementById("saveToCloudBtn");
if (cloudBoothBtn) {
  cloudBoothBtn.addEventListener("click", () => {
    const title = prompt("Beri judul untuk foto kenangan ini:", "Photobooth kita ♡");
    if (!title || !title.trim()) return;
    cloudBoothBtn.disabled = true;
    const statusEl = document.getElementById("boothStatus");
    if (statusEl) statusEl.textContent = "Mengupload foto ke Kenangan... ♡";
    document.getElementById("photoCanvas").toBlob(async (blob) => {
      if (!blob) { cloudBoothBtn.disabled = false; return; }
      const ok = await uploadMemoryBlob(blob, "png", title.trim(), statusEl);
      if (ok && statusEl) {
        statusEl.textContent = "Terkirim! Foto Photobooth sudah muncul di Kenangan ♡";
      } else {
        cloudBoothBtn.disabled = false;
      }
    }, "image/png");
  });
}

// 5. Upload lagu baru ke Daftar Putar
const songTitleInput = document.getElementById("songTitleInput");
const songArtistInput = document.getElementById("songArtistInput");
const songFileInput = document.getElementById("songFileInput");
const songUploadSubmit = document.getElementById("songUploadSubmit");
const songUploadStatus = document.getElementById("songUploadStatus");

if (songUploadForm) {
  songUploadForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!sb) return;
    const file = songFileInput.files[0];
    const title = songTitleInput.value.trim();
    const artist = songArtistInput.value.trim() || "Lagu spesial untukmu ♡";
    if (!file || !title) return;
    if (file.size > 25 * 1024 * 1024) {
      songUploadStatus.textContent = "Ukuran lagu maksimal 25 MB ya ♡";
      return;
    }
    songUploadSubmit.disabled = true;
    songUploadStatus.textContent = "Mengupload lagu... 🎵";
    const ext = safeFileName(file.name).split(".").pop() || "mp3";
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
    const { error: upErr } = await sb.storage.from("music").upload(path, file, { contentType: file.type || "audio/mpeg" });
    if (upErr) {
      songUploadSubmit.disabled = false;
      songUploadStatus.textContent = `Gagal upload: ${upErr.message}`;
      return;
    }
    const { data: pub } = sb.storage.from("music").getPublicUrl(path);
    const audioUrl = pub.publicUrl;
    const { error: dbErr } = await sb.from("songs").insert([{ title, artist, audio_url: audioUrl }]);
    songUploadSubmit.disabled = false;
    if (dbErr) {
      songUploadStatus.textContent = `Gagal simpan data: ${dbErr.message}`;
      return;
    }
    if (typeof tracks !== "undefined" && typeof renderPlaylist === "function") {
      tracks.push({ title, artist, src: audioUrl });
      renderPlaylist();
    }
    if (typeof launchBurst === "function") launchBurst(window.innerWidth / 2, window.innerHeight * 0.5, 20);
    songUploadStatus.textContent = `Berhasil! "${title}" sudah masuk daftar lagu ♡`;
    songUploadForm.reset();
  });
}

// 6. Mood & Catatan Hari Ini (Sinkron Supabase + fallback localStorage)
const moodLatest = document.getElementById("moodLatest");
const moodForm = document.getElementById("moodForm");
const moodSender = document.getElementById("moodSender");
const moodNoteInput = document.getElementById("moodNoteInput");
let selectedMood = "🥰 Happy";

document.querySelectorAll(".mood-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    selectedMood = pill.dataset.mood || "🥰 Happy";
    document.querySelectorAll(".mood-pill").forEach((p) => p.classList.toggle("active", p === pill));
  });
});

function showMoodBanner(sender, mood, note) {
  if (!moodLatest) return;
  moodLatest.textContent = `${mood} — ${sender}: "${note}" ♡`;
}

async function loadLatestMood() {
  try {
    const saved = JSON.parse(localStorage.getItem("digital_gift_mood") || "null");
    if (saved && saved.note) showMoodBanner(saved.sender, saved.mood, saved.note);
  } catch {}
  if (!sb) return;
  try {
    const { data, error } = await sb
      .from("mood_notes")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1);
    if (!error && Array.isArray(data) && data.length) {
      const m = data[0];
      showMoodBanner(m.sender, m.mood, m.note);
    }
  } catch {}
}
loadLatestMood();

if (moodForm && moodNoteInput && moodSender) {
  moodForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const note = moodNoteInput.value.trim();
    const sender = moodSender.value || "Belbel";
    if (!note) return;
    showMoodBanner(sender, selectedMood, note);
    try {
      localStorage.setItem("digital_gift_mood", JSON.stringify({ sender, mood: selectedMood, note }));
    } catch {}
    moodNoteInput.value = "";
    if (typeof launchBurst === "function") launchBurst(window.innerWidth / 2, window.innerHeight * 0.4, 14);
    if (sb) {
      try {
        await sb.from("mood_notes").insert([{ sender, mood: selectedMood, note }]);
      } catch {}
    }
  });
}
