import { posterField } from "./posters";
import { nudge } from "./wake";

// Positions at the midpoint of the closing shot, relative to the title.
// x, y, size, roll, pitch, amount of color separation.
const cards = [
  [0.025, -0.236, 1.36, -55, 32, 1],
  [0.37, -0.183, 0.91, 218, 54, 0.53],
  [0.671, -0.214, 1.21, 51, -21, 0.84],
  [0.195, 0.091, 0.87, 111, -12, 0],
  [0.521, 0.033, 0.96, 186, 46, 0.9],
  [0.827, 0.01, 0.97, 63, 23, 0],
  [0.36, 0.305, 0.8, -96, 36, 0.68],
  [0.754, 0.338, 0.77, 96, -22, 0.04],
  [0.055, 0.56, 1.28, 67, -31, 0.89],
  [0.329, 0.554, 0.83, -35, 20, 0],
  [0.395, 0.71, 0.87, 26, 19, 0.58],
  [0.579, 0.603, 0.98, -32, 33, 0.81],
  [0.925, 0.67, 1.37, -61, 18, 1],
  [0.208, -0.44, 0.95, -38, 37, 0.58],
  [0.89, 0.946, 1.22, 146, 22, 0.91],
  [0.53, 0.935, 0.83, 210, 35, 0.71],
];
const clamp = (x) => Math.min(1, Math.max(x, 0));
export function posterPose(i, distance, seconds, w, h, titleY) {
  const [x, y, size, roll, pitch, blur] = cards[i];
  const small = w < h * 0.94;
  const angle = distance * 1.48 + seconds * 0.105;
  const wave = angle * (i % 2 ? 0.87 : 1.13);
  const sin = Math.sin(wave),
    cos = Math.cos(wave);
  const dx = x - 0.5,
    dy = (y - 0.2) * 0.73;
  const z = Math.sin(wave * 2 + i * 1.57);
  const width =
    Math.min(w * (small ? 0.188 : 0.089), h * 0.174) * size * (1 + 0.092 * z);
  const offsetX = dx * cos - dy * sin,
    offsetY = dy * cos + dx * sin;
  const a = (roll * Math.PI) / 180 + angle * (i % 3 === 0 ? 1.57 : -1.26);
  const b = (pitch * Math.PI) / 180 + 0.24 * Math.sin(wave * 2.3 + i);
  const radial = Math.atan2(offsetY, offsetX) - a;
  const strength = blur * (0.37 + 0.105 * Math.cos(i + wave * 3));
  return {
    x: w * (0.5 + offsetX),
    y: titleY + h * ((small ? 0.14 : 0.2) + offsetY * (small ? 1.24 : 1.37)),
    width,
    a,
    b,
    rx: strength * Math.cos(radial),
    ry: strength * Math.sin(radial),
  };
}
export function ending(section, still, wake) {
  const field = section.querySelector(".posters"),
    images = [...field.querySelectorAll("img")];
  const title = section.querySelector("h2");
  const renderer = still ? null : posterField(field, images);
  let elapsed = 0,
    previous,
    lastPosition,
    visible = false;
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    previous = undefined;
    lastPosition = undefined;
  });
  observer.observe(section);
  function draw(seconds) {
    if (!visible) return;
    const w = section.offsetWidth,
      h = section.offsetHeight;
    const viewport = window.innerHeight,
      titleY = title.offsetTop;
    const top = section.getBoundingClientRect().top;
    const distance = 0.29 - (top + titleY) / viewport;
    const key = [w, h, top, viewport, titleY].join("/");
    if (
      key === lastPosition &&
      (still || (!wake?.active && seconds - previous < 1 / 45))
    )
      return;
    lastPosition = key;
    if (previous !== undefined) elapsed += Math.min(0.06, seconds - previous);
    previous = seconds;
    const f = still ? 1 : clamp((distance + 0.63) / 0.59);
    field.style.opacity = still ? 0.7 : f * f * (3 - 2 * f);
    if (!f) return;
    const poses = images.map((_, i) =>
      posterPose(
        i,
        still ? 0 : distance,
        still ? 0 : elapsed,
        w,
        viewport,
        titleY,
      ),
    );
    for (const p of poses) {
      const [dx, dy] = nudge(wake, p.x, p.y + top);
      p.x += dx;
      p.y += dy;
      p.a += (dx - dy) * 0.005;
    }
    const ready = renderer?.paint(w, h, poses, wake, top);
    if (!ready)
      images.forEach((img, i) => {
        const { x, y, width, a, b } = poses[i];
        img.style.visibility = "visible";
        img.style.transform =
          "translate(-50%,-50%) translate(" +
          x +
          "px," +
          y +
          "px) perspective(" +
          width * 3.6 +
          "px) rotateZ(" +
          a +
          "rad) rotateX(" +
          b +
          "rad) scale(" +
          width / 100 +
          ")";
      });
  }
  return {
    draw,
    destroy() {
      observer.disconnect();
      renderer?.destroy();
    },
  };
}
