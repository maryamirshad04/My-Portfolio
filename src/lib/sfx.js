"use client";
// All sound is synthesized with WebAudio: zero audio files to download.
import { store } from "./store";

let ctx = null;
let master = null;
let ambience = null;

function ac() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function on() {
  return store.get().sound;
}

function tone({ freq = 440, type = "square", dur = 0.08, vol = 0.12, slide = 0, delay = 0 }) {
  const c = ac();
  if (!c) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.02);
}

export const sfx = {
  blip() {
    if (on()) tone({ freq: 880, dur: 0.05, vol: 0.06 });
  },
  hover() {
    if (on()) tone({ freq: 1320, dur: 0.03, vol: 0.03, type: "triangle" });
  },
  select() {
    if (!on()) return;
    tone({ freq: 660, dur: 0.07, vol: 0.08 });
    tone({ freq: 990, dur: 0.09, vol: 0.08, delay: 0.07 });
  },
  start() {
    if (!on()) return;
    [523, 659, 784, 1046].forEach((f, i) => tone({ freq: f, dur: 0.12, vol: 0.08, delay: i * 0.09 }));
  },
  back() {
    if (on()) tone({ freq: 500, dur: 0.1, vol: 0.06, slide: -250 });
  },
  chime() {
    // shop-door chime
    if (!on()) return;
    tone({ freq: 1568, type: "sine", dur: 0.9, vol: 0.12 });
    tone({ freq: 1175, type: "sine", dur: 1.1, vol: 0.1, delay: 0.18 });
  },
  squeak() {
    if (on()) tone({ freq: 1900 + Math.random() * 400, type: "sawtooth", dur: 0.05, vol: 0.012, slide: -300 });
  },
  glitch() {
    if (!on()) return;
    const c = ac();
    if (!c) return;
    const len = 0.25;
    const buf = c.createBuffer(1, c.sampleRate * len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = c.createBufferSource();
    const g = c.createGain();
    g.gain.value = 0.08;
    s.buffer = buf;
    s.connect(g).connect(master);
    s.start();
  },
};

// Fluorescent buzz + fridge hum. Started/stopped with the sound toggle.
export function setAmbience(enabled) {
  const c = ac();
  if (!c) return;
  if (enabled && !ambience) {
    const g = c.createGain();
    g.gain.value = 0;
    g.gain.linearRampToValueAtTime(0.05, c.currentTime + 1.5);
    const hum = c.createOscillator();
    hum.type = "sine";
    hum.frequency.value = 55;
    const hum2 = c.createOscillator();
    hum2.type = "triangle";
    hum2.frequency.value = 110.5;
    const h2g = c.createGain();
    h2g.gain.value = 0.25;
    // soft noise bed (distant traffic)
    const len = 2;
    const buf = c.createBuffer(1, c.sampleRate * len, c.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      d[i] = last * 3;
    }
    const noise = c.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const ng = c.createGain();
    ng.gain.value = 0.6;
    hum.connect(g);
    hum2.connect(h2g).connect(g);
    noise.connect(ng).connect(g);
    g.connect(master);
    hum.start();
    hum2.start();
    noise.start();
    ambience = { g, nodes: [hum, hum2, noise] };
  } else if (!enabled && ambience) {
    const a = ambience;
    ambience = null;
    a.g.gain.linearRampToValueAtTime(0, c.currentTime + 0.4);
    setTimeout(() => a.nodes.forEach((n) => n.stop()), 500);
  }
}
