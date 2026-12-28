/* ==============================================
   KICKSFUSION — Ambient Shopping Music Player
   ============================================== */

(function () {
  const TRACKS = [
    {
      name: "Chill Lo-Fi",
      bpm: 76,
      chords: [
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 349.23], // Fmaj7
        [196.00, 246.94, 293.66, 349.23]  // G7
      ]
    },
    {
      name: "Winter Vibes",
      bpm: 82,
      chords: [
        [293.66, 349.23, 440.00, 523.25], // Dm7
        [196.00, 246.94, 293.66, 392.00], // G6
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 440.00]  // Am7
      ]
    },
    {
      name: "Sneaker Drop",
      bpm: 90,
      chords: [
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [246.94, 293.66, 369.99, 440.00]  // Bm7
      ]
    }
  ];

  const STATE_KEY = "kf_music_state";
  let audioCtx = null;
  let timer = null;
  let stepIndex = 0;
  let isPlaying = false;
  let trackIdx = 0;

  try {
    const saved = JSON.parse(sessionStorage.getItem(STATE_KEY) || "null");
    if (saved) {
      trackIdx = Number(saved.trackIdx) || 0;
    }
  } catch (e) {}

  function saveState() {
    try {
      sessionStorage.setItem(STATE_KEY, JSON.stringify({ isPlaying, trackIdx }));
    } catch (e) {}
  }

  function playChord(freqs, duration) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    freqs.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      osc.type = i === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1100, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.032, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now + i * 0.03);
      osc.stop(now + duration + 0.05);
    });
  }

  function startMusic() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    stopLoop();
    isPlaying = true;
    saveState();
    updateUI();

    const playNext = () => {
      const track = TRACKS[trackIdx % TRACKS.length];
      const beatSec = (60 / track.bpm) * 2;
      const chord = track.chords[stepIndex % track.chords.length];
      playChord(chord, beatSec * 0.95);
      stepIndex++;
      timer = setTimeout(playNext, beatSec * 1000);
    };
    playNext();
  }

  function stopLoop() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function stopMusic() {
    stopLoop();
    isPlaying = false;
    saveState();
    updateUI();
  }

  function toggleMusic() {
    if (isPlaying) stopMusic();
    else startMusic();
  }

  function nextTrack() {
    trackIdx = (trackIdx + 1) % TRACKS.length;
    stepIndex = 0;
    saveState();
    updateUI();
    if (isPlaying) startMusic();
  }

  function updateUI() {
    const wrap = document.getElementById("kf-music-player");
    const btn = document.getElementById("kf-music-toggle");
    const title = document.getElementById("kf-music-title");
    const sub = document.getElementById("kf-music-sub");
    if (!wrap || !btn || !title || !sub) return;

    const track = TRACKS[trackIdx % TRACKS.length];
    if (isPlaying) {
      wrap.classList.add("playing");
      btn.textContent = "❚❚";
      title.textContent = `♪ ${track.name}`;
      sub.textContent = "Tap text to switch track";
    } else {
      wrap.classList.remove("playing");
      btn.textContent = "▶";
      title.textContent = "Enjoy Shopping with Music";
      sub.textContent = `${track.name} · Tap ▶ to play`;
    }
  }

  function injectPlayer() {
    if (document.getElementById("kf-music-player")) return;
    const div = document.createElement("div");
    div.id = "kf-music-player";
    div.className = "kf-music-player";
    div.innerHTML = `
      <button type="button" class="kf-music-toggle" id="kf-music-toggle" aria-label="Toggle shopping music">▶</button>
      <div class="kf-music-info" id="kf-music-info" title="Click to switch music vibe">
        <span class="kf-music-title" id="kf-music-title">Enjoy Shopping with Music</span>
        <span class="kf-music-sub" id="kf-music-sub">Chill Lo-Fi · Tap ▶ to play</span>
      </div>
      <div class="kf-music-eq" aria-hidden="true">
        <span></span><span></span><span></span>
      </div>
    `;
    document.body.appendChild(div);

    document.getElementById("kf-music-toggle").addEventListener("click", toggleMusic);
    document.getElementById("kf-music-info").addEventListener("click", () => {
      if (!isPlaying) startMusic();
      else nextTrack();
    });
    updateUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectPlayer);
  } else {
    injectPlayer();
  }
})();
