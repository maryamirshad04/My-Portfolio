"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS, ARTWORKS, COSMIC, INSTAGRAM, PROFILE } from "@/lib/content";
import Icon from "./icons";
import { SectionHead } from "./Site";
import { reveal } from "./About";

// ---------------------------------------------------------------- helpers
function lum(hex) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

function Block({ n, title, note, children }) {
  return (
    <motion.div {...reveal} className="mt-16 first:mt-0">
      <div className="flex items-baseline gap-4 mb-5 border-b border-[var(--line)] pb-3">
        <span className="f-pixel text-[10px] text-[var(--phosphor)]">{n}</span>
        <h3 className="f-display text-3xl md:text-4xl">{title}</h3>
        {note && <p className="ml-auto hidden md:block f-mono text-xs text-[var(--mute)] text-right max-w-sm">{note}</p>}
      </div>
      {children}
    </motion.div>
  );
}

// An artboard: fixed aspect, contents sized in container-query units so it
// scales like a real 1080px canvas at any width.
function Artboard({ ratio = "1/1", label, className = "", style, children }) {
  return (
    <figure className={className}>
      <div className="relative w-full overflow-hidden shadow-2xl" style={{ aspectRatio: ratio, containerType: "inline-size", ...style }}>
        {children}
      </div>
      {label && <figcaption className="f-mono text-[11px] text-[var(--mute)] mt-2">{label}</figcaption>}
    </figure>
  );
}

const grainBg = {
  backgroundImage:
    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.18'/></svg>\")",
};

// ---------------------------------------------------------------- 01 brand
const SWATCHES = [
  { name: "Night floor", hex: "#0a0d0b", role: "Backgrounds, 70% of every surface" },
  { name: "Phosphor", hex: "#9fffb0", role: "Primary accent, actions, focus" },
  { name: "Sodium", hex: "#ffcf8a", role: "Warmth, highlights, hover lights" },
  { name: "Blush", hex: "#d9a0b4", role: "Story moments, dialog frames" },
  { name: "Fluoro wall", hex: "#c3cdb7", role: "Light surfaces, paper" },
  { name: "Tomato", hex: "#ff6b5b", role: "Alerts, REC, sparingly" },
];

// ---------------------------------------------------------------- 02 social
// ---------------------------------------------------------------- 02 socials
// A 9:16 story player: auto-advances like Instagram, tap to skip.
function StoryPlayer({ stories, className = "", interval = 3200 }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setI((n) => (n + 1) % stories.length), interval);
    return () => clearTimeout(id);
  }, [i, paused, stories.length, interval]);
  return (
    <div
      className={`relative aspect-[9/16] rounded-[22px] border-[6px] border-[#060806] overflow-hidden shadow-[0_0_0_1px_var(--line),0_30px_60px_rgba(0,0,0,.55)] select-none ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={i}
          src={stories[i].src}
          alt={stories[i].line}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
      </AnimatePresence>
      <div className="absolute top-2 inset-x-2 flex gap-1 z-10">
        {stories.map((_, k) => (
          <span key={k} className="h-[3px] flex-1 rounded bg-white/30 overflow-hidden">
            <span
              className="block h-full bg-white"
              style={{
                width: k < i ? "100%" : k === i ? "100%" : "0%",
                transition: k === i && !paused ? `width ${interval}ms linear` : "none",
                transform: k === i ? "none" : undefined,
              }}
              key={`${k}-${i}`}
            />
          </span>
        ))}
      </div>
      <button className="absolute inset-y-0 left-0 w-1/3 z-10" aria-label="Previous frame" onClick={() => setI((n) => (n - 1 + stories.length) % stories.length)} />
      <button className="absolute inset-y-0 right-0 w-2/3 z-10" aria-label="Next frame" onClick={() => setI((n) => (n + 1) % stories.length)} />
    </div>
  );
}

function Socials() {
  const hype = PROJECTS.find((p) => p.id === "hypewall");
  return (
    <div>
      {/* Case study: real client campaign */}
      <div className="grid lg:grid-cols-[1fr_300px] gap-8 items-start">
        <div>
          <p className="eyebrow">client work · {COSMIC.client}</p>
          <h4 className="f-display text-4xl md:text-5xl mt-2 leading-[0.95]">
            “{COSMIC.title}”: a launch told in <em className="text-[var(--phosphor)]">seven frames.</em>
          </h4>
          <p className="mt-4 text-[var(--ink-2)] leading-relaxed max-w-2xl">{COSMIC.note}</p>
          <dl className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
            {[
              ["Role", "Graphic Designer"],
              ["Format", "IG stories · 9:16"],
              ["Tools", "Canva · Sketch"],
              ["Team", "Remote · Discord"],
            ].map(([k, v]) => (
              <div key={k} className="border border-[var(--line)] p-3">
                <dt className="f-mono text-[10px] text-[var(--mute)] uppercase tracking-wider">{k}</dt>
                <dd className="mt-1 text-[var(--ink)]">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="eyebrow mt-7 mb-3">the story arc</p>
          <ol className="grid grid-cols-7 gap-1.5">
            {COSMIC.stories.map((s, k) => (
              <li key={s.src} className="min-w-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.line} className="w-full aspect-[9/16] object-cover rounded-sm" loading="lazy" />
                <p className="f-pixel text-[7px] sm:text-[8px] text-[var(--phosphor)] mt-1.5">{String(k + 1).padStart(2, "0")}</p>
                <p className="f-mono text-[10px] text-[var(--ink-2)] leading-tight">{s.beat}</p>
              </li>
            ))}
          </ol>
          <p className="f-mono text-[11px] text-[var(--mute)] mt-4">
            Every frame is hand-drawn over a photo texture, with one shared type style and a lilac-to-ember palette that warms up as the deadline gets closer.
          </p>
        </div>
        <div className="mx-auto w-[260px] lg:w-full">
          <StoryPlayer stories={COSMIC.stories} />
          <p className="f-mono text-[11px] text-[var(--mute)] text-center mt-3">auto-plays · hover to pause · tap to skip</p>
        </div>
      </div>

      {/* Own brand posts + reach */}
      <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Artboard ratio="4/5" label="launch post · HypeWall (real UI)">
          <div className="absolute inset-0 bg-[#2a0f1d] text-[#fff1f6] p-[6cqw] flex flex-col" style={grainBg}>
            <p className="f-pixel" style={{ fontSize: "2.6cqw", color: "#ffb3d1" }}>NOW LIVE ♥</p>
            <div className="relative mt-[4cqw] rotate-[-3deg]" style={{ boxShadow: "2cqw 2cqw 0 #ffb3d1" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hype.pages[2].src} alt="HypeWall dark academia theme" className="w-full aspect-[4/3] object-cover object-top" loading="lazy" />
            </div>
            <p className="f-display mt-auto leading-[0.9]" style={{ fontSize: "13cqw" }}>HypeWall</p>
            <p style={{ fontSize: "3.6cqw" }}>Appreciate people with style, not templates.</p>
          </div>
        </Artboard>

        <Artboard ratio="4/5" label="product post · EnvGuard">
          <div className="absolute inset-0 bg-[#0b100b] text-[#e9ffe0] p-[7cqw] flex flex-col" style={grainBg}>
            <div className="flex items-center justify-between">
              <p className="f-pixel" style={{ fontSize: "2.6cqw", color: "#b8ff3c" }}>ENVGUARD</p>
              <Icon name="lock" size={28} className="text-[#b8ff3c]" />
            </div>
            <p className="f-display mt-auto leading-[0.88]" style={{ fontSize: "14cqw" }}>
              Stop pasting <span style={{ color: "#b8ff3c" }}>.env</span> into Slack.
            </p>
            <div className="mt-[4cqw] f-mono rounded" style={{ fontSize: "3cqw", background: "#141c14", padding: "2.4cqw 3cqw", border: "1px solid #b8ff3c40" }}>
              <span style={{ color: "#b8ff3c" }}>$</span> envguard pull --env prod
              <br />
              <span style={{ color: "#7c8f7a" }}>✓ 12 secrets decrypted locally</span>
            </div>
          </div>
        </Artboard>

        <Artboard ratio="4/5" label="Urdu-first post · Raazdan">
          <div className="absolute inset-0 bg-[#efe2c4] text-[#4a2214] p-[7cqw] flex flex-col" style={grainBg}>
            <div className="absolute inset-[3cqw] border-[0.6cqw] border-double border-[#8a4a2a66] pointer-events-none" />
            <p className="f-pixel" style={{ fontSize: "2.4cqw", color: "#8a4a2a" }}>NEW · MOBILE APP</p>
            <p className="mt-auto text-right leading-[1.2]" dir="rtl" lang="ur" style={{ fontSize: "17cqw", fontFamily: "'Noto Nastaliq Urdu','Jameel Noori Nastaleeq',serif" }}>
              رازداں
            </p>
            <p className="text-right" dir="rtl" lang="ur" style={{ fontSize: "5cqw", color: "#8a4a2a" }}>
              آپ کے رازوں کا امین
            </p>
            <p className="mt-[4cqw]" style={{ fontSize: "3.4cqw" }}>Your secrets, kept. Set it up once; the phone remembers.</p>
          </div>
        </Artboard>

        <Artboard ratio="4/5" label={`reach · ${INSTAGRAM.handle}`}>
          <a href={INSTAGRAM.url} target="_blank" rel="noreferrer" className="absolute inset-0 bg-[#c3cdb7] text-[#13201a] p-[7cqw] flex flex-col" style={grainBg}>
            <p className="f-pixel" style={{ fontSize: "2.4cqw" }}>MY OWN CHANNEL · {INSTAGRAM.handle.toUpperCase()}</p>
            <p className="f-display mt-[5cqw] leading-[0.8]" style={{ fontSize: "28cqw", color: "#2f8a4c" }}>
              {INSTAGRAM.stats[0].value}
            </p>
            <p style={{ fontSize: "4.4cqw" }}>views on one animated reel</p>
            <div className="mt-auto grid grid-cols-2 gap-[3cqw]">
              <div>
                <p className="f-display" style={{ fontSize: "10cqw", lineHeight: 1 }}>{INSTAGRAM.stats[1].value}</p>
                <p style={{ fontSize: "3cqw" }}>likes</p>
              </div>
              <div>
                <p className="f-display" style={{ fontSize: "10cqw", lineHeight: 1 }}>{INSTAGRAM.followers}</p>
                <p style={{ fontSize: "3cqw" }}>followers</p>
              </div>
            </div>
            <p className="f-mono mt-[3cqw]" style={{ fontSize: "2.8cqw" }}>
              + {INSTAGRAM.stats[2].value} on another · see it ↗
            </p>
          </a>
        </Artboard>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- 03 blog headers
function BlogHeaders() {
  const env = PROJECTS.find((p) => p.id === "envguard");
  const hype = PROJECTS.find((p) => p.id === "hypewall");
  const themes = hype.pages.filter((p) => /academia|cottage|cyberpunk|retro/i.test(p.label));
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Artboard ratio="1.91/1" label="blog header · engineering deep-dive">
        <div className="absolute inset-0 grid grid-cols-[1.1fr_1fr] bg-[#0b100b]" style={grainBg}>
          <div className="p-[5cqw] flex flex-col relative z-10">
            <p className="f-pixel" style={{ fontSize: "1.5cqw", color: "#b8ff3c" }}>ENGINEERING · 8 MIN READ</p>
            <p className="f-display mt-auto text-[#e9ffe0] leading-[0.95]" style={{ fontSize: "5.2cqw" }}>
              Zero-knowledge secret sharing, <em style={{ color: "#b8ff3c" }}>in the browser</em>
            </p>
            <p className="f-mono mt-[2cqw] text-[#7c8f7a]" style={{ fontSize: "1.5cqw" }}>
              {env.tags.slice(0, 4).join(" · ")}
            </p>
          </div>
          <div className="relative overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={env.pages[0].src} alt="" className="absolute top-[8cqw] left-[2cqw] w-[60cqw] max-w-none rounded-md rotate-[-6deg] opacity-90" style={{ boxShadow: "0 0 0 1px #b8ff3c55, 0 2cqw 6cqw #000" }} loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b100b] via-transparent to-transparent" />
          </div>
        </div>
      </Artboard>
      <Artboard ratio="1.91/1" label="blog header · design case study (real HypeWall themes)">
        <div className="absolute inset-0 bg-[#2a0f1d] grid grid-cols-[1fr_1.05fr]" style={grainBg}>
          <div className="grid grid-cols-2 grid-rows-2 gap-[1cqw] p-[3cqw]">
            {themes.map((t, k) => (
              <div key={t.label} className="relative overflow-hidden rounded-sm" style={{ transform: `rotate(${[-2, 1.5, 1, -1.5][k]}deg)` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.src} alt={t.label} className="w-full h-full object-cover object-top" loading="lazy" />
              </div>
            ))}
          </div>
          <div className="p-[4.5cqw] flex flex-col text-[#fff1f6]">
            <p className="f-pixel" style={{ fontSize: "1.5cqw", color: "#ffb3d1" }}>DESIGN · CASE STUDY</p>
            <p className="f-display mt-auto leading-[0.95]" style={{ fontSize: "5cqw" }}>
              Designing five themes for one <em style={{ color: "#ffb3d1" }}>{hype.title}</em>
            </p>
            <p className="mt-[1.6cqw]" style={{ fontSize: "1.7cqw" }}>Dark academia, cottage, cyberpunk, retro, classic.</p>
          </div>
        </div>
      </Artboard>
      <Artboard ratio="1.91/1" label="blog header · campaign recap" className="md:col-span-2 md:w-1/2 md:mx-auto">
        <div className="absolute inset-0 bg-[#160a24] grid grid-cols-[1fr_1.2fr]" style={grainBg}>
          <div className="relative overflow-hidden">
            {COSMIC.stories.slice(0, 3).map((s, k) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={s.src}
                src={s.src}
                alt=""
                className="absolute w-[17cqw] aspect-[9/16] object-cover rounded-md"
                style={{ left: `${4 + k * 11}cqw`, top: `${6 + (k % 2) * 4}cqw`, transform: `rotate(${[-8, 2, 9][k]}deg)`, boxShadow: "0 1.5cqw 4cqw #000a" }}
                loading="lazy"
              />
            ))}
          </div>
          <div className="p-[4.5cqw] flex flex-col text-[#f3e9ff]">
            <p className="f-pixel" style={{ fontSize: "1.5cqw", color: "#c9a6ff" }}>CAMPAIGN · BEHIND THE FRAMES</p>
            <p className="f-display mt-auto leading-[0.95]" style={{ fontSize: "4.8cqw" }}>
              How we sold a Mock MUN <em style={{ color: "#c9a6ff" }}>in seven stories</em>
            </p>
            <p className="mt-[1.6cqw]" style={{ fontSize: "1.7cqw" }}>
              Cosmic Us · Policy Craft 2026 · 7 hand-drawn frames
            </p>
          </div>
        </div>
      </Artboard>
    </div>
  );
}

// ---------------------------------------------------------------- 04 deck
const SERVICES = [
  ["brush", "UI / UX design", "Flows, wireframes and polished UI in Figma."],
  ["laptop", "Frontend engineering", "React, Next.js, Tailwind, Three.js: I build what I design."],
  ["sparkle", "Model training", "Data prep, training and evaluation, wired into real apps."],
  ["heart", "Illustration", "Hand-drawn characters, scenes and editorial art."],
  ["cctv", "Animation & motion", "Reels, UI motion and animated web pieces."],
  ["slides", "Brand & social", "Campaigns, story series, decks and brand systems."],
];

function Deck() {
  const SLIDES = ["Title", "The gap", "What I do", "Proof", "How I work", "Let's talk"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const el = document.getElementById("deck");
    const k = (e) => {
      if (!el?.matches(":hover")) return;
      if (e.key === "ArrowRight") setI((n) => Math.min(n + 1, SLIDES.length - 1));
      if (e.key === "ArrowLeft") setI((n) => Math.max(n - 1, 0));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [SLIDES.length]);
  const g = "#9fffb0";
  const env = PROJECTS.find((p) => p.id === "envguard");
  return (
    <div id="deck" className="grid lg:grid-cols-[1fr_220px] gap-4">
      <Artboard ratio="16/9">
        <div className="absolute inset-0 bg-[#070b08] text-[#e4ffe9]" style={grainBg}>
          <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "repeating-linear-gradient(0deg, #9fffb0 0 1px, transparent 1px 3px)" }} />
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="absolute inset-0 p-[5cqw]">
              {i === 0 && (
                <div className="h-full flex flex-col">
                  <p className="f-pixel" style={{ fontSize: "1.3cqw", color: g }}>SERVICES · 2026</p>
                  <p className="f-display mt-auto leading-[0.86]" style={{ fontSize: "8.6cqw" }}>
                    Design, code <em style={{ color: g }}>&amp; motion</em>
                    <br />
                    from one desk.
                  </p>
                  <p className="mt-[2cqw]" style={{ fontSize: "2cqw" }}>Maryam Irshad · designer, frontend engineer, illustrator</p>
                </div>
              )}
              {i === 1 && (
                <div className="h-full grid grid-cols-2 gap-[4cqw] items-center">
                  <p className="f-display leading-[0.95]" style={{ fontSize: "5.6cqw" }}>
                    Ideas get lost <em style={{ color: g }}>between hand-offs.</em>
                  </p>
                  <ul className="space-y-[1.8cqw]" style={{ fontSize: "2cqw" }}>
                    <li>— The mock-up looks great; the build doesn&apos;t match.</li>
                    <li>— The model works in a notebook, but nobody can use it.</li>
                    <li>— The launch needs posts, motion and a deck by Friday.</li>
                    <li style={{ color: g }}>→ One person who can carry it from sketch to ship.</li>
                  </ul>
                </div>
              )}
              {i === 2 && (
                <div className="h-full flex flex-col">
                  <p className="f-display" style={{ fontSize: "4.4cqw" }}>
                    What I <em style={{ color: g }}>do</em>
                  </p>
                  <div className="grid grid-cols-3 gap-[1.6cqw] mt-auto">
                    {SERVICES.map(([ic, t, b], n) => (
                      <div key={t} className="border p-[1.6cqw]" style={{ borderColor: `${g}40` }}>
                        <div className="flex items-center justify-between">
                          <Icon name={ic} size={26} className="text-[#9fffb0]" />
                          <span className="f-pixel" style={{ fontSize: "1cqw", color: g }}>0{n + 1}</span>
                        </div>
                        <p className="f-display mt-[1cqw]" style={{ fontSize: "2.5cqw" }}>{t}</p>
                        <p style={{ fontSize: "1.45cqw", opacity: 0.8 }}>{b}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {i === 3 && (
                <div className="h-full grid grid-cols-[1.1fr_1fr] gap-[3cqw]">
                  <div className="flex flex-col">
                    <p className="f-display" style={{ fontSize: "4.4cqw" }}>
                      Proof, <em style={{ color: g }}>not promises</em>
                    </p>
                    <div className="grid grid-cols-2 gap-[1.6cqw] mt-auto">
                      {[
                        [INSTAGRAM.stats[0].value, "views on one animated reel"],
                        ["14", "projects shipped or co-built"],
                        ["5", "ML models trained"],
                        ["2", "internships: product + design"],
                      ].map(([v, l]) => (
                        <div key={l} className="border-t pt-[1cqw]" style={{ borderColor: `${g}55` }}>
                          <p className="f-display" style={{ fontSize: "5cqw", color: g, lineHeight: 1 }}>{v}</p>
                          <p style={{ fontSize: "1.5cqw" }}>{l}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={env.pages[0].src} alt="EnvGuard" className="absolute right-0 top-[2cqw] w-[30cqw] aspect-[4/3] object-cover object-top rounded" loading="lazy" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={COSMIC.stories[0].src} alt="Cosmic Us story" className="absolute left-0 bottom-0 w-[12cqw] aspect-[9/16] object-cover rounded rotate-[-5deg]" style={{ boxShadow: "0 1cqw 3cqw #000" }} loading="lazy" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={ARTWORKS[2].sm} alt="Illustration" className="absolute right-[3cqw] bottom-0 w-[14cqw] aspect-square object-cover rounded rotate-[4deg]" style={{ boxShadow: "0 1cqw 3cqw #000" }} loading="lazy" />
                  </div>
                </div>
              )}
              {i === 4 && (
                <div className="h-full flex flex-col">
                  <p className="f-display" style={{ fontSize: "4.4cqw" }}>
                    How I <em style={{ color: g }}>work</em>
                  </p>
                  <div className="grid grid-cols-4 gap-[1.6cqw] mt-auto">
                    {[
                      ["Sketch", "Paper first: moods, characters, rough flows."],
                      ["System", "Tokens, type and components everyone can reuse."],
                      ["Ship", "Production code, models wired in, tested."],
                      ["Animate", "Motion and posts so people actually notice."],
                    ].map(([t, b], n) => (
                      <div key={t} className="relative">
                        <p className="f-pixel" style={{ fontSize: "1.2cqw", color: g }}>0{n + 1} ──▶</p>
                        <p className="f-display mt-[1cqw]" style={{ fontSize: "3.2cqw" }}>{t}</p>
                        <p style={{ fontSize: "1.6cqw", opacity: 0.85 }}>{b}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {i === 5 && (
                <div className="h-full grid place-items-center text-center">
                  <div>
                    <p className="f-display leading-[0.9]" style={{ fontSize: "7.4cqw" }}>
                      Let&apos;s make it <em style={{ color: g }}>feel like something.</em>
                    </p>
                    <p className="f-mono mt-[2.4cqw]" style={{ fontSize: "1.8cqw" }}>{PROFILE.email}</p>
                    <p className="f-pixel mt-[1.4cqw]" style={{ fontSize: "1.2cqw", color: g }}>
                      ▶ PRESS START
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          <p className="absolute bottom-[2.4cqw] right-[3cqw] f-mono" style={{ fontSize: "1.2cqw", opacity: 0.6 }}>
            {i + 1} / {SLIDES.length}
          </p>
        </div>
      </Artboard>
      <div className="flex lg:flex-col gap-2">
        <div className="flex gap-2">
          <button className="btn btn-ghost !px-3" onClick={() => setI((n) => Math.max(n - 1, 0))} aria-label="Previous slide">
            ◀
          </button>
          <button className="btn !px-3" onClick={() => setI((n) => Math.min(n + 1, SLIDES.length - 1))} aria-label="Next slide">
            ▶
          </button>
        </div>
        <ol className="hidden lg:block space-y-1 mt-2">
          {SLIDES.map((t, n) => (
            <li key={t}>
              <button onClick={() => setI(n)} className={`f-mono text-xs w-full text-left px-2 py-1.5 ${n === i ? "bg-[var(--panel-2)] text-[var(--ink)]" : "text-[var(--mute)] hover:text-[var(--ink)]"}`}>
                {String(n + 1).padStart(2, "0")} {t}
              </button>
            </li>
          ))}
        </ol>
        <p className="hidden lg:block f-mono text-[11px] text-[var(--mute)] mt-auto">hover the deck, then use ← →</p>
      </div>
    </div>
  );
}

export default function Design() {
  return (
    <section id="design" className="relative border-t border-[var(--line)] scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
        <SectionHead aisle="02" id="design" kicker="design · brand & marketing" title={<>The design aisle.</>}>
          A real campaign, social posts, blog headers and a pitch deck, plus the brand system that ties them together. The artboards are built
          from the same tokens as this site, so they scale, stay consistent and are ready for engineering.
        </SectionHead>

        <Block n="01" title="Social post series" note="Client campaign for Cosmic Us, plus launch posts for my own products.">
          <Socials />
        </Block>
        <Block n="02" title="Blog headers" note="1.91:1, works for blog, OG image and LinkedIn.">
          <BlogHeaders />
        </Block>
        <Block n="03" title="Pitch deck" note="Six slides: what I can do for your team.">
          <Deck />
        </Block>
      </div>
    </section>
  );
}
