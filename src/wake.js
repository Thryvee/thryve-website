// Store a short path in viewport pixels. Age it by elapsed time, independent
// of the display refresh rate or the mouse's polling rate.
export function pointerWake() {
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const samples = new Float32Array(12 * 4);
  const path = [];
  let previous,
    current,
    live = false;
  const clear = () => {
    previous = current = null;
  };
  function move(event) {
    if (event.pointerType === "touch") return;
    if (media.matches || event.pointerType !== "mouse") {
      clear();
      return;
    }
    const { clientX: x, clientY: y, timeStamp: time } = event;
    current = { x, y, time };
    if (!previous) previous = current;
  }
  // Native scrolling cancels touch pointermove. Follow a single finger
  // through passive touch events, leaving scrolling and pinch zoom intact.
  function touch(event) {
    if (media.matches || event.touches.length !== 1) return clear();
    const point = event.touches[0];
    current = { x: point.clientX, y: point.clientY, time: event.timeStamp };
    if (!previous || event.type === "touchstart") previous = current;
  }
  const controller = new AbortController();
  const options = { signal: controller.signal, passive: true };
  window.addEventListener("pointermove", move, options);
  window.addEventListener("touchstart", touch, options);
  window.addEventListener("touchmove", touch, options);
  window.addEventListener("touchend", clear, options);
  window.addEventListener("touchcancel", clear, options);
  window.addEventListener("blur", clear, options);
  document.documentElement.addEventListener("pointerleave", clear, options);
  document.addEventListener("visibilitychange", clear, options);

  return {
    samples,
    radius: 0,
    engaged: false,
    get active() {
      return live;
    },
    update() {
      const now = performance.now();
      this.radius = Math.max(
        90,
        Math.min(185, innerHeight * 0.18, innerWidth * 0.16),
      );
      const wasLive = live;
      if (media.matches) {
        clear();
        path.length = 0;
      }
      if (current && current !== previous) {
        const dx = current.x - previous.x,
          dy = current.y - previous.y;
        const length = Math.hypot(dx, dy);
        const dt = Math.max(8, Math.min(45, current.time - previous.time));
        // Lay samples between widely spaced events, merging slow movement.
        if (length > 0.5) {
          this.engaged = true;
          const force = Math.tanh((length / dt) * 0.92);
          const steps = Math.min(12, Math.ceil(length / (this.radius * 0.37)));
          for (let i = 1; i <= steps; i++) {
            const x = previous.x + (dx * i) / steps,
              y = previous.y + (dy * i) / steps;
            const anchor = path[1];
            if (
              anchor &&
              Math.hypot(anchor.x - x, anchor.y - y) < this.radius * 0.28
            )
              path.shift();
            path.unshift({
              x,
              y,
              vx: (force * dx) / length,
              vy: (force * dy) / length,
              time: now,
            });
          }
          path.length = Math.min(12, path.length);
        }
        previous = current;
      }
      if (!path.length && !wasLive) return false;
      while (path.length && now - path.at(-1).time >= 720) path.pop();
      samples.fill(0);
      path.forEach(({ x, y, vx, vy, time }, i) => {
        const weight = (1 - (now - time) / 720) ** 3 * Math.exp(-i * 0.087);
        samples[4 * i] = x;
        samples[4 * i + 1] = y;
        samples[4 * i + 2] = vx * weight;
        samples[4 * i + 3] = vy * weight;
      });
      live = path.length > 0;
      return live || wasLive;
    },
    destroy() {
      controller.abort();
    },
  };
}

// Also used when WebGL is unavailable. A little inertia in the direction
// of travel, with a sideways push as the cursor passes each card.
export function nudge(wake, x, y) {
  if (!wake?.active) return [0, 0];
  const { samples, radius } = wake;
  let fx = 0,
    fy = 0,
    sum = 0;
  for (let i = 0; i < samples.length; i += 4) {
    const dx = (x - samples[i]) / (1.45 * radius),
      dy = (y - samples[i + 1]) / (1.45 * radius);
    const k = Math.max(0, 1 - dx * dx - dy * dy) ** 2;
    if (!k) continue;
    const vx = samples[i + 2],
      vy = samples[i + 3],
      s = Math.hypot(vx, vy);
    fx += k * (vx * 0.15 + dx * s * 0.42);
    fy += k * (vy * 0.15 + dy * s * 0.42);
    sum += k * s;
  }
  return [(fx * radius) / (1 + sum), (fy * radius) / (1 + sum)];
}
