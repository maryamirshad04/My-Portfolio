"use client";
// Procedural canvas art: posters, product labels, floor, signage.
// Everything here is generated on the client, so the 3D store ships almost no images.

export function fontVar(name, fallback) {
  if (typeof window === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v ? `${v}, ${fallback}` : fallback;
}

export const fonts = {
  pixel: () => fontVar("--font-pixel", "monospace"),
  display: () => fontVar("--font-display", "serif"),
  mono: () => fontVar("--font-mono", "monospace"),
  sans: () => fontVar("--font-sans", "sans-serif"),
};

function canvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")];
}

function grain(ctx, w, h, amt = 18, seed = 1) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  let s = seed * 9301;
  for (let i = 0; i < d.length; i += 4) {
    s = (s * 9301 + 49297) % 233280;
    const n = (s / 233280 - 0.5) * amt;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}

function wrap(ctx, text, x, y, maxW, lh) {
  const words = text.split(" ");
  let line = "";
  for (const w of words) {
    const t = line ? line + " " + w : w;
    if (ctx.measureText(t).width > maxW && line) {
      ctx.fillText(line, x, y);
      line = w;
      y += lh;
    } else line = t;
  }
  ctx.fillText(line, x, y);
  return y;
}

// --- poster motifs: simple, bold, illustrative shapes --------------------
const motifs = {
  lock(ctx, cx, cy, s, p) {
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = s * 0.07;
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.globalAlpha = 0.35 - i * 0.08;
      ctx.beginPath();
      ctx.ellipse(cx, cy + s * 0.05, s * (0.75 + i * 0.12), s * (0.25 + i * 0.05), -0.25, 0, Math.PI * 2);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
    ctx.lineWidth = s * 0.09;
    ctx.beginPath();
    ctx.arc(cx, cy - s * 0.12, s * 0.24, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = p.ink;
    roundRect(ctx, cx - s * 0.36, cy - s * 0.12, s * 0.72, s * 0.55, s * 0.06);
    ctx.fill();
    ctx.fillStyle = p.bg;
    ctx.beginPath();
    ctx.arc(cx, cy + s * 0.1, s * 0.07, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx - s * 0.025, cy + s * 0.1, s * 0.05, s * 0.16);
  },
  hearts(ctx, cx, cy, s, p) {
    const heart = (x, y, r, a) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, r * 0.35);
      ctx.bezierCurveTo(r, -r * 0.4, r * 0.45, -r * 1.05, 0, -r * 0.45);
      ctx.bezierCurveTo(-r * 0.45, -r * 1.05, -r, -r * 0.4, 0, r * 0.35);
      ctx.fill();
      ctx.restore();
    };
    const spots = [[-0.55, -0.35, 0.22, -0.3], [0.5, -0.45, 0.17, 0.3], [-0.35, 0.4, 0.15, 0.2], [0.55, 0.3, 0.24, -0.2], [0.05, -0.65, 0.12, 0.1]];
    ctx.fillStyle = p.ink;
    ctx.globalAlpha = 0.45;
    spots.forEach(([x, y, r, a]) => heart(cx + x * s, cy + y * s, r * s, a));
    ctx.globalAlpha = 1;
    // pinned note card
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.06);
    ctx.fillStyle = p.accent;
    ctx.fillRect(-s * 0.36, -s * 0.28, s * 0.72, s * 0.56);
    ctx.fillStyle = p.bg;
    ctx.font = `${s * 0.08}px ${fonts.display()}`;
    ctx.textAlign = "center";
    ctx.fillText("you're the", 0, -s * 0.04);
    ctx.fillText("best ♥", 0, s * 0.08);
    ctx.fillStyle = p.ink;
    ctx.beginPath();
    ctx.arc(0, -s * 0.24, s * 0.035, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  },
  ticket(ctx, cx, cy, s, p) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.12);
    ctx.fillStyle = p.ink;
    const w = s * 1.25, h = s * 0.55;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.lineTo(w / 2, -h / 2);
    ctx.lineTo(w / 2, -h * 0.12);
    ctx.arc(w / 2, 0, h * 0.12, -Math.PI / 2, Math.PI / 2, true);
    ctx.lineTo(w / 2, h / 2);
    ctx.lineTo(-w / 2, h / 2);
    ctx.lineTo(-w / 2, h * 0.12);
    ctx.arc(-w / 2, 0, h * 0.12, Math.PI / 2, -Math.PI / 2, true);
    ctx.closePath();
    ctx.fill();
    ctx.setLineDash([s * 0.03, s * 0.03]);
    ctx.strokeStyle = p.bg;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.22, -h / 2 + 8);
    ctx.lineTo(w * 0.22, h / 2 - 8);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = p.bg;
    ctx.textAlign = "center";
    ctx.font = `${s * 0.09}px ${fonts.pixel()}`;
    ctx.fillText("ADMIT", -w * 0.12, -h * 0.02);
    ctx.fillText("ONE", -w * 0.12, h * 0.22);
    ctx.font = `${s * 0.07}px ${fonts.pixel()}`;
    ctx.fillText("№", w * 0.36, h * 0.08);
    ctx.restore();
  },
  pixels(ctx, cx, cy, s, p) {
    const px = s * 0.09;
    const sprite = [
      "..XXXX..",
      ".XXXXXX.",
      "XX.XX.XX",
      "XXXXXXXX",
      ".XX..XX.",
      "XX....XX",
    ];
    ctx.fillStyle = p.ink;
    sprite.forEach((row, j) =>
      [...row].forEach((c, i) => {
        if (c === "X") ctx.fillRect(cx - 4 * px + i * px, cy - s * 0.45 + j * px, px - 2, px - 2);
      })
    );
    ctx.fillStyle = p.accent;
    for (let i = 0; i < 9; i++) ctx.fillRect(cx - s * 0.8 + i * s * 0.2, cy + s * 0.35, s * 0.17, s * 0.17);
    ctx.fillStyle = p.ink;
    ctx.globalAlpha = 0.5;
    for (let i = 0; i < 14; i++) {
      const x = cx + Math.sin(i * 12.9) * s * 0.85;
      const y = cy + Math.cos(i * 7.3) * s * 0.3 - s * 0.1;
      ctx.fillRect(x, y, px * 0.4, px * 0.4);
    }
    ctx.globalAlpha = 1;
  },
  leaf(ctx, cx, cy, s, p) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.5);
    ctx.fillStyle = p.ink;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.7);
    ctx.bezierCurveTo(s * 0.55, -s * 0.35, s * 0.45, s * 0.35, 0, s * 0.6);
    ctx.bezierCurveTo(-s * 0.45, s * 0.35, -s * 0.55, -s * 0.35, 0, -s * 0.7);
    ctx.fill();
    ctx.strokeStyle = p.bg;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.6);
    ctx.lineTo(0, s * 0.75);
    for (let i = -3; i <= 3; i++) {
      ctx.moveTo(0, i * s * 0.14);
      ctx.lineTo(s * 0.28 * (i % 2 ? 1 : -1), i * s * 0.14 - s * 0.14);
    }
    ctx.stroke();
    // disease spots
    ctx.fillStyle = "#8a5a2b";
    [[0.12, -0.2, 0.06], [-0.15, 0.1, 0.045], [0.1, 0.25, 0.035]].forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x * s, y * s, r * s, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
    // scanner brackets
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 3;
    const b = s * 0.75, l = s * 0.15;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.moveTo(cx + sx * b, cy + sy * b - sy * l);
      ctx.lineTo(cx + sx * b, cy + sy * b);
      ctx.lineTo(cx + sx * b - sx * l, cy + sy * b);
      ctx.stroke();
    });
  },
};

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// 2:3 movie-style poster for a project.
export function drawPoster(project, W = 600, H = 900) {
  const p = project.poster || { bg: "#0d140f", ink: "#9fffb0", accent: "#e9ffe0", motif: "pixels", line: "NOW SHOWING", tagline: project.kicker || "" };
  const [c, ctx] = canvas(W, H);
  // background with radial light leak
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W * 0.5, H * 0.38, 10, W * 0.5, H * 0.38, W * 0.8);
  g.addColorStop(0, hexA(p.ink, 0.28));
  g.addColorStop(1, hexA(p.bg, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // top billing line
  ctx.fillStyle = p.accent;
  ctx.textAlign = "center";
  ctx.font = `${W * 0.024}px ${fonts.pixel()}`;
  ctx.fillText(p.line, W / 2, H * 0.07);
  ctx.fillRect(W * 0.3, H * 0.085, W * 0.4, 2);

  // motif
  motifs[p.motif]?.(ctx, W / 2, H * 0.38, W * 0.34, p);

  // title
  ctx.fillStyle = p.accent;
  let size = W * 0.16;
  ctx.font = `${size}px ${fonts.display()}`;
  while (ctx.measureText(project.title).width > W * 0.86) {
    size -= 4;
    ctx.font = `${size}px ${fonts.display()}`;
  }
  ctx.fillText(project.title, W / 2, H * 0.7);

  // tagline
  ctx.fillStyle = p.ink;
  ctx.font = `italic ${W * 0.038}px ${fonts.sans()}`;
  ctx.fillText(p.tagline, W / 2, H * 0.76);

  // billing block
  ctx.fillStyle = hexA(p.accent, 0.7);
  ctx.font = `${W * 0.022}px ${fonts.mono()}`;
  const bill = `DESIGNED AND BUILT BY MARYAM IRSHAD  ·  ${project.tags.slice(0, 3).join(" · ").toUpperCase()}`;
  wrap(ctx, bill, W / 2, H * 0.84, W * 0.8, W * 0.032);
  ctx.font = `${W * 0.02}px ${fonts.pixel()}`;
  ctx.fillStyle = p.ink;
  ctx.fillText(project.live ? "► NOW PLAYING ONLINE" : "► SOURCE ON GITHUB", W / 2, H * 0.94);

  // frame
  ctx.strokeStyle = hexA(p.accent, 0.35);
  ctx.lineWidth = 2;
  ctx.strokeRect(14, 14, W - 28, H - 28);
  grain(ctx, W, H, 22, project.id.length);
  return c;
}

function hexA(hex, a) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

// Product label for grocery boxes (wraps a box: front face uses whole texture).
export function drawLabel(product, W = 256, H = 256) {
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = product.color;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillRect(0, H * 0.08, W, H * 0.1);
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(0, H * 0.78, W, H * 0.22);
  ctx.fillStyle = product.ink;
  ctx.textAlign = "center";
  let size = 34;
  ctx.font = `${size}px ${fonts.pixel()}`;
  while (ctx.measureText(product.name).width > W * 0.88) {
    size -= 2;
    ctx.font = `${size}px ${fonts.pixel()}`;
  }
  ctx.fillText(product.name, W / 2, H * 0.5);
  ctx.font = `14px ${fonts.mono()}`;
  ctx.fillText("NET WT 1 IDEA", W / 2, H * 0.65);
  // barcode
  ctx.fillStyle = "#fff";
  ctx.fillRect(W * 0.62, H * 0.82, W * 0.3, H * 0.13);
  ctx.fillStyle = "#111";
  for (let i = 0; i < 18; i++) ctx.fillRect(W * 0.64 + i * 4, H * 0.84, (i * 7) % 3 === 0 ? 2 : 1, H * 0.09);
  grain(ctx, W, H, 26, product.name.length);
  return c;
}

export function drawFloor(W = 512) {
  const [c, ctx] = canvas(W, W);
  const n = 4;
  const s = W / n;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const v = 205 + ((x * 7 + y * 13) % 5) * 6;
      ctx.fillStyle = `rgb(${v - 18},${v},${v - 22})`;
      ctx.fillRect(x * s, y * s, s, s);
      ctx.strokeStyle = "rgba(40,60,40,0.45)";
      ctx.lineWidth = 3;
      ctx.strokeRect(x * s, y * s, s, s);
    }
  // scuffs
  ctx.fillStyle = "rgba(20,30,20,0.08)";
  for (let i = 0; i < 40; i++) ctx.fillRect(Math.random() * W, Math.random() * W, Math.random() * 40, 2);
  grain(ctx, W, W, 18, 3);
  return c;
}

export function drawWall(W = 512, base = "#c9d2be") {
  const [c, ctx] = canvas(W, W);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, W);
  // stains and water marks for eerie vibe
  for (let i = 0; i < 18; i++) {
    const g = ctx.createRadialGradient(Math.random() * W, Math.random() * W, 2, Math.random() * W, Math.random() * W, 60 + Math.random() * 120);
    g.addColorStop(0, "rgba(60,70,40,0.08)");
    g.addColorStop(1, "rgba(60,70,40,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, W);
  }
  grain(ctx, W, W, 14, 5);
  return c;
}

export function drawCork(W = 512, H = 256) {
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = "#a8743f";
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(70,40,15,0.35)" : "rgba(230,180,120,0.25)";
    ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
  }
  return c;
}

export function drawSign(text = "MARYAM'S CORNER", sub = "IDEAS & CODE · OPEN LATE", W = 1024, H = 256) {
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = "#0d120e";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#d9a0b4";
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, W - 28, H - 28);
  ctx.textAlign = "center";
  ctx.shadowColor = "#ffcf8a";
  ctx.shadowBlur = 24;
  ctx.fillStyle = "#ffe6bd";
  ctx.font = `${H * 0.32}px ${fonts.display()}`;
  ctx.fillText(text, W / 2, H * 0.55);
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#9fffb0";
  ctx.font = `${H * 0.1}px ${fonts.pixel()}`;
  ctx.fillText(sub, W / 2, H * 0.82);
  return c;
}

export function drawExit(W = 256, H = 96) {
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = "#0b2a14";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#6dff8f";
  ctx.shadowColor = "#6dff8f";
  ctx.shadowBlur = 14;
  ctx.textAlign = "center";
  ctx.font = `${H * 0.32}px ${fonts.pixel()}`;
  ctx.fillText("EXIT →", W / 2, H * 0.62);
  return c;
}

export function drawAisleSign(num, label, W = 512, H = 160) {
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = "#e9efe2";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#1e3a2a";
  ctx.fillRect(0, 0, H, H);
  ctx.fillStyle = "#e9efe2";
  ctx.textAlign = "center";
  ctx.font = `${H * 0.5}px ${fonts.display()}`;
  ctx.fillText(num, H / 2, H * 0.68);
  ctx.fillStyle = "#1e3a2a";
  ctx.textAlign = "left";
  ctx.font = `${H * 0.24}px ${fonts.pixel()}`;
  wrap(ctx, label, H + 24, H * 0.45, W - H - 40, H * 0.3);
  return c;
}

export function drawNote(lines, W = 256, H = 256, bg = "#fff59a") {
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#3a2c10";
  ctx.font = `30px ${fonts.display()}`;
  lines.forEach((l, i) => ctx.fillText(l, 20, 56 + i * 40));
  return c;
}
