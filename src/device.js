import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

function paintDisplay(ctx, photos, sheet, logo) {
  const box = (x, y, w, h, r = 0, color = "#fff") => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  };
  const ink = "#1d1d1f";
  const text = (s, x, y, size = 22, weight = 500, color = ink) => {
    ctx.fillStyle = color;
    ctx.font = weight + " " + size + "px InterTight, sans-serif";
    ctx.fillText(s, x, y);
  };
  const photo = (i, x, y, w, h) => {
    const img = photos[i % 9];
    if (img.naturalWidth) ctx.drawImage(img, x, y, w, h);
  };
  box(0, 0, 600, 1300, 0, "#f6f6f7");
  text("9:41", 75, 53, 24, 650);
  box(204, 19, 192, 54, 27, "black");
  for (let i = 0; i < 4; i++)
    box(443 + i * 7, 51 - 4 * i, 5, 5 + i * 4, 1, ink);
  text("◉", 483, 54, 20);
  box(517, 39, 30, 15, 4, ink);
  box(18, 96, 112, 58, 29, "#e5e5e7");
  box(20, 98, 108, 54, 27, "#fff");
  if (logo?.naturalWidth) ctx.drawImage(logo, 28, 115, 92, 19.23);
  text("Autumn collection ﹀", 196, 132);
  box(470, 98, 113, 54, 28, ink);
  text("Preview", 488, 132, 21, 550, "white");
  box(0, 170, 600, 788, 0, "#e4e4e7");
  box(442, 187, 139, 46, 23, "#f5f5f7");
  text("3:4   60 fps", 466, 217, 19);
  box(54, 244, 492, 650, 9, "black");
  ctx.save();
  ctx.clip();
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < 3; k++) {
      photo(
        [4, 3, 0, 8, 2, 5, 6, 7, 1][j * 3 + k],
        141 + (k - 1) * 367,
        346 + (j - 1) * 499,
        318,
        446,
      );
    }
  ctx.restore();
  box(22, 979, 48, 48, 24, ink);
  text("▶", 38, 1011, 21, 600, "white");
  text("✂", 90, 1010);
  text("0:00.00", 264, 1005, 22, 650);
  text("0:20.00", 264, 1030, 20, 500, "#737375");
  text("↶     ↷", 485, 1010);
  for (let i = 0; i < 5; i++) {
    text(i + "s", 307 + i * 71, 1074, 17, 500, "#666");
    photo(i, 300 + i * 71, 1085, 70, 74);
  }
  box(298, 1049, 2, 125, 0, ink);
  box(307, 1103, 80, 35, 18);
  text("Grid", 328, 1127, 19);
  box(521, 1094, 56, 56, 16, ink);
  text("+", 537, 1134, 30, 400, "white");
  if (sheet > 0) {
    ctx.save();
    ctx.translate(0, 1300 - 906 * sheet);
    ctx.shadowColor = "#0002";
    ctx.shadowBlur = 32;
    box(0, 0, 600, 1000, 32, "#fafafa");
    ctx.shadowBlur = 0;
    box(270, 16, 60, 8, 5, "#ccc");
    text("Collection", 25, 89, 34);
    text("09", 208, 84, 19);
    box(24, 132, 553, 61, 12, "#ececef");
    text("⌕   Find a look", 44, 171, 24, 450, "#666");
    text("←   Autumn campaign", 26, 247, 22, 550);
    for (let i = 0; i < 4; i++) {
      let x = 26 + (i % 2) * 279,
        y = 292 + Math.floor(i / 2) * 404;
      box(x, y, 260, 386, 17, "#eaeaea");
      box(x + 2, y + 2, 256, 382, 17);
      box(x + 10, y + 10, 240, 315, 14, "black");
      ctx.save();
      ctx.clip();
      if (i < 2) {
        // Receding frames create two different tunnel previews.
        for (let j = 0; j < 5; j++) {
          const scale = Math.pow(0.62, j) * (i === 0 ? 1 : 0.76);
          ctx.save();
          ctx.translate(x + 130, y + 168);
          ctx.scale(scale, scale);
          for (let k = 0; k < 4; k++) {
            ctx.rotate(Math.PI / 2);
            photo(j + k + 1, -140, -180, 280, 90);
          }
          box(-77, -100, 154, 200, 0, "black");
          ctx.restore();
        }
      } else photo(i, x + 10, y + 10, 240, 315);
      ctx.restore();
      text(
        ["Tunnel 01", "Tunnel 02", "Editorial", "Details"][i],
        x + 12,
        y + 360,
        22,
      );
    }
    ctx.restore();
  }
  ctx.shadowColor = "#0002";
  ctx.shadowBlur = 20;
  box(24, 1185, 552, 94, 47, "#f7f7f7");
  ctx.shadowBlur = 0;
  if (sheet > 0.6) box(29, 1191, 137, 82, 41, "#dedee1");
  ["Looks", "Media", "Projects", "Edit"].forEach((s, i) => {
    text(["⊞", "▧", "▱", "≡"][i], 84 + i * 137, 1226, 24);
    text(
      s,
      95 + i * 137 - ctx.measureText(s).width * 0.42,
      1256,
      20,
      450,
      "#555",
    );
  });
}
// Model in metres. The front glass and canvas sit just above the metal frame.
function createPhone() {
  const phone = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({
    color: 0xd9d8d6,
    metalness: 0.86,
    roughness: 0.27,
  });
  const satin = new THREE.MeshStandardMaterial({
    color: 0xe6e5e1,
    metalness: 0.26,
    roughness: 0.5,
  });
  const glass = new THREE.MeshStandardMaterial({
    color: 0x101116,
    metalness: 0.44,
    roughness: 0.19,
  });
  function add(geometry, material, x, y, z) {
    const part = new THREE.Mesh(geometry, material);
    part.position.set(x, y, z);
    phone.add(part);
    return part;
  }
  function shell(x, y, radius, depth, bevel, material, px, py, pz) {
    const s = new THREE.Shape();
    s.moveTo(x - radius, y);
    s.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI);
    s.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5);
    s.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0);
    s.absarc(x - radius, y - radius, radius, 0, Math.PI / 2);
    s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, {
      depth,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: 4,
      curveSegments: 8,
    });
    add(geo, material, px, py, pz - depth / 2);
  }
  shell(0.0357, 0.0758, 0.0105, 0.0055, 0.00145, metal, 0, 0, 0);
  shell(0.0348, 0.075, 0.0102, 0.0005, 0.0004, satin, 0, 0, -0.0041);
  shell(0.016, 0.017, 0.006, 0.002, 0.0008, metal, -0.015, 0.054, -0.0058);
  for (const [x, y] of [
    [-0.022, 0.062],
    [-0.022, 0.046],
    [-0.008, 0.054],
  ]) {
    for (const [radius, z, material] of [
      [0.0074, -0.0078, metal],
      [0.0065, -0.00835, glass],
      [0.0037, -0.00855, glass],
    ]) {
      add(
        new THREE.CylinderGeometry(radius, radius, 0.0008, 32),
        material,
        x,
        y,
        z,
      ).rotation.x = Math.PI / 2;
    }
  }
  for (const [x, y] of [
    [-0.037, 0.032],
    [-0.037, 0.015],
    [0.037, 0.02],
  ]) {
    add(new THREE.BoxGeometry(0.0015, 0.012, 0.0028), metal, x, y, 0);
  }
  return phone;
}

export async function device(host, photos) {
  const logo = document.querySelector(".toolbar strong img");
  const phone = createPhone();
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(19, 1, 0.01, 5);
  camera.position.z = 0.6;
  const env = new THREE.PMREMGenerator(renderer),
    room = new RoomEnvironment();
  const reflection = env.fromScene(room, 0.04);
  scene.environment = reflection.texture;
  room.dispose();
  env.dispose();
  const surface = document.createElement("canvas");
  surface.width = 600;
  surface.height = 1300;
  const ctx = surface.getContext("2d");
  const screen = new THREE.CanvasTexture(surface);
  screen.colorSpace = THREE.SRGBColorSpace;
  function panel(width, height, z, material) {
    const shape = new THREE.Shape(),
      x = width / 2,
      y = height / 2,
      r = 0.009;
    shape.moveTo(-x + r, -y);
    shape.lineTo(x - r, -y);
    shape.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
    shape.lineTo(x, y - r);
    shape.absarc(x - r, y - r, r, 0, Math.PI / 2);
    shape.lineTo(-x + r, y);
    shape.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
    shape.lineTo(-x, -y + r);
    shape.absarc(-x + r, -y + r, r, Math.PI, 1.5 * Math.PI);
    const geometry = new THREE.ShapeGeometry(shape);
    const { position, uv } = geometry.attributes;
    for (let i = 0; i < position.count; i++)
      uv.setXY(
        i,
        position.getX(i) / width + 0.5,
        position.getY(i) / height + 0.5,
      );
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.MeshBasicMaterial(material),
    );
    mesh.position.z = z;
    phone.add(mesh);
  }
  panel(0.071, 0.149, 0.0045, { color: 0x111111 });
  panel(0.067, 0.145, 0.0046, { map: screen });
  const group = [phone.clone(), phone, phone.clone()];
  scene.add(...group);
  let lastSheet = -1,
    lastSize = "";
  function draw({ w, h, reveal, single, sheet, turn, narrow }) {
    if (w + "x" + h !== lastSize) {
      lastSize = w + "x" + h;
      renderer.setPixelRatio(
        Math.min(
          narrow ? 1.65 : 2,
          window.devicePixelRatio || 1,
          2300 / Math.max(w, h),
        ),
      );
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    if (sheet !== lastSheet) {
      paintDisplay(ctx, photos, sheet, logo);
      screen.needsUpdate = true;
      lastSheet = sheet;
    }
    const height =
      2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
    const width = (height * w) / h;
    const first = Math.min(0.615, (w / h) * 0.74),
      hero = narrow
        ? Math.min(0.54, (w / h) * 1.28)
        : Math.min(0.8, (w / h) * 0.66);
    group.forEach((model, i) => {
      const side = i - 1;
      model.visible = side === 0 || single < 0.99;
      const drift = side * ((narrow ? 0.346 : 0.29) + single * 0.5);
      const x = side
        ? drift * (0.8 + 0.2 * reveal)
        : narrow
          ? 0
          : 0.27 * turn * turn;
      model.position.set(x * width, narrow ? 0 : -0.008 * height * single, 0);
      const size = side
        ? first * (1 - 0.3 * single)
        : THREE.MathUtils.lerp(first, hero, single) + (1 - reveal) ** 3 * 1.2;
      model.scale.setScalar((size * height) / 0.155);
      const tilt = side
        ? side * (1.79 + single * 2.4 + (1 - reveal) * 1.5) +
          (side === 1 ? 0.31 : 0)
        : 1.56 * (1 - reveal) - 0.08 * (1 - single) + 1.66 * turn;
      model.rotation.set(
        side * 0.085 * (1 - single),
        tilt,
        -side * 0.08 * (1 - single),
        "ZXY",
      );
    });
    renderer.render(scene, camera);
  }
  draw.dispose = () => {
    phone.traverse((m) => {
      m.geometry?.dispose();
      m.material?.dispose();
    });
    screen.dispose();
    reflection.dispose();
    renderer.dispose();
  };
  host.replaceChildren(renderer.domElement);
  return draw;
}
