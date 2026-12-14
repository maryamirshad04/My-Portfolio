"use client";
import { useEffect, useRef } from "react";

// Two shaded, scan-lined phosphor hands reaching for each other.
// Each hand is rendered ONCE into an offscreen canvas (anatomy, shading,
// scanlines) and then only translated per frame, so motion is sub-pixel smooth
// and cheap. `getP(t)` returns 0..1 (1 = fingertips touching).

// Right hand, palm down, reaching LEFT (index extended, the rest relaxed and
// slightly curled, as in a fresco). Units: 1 = hand length. pts: [x, y, radius]
const FINGERS = [
  [[0.535, 0.565, 0.034], [0.45, 0.595, 0.03], [0.395, 0.63, 0.025], [0.37, 0.66, 0.02]], // pinky
  [[0.52, 0.525, 0.039], [0.40, 0.555, 0.035], [0.315, 0.595, 0.029], [0.275, 0.635, 0.023]], // ring
  [[0.505, 0.485, 0.042], [0.37, 0.5, 0.038], [0.255, 0.53, 0.032], [0.185, 0.57, 0.026], [0.165, 0.59, 0.022]], // middle
];
const THUMB = [[0.72, 0.545, 0.056], [0.625, 0.59, 0.046], [0.53, 0.6, 0.036], [0.465, 0.585, 0.028], [0.44, 0.572, 0.024]];
const INDEX = [[0.5, 0.44, 0.043], [0.36, 0.44, 0.039], [0.22, 0.448, 0.033], [0.1, 0.46, 0.028], [0.035, 0.468, 0.024]];
const ARM = [[0.8, 0.47, 0.082], [0.95, 0.455, 0.084], [1.25, 0.43, 0.1], [1.6, 0.4, 0.118], [2.0, 0.37, 0.13]];
const TIP = [0.012, 0.468]; // where the index fingertip ends

// Flat tapered tube into a mask canvas (pad > 0 = slightly fatter, for cut lines).
function tube(ctx, pts, s, pad = 0) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0, r0] = pts[i];
    const [x1, y1, r1] = pts[i + 1];
    const n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * s));
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      ctx.beginPath();
      ctx.arc((x0 + (x1 - x0) * t) * s, (y0 + (y1 - y0) * t) * s, Math.max(0.5, (r0 + (r1 - r0) * t) * s + pad), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

const PALM = [
  [[0.8, 0.52, 0.06], [0.66, 0.545, 0.055], [0.54, 0.56, 0.036]],
  [[0.8, 0.475, 0.078], [0.67, 0.48, 0.078], [0.55, 0.49, 0.058]],
  [[0.8, 0.44, 0.06], [0.66, 0.44, 0.055], [0.52, 0.44, 0.044]],
];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// Build one pixel-art hand sprite: a low-res silhouette, shaded per cell
// (top edges lit, bottom edges in shadow), drawn as short phosphor dashes.
function buildHand(s, cell) {
  const ms = s / cell; // mask scale (cells per hand length)
  const MW = Math.ceil(2.0 * ms);
  const MH = Math.ceil(1.0 * ms);
  const m = document.createElement("canvas");
  m.width = MW;
  m.height = MH;
  const mc = m.getContext("2d");
  mc.fillStyle = "#fff";
  tube(mc, ARM, ms);
  PALM.forEach((pts) => tube(mc, pts, ms));
  // each finger cuts a 1-cell gap into what is behind it, then draws itself
  const part = (pts) => {
    mc.globalCompositeOperation = "destination-out";
    tube(mc, pts, ms, 1);
    mc.globalCompositeOperation = "source-over";
    tube(mc, pts, ms);
  };
  FINGERS.forEach(part);
  part(INDEX);
  part(THUMB);
  const d = mc.getImageData(0, 0, MW, MH).data;
  const on = (x, y) => x >= 0 && y >= 0 && x < MW && y < MH && d[(y * MW + x) * 4 + 3] > 110;

  const W = MW * cell;
  const H = MH * cell;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  const ghost = document.createElement("canvas");
  ghost.width = W;
  ghost.height = H;
  const g = ghost.getContext("2d");
  g.fillStyle = "rgba(90,130,255,0.45)";
  const dash = Math.max(1, Math.round(cell * 0.62));
  const gapX = cell >= 4 ? 1 : 0;
  for (let y = 0; y < MH; y++) {
    for (let x = 0; x < MW; x++) {
      if (!on(x, y)) continue;
      // forearm dissolves into the dark with an ordered dither
      const fade = Math.min(1, Math.max(0, (x / ms - 1.0) / 0.95));
      if (fade > 0 && fade * 16 > BAYER[(y & 3) * 4 + (x & 3)]) continue;
      const top = !on(x, y - 1) || !on(x, y - 2);
      const bottom = !on(x, y + 1);
      const edge = !on(x - 1, y) || !on(x + 1, y);
      let col = "#7fefa0";
      if (top) col = "#e6fff0";
      else if (bottom) col = "#2d8a4e";
      else if (edge) col = "#56c97c";
      else if (!on(x, y - 3)) col = "#a9ffc4";
      ctx.fillStyle = col;
      ctx.fillRect(x * cell, y * cell, cell - gapX, dash);
      g.fillRect(x * cell, y * cell, cell - gapX, dash);
    }
  }
  return { canvas: c, ghost, tipX: TIP[0] * s, tipY: TIP[1] * s, W, H };
}

export default function PixelHands({ getP, className = "", particles = true }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    let raf;
    let hand = null;
    let key = "";
    let shown = getP && getP(0) >= 1 ? 1 : 0; // smoothed progress
    let last = 0;
    let glitch = { until: 0, y: 0, h: 0, dx: 0 };
    const motes = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), v: 0.004 + Math.random() * 0.012, r: Math.random() * 1.6 + 0.4, ph: Math.random() * 6 }));

    const frame = (t) => {
      const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016);
      last = t;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (w < 2 || h < 2) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const W = Math.round(w * dpr);
      const H = Math.round(h * dpr);
      if (c.width !== W || c.height !== H) {
        c.width = W;
        c.height = H;
      }
      const s = Math.max(40, Math.min(W * 0.27, H * 0.95));
      const cell = Math.max(3, Math.round((W < 700 ? 3 : 4) * dpr));
      const k = `${Math.round(s)}:${cell}`;
      if (k !== key) {
        hand = buildHand(s, cell);
        key = k;
      }

      const target = Math.max(0, Math.min(1, getP ? getP(t) : 1));
      shown += (target - shown) * (1 - Math.exp(-dt * 5));
      if (target >= 1 && shown > 0.995) shown = 1;
      const e = shown * shown * (3 - 2 * shown); // smoothstep

      ctx.clearRect(0, 0, W, H);

      // drifting motes
      if (particles) {
        for (const m of motes) {
          m.y -= m.v * dt;
          if (m.y < -0.02) {
            m.y = 1.02;
            m.x = Math.random();
          }
          const a = 0.18 + 0.22 * Math.sin(t * 0.0015 + m.ph);
          ctx.fillStyle = `rgba(150,255,185,${a})`;
          ctx.fillRect(m.x * W + Math.sin(t * 0.0006 + m.ph) * 8 * dpr, m.y * H, m.r * dpr, m.r * dpr);
        }
      }

      const cx = W / 2;
      const cy = H / 2;
      const far = W / 2 + hand.W * 0.15; // start mostly off-screen
      const gap = (1 - e) * far + 2 * dpr * (1 - shown) + Math.sin(t * 0.0013) * 1.5 * dpr * (shown < 1 ? 1 : 0.4);
      const bob = Math.sin(t * 0.0009) * 0.01 * s;

      // energy between the fingertips, growing as they close in
      if (e > 0.35) {
        const a = Math.min(1, (e - 0.35) / 0.6);
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, s * (0.18 + 0.25 * a));
        glow.addColorStop(0, `rgba(210,255,225,${0.55 * a})`);
        glow.addColorStop(0.3, `rgba(120,255,170,${0.18 * a})`);
        glow.addColorStop(1, "rgba(120,255,170,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(cx - s, cy - s, s * 2, s * 2);
      }

      const drawHand = (flip, oy) => {
        const tipX = cx + (flip ? -1 : 1) * (gap / 2 + 1 * dpr);
        const x = Math.round(flip ? tipX - (hand.W - hand.tipX) : tipX - hand.tipX);
        const y = Math.round(cy - hand.tipY + oy);
        ctx.save();
        if (flip) {
          ctx.translate(x + hand.W, y);
          ctx.scale(-1, 1);
        } else ctx.translate(x, y);
        const jitter = Math.sin(t * 0.013 + (flip ? 1 : 0)) * 0.6 * dpr;
        ctx.globalAlpha = 0.8;
        ctx.drawImage(hand.ghost, Math.round(2.5 * dpr + jitter), 0);
        ctx.globalAlpha = 1;
        ctx.drawImage(hand.canvas, 0, 0);
        // glitch: shift one band sideways for a moment
        if (t < glitch.until) {
          ctx.drawImage(hand.canvas, 0, glitch.y, hand.W, glitch.h, glitch.dx, glitch.y, hand.W, glitch.h);
        }
        ctx.restore();
      };
      if (t > glitch.until && Math.random() < 0.012) {
        glitch = { until: t + 70 + Math.random() * 120, y: Math.random() * hand.H * 0.8, h: 3 + Math.random() * hand.H * 0.08, dx: (Math.random() - 0.5) * 30 * dpr };
      }
      drawHand(false, -bob - s * 0.012);
      drawHand(true, bob + s * 0.012);

      // the touch: a bright point, cross flare and a slow ring
      if (shown > 0.97) {
        const a = Math.min(1, (shown - 0.97) / 0.03);
        const pulse = 0.8 + 0.2 * Math.sin(t * 0.005);
        ctx.fillStyle = `rgba(240,255,245,${a * pulse})`;
        ctx.beginPath();
        ctx.arc(cx, cy, 3 * dpr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - s * 0.16 * pulse, cy - 0.6 * dpr, s * 0.32 * pulse, 1.2 * dpr);
        ctx.fillRect(cx - 0.6 * dpr, cy - s * 0.08 * pulse, 1.2 * dpr, s * 0.16 * pulse);
        const ring = ((t * 0.0004) % 1);
        ctx.strokeStyle = `rgba(160,255,190,${0.35 * (1 - ring) * a})`;
        ctx.lineWidth = 1.2 * dpr;
        ctx.beginPath();
        ctx.ellipse(cx, cy, s * 0.5 * ring, s * 0.18 * ring, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [getP, particles]);

  return <canvas ref={ref} aria-hidden className={`w-full h-full ${className}`} style={{ filter: "drop-shadow(0 0 7px rgba(110,255,150,0.55))" }} />;
}
