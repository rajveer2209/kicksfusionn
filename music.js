/* ==============================================
   KICKSFUSION — Spotify Artist Embed Player
   ============================================== */

(function () {
  const SPOTIFY_EMBED_URL =
    "https://open.spotify.com/embed/artist/00oL7zWxmWveTsKF7DnIRd?utm_source=generator&theme=0";

  function injectSpotifyPlayer() {
    if (document.getElementById("kf-spotify-wrap")) return;

    const wrap = document.createElement("div");
    wrap.id = "kf-spotify-wrap";
    wrap.className = "kf-spotify-wrap";
    wrap.innerHTML = `
      <div class="kf-spotify-panel" id="kf-spotify-panel">
        <iframe
          src="${SPOTIFY_EMBED_URL}"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title="Spotify Music Player">
        </iframe>
      </div>
      <button type="button" class="kf-spotify-pill" id="kf-spotify-toggle" aria-expanded="false">
        <span class="kf-spotify-dot" aria-hidden="true"></span>
        <span>Enjoy Shopping with Music ♪</span>
      </button>
    `;
    document.body.appendChild(wrap);

    const toggleBtn = document.getElementById("kf-spotify-toggle");
    toggleBtn.addEventListener("click", () => {
      const isOpen = wrap.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectSpotifyPlayer);
  } else {
    injectSpotifyPlayer();
  }
})();
