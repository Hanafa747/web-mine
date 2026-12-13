// ==========================================================
// TAMBAHKAN FILE AUDIO KE assets/music/
// Contoh: assets/music/lagu-favorit.mp3
// Lalu tambahkan ke daftar tracks di bawah ini — playlist akan bertambah otomatis!
// ==========================================================
const tracks = [
  { title: "love", artist: "Lagu spesial untukmu ♡", src: "assets/music/love.m4a" },
  { title: "Shape of My Heart", artist: "Lagu spesial untukmu ♡", src: "assets/music/shape-of-my-heart.mp3" },
  { title: "About You", artist: "Lagu spesial untukmu ♡", src: "assets/music/about-you.m4a" },
  { title: "Blue", artist: "Lagu spesial untukmu ♡", src: "assets/music/blue.m4a" },
  { title: "Bad", artist: "Lagu spesial untukmu ♡", src: "assets/music/bad.m4a" },
  { title: "Seasons", artist: "Lagu spesial untukmu ♡", src: "assets/music/seasons.m4a" }
];
const audio = document.getElementById("backgroundMusic");
audio.volume = 0.55;
const playPause = document.getElementById("playPause");
const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");
const musicNote = document.getElementById("musicNote");
const progress = document.getElementById("progress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const playlistList = document.getElementById("playlistList");
const trackCount = document.getElementById("trackCount");
let trackIndex = 0;
let shuffleMode = false;
const shuffleTrackBtn = document.getElementById("shuffleTrack");
if (shuffleTrackBtn) {
  shuffleTrackBtn.addEventListener("click", () => {
    shuffleMode = !shuffleMode;
    shuffleTrackBtn.classList.toggle("active", shuffleMode);
    musicNote.textContent = shuffleMode ? "Mode acak lagu aktif 🔀" : "Mode urut lagu aktif ♡";
  });
}
function nextTrackIndex(step = 1) {
  if (shuffleMode && tracks.length > 1) {
    let rnd;
    do { rnd = Math.floor(Math.random() * tracks.length); } while (rnd === trackIndex);
    return rnd;
  }
  return trackIndex + step;
}

function timeText(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${min}:${sec}`;
}

function renderPlaylist() {
  if (!playlistList) return;
  if (trackCount) trackCount.textContent = tracks.length;
  playlistList.innerHTML = "";
  if (!tracks.length) {
    playlistList.innerHTML = '<p class="music-note">Belum ada lagu di daftar.</p>';
    return;
  }
  tracks.forEach((track, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "playlist-item" + (index === trackIndex ? " active" : "");
    item.innerHTML = `
      <span class="playlist-item-meta">
        <span class="playlist-num">${index === trackIndex ? "♫" : index + 1}</span>
        <span class="playlist-text">
          <strong>${track.title}</strong>
          <small>${track.artist}</small>
        </span>
      </span>
      <span class="playlist-badge">${index === trackIndex ? '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>' : "▶"}</span>
    `;
    item.addEventListener("click", () => {
      if (index === trackIndex && !audio.paused) {
        audio.pause();
      } else {
        loadTrack(index);
        audio.play().catch(() => {
          musicNote.textContent = "Browser tidak dapat memutar audio ini.";
        });
      }
    });
    playlistList.appendChild(item);
  });
}

function loadTrack(index) {
  if (!tracks.length) {
    musicNote.textContent = "Belum ada file musik. Tambahkan lagu di js/music.js ♡";
    trackTitle.textContent = "A song for you";
    trackArtist.textContent = "Your favorite artist";
    renderPlaylist();
    return;
  }
  trackIndex = (index + tracks.length) % tracks.length;
  const track = tracks[trackIndex];
  audio.src = track.src;
  setProgress(0);
  currentTime.textContent = "0:00";
  duration.textContent = "0:00";
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  musicNote.textContent = "Musik siap diputar ♡";
  renderPlaylist();
}

async function toggleMusic() {
  if (!tracks.length) {
    musicNote.textContent = "Tambahkan lagu di daftar tracks pada js/music.js terlebih dahulu.";
    document.getElementById("music").scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (audio.paused) {
    try { await audio.play(); } catch { musicNote.textContent = "Browser tidak dapat memutar audio ini."; }
  } else audio.pause();
}

playPause.addEventListener("click", toggleMusic);
document.getElementById("musicFab").addEventListener("click", toggleMusic);
document.getElementById("prevTrack").addEventListener("click", () => { loadTrack(nextTrackIndex(-1)); toggleMusic(); });
document.getElementById("nextTrack").addEventListener("click", () => { loadTrack(nextTrackIndex(1)); toggleMusic(); });
audio.addEventListener("ended", () => {
  loadTrack(nextTrackIndex(1));
  audio.play().catch(() => {});
});
const recordEl = document.querySelector(".record");
const playlistCard = document.getElementById("playlistCard");
function setPlayingUI(isPlaying) {
  recordEl.classList.toggle("spinning", isPlaying);
  musicFab.classList.toggle("playing", isPlaying);
  if (playlistCard) playlistCard.classList.toggle("is-playing", isPlaying);
  playPause.setAttribute("aria-label", isPlaying ? "Jeda musik" : "Putar musik");
}
audio.addEventListener("play", () => { playPause.textContent = "Ⅱ"; musicNote.textContent = "Sedang memutar musik ♡"; renderPlaylist(); setPlayingUI(true); });
audio.addEventListener("pause", () => { playPause.textContent = "▶"; setPlayingUI(false); });
function setProgress(pct) {
  progress.value = pct;
  progress.style.setProperty("--p", `${pct}%`);
}
audio.addEventListener("timeupdate", () => {
  currentTime.textContent = timeText(audio.currentTime);
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    setProgress((audio.currentTime / audio.duration) * 100);
    duration.textContent = timeText(audio.duration);
  }
});
audio.addEventListener("loadedmetadata", () => { duration.textContent = timeText(audio.duration); });
progress.addEventListener("input", () => {
  progress.style.setProperty("--p", `${progress.value}%`);
  if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = (progress.value / 100) * audio.duration;
});
loadTrack(0);
