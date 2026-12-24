import { continuation } from "./continuation";
import { gridRenderer } from "./grid";

// The back card starts first. Leave a short hold after the front card
// arrives before switching from stage coordinates to preview coordinates.
const stagger = 0.112;
const firstLanding = 16.73;
export const handoff = firstLanding + 8 * stagger + 0.054;
const clamp = (x) => Math.min(1, Math.max(x, 0));
const mix = (a, b, t) => a + (b - a) * t;
const phase = (t, a, b) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const show = (el, o) => {
  el.style.opacity = clamp(o);
  el.style.visibility = o < 0.002 ? "hidden" : "visible";
};
const mobile = (w, h) => w <= h || (w <= 760 && h > 550);
function frame(w, h, end) {
  const small = mobile(w, h);
  const width = small ? w * 0.91 : mix(0.515, 0.371, end) * w;
  const height = small ? mix(0.457, 0.28, end) * h : mix(0.906, 0.53, end) * h;
  const x = small ? w * 0.5 : mix(0.30195, 0.7695, end) * w;
  const y = small ? mix(0.266, 0.744, end) * h : mix(0.5, 0.813, end) * h;
  const editor = Math.min(0.9 * width, 1.7 * height);
  return { x, y, width, height, editor };
}
// One coordinate system for both the live cards and the canvas inside the preview.
export function landing(n, t, w, h, u) {
  const { x, y, editor } = frame(w, h, 0);
  const q = phase(
    t,
    firstLanding - 0.75 + n * stagger,
    firstLanding + n * stagger,
  );
  const k = n - 4;
  return [
    mix(k * u * 0.022, x - w / 2 + k * editor * 0.011, q),
    mix(
      -k * u * 0.0055,
      y - h / 2 - (0.068 * editor) / 1.875 - k * editor * 0.0025,
      q,
    ) +
      Math.sin(q * Math.PI) * u * 0.153,
    mix(0.34 * u, 0.129 * editor, q),
    0,
    0,
    k * 0.044,
    1,
  ];
}

export function campaign(still, selectExample) {
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)];
  const offerCopy = $(".offer-copy");
  const root = $(".campaign"),
    board = $(".studio"),
    editor = $(".editor"),
    wash = all(".wash"),
    slides = all(".slides img"),
    bloom = all(".bloom img"),
    caption = $(".season"),
    guide = $(".guide"),
    track = $(".guide-track"),
    rows = all(".guide article"),
    pointer = $(".ruler i"),
    dots = all(".swatches button"),
    ring = $(".swatches i"),
    lines = all(".message span"),
    panel = $(".effects"),
    buttons = all(".tools button"),
    range = $(".tools input"),
    amount = $(".tools output"),
    offer = $(".offer"),
    items = all(".offer h2,.tags button,.offer-copy p,.brief-card"),
    film = $(".film"),
    columns = all(".film>div"),
    strips = all(".strips>div"),
    playhead = $(".timeline i");
  const renderer = gridRenderer(
    $(".film canvas"),
    all(".orbit img").slice(0, 9),
  );
  let choice, mode, strength, state, settled;
  const rerender = () => {
    if (state) render(...state);
  };
  const next = continuation(still, rerender, selectExample);
  dots.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        choice = i;
        rerender();
      }),
  );
  buttons.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        mode = i;
        strength = +range.value || 150;
        rerender();
      }),
  );
  range.oninput = () => {
    mode = +panel.dataset.mode || 3;
    strength = +range.value;
    rerender();
  };
  function render(t, w, h) {
    state = [t, w, h];
    const p = (a, b) => phase(t, a, b);
    if (t < 30) next.render(t, w, h, p);
    if (t >= 30.35 && settled && w === settled.w && h === settled.h) {
      next.render(t, w, h, p);
      return;
    }
    settled = t >= 30.35 ? { w, h } : null;
    if (t < 15.78) {
      root.style.display = "none";
      return;
    }
    root.style.display = "block";
    root.style.visibility = "visible";
    const small = mobile(w, h);
    const enter = p(15.79, 16.48),
      zoom = p(18.67, 19.54),
      pull = p(21.66, 22.18),
      reset = p(22.58, 23.27),
      through = p(24.32, 25.67),
      back = p(28.8, 30.35),
      full = through - back;
    const { width, height, x, y, editor: ew } = frame(w, h, back);
    const settle = small ? 0 : p(30.35, 30.9) * h * 0.118;
    offerCopy.style.transform = "translateY(" + -settle + "px)";
    const boardScale = 0.94 + 0.06 * enter;
    const bw = mix(width, w * 1.05, clamp(full * 2));
    const bh = mix(height, h * 1.05, clamp(full * 2));
    show(board, enter);
    Object.assign(board.style, {
      width: bw + "px",
      height: bh + "px",
      left: mix(x, w / 2, full) + "px",
      top: mix(y - settle, h / 2, full) + "px",
      transform: "translate(-50%,-50%) scale(" + boardScale + ")",
    });
    board.style.setProperty(
      "--radius",
      (1 - full) * (small ? 16 : w * 0.0135) + "px",
    );
    const maxZoom = Math.min(
      (0.84 * height) / (ew * 0.354),
      (width * 0.85) / (ew * 0.25),
    );
    const scale = mix(1, maxZoom, zoom - 0.23 * pull - 0.77 * reset);
    const travel = Math.pow(Math.max(w * 1.09, h * 1.13) / (0.25 * ew), full);
    const tilt = Math.sin(full * Math.PI);
    const centered = clamp((scale - 1) * 1.5 + full * 3);
    editor.style.width = ew + "px";
    editor.style.transform =
      "translateY(" +
      6.8 * centered +
      "%) perspective(" +
      w * 1.3 +
      "px) rotateY(" +
      tilt * -13 +
      "deg) rotateZ(" +
      tilt * 1.7 +
      "deg) scale(" +
      scale * travel +
      ")";

    // Use actual row offsets so longer headings and wrapped descriptions get the same pause.
    const step = p(18.7, 19.42) + p(19.79, 20.41) + p(21.64, 22.19);
    show(guide, p(17.78, 18.27) - p(22.62, 23.1));
    const shift = rows.reduce(
      (v, row, i) => v + row.offsetTop * clamp(1 - Math.abs(i - step)),
      0,
    );
    const anchor = small ? 0.065 : mix(0.09, 0.54, step / 3);
    track.style.transform =
      "translateY(" +
      (anchor * (small ? 0.46 : 0.75) * h -
        shift +
        (1 - p(17.78, 18.32) - p(22.64, 23.08)) * h * 0.19) +
      "px)";
    pointer.style.top = (small ? 15 : 22) + step * 20 + "%";
    rows.forEach((el, i) => {
      el.style.opacity = Math.max(0.24, 1 - 0.66 * Math.abs(step - i));
      el.style.translate =
        "0 " + (1 - p(17.71 + i * 0.1, 18.13 + i * 0.1)) * 55 + "px";
    });
    if (t < 17.78 || t > 23.1) choice = undefined;
    const color = choice ?? p(20.39, 20.75) + p(20.84, 21.13) + p(21.25, 21.58);
    ring.style.transform = "translateX(" + color * 2.73 + "em)";
    dots.forEach((b, i) =>
      b.setAttribute("aria-pressed", Math.round(color) === i),
    );
    wash.forEach(
      (el, i) =>
        (el.style.transform =
          "translateY(" + (1 - clamp(color - i)) * 100 + "%)"),
    );
    caption.style.color = color > 0.2 && color < 1.8 ? "#1d1d1f" : "white";
    caption.style.opacity = p(19.01, 19.5) - p(22.61, 22.96);
    const unfold = p(handoff + 0.12, 18.39),
      marquee = 2 + p(18.36, 19.54) + p(19.82, 20.81) + p(20.81, 21.72) * 2;
    slides.forEach((el, i) => {
      const a = i - 4;
      // The fan is drawn by the original cards right up to this exact frame.
      el.style.opacity = t < handoff ? 0 : 1 - p(21.88, 22.21);
      el.style.transform =
        "translate(" +
        (mix(a * 0.044, (i - marquee) * 0.682, unfold) * 100) / 0.62 +
        "%," +
        (mix((-a * 0.01) / 1.415, 0, unfold) * 100) / 0.62 +
        "%) rotate(" +
        (1 - unfold) * a * 0.044 +
        "rad) scale(" +
        mix(0.129 / (0.25 * 0.62), 1, unfold) +
        ")";
    });
    const flower = p(21.87, 22.23);
    bloom.forEach((el, i) => {
      const a = (i * Math.PI) / 3 + (t - 22.14) * 2.5;
      el.style.opacity = flower - p(22.68, 23.05);
      el.style.transform =
        "rotate(" +
        a +
        "rad) translateY(-" +
        flower * 57 +
        "%) scale(" +
        flower +
        ")";
    });
    strips.forEach(
      (el, i) =>
        (el.style.flexGrow = [
          p(handoff, 18.48),
          p(21.69, 22.15),
          p(22.68, 23.18),
        ][i]),
    );
    playhead.style.left = 2 + clamp((t - 17.7) / 6.7) * 96 + "%";
    show(film, p(22.72, 23.15));
    lines.forEach((el, i) => {
      const v = p(23 + i * 0.085, 23.52 + i * 0.085) - p(24.19, 24.56);
      show(el, v);
      el.style.translate = "0 " + (1 - v) * 0.52 + "em";
    });
    const active = p(25.43, 25.94) - p(28.52, 28.92);
    show(panel, active);
    if (!active) {
      mode = undefined;
      strength = undefined;
    }
    const selected =
      mode ?? (still ? 0 : t < 26.4 ? 3 : t < 27.33 ? 2 : t < 28 ? 1 : 3);
    const ramp = Math.min(
      1,
      ...[26.4, 27.33, 28].map((c) => Math.abs(c - t) * 7),
    );
    const value = !selected
      ? 0
      : (strength ??
        Math.round((180 + 48 * Math.sin((t - 25.81) * 4.2)) * ramp));
    panel.dataset.mode = selected;
    buttons.forEach((btn, i) =>
      btn.setAttribute("aria-pressed", selected === i),
    );
    range.value = value;
    amount.textContent = value + "%";
    range.parentElement.style.setProperty("--fill", value / 240);
    if (t > 22.7) {
      const pos = (t - 23.4) * 0.96;
      columns.forEach(
        (el, i) =>
          (el.style.transform =
            "translateY(" + ((pos % 3) * (i === 1 ? -1 : 1) * 100) / 3 + "%)"),
      );
      renderer(pos, selected, (active * value) / 100, full);
    }
    show(offer, p(29.85, 30.22));
    items.forEach((el, i) => {
      const v = p(29.88 + 0.051 * i, 30.24 + 0.051 * i);
      el.style.opacity = v;
      el.style.translate = "0 " + (1 - v) * 3.4 + "svh";
    });
    if (t >= 30) next.render(t, w, h, p);
  }
  return {
    render,
    tick: next.tick,
    destroy() {
      renderer.destroy();
      next.destroy();
    },
  };
}
