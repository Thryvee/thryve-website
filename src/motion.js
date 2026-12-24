import { pageWake } from "./pageWake";
import { pointerWake, nudge } from "./wake";
import { posterField } from "./posters";
import { ending } from "./ending";
import { campaign, landing, handoff } from "./sequence";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
gsap.registerPlugin(ScrollTrigger);
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const clamp = (x) => Math.max(0, Math.min(1, x)),
  mix = (a, b, t) => a + (b - a) * t;
const tau = Math.PI * 2;

export function setup(pick) {
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const lenis = new Lenis({ anchors: true, smoothWheel: !still, lerp: 0.103 });
  const header = $("header"),
    services = $("#services"),
    cards = all(".orbit div"),
    intro = $(".intro"),
    stage = $(".stage");
  const wake = still ? null : pointerWake();
  const overlay = wake && pageWake();
  const closing = ending($("#start"), still, wake);
  const field = wake && posterField($(".orbit"), all(".orbit img").slice(0, 9));
  let scrollTimer;
  lenis.on("scroll", ({ scroll, direction, progress }) => {
    ScrollTrigger.update();
    header.classList.toggle(
      "hide",
      scroll > 85 &&
        direction > 0 &&
        !$(".open") &&
        !header.matches(":focus-within"),
    );
    document.body.classList.add("scrolling");
    $("aside i").style.transform =
      "translateY(" + progress * innerHeight + "px)";
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(
      () => document.body.classList.remove("scrolling"),
      1000,
    );
  });
  const list = $(".list"),
    agency = $(".agency"),
    ride = $(".ride h2"),
    orbit = $(".orbit"),
    buttons = all(".list button");
  const ease = (x) => {
    x = clamp(x);
    return x * x * (3 - 2 * x);
  };
  const phase = (a, b, t) => ease((t - a) / (b - a));
  const blend = (a, b, t) => a.map((v, k) => mix(v, b[k], t));
  // A unit of story time is independent of the address bar on a phone.
  const storyUnit = () =>
    ($("#agency")?.offsetTop || 0) / (still ? 1 : 5) || stage.offsetHeight;
  const heights = [8.35, 9.65, 10.95, 12.55];
  window.goToService = (i) =>
    lenis.scrollTo(storyUnit() * (still ? 2 + i : heights[i]), {
      duration: still ? 0 : 1,
    });
  const story = campaign(still, (index) => {
    // The four brief scenes have their own stops, separate from the services list.
    const stop = still ? 14 + index : [32.48, 33.31, 34.14, 35.01][index];
    lenis.scrollTo(Math.ceil(storyUnit() * stop), {
      duration: still ? 0 : 0.72,
      immediate: still,
    });
  });
  let last = -1,
    active = -1,
    drift = 0;
  function show(el, alpha) {
    el.style.opacity = alpha;
    el.style.visibility = alpha < 0.01 ? "hidden" : "visible";
  }
  function paint(field, wake) {
    const w = innerWidth,
      h = stage.offsetHeight,
      m = w <= h || (w <= 760 && h > 550),
      u = Math.min(h, w * (m ? 1.04 : 0.62));
    let t = Math.max(0, Math.round((scrollY / storyUnit()) * 1e6) / 1e6);
    t = Math.min(t, still ? 22 : 43.22);
    if (still)
      t = [
        0,
        5,
        ...heights,
        14.7,
        18.45,
        19.65,
        21.12,
        22.35,
        24.06,
        26,
        30.95,
        32.5,
        33.36,
        34.18,
        35,
        37.95,
        38.94,
        40.95,
        41.85,
        42.7,
      ][Math.min(22, Math.floor(t + 0.001))];
    story.render(t, w, h);
    orbit.style.zIndex = t > 15.7 ? "3" : "auto";
    orbit.style.display = t >= handoff ? "none" : "block";
    orbit.style.setProperty("--round", 4 * (1 - phase(12.9, 13.99, t)) + "%");
    const seq = phase(0, 0.55, t);
    show(intro, 1 - seq);
    const textIn = phase(4.08, 4.85, t),
      textOut = phase(6.25, 6.95, t);
    show(agency, textIn - textOut);
    agency.style.translate = "0 " + (1 - textIn - textOut) * 10 + "vh";
    const reveal = phase(7.45, 8.05, t),
      leave = phase(13, 14.1, t);
    show(list, reveal - leave);
    const index =
      phase(8.7, 9.35, t) + phase(10, 10.65, t) + phase(11.35, 12.1, t);
    const next = Math.round(index);
    if (active !== next) {
      pick(next);
      active = next;
    }
    list.style.setProperty("--pos", index * 25 + "%");
    buttons.forEach((el, i) => {
      const d = Math.abs(index - i);
      el.style.paddingLeft = 1.08 * clamp(1 - d) + "em";
      el.style.opacity = Math.max(0.23, 1 - d * 0.33);
      el.style.color = "var(--fg)";
      el.style.transform =
        "translateY(" +
        (1 - phase(7.42 + i * 0.095, 8.04 + i * 0.095, t) - leave) * 80 +
        "px)";
    });
    const headline = phase(13.05, 16, t);
    ride.style.transform =
      "translateX(" + (0.5 - headline) * (w + ride.offsetWidth + 20) + "px)";
    show(ride, still ? 0 : phase(13, 13.3, t) - phase(15.94, 16, t));
    if (t >= handoff) return;
    const size = Math.min(m ? w * 0.88 : w * 0.4, m ? h * 0.41 : h * 0.82);
    const cx = m ? 0 : w * 0.29,
      cy = m ? h * 0.278 : 0;
    const cut = phase(4, 4.7, t) - phase(6.33, 7, t);
    orbit.style.clipPath =
      "inset(0 " + (m ? 0 : 50.7 * cut) + "% " + (m ? 52 * cut : 0) + "% 0)";
    const pitch = Math.max(m ? w * 0.225 : w * 0.126, h * (m ? 0.109 : 0.195));
    const track = (t - 4.65) * 1.06;
    const poses = [];
    const gain = 1 - phase(12.1, 13, t);
    cards.forEach((el, i) => {
      const row = Math.floor(i / 11) - 4,
        col = (i % 11) - 5;
      const n = (i * 37) % 99;
      if ((t > 14.4 && n >= 9) || (t < 0.09 && n >= (m ? 19 : 31))) {
        el.style.visibility = "hidden";
        return;
      }
      const a = n * 2.39996 + t * 1.46 + drift * (1 - seq);
      const r = (0.24 + (0.49 * (n % 31)) / 31) * u;
      // Each pose stores center, card width, three angles and opacity.
      const loose = [
        Math.cos(a) * r * (m ? 0.78 : 1),
        Math.sin(a) * r * (m ? 0.68 : 1) + (m ? h * 0.048 : 0),
        u * (m ? 0.124 + (0.1 * (n % 5)) / 5 : 0.088 + (0.09 * (n % 5)) / 5),
        0.16,
        Math.sin(a) * 0.86,
        ((n * 2.39996) % tau) - 3.14 + t * 1.46,
        n < (m ? 19 : 31) ? (m ? 0.94 : 0.84) : 0,
      ];
      const b = t * 1.96 + (n * tau) / 36;
      const ringRadius = u * (0.245 + 0.155 * phase(1.95, 3.15, t));
      const z = Math.cos(b);
      const wheel = [
        Math.sin(b) * ringRadius,
        z * u * 0.096 + u * 0.035,
        u * (0.184 + 0.022 * z),
        -0.12,
        Math.PI / 2 - b,
        0,
        n < 36 ? 1 : 0,
      ];
      const gather = phase(0.09 + (n % 9) * 0.083, 1.24 + (n % 9) * 0.072, t);
      let p = blend(loose, wheel, gather);
      const offset =
        ((col +
          Math.min(2.5, Math.max(-1, track)) * (row % 2 ? 1 : -1) +
          16.5) %
          11) -
        5.5;
      const dx = offset * pitch,
        dy = row * pitch * 1.43;
      const x = dx * 0.875 + dy * 0.484,
        y = (-0.484 * dx + 0.875 * dy) * 0.58;
      const wall = [
        x - (m ? 0 : w * 0.255),
        y - (m ? h * 0.26 : 0),
        pitch * 0.92,
        0.952,
        0,
        -0.505,
        1,
      ];
      const fold = phase(2.14 + (n % 36) * 0.037, 3.32 + (n % 36) * 0.035, t);
      // Unroll the rear arc before the foreground leaves the wheel.
      if (n < 36) {
        p[1] -= Math.sin(fold * Math.PI) * u * 0.32;
        p[4] += Math.round(((n * tau) / 36 + 4) / tau) * tau * gather;
      }
      p = blend(p, wall, fold);
      const c = (n * tau) / 12 + (t - 8) * 1.4;
      const depth = Math.cos(c);
      const carousel = [
        cx + size * 0.435 * Math.sin(c),
        cy + size * 0.11 * depth,
        size * (0.185 + 0.053 * depth),
        -0.1,
        c - Math.PI - Math.round(n / 12) * tau,
        0,
        n < 12 ? 1 : 0,
      ];
      const peel = phase(6.25 + (n % 8) * 0.09, 7.29 + (n % 8) * 0.085, t);
      p = blend(p, carousel, peel);
      if (t < 1.8)
        p[6] *= mix(
          0.22 + 0.78 * clamp((0.35 - Math.abs(p[1] / h)) * 7),
          1,
          seq,
        );
      if (t > 11.22 && t < 12.1) {
        const roll = Math.sin((Math.PI * (t - 11.22)) / 0.88);
        p[3] += roll * ((n % 5) - 2) * 0.42;
        p[1] += roll * size * 0.16 * Math.sin(n * 2);
      }
      const inner = n >= 18,
        theta = (inner ? -1 : 1) * (t - 9) * 1.6 + (n * tau) / (inner ? 9 : 18);
      const rad = size * (inner ? 0.19 : 0.385);
      p = blend(
        p,
        [
          cx + rad * Math.sin(theta),
          cy - rad * Math.cos(theta),
          size * 0.123,
          0,
          0,
          theta - Math.round(n / (inner ? 9 : 18)) * tau,
          n < 27 ? 1 : 0,
        ],
        clamp(index),
      );
      const zoom = phase(10.55, 11.31, t);
      const gap = size * (0.24 + zoom * 0.61);
      p = blend(
        p,
        [
          cx + ((n % 5) - 2) * gap,
          cy + (Math.floor(n / 5) - 2) * gap * 1.46,
          gap * 0.955,
          0,
          0,
          0,
          n < 25 ? 1 : 0,
        ],
        clamp(index - 1),
      );
      const cloud = n * 2.4 + 2 * t,
        dist =
          size *
          (n < 9
            ? 0.17 + 0.13 * phase(12.1, 13, t)
            : 0.24 + (0.55 * (n % 13)) / 13);
      p = blend(
        p,
        [
          cx + dist * Math.sin(cloud),
          cy + dist * Math.cos(cloud),
          size *
            (n < 9 ? 0.19 + 0.14 * phase(12.2, 13, t) : 0.025 + (n % 5) * 0.01),
          0,
          0,
          0,
          n < 9 ? 1 : 0.42,
        ],
        clamp(index - 2),
      );
      const fan = phase(12.98 + (n % 9) * 0.048, 13.93 + (n % 9) * 0.046, t);
      if (n < 9) p = blend(p, landing(n, t, w, h, u), fan);
      else p[6] *= 1 - fan;
      if (wake?.active && t < 13) {
        const [dx, dy] = nudge(wake, w * 0.5 + p[0], h * 0.5 + p[1]);
        p[0] += dx * gain;
        p[1] += dy * gain;
        p[3] -= dy * 0.007 * gain;
        p[4] += dx * 0.007 * gain;
        p[5] += (dx - dy) * 0.003 * gain;
      }
      const [X, Y, width, rx, ry, rz, opacity] = p;
      if (opacity < 0.002) {
        el.style.visibility = "hidden";
        return;
      }
      el.style.visibility = "visible";
      el.style.opacity = opacity;
      const layer = Math.round(
        t < 4
          ? 100 + z * 60
          : t < 10
            ? 100 + depth * 60
            : 200 - n + fan * n * 2,
      );
      el.style.zIndex = layer;
      const perspective = u * (1.7 + 45 * fold * (1 - peel));
      if (field && t < 13)
        poses.push({
          x: X + w * 0.5,
          y: Y + h * 0.5,
          width,
          angles: [rx, ry, rz],
          opacity,
          perspective,
          picture: i % 9,
          layer,
        });
      el.style.transform =
        "translate(-50%,-50%) translate(" +
        X +
        "px," +
        Y +
        "px) perspective(" +
        perspective +
        "px) rotateX(" +
        rx +
        "rad) rotateY(" +
        ry +
        "rad) rotateZ(" +
        rz +
        "rad) scale(" +
        width / 100 +
        ")";
    });
    if (field && t < 13 && wake.engaged) {
      poses.sort((a, b) => a.layer - b.layer);
      field.paint(w, h, poses, wake, 0, 0.04, gain);
    } else if (field && orbit.classList.contains("accelerated"))
      orbit.classList.remove("accelerated");
  }
  const tick = (t) => {
    lenis.raf(t * 1000);
    const moving = wake?.update();
    if (moving) overlay.draw(wake);
    closing.draw(t);
    const key = scrollY + innerWidth * 1e6 + innerHeight * 1e10;
    if (
      !still &&
      scrollY < innerHeight * 0.5 &&
      !document.hidden &&
      !document.querySelector("dialog[open]")
    ) {
      const nextDrift = (innerWidth < 760 ? Math.floor(t * 30) / 30 : t) * 0.11;
      if (drift !== nextDrift) last = -1;
      drift = nextDrift;
    }
    story.tick(t, false, key !== last);
    if (key !== last || (moving && scrollY < innerHeight * 13)) {
      last = key;
      paint(field, wake);
    }
  };
  gsap.ticker.add(tick);
  const ctx = gsap.context(() => {
    if (!still) {
      gsap.from("h1>span,.steps>*", {
        yPercent: 60,
        opacity: 0,
        filter: "blur(9px)",
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
      });
      gsap.from(".orbit", {
        scale: 0.55,
        opacity: 0,
        duration: 1.25,
        ease: "power3.out",
      });
      gsap.from(".options article", {
        y: 90,
        opacity: 0,
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".options",
          start: "top 95%",
          end: "top 30%",
          scrub: true,
        },
      });
      gsap.from(".signature", {
        yPercent: 17,
        scrollTrigger: {
          trigger: "footer",
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
        },
      });
    }
  });
  const target = document.getElementById(location.hash.slice(1));
  if (target && !scrollY) lenis.scrollTo(target, { immediate: true });
  paint(field, wake);
  document.fonts.ready.then(() => {
    last = -1;
    ScrollTrigger.refresh();
  });
  return () => {
    overlay?.destroy();
    wake?.destroy();
    field?.destroy();
    closing.destroy();
    story.destroy();
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
