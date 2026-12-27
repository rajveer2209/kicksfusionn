(() => {
  // -------- Header Christmas String Lights --------
  function initChristmasLights() {
    const navbar = document.getElementById("navbar") || document.querySelector(".navbar");
    if (!navbar || navbar.querySelector(".xmas-lights")) return;

    const lights = document.createElement("div");
    lights.className = "xmas-lights";
    lights.setAttribute("aria-hidden", "true");

    const colors = ["c-red", "c-gold", "c-green", "c-blue"];
    const renderBulbs = () => {
      const count = Math.max(16, Math.floor(window.innerWidth / 28));
      lights.innerHTML = Array.from({ length: count }, (_, i) => {
        const color = colors[i % colors.length];
        const delay = ((i % 4) * 0.45).toFixed(2);
        return `<span class="xmas-bulb ${color}" style="animation-delay:${delay}s"></span>`;
      }).join("");
    };

    renderBulbs();
    window.addEventListener("resize", renderBulbs);
    navbar.appendChild(lights);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChristmasLights);
  } else {
    initChristmasLights();
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  const canvas = document.createElement("canvas");
  canvas.id = "snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const context = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let flakes = [];

  function resize() {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(scale, 0, 0, scale, 0, 0);

    const count = Math.min(140, Math.max(45, Math.floor(width / 12)));
    flakes = Array.from({ length: count }, createFlake);
  }

  function createFlake() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1 + Math.random() * 2.5,
      speed: 0.35 + Math.random() * 1.1,
      drift: -0.35 + Math.random() * 0.7,
      opacity: 0.35 + Math.random() * 0.55
    };
  }

  function draw() {
    context.clearRect(0, 0, width, height);

    for (const flake of flakes) {
      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
      context.fill();

      flake.y += flake.speed;
      flake.x += flake.drift;

      if (flake.y > height + flake.radius) {
        Object.assign(flake, createFlake(), { y: -flake.radius });
      }
      if (flake.x > width + flake.radius) flake.x = -flake.radius;
      if (flake.x < -flake.radius) flake.x = width + flake.radius;
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();
