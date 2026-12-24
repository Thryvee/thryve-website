import { projectJourney } from "./journey";
import { ribbon } from "./ribbon";
import { lens } from "./lens";
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const mix = (a, b, u) => a + (b - a) * u;
const show = (el, alpha) => {
  el.style.opacity = Math.max(0, alpha);
  el.style.visibility = alpha < 0.002 ? "hidden" : "visible";
};
const px = (x) => x + "px";
function choice(selector, onchange) {
  const buttons = all(selector + " button"),
    track = $(selector + " i");
  buttons.forEach((b, i) => (b.onclick = () => onchange(i)));
  return (i) => {
    buttons.forEach((b, j) => b.setAttribute("aria-pressed", i === j));
    track.style.transform =
      "translateX(" + px(buttons[i].offsetLeft || 0) + ")";
    track.style.width = px(buttons[i].offsetWidth || 0);
  };
}
export function continuation(still, refresh, selectExample) {
  const journey = projectJourney(still, selectExample);
  const card = $(".brief-card"),
    offer = $(".offer"),
    heading = $(".offer h2"),
    copy = $(".offer-copy"),
    tags = all(".tags button");
  const turns = all(".turn"),
    prompts = all(".prompt"),
    replies = all(".reply"),
    typed = $(".brief-card button span"),
    discipline = $(".discipline"),
    history = $(".lines");
  const board = $(".studio"),
    editor = $(".editor"),
    art = $(".artwork"),
    reel = $(".reel"),
    notice = $(".notice"),
    badge = $(".badge"),
    thumbs = all(".thumbs>div");
  const strips = all(".strips>div"),
    playhead = $(".timeline i"),
    settings = all(".settings b");
  const columns = all(".film>div"),
    photos = all(".orbit img").slice(0, 9);
  const carousel = ribbon(reel, photos),
    proof = ribbon($(".crop canvas"), photos);
  const warp = $(".warp"),
    zoom = lens(warp, photos, reel);
  const screens = $(".screens"),
    handsets = $(".handsets"),
    dummies = all(".dummy"),
    screenText = $(".screen-copy"),
    letters = all(".screens h2 i");
  const rows = all(".format-copy>div"),
    formats = $(".formats"),
    crop = $(".crop"),
    bounds = $(".bounds"),
    formatLetters = all(".formats h2 i");
  let inSequence,
    draw,
    requested = false,
    disposed = false,
    ratio,
    quality = 3,
    rate = 3,
    time = 0,
    lastFrame = -1,
    scene = -1,
    progress = 0;
  const selectRatio = choice(".ratio", (i) => {
      ratio = i;
      refresh();
    }),
    selectQuality = choice(".resolution", (i) => {
      quality = i;
      refresh();
    }),
    selectRate = choice(".fps", (i) => {
      rate = i;
      refresh();
    });
  function tick(seconds, force = false, scrolling = false) {
    if (scrolling) {
      time = seconds;
      return;
    }
    if (scene < 0 || (!force && still)) return;
    if (scene === 3) {
      const displacement = (progress + (still ? 0 : seconds * 0.26)) % 3;
      columns.forEach(
        (el, i) =>
          (el.style.transform =
            "translateY(" +
            (displacement * (i === 1 ? -1 : 1) * 100) / 3 +
            "%)"),
      );
      time = seconds;
      return;
    }
    const frameRate = scene === 2 ? [24, 25, 30, 60][rate] : 40;
    const next = Math.floor(seconds * frameRate);
    if (!force && lastFrame === next) return;
    lastFrame = next;
    time = seconds;
    const angle = (still ? 0 : (next / frameRate) * 0.32) + progress;
    if (scene === 2) proof(angle, 2, quality);
    else carousel(angle, scene);
  }
  function render(t, w, h, p) {
    const narrow = w <= h || (w <= 760 && h > 550),
      short = w > h && h <= 550;
    const stack = narrow && !short;
    scene = -1;
    if (t > 26 && t < 35.7) journey.prepare();
    if (t > 29 && !requested) {
      requested = true;
      import("./device")
        .then((m) => m.device(handsets, photos))
        .then((fn) => {
          if (disposed) return fn.dispose();
          draw = fn;
          refresh();
        })
        .catch(() => {
          /* The CSS phone remains visible without WebGL. */
        });
    }
    if (t < 30.35 || t >= 35.6) journey.hide();
    if (t < 30) {
      if (inSequence === false) return;
      inSequence = false;
      offer.inert = true;
      formats.inert = true;
      board.style.transformOrigin = "";
      board.style.filter = "none";
      copy.style.translate = "";
      heading.style.transform = "";
      tags.forEach((el) => (el.style.transform = ""));
      $(".settings strong").textContent = "New season";
      settings[0].textContent = "Social";
      settings[7].textContent = "New";
      thumbs.forEach((el) => el.classList.remove("picked"));

      show(screens, 0);
      show(warp, 0);
      show(formats, 0);
      show(reel, 0);
      show(notice, 0);
      show(badge, 0);
      editor.style.aspectRatio = "";
      art.style.width = "";
      art.style.aspectRatio = "";
      art.style.left = "";
      return;
    }
    inSequence = true;
    offer.inert = t < 30.25 || t > 35.36;
    formats.inert = t < 40.4 || t > 43;
    const settle = p(30.35, 30.9);
    copy.style.transform =
      "translateY(" + px(narrow ? 0 : -0.118 * h * settle) + ")";
    const expand = p(31, 32.12),
      lift = p(30.98, 31.94),
      shrink = p(35.12, 35.56),
      fly = p(35.57, 36.48);
    show(offer, p(29.85, 30.22) - shrink);
    card.style.opacity = p(30.1, 30.52);
    card.style.translate = "0 " + (1 - p(30.1, 30.52)) * 3.4 + "svh";
    heading.style.translate = "0 0";
    copy.querySelectorAll("p").forEach((el, i) => {
      const v = p(30.05 + i * 0.07, 30.58 + i * 0.07);
      el.style.opacity = v;
      el.style.translate = "0 " + (1 - v) * 3.4 + "svh";
    });
    heading.style.transform = "translateY(" + -lift * 144 + "%)";
    copy.style.translate = "0 " + -lift * 62 + "svh";
    show(heading, p(29.88, 30.24) - p(31.5, 31.94));
    show(copy, 1 - p(31.42, 31.84));
    const topPct = stack ? 0.445 : short ? 0.14 : 0.152;
    const ch = stack ? 0.52 : short ? 0.74 : 0.715;
    const closed = stack
      ? Math.min(0.15 * h, 0.29 * w)
      : short
        ? 0.23 * h
        : Math.min(0.185 * h, 0.098 * w);
    const cardHeight = mix(closed, ch * h, expand);
    const cardBottom =
      h * mix(stack ? 0.016 : short ? 0.02 : 0.027, 1 - topPct - ch, expand);
    card.classList.toggle("expanded", expand > 0.2);
    card.style.height = px(cardHeight);
    card.style.bottom = px(cardBottom);
    const positions = tags.map((tag) => ({
      x:
        card.offsetLeft +
          card.offsetWidth * 0.5 -
          tag.offsetLeft -
          tag.parentElement.offsetLeft -
          tag.offsetWidth * 0.5 || 0,
      y:
        h -
          cardBottom -
          cardHeight -
          tag.offsetTop -
          tag.parentElement.offsetTop -
          tag.offsetHeight * 0.5 || 0,
    }));
    tags.forEach((tag, i) => {
      tag.style.translate = "0 0";
      const drop = p(31 + i * 0.118, 31.66 + i * 0.09);
      const { x, y } = positions[i];
      tag.style.transform =
        "translate(" +
        px(drop * x) +
        "," +
        px(drop * y - (stack ? 0 : Math.sin(drop * Math.PI) * h * 0.045)) +
        ") scale(" +
        (1 - drop * 0.34) +
        ")";
      show(
        tag,
        p(29.93 + i * 0.051, 30.29 + i * 0.051) -
          p(31.45 + i * 0.088, 31.66 + i * 0.09),
      );
    });
    const cues = [31.6, 32.72, 33.55, 34.39];
    const changes = [32.22, 33.02, 33.86, 34.7];
    const step = changes.filter((v) => t >= v).length;
    discipline.textContent = [
      "Acquisition",
      "Acquisition",
      "Conversion",
      "Retention",
      "Scaling",
    ][step];
    let words = "";
    show(history, p(31.56, 32.03) - p(32.55, 32.78));
    turns.forEach((turn, i) => {
      const cue = cues[i];
      const typingTime = i === 0 ? 0.39 : 0.18;
      if (!still && t > cue - typingTime && t < cue)
        words = prompts[i].textContent.slice(
          0,
          Math.ceil(
            (prompts[i].textContent.length * (t - cue + typingTime)) /
              typingTime,
          ),
        );
      const sent = p(cue, cue + 0.15),
        resolved = p(changes[i] - 0.05, changes[i] + 0.17);
      const old = i === 3 ? 0 : p(cues[i + 1] - 0.1, cues[i + 1] + 0.11);
      const past = i >= 2 ? 0 : p(cues[i + 2] - 0.1, cues[i + 2] + 0.1);
      show(turn, sent - 0.57 * old - 0.43 * past);
      turn.style.transform =
        "translateY(" +
        ((1 - sent) * 78 +
          (i === 0 ? 18 : stack ? 28 : 36) * (1 - old) -
          past * 34) +
        "%)";
      show(replies[i], resolved);
      const sample = replies[i].firstElementChild;
      sample.style.opacity = 1 - old;
      sample.style.height = (1 - old) * 3 + "em";
      sample.style.marginBlock = (1 - old) * (stack ? 0.8 : 1.2) + "em";
      replies[i].querySelector("p").style.marginTop = old * 0.65 + "em";
    });
    typed.classList.toggle("typing", !!words);
    typed.textContent = words || "Start a project";
    if (t < 30.35) {
      editor.style.aspectRatio = "";
      art.style.width = "";
      art.style.aspectRatio = "";
      art.style.left = "";
      show(screens, 0);
      show(formats, 0);
      show(reel, 0);
      show(notice, 0);
      show(badge, 0);
      show(warp, 0);
      return;
    }
    // Resize the original storyboard in place. Keep its outer right edge fixed.
    const startW = (narrow ? 0.91 : 0.371) * w,
      startH = (narrow ? 0.28 - 0.036 * settle : 0.53) * h;
    const endW = stack
      ? Math.min(0.91 * w, 0.563 * h)
      : short
        ? 0.515 * w
        : Math.min(0.602 * w, 1.38 * h);
    const endH = endW * 0.625;
    const panelWidth = mix(startW, endW, expand),
      panelHeight = mix(startH, endH, expand);
    const boardX = stack
      ? w * 0.5
      : mix(narrow ? 0.5 * w : 0.7695 * w, 0.95555 * w - endW / 2, expand);
    const boardY =
      h *
      mix(
        narrow ? 0.744 - 0.041 * settle : 0.813 - 0.118 * settle,
        stack ? 0.203 : 0.51,
        expand,
      );
    // Open the creative into the ad in the same frame, then pass it back
    // to the original editor for the lens transition to the phones.
    const demo = p(30.45, 30.89) - p(35.26, 35.58);
    const reserve = stack ? 0.54 : short ? 1.205 : 1.25;
    const target = Math.min(endW, reserve * h);
    const previewWidth = mix(
      Math.min(startW, short ? 0.72 * h : startH * 1.6),
      target,
      expand,
    );
    const previewX = stack ? w / 2 : 0.95555 * w - previewWidth / 2;
    const previewY = mix(
      stack ? 0.703 * h : short ? 0.47 * h : 0.43 * h + previewWidth * 0.3125,
      (stack ? 0.191 : 0.467) * h,
      expand,
    );
    const bw = mix(panelWidth, previewWidth, demo),
      bh = mix(panelHeight, previewWidth * 0.625, demo);
    const cx = mix(boardX, previewX, demo),
      cy = mix(boardY, previewY, demo);
    const navOpacity = p(31.92, 32.16) - p(35.12, 35.36);
    if (t < 35.6)
      journey.update(Math.max(0, step - 1), demo, navOpacity, cx, cy, bw, bh);
    const scale = Math.pow(4.2, fly);
    const ew = mix(Math.min(startW * 0.9, startH * 1.7), endW, expand);
    board.style.width = px(bw);
    board.style.height = px(bh);
    board.style.left = px(cx);
    board.style.top = px(cy);
    board.style.transform = "translate(-50%,-50%) scale(" + scale + ")";
    board.style.transformOrigin = "24% 50%";
    editor.style.width = px(ew);
    editor.style.aspectRatio = mix(1.875, 1.6, expand);
    editor.style.transform = "none";
    art.style.width = 25 + 8.6 * expand + "%";
    art.style.aspectRatio = mix(720 / 1019, 0.75, expand);
    art.style.left = 50 - 1.5 * expand + "%";
    board.style.setProperty(
      "--radius",
      px((narrow ? 16 : 0.0135 * w) * (1 - 0.55 * expand)),
    );
    const overlay = p(35.62, 35.91) - p(36.58, 37.04);
    if (t < 32.15 && demo < 1) {
      scene = 3;
      progress = (t - 23.4) * 0.96;
      tick(time, true);
    }
    if (t >= 32.15 && t < 36.7 && demo < 1) {
      scene = step === 2 ? 1 : 0;
      progress = t * 1.12;
      tick(time, true);
    }
    show(reel, p(32.15, 32.29) - p(36.4, 36.82));
    const flash = Math.max(0, ...changes.map((c) => 1 - Math.abs(t - c) * 9));
    reel.style.filter = flash > 0.01 ? "blur(" + px(flash * 11) + ")" : "none";
    reel.style.transform = "scale(" + (1 + flash * 0.25) + ")";
    const note = step ? changes[step - 1] : 0;
    show(notice, p(note, note + 0.08) - p(note + 0.26, note + 0.45));
    notice.textContent =
      [
        "",
        "Opening look added",
        "Two looks added",
        "Email preview ready",
        "Budget adjusted",
      ][step] + "　　 Undo";
    show(badge, p(32.11, 32.32) - p(34.92, 35.19));
    badge.style.left = [30, 32, 64, 81, 58][step] + "%";
    badge.style.top = [89, 91, 91, 68, 90][step] + "%";
    thumbs.forEach((el, i) => el.classList.toggle("picked", step === i + 1));
    $(".settings strong").textContent = [
      "New season",
      "Launch film",
      "Lookbook",
      "Early access",
      "Best sellers",
    ][step];
    settings[0].textContent =
      step === 3 ? "Email" : step === 2 ? "Store" : "Social";
    settings[7].textContent = step === 3 ? "Returning" : "New";
    strips.forEach(
      (el, i) => (el.style.flexGrow = i === 0 ? 1 : p(32.91 + i * 0.04, 33.18)),
    );
    playhead.style.left = 2 + 94 * p(32.18, 35.16) + "%";

    const canWarp = overlay > 0 && zoom(t, w, h, cx, cy, ew);
    show(board, canWarp ? 1 - p(35.91, 36.12) : 1 - p(36.12, 36.86));
    board.style.filter =
      overlay && !canWarp ? "blur(" + px(overlay * 18) + ")" : "none";
    show(warp, canWarp ? overlay : 0);
    const reveal = p(36.55, 37.21),
      single = p(37.28, 37.95),
      sheet = p(38.38, 38.88),
      turn = p(39.24, 40.04);
    show(screens, reveal - p(39.87, 40.18));
    const phoneState = { w, h, reveal, single, sheet, turn, narrow };
    if (t >= 36.55 && t < 40.18) {
      if (draw) draw(phoneState);
      else
        dummies.forEach((d, i) => {
          const side = i - 1;
          d.style.transform =
            "translateX(" +
            px(w * (side * (0.31 + single * 0.49) + turn * 0.25)) +
            ") rotateY(" +
            (side * 78 + turn * 87) +
            "deg) scale(" +
            (1 + single * (narrow ? 0.92 : 0.31)) +
            ")";
          d.lastElementChild.style.transform =
            "translateY(" + (1 - sheet) * 100 + "%)";
        });
    }
    const cascade = (els, start, end) =>
      els.forEach((el, i) => {
        const a =
          p(start + i * 0.016, start + 0.21 + i * 0.016) -
          (end ? p(end - i * 0.014, end + 0.23 - i * 0.014) : 0);
        el.style.opacity = a;
        el.style.transform =
          "translateY(" +
          (1 - a) * 0.35 +
          "em) scaleY(" +
          (1 + 0.3 * (1 - a)) +
          ")";
      });
    cascade(letters, 37.58, 39.51);
    show(screenText, p(37.78, 38) - p(39.2, 39.45));
    const flip = p(39.91, 40.44),
      out = p(42.68, 43.21);
    show(formats, p(39.89, 40.12) - out);
    formats.style.transform = "scale(" + (1 - out * 0.08) + ")";
    cascade(formatLetters, 40.22, 0);
    crop.style.transform = "rotateY(" + -86 * (1 - flip) + "deg)";
    bounds.style.opacity = flip;
    rows.forEach((el, i) => {
      const v = p(40.37 + i * 0.09, 40.69 + i * 0.09);
      show(el, v);
      el.style.translate = "0 " + (1 - v) * 1.6 + "em";
    });
    if (t < 39.9 || t > 43.2) {
      ratio = undefined;
      return;
    }
    const auto = t < 41.25 ? 2 : t < 42.1 ? 3 : 5;
    const idx = ratio ?? auto;
    selectRatio(idx);
    selectQuality(quality);
    selectRate(rate);
    const [width, height] = [
      [69, 92],
      [72, 90],
      [57.2, 101.7],
      [82, 82],
      [98, 73.5],
      [100, 56.25],
    ][idx];
    crop.style.width = width + "%";
    crop.style.height = height + "%";
    scene = 2;
    progress = (t - 40) * 0.95;
    tick(time, true);
  }
  return {
    render,
    tick,
    destroy() {
      disposed = true;
      journey.destroy();
      draw?.dispose();
      zoom.destroy();
    },
  };
}
