// A small, fixed lens samples the page behind the mouse, including live
// canvases and video. Its red and green channels encode the sampling offset.
function displacementMap() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const image = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const x = (((i % size) + 0.5) * 2) / size - 1;
    const y = ((Math.floor(i / size) + 0.5) * 2) / size - 1;
    const falloff = Math.max(0, 1 - x * x - y * y) ** 2;
    image.data[4 * i] = 127.5 - 255 * (0.24 + 0.6 * x) * falloff;
    image.data[4 * i + 1] = 127.5 - 255 * 0.7 * y * falloff;
    image.data[4 * i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

export function pageWake() {
  const dialog = document.querySelector("dialog");
  const map = document.getElementById("wake-map");
  const surface = document.createElement("div");
  surface.className = "page-wake";
  surface.setAttribute("aria-hidden", "true");
  surface.inert = true;
  const layers = Array.from({ length: 6 }, () =>
    surface.appendChild(document.createElement("i")),
  );
  let initialized = false;

  return {
    draw(wake) {
      if (!wake.active) {
        surface.remove();
        return;
      }
      if (!initialized) {
        const url = displacementMap();
        if (url) {
          map.setAttribute("href", url);
          surface.classList.add("refract");
        }
        initialized = true;
      }
      // Modal dialogs sit above all z-indexes. Keep the same noninteractive
      // overlay in the active layer, outside the scrolling content.
      const host = dialog?.open ? dialog : document.body;
      if (surface.parentNode !== host) host.appendChild(surface);

      layers.forEach((node, index) => {
        const i = index * 8;
        const x = wake.samples[i],
          y = wake.samples[i + 1];
        const vx = wake.samples[i + 2],
          vy = wake.samples[i + 3];
        const speed = Math.hypot(vx, vy);
        node.hidden = speed < 0.006;
        if (node.hidden) return;
        const strength = Math.min(1, Math.sqrt(speed));
        const scale = (0.67 + strength * 0.33) * (1 - index * 0.07);
        node.style.opacity = strength * (index ? 0.52 : 0.94);
        node.style.transform = `translate3d(${x}px,${y}px,0) rotate(${Math.atan2(vy, vx)}rad) scale(${scale})`;
      });
    },
    destroy() {
      surface.remove();
    },
  };
}
