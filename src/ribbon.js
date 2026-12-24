// Project the tangent and vertical axes of each poster on a rotating cylinder.
// Sort back to front and mirror the reverse faces so the typography stays readable.
export function ribbon(canvas, photos) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const tau = Math.PI * 2;
  return (angle, style, quality = 3) => {
    const proof = style === 2,
      loose = style === 1;
    const pixels = proof ? [360, 540, 800, 1280][quality] : 700;
    if (canvas.width !== pixels) {
      canvas.width = pixels;
      canvas.height = proof ? pixels : Math.round((pixels * 4) / 3);
    }
    const n = proof ? 24 : loose ? 10 : 16;
    const radius = pixels * (proof ? 0.403 : loose ? 0.54 : 0.465);
    const dip = proof ? 0.32 : loose ? 0.17 : 0.79,
      roll = proof ? 0.28 : loose ? 0.04 : 0.64;
    const span = ((radius * tau) / n) * (loose ? 0.7 : 0.958);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.translate(
      pixels * (proof ? 0.53 : 0.5),
      canvas.height * (proof ? 0.524 : 0.5),
    );
    ctx.rotate(roll);
    const poses = Array.from({ length: n }, (_, i) => {
      const a = (i * tau) / n + angle;
      return { i, x: Math.sin(a), z: Math.cos(a) };
    }).sort((a, b) => a.z - b.z);
    for (const { i, x, z } of poses) {
      const img = photos[i % 9];
      if (!img.naturalWidth) continue;
      const f = 1 / (1 - z * (proof ? 0.118 : 0.054));
      const width = span * f,
        height = width * 1.41;
      const y = loose ? ((i % 3) - 1) * pixels * 0.09 : 0;
      ctx.save();
      ctx.translate(radius * x * f, radius * z * Math.sin(dip) * f + y);
      if (!loose)
        ctx.transform(
          Math.abs(z),
          -Math.sign(z) * x * Math.sin(dip),
          0,
          Math.cos(dip),
          0,
          0,
        );
      ctx.globalAlpha = proof ? 1 : 0.87 + 0.13 * z;
      ctx.drawImage(img, -width / 2, -height / 2, width, height);
      ctx.restore();
    }
  };
}
