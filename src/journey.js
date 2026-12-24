// A single campaign plays inside the storyboard for the four project brief turns.
// The dashboard numbers describe a fictional launch, never live customer data.
const stages = [
  [
    "#e44723",
    "Example paid ad for the Outer leather coat. 60,000 impressions and 1,200 store visits at US$5 per visit.",
  ],
  [
    "#8242e4",
    "Product page. A shopper checks the cut of the coat, selects medium and adds it to their bag.",
  ],
  [
    "#138853",
    "An email shows how to pair the coat with the Fold bag. The same customer returns to order the bag.",
  ],
  [
    "#e44723",
    "Example budget increase. Daily spend rises from US$6,000 to US$12,000. Orders grow from 12 to 24 at US$500 each.",
  ],
];
const ink = "#181819",
  dim = "#666667",
  line = "#dfdfdc",
  paper = "#fff",
  orange = "#eb4a20",
  green = "#087849";
const curve = (n, start, end) => {
  const u = Math.max(0, Math.min(1, (n - start) / (end - start)));
  return u * u * (3 - 2 * u);
};

// All graphics use the same 640 × 400 coordinate system. Render directly
// at the displayed resolution so the type stays crisp on high-DPI screens.
export function paintJourney(
  ctx,
  images,
  index,
  phase,
  compact,
  fromAd = false,
) {
  const { poster, coat, bag } = images;
  const accent = stages[index][0];
  const enter = (a, b) => curve(phase, a, b);
  const small = compact ? 21 : 15;
  const label = compact ? 23 : 17;
  const serif = 'Georgia, "Times New Roman", serif';
  function type(
    text,
    x,
    y,
    size,
    weight = 500,
    fill = ink,
    align = "left",
    max = 640,
    family = "InterTight, Arial, sans-serif",
  ) {
    ctx.font = weight + " " + size + "px " + family;
    ctx.textAlign = align;
    ctx.fillStyle = fill;
    ctx.fillText(text, x, y, max);
  }
  function rect(x, y, w, h, color, r = 0) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function dot(x, y, r, color) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function path(points, color = ink, thickness = 1.8) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    ctx.stroke();
  }
  function check(x, y, color = paper) {
    path(
      [
        [x - 5, y],
        [x - 1, y + 4],
        [x + 6, y - 4],
      ],
      color,
      2.2,
    );
  }
  function photo(image, x, y, w, h, zoom = 1, focus = 0.5, r = 0) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.clip();
    if (image?.naturalWidth) {
      const iw = image.naturalWidth,
        ih = image.naturalHeight;
      const s = Math.max(w / iw, h / ih) * zoom;
      ctx.drawImage(
        image,
        x + (w - iw * s) / 2,
        y + (h - ih * s) * focus,
        iw * s,
        ih * s,
      );
    }
    ctx.restore();
  }
  function shoppingBag(x, y, added) {
    ctx.beginPath();
    ctx.moveTo(x - 10, y + 9);
    ctx.lineTo(x - 8, y - 6);
    ctx.lineTo(x + 8, y - 6);
    ctx.lineTo(x + 10, y + 9);
    ctx.closePath();
    ctx.moveTo(x - 4, y - 3);
    ctx.lineTo(x - 4, y - 9);
    ctx.arc(x, y - 9, 4, Math.PI, 2 * Math.PI);
    ctx.lineTo(x + 4, y - 3);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    if (added) {
      dot(x + 10, y - 6, 10, ink);
      type("1", x + 10, y - 1, 14, 600, paper, "center");
    }
  }
  function example(x, y, light = false) {
    type("Example data", x, y, small, 500, light ? "#c7c7c4" : dim, "right");
  }
  ctx.save();
  ctx.lineJoin = ctx.lineCap = "round";
  ctx.textBaseline = "alphabetic";
  rect(0, 0, 640, 400, paper);

  if (index === 0) {
    // The campaign poster becomes a sponsored placement next to its results.
    rect(0, 0, 255, 400, "#e9e8e5");
    const rise = 1 - enter(0, 0.42);
    ctx.save();
    ctx.translate(0, rise * 18);
    ctx.translate(127, 200);
    ctx.rotate(-0.045 * rise);
    ctx.translate(-127, -200);
    ctx.shadowColor = "#16131e27";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 7;
    rect(24, 21, 207, 358, paper, 15);
    ctx.shadowColor = "transparent";
    dot(50, 49, 16, ink);
    type("O", 50, 56, 20, 650, paper, "center");
    type("outer.studio", 73, 47, compact ? 19 : 16, 650);
    type("Sponsored", 73, 64, compact ? 17 : 14, 450, dim);
    for (let i = 0; i < 3; i++) dot(201 + i * 6, 49, 1.8, ink);
    photo(poster, 24, 76, 207, 254, 1, 0);
    type("Shop now", 40, 360, label, 600);
    path([
      [195, 347],
      [210, 347],
      [210, 361],
    ]);
    path([
      [209, 348],
      [195, 362],
    ]);
    ctx.restore();
    type("Paid social", 280, 48, 23, 600);
    example(614, 47);
    rect(280, 66, 334, 1, line);
    type("Store visits", 280, 105, label, 480, dim);
    const grow = enter(0.05, 0.94);
    type(Math.round(1200 * grow).toLocaleString("en-US"), 278, 161, 54, 550);
    const samples = [
      0, 0.045, 0.06, 0.16, 0.19, 0.24, 0.27, 0.38, 0.39, 0.45, 0.59, 0.62,
      0.67, 0.68, 0.77, 0.85, 1,
    ];
    const pts = samples.map((v, i) => [
      281 + (327 * i) / (samples.length - 1),
      267 - v * 113,
    ]);
    for (let i = 0; i < 3; i++) rect(281, 183 + i * 42, 329, 1, "#eae9e6");
    const last = Math.floor((samples.length - 1) * grow);
    const [x, y] = pts[last],
      [nextX, nextY] = pts[last + 1] || pts[last];
    const f = (samples.length - 1) * grow - last;
    const end = [x + (nextX - x) * f, y + (nextY - y) * f];
    const chart = pts.slice(0, last + 1).concat([end]);
    path(chart, accent, 3.3);
    const fade = ctx.createLinearGradient(0, 150, 0, 270);
    fade.addColorStop(0, "#ee532e52");
    fade.addColorStop(1, "#ee532e04");
    ctx.lineTo(end[0], 269);
    ctx.lineTo(281, 269);
    ctx.fillStyle = fade;
    ctx.fill();
    dot(...end, 9, "#ed4b2529");
    dot(...end, 4.5, accent);
    type("12 am", 280, 291, small, 450, dim);
    type("11:59 pm", 614, 291, small, 450, dim, "right");
    rect(280, 307, 334, 1, line);
    type("Impressions", 280, 336, small, 500, dim);
    type("Cost per visit", 470, 336, small, 500, dim);
    type(Math.round(60000 * grow).toLocaleString("en-US"), 280, 374, 32, 550);
    type("$5", 470, 374, 32, 550);
  }
  if (index === 1) {
    // Carry the very same coat out of the ad and into the store window.
    const open = fromAd ? enter(0, 0.26) : 1,
      added = enter(0.66, 0.76),
      size = enter(0.29, 0.4);
    rect(0, 0, 640, 400, "#fcfbf8");
    path([
      [23, 24],
      [43, 24],
    ]);
    path([
      [23, 32],
      [43, 32],
    ]);
    type("OUTER", 320, 39, 32, 800, ink, "center");
    ctx.beginPath();
    ctx.arc(563, 26, 8, 0, Math.PI * 2);
    ctx.stroke();
    path([
      [569, 32],
      [575, 38],
    ]);
    shoppingBag(604, 29, added > 0.4);
    rect(0, 56, 640, 1, line);
    const pic = coat?.naturalWidth ? coat : poster;
    const bounds = [
      24 - 24 * open,
      76 - 19 * open,
      207 + 86 * open,
      254 + 89 * open,
    ];
    photo(pic, ...bounds, 1.03, 0.56);
    if (open < 1) {
      ctx.save();
      ctx.globalAlpha = 1 - open;
      photo(poster, ...bounds, 1, 0);
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha = open;
    photo(pic, 16, 305, 54, 76, 1, 0.54, 2);
    photo(pic, 76, 305, 54, 76, 2.25, 0.47, 2);
    rect(16, 384, 54, 2, ink);
    ctx.restore();
    type(
      "The Leather Coat",
      315,
      119,
      compact ? 38 : 36,
      400,
      ink,
      "left",
      307,
      serif,
    );
    type("$12,000", 317, 154, 23, 500);
    dot(327, 193, 10, "#243638");
    type("Ink black", 347, 200, label, 500);
    type("Relaxed fit", 616, 200, small, 450, dim, "right");
    rect(317, 221, 299, 1, line);
    type("Size", 317, 250, small, 500);
    type("Size guide ↗", 616, 250, small, 500, ink, "right");
    ["XS", "S", "M", "L", "XL"].forEach((v, i) => {
      const x = 317 + i * 61;
      rect(x, 263, 55, 41, i === 2 && size > 0.4 ? ink : line, 3);
      rect(x + 1, 264, 53, 39, "#fcfbf8", 2);
      if (i === 2) rect(x, 263, 55, 41, "rgba(28,28,29," + size + ")", 3);
      type(
        v,
        x + 27.5,
        290,
        small,
        550,
        i === 2 && size > 0.5 ? paper : ink,
        "center",
      );
    });
    const press = Math.sin(added * Math.PI) * 3.2;
    rect(317 + press, 326 + press, 299 - 2 * press, 51 - 2 * press, ink, 3);
    type(
      added > 0.45 ? "Added to bag" : "Add to bag",
      added > 0.45 ? 456 : 467,
      359,
      21,
      550,
      paper,
      "center",
    );
    if (added > 0.45) check(533, 352);
    // A fingertip ring touches the selected size and then the bag.
    for (const [x, y, k] of [
      [473, 284, enter(0.34, 0.55)],
      [552, 353, enter(0.69, 0.91)],
    ]) {
      if (k > 0 && k < 1) {
        ctx.beginPath();
        ctx.arc(x, y, 4 + k * 30, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(131,66,228," + (1 - k) + ")";
        ctx.lineWidth = 4;
        ctx.stroke();
      }
    }
  }
  if (index === 2) {
    // A post-purchase email and the matching customer's order history.
    rect(0, 0, 289, 400, "#e0e7df");
    ctx.save();
    ctx.translate(0, 25 * (1 - enter(0, 0.42)));
    ctx.shadowColor = "#262c231c";
    ctx.shadowBlur = 15;
    ctx.shadowOffsetY = 6;
    rect(23, 19, 243, 362, "#fffdf9", 8);
    ctx.shadowColor = "transparent";
    rect(66, 38, 23, 16, ink, 2);
    path(
      [
        [68, 40],
        [77.5, 47],
        [87, 40],
      ],
      paper,
      1.4,
    );
    type("OUTER", 154, 55, 24, 800, ink, "center");
    rect(38, 70, 213, 1, line);
    type("To go with", 144, 110, 32, 400, ink, "center", 220, serif);
    type("your coat.", 144, 140, 32, 400, ink, "center", 220, serif);
    photo(bag, 38, 154, 213, 155, 1, 0.62);
    rect(38, 324, 213, 41, ink, 2);
    type("Shop the bag", 144, 351, 19, 500, paper, "center");
    ctx.restore();
    type("Repeat purchase", 314, 54, compact ? 30 : 28, 600);
    type("One shopper, two orders", 314, 84, label, 450, dim);
    const visits = [
      ["Day 1", "Coat purchased", coat],
      ["Day 14", "Styling email opened", null],
      ["Day 16", "Bag purchased", bag],
    ];
    rect(331, 142, 2, 184, line);
    rect(331, 142, 2, 184 * enter(0.1, 0.88), green);
    visits.forEach(([day, what, img], i) => {
      const k = enter(0.05 + 0.34 * i, 0.24 + 0.34 * i),
        y = 144 + i * 93;
      dot(332, y, 16, paper);
      dot(332, y, 14, k > 0.5 ? green : line);
      if (k > 0.5) check(332, y);
      ctx.save();
      ctx.globalAlpha = 0.45 + 0.55 * k;
      type(day, 365, y - 6, small, 500, dim);
      type(
        what,
        365,
        y + 21,
        compact ? 22 : 20,
        550,
        ink,
        "left",
        img ? 189 : 258,
      );
      if (img) photo(img, 562, y - 29, 55, 66, 1.1, i === 0 ? 0.55 : 0.67, 5);
      ctx.restore();
    });
  }
  if (index === 3) {
    // Increase spend on the winning ad while watching unit economics.
    rect(0, 0, 640, 400, "#1b1b1c");
    type("Daily ad spend · USD", 27, 46, 23, 550, paper);
    example(612, 45, true);
    const grow = enter(0.08, 0.8);
    type("$6,000", 25, 110, 44, 500, "#bcbcbc");
    path(
      [
        [178, 94],
        [214, 94],
      ],
      orange,
      3,
    );
    path(
      [
        [202, 82],
        [214, 94],
        [202, 106],
      ],
      orange,
      3,
    );
    type(
      "$" + Math.round(6000 + grow * 6000).toLocaleString("en-US"),
      234,
      110,
      44,
      570,
      paper,
    );
    rect(27, 134, 586, 1, "#434344");
    type("Orders per day", 27, 173, label, 500, "#e8e8e9");
    type("12 → " + Math.round(12 + grow * 12), 27, 218, 35, 520, paper);
    type("Cost per order · USD", 27, 263, label, 500, "#e8e8e9");
    type("$500", 27, 306, 35, 520, paper);
    const bars = [12, 12, 13, 14, 15, 15, 17, 19, 20, 21, 23, 24];
    bars.forEach((value, i) => {
      const amt =
        (12 + (value - 12) * enter(0.04 + i * 0.032, 0.46 + i * 0.04)) * 6.35;
      rect(
        246 + 31 * i,
        306 - amt,
        24,
        amt,
        i < 2 ? "#737376" : i === 11 ? "#ff633a" : "#e44820",
        3,
      );
    });
    rect(27, 330, 586, 1, "#434344");
    photo(poster, 27, 341, 34, 48, 1, 0, 3);
    type("Leather coat ad", 74, 372, label, 550, paper);
    dot(399, 365, 10, "#91e1b0");
    check(399, 365, ink);
    type("All sizes in stock", 420, 372, label, 500, paper);
  }
  ctx.restore();
}

// Scroll selects the story beat. Short transitions finish when the user
// stops scrolling and never keep an idle render loop running.
export function projectJourney(still, selectExample) {
  const canvas = document.querySelector(".journey-screen");
  const ctx = canvas.getContext("2d");
  const nav = document.querySelector(".journey-steps");
  const buttons = [...nav.querySelectorAll("button")];
  const summary = nav.querySelector(".journey-summary");
  const tags = [...document.querySelectorAll(".tags button")];
  const images = {
    poster: document.querySelector('.orbit img[src="/3.webp"]'),
    coat: document.createElement("img"),
    bag: document.createElement("img"),
  };
  let current = -1,
    start = 0,
    compact = false,
    previous = -1,
    frame = null;
  const abort = new AbortController();
  const signal = abort.signal;
  function choose(i, focus) {
    selectExample(i);
    if (focus) buttons[i].focus({ preventScroll: true });
  }
  buttons.forEach((button, i) => {
    button.style.setProperty("--stage-accent", stages[i][0]);
    button.addEventListener("click", () => choose(i, true), { signal });
    tags[i].addEventListener("click", () => choose(i, false), { signal });
  });
  function prepare() {
    if (images.coat.getAttribute("src")) return;
    images.coat.src = "/outer-coat.jpg";
    images.bag.src = "/fold-bag.jpg";
  }
  function draw() {
    if (current < 0 || !ctx) return;
    const phase = still ? 1 : Math.min((performance.now() - start) / 1200, 1);
    const scale = canvas.width / 640;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const slide = previous === -1 ? 1 : curve(phase, 0, 0.215);
    // Wipe between layouts without fading text on top of other text.
    if (slide < 1) {
      paintJourney(ctx, images, previous, 1, compact);
      const edge = 640 * slide;
      const matchCoat = current === 1 && previous === 0;
      ctx.save();
      ctx.beginPath();
      if (matchCoat) ctx.rect(0, 0, 255 + slide * 385, 400);
      else ctx.rect(current > previous ? 640 - edge : 0, 0, edge, 400);
      ctx.clip();
    }
    paintJourney(ctx, images, current, phase, compact, previous === 0);
    if (slide < 1) ctx.restore();
    if (phase < 1 && frame === null)
      frame = requestAnimationFrame(() => {
        frame = null;
        draw();
      });
  }
  Object.values(images).forEach((img) =>
    img.addEventListener("load", draw, { signal }),
  );
  function hide() {
    if (current === -1) return;
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    current = previous = -1;
    canvas.style.visibility = nav.style.visibility = "hidden";
    nav.inert = true;
    summary.textContent = "";
  }
  function update(index, alpha, navOpacity, x, y, w, h) {
    if (alpha < 0.001 || !ctx) return hide();
    const changed = index !== current;
    if (changed) {
      previous = current;
      current = index;
      start = performance.now();
      buttons.forEach((button, i) =>
        button.setAttribute("aria-pressed", i === index),
      );
      summary.textContent = stages[index][1];
    }
    canvas.style.visibility = "visible";
    canvas.style.opacity = alpha;
    canvas.style.transform = "translateY(" + (1 - alpha) * 8 + "%)";
    nav.style.left = x + "px";
    nav.style.top = y + h * 0.5 + Math.min(h * 0.04, 14) + "px";
    nav.style.width = w + "px";
    nav.style.visibility = navOpacity > 0.002 ? "visible" : "hidden";
    nav.style.opacity = navOpacity;
    nav.inert = navOpacity < 0.35;
    const pixels = Math.min(
      1920,
      Math.ceil((w * (window.devicePixelRatio || 1)) / 128) * 128,
    );
    const resize = canvas.width !== pixels;
    if (resize) {
      canvas.width = pixels;
      canvas.height = (pixels * 5) / 8;
    }
    const small = w < 535;
    const layoutChange = small !== compact;
    compact = small;
    if (changed || resize || layoutChange) draw();
  }
  return {
    prepare,
    update,
    hide,
    destroy() {
      hide();
      abort.abort();
    },
  };
}
