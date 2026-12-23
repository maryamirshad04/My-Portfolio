"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { store, useStore, enterSite, openPanel } from "@/lib/store";
import { sfx, setAmbience } from "@/lib/sfx";
import Panels from "./Panels";

const DIALOG = [
  { at: 0.0, who: "you", text: "11:48 PM. The corner store is still open." },
  { at: 0.3, who: "you", text: "Let's find a snack. (Hover over the shelves to see what's in stock.)" },
  { at: 0.62, who: "you", text: "At the end of the aisle there's a mirror. It isn't reflecting me." },
];

function Tooltip() {
  const hovered = useStore((s) => s.hovered);
  const ref = useRef(null);
  useEffect(() => {
    const m = (e) => {
      if (!ref.current) return;
      const x = Math.min(e.clientX + 18, window.innerWidth - 280);
      ref.current.style.transform = `translate(${x}px, ${e.clientY + 18}px)`;
    };
    window.addEventListener("pointermove", m);
    return () => window.removeEventListener("pointermove", m);
  }, []);
  return (
    <div ref={ref} className="fixed top-0 left-0 z-50 pointer-events-none" style={{ transform: "translate(-999px,-999px)" }}>
      <AnimatePresence>
        {hovered && (
          <motion.div
            key={hovered.label}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="term-frame px-3 py-2 max-w-[260px]"
          >
            <p className="f-pixel text-[9px] phosphor-text">▸ {hovered.label}</p>
            {hovered.line && <p className="text-[13px] text-[var(--ink)] mt-1 leading-snug">{hovered.line}</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Typewriter({ text }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const id = setInterval(() => setN((v) => (v >= text.length ? (clearInterval(id), v) : v + 1)), 22);
    return () => clearInterval(id);
  }, [text]);
  return (
    <>
      {text.slice(0, n)}
      {n < text.length && <span className="blink">▌</span>}
    </>
  );
}

function WalkDialog() {
  const phase = useStore((s) => s.phase);
  const progress = useStore((s) => s.progress);
  if (phase !== "walk") return null;
  const line = [...DIALOG].reverse().find((d) => progress >= d.at);
  return (
    <div className="fixed left-1/2 -translate-x-1/2 bottom-6 z-30 w-[min(720px,calc(100vw-1.5rem))] pointer-events-none">
      <div className="vn-frame px-5 py-4">
        <p className="f-display text-xl sm:text-2xl text-[#e4ffe9] leading-snug min-h-[2.6em]">
          “<Typewriter text={line.text} />”
        </p>
        <div className="flex items-center justify-between mt-2">
          <p className="f-pixel text-[8px] sm:text-[9px] text-[var(--phosphor)]">SCROLL · HOLD ↑ / W · SWIPE UP TO PUSH THE CART</p>
          <div className="h-1.5 w-24 bg-black/40 overflow-hidden">
            <div className="h-full bg-[var(--phosphor)]" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ExploreHint() {
  const phase = useStore((s) => s.phase);
  const panel = useStore((s) => s.panel);
  const basket = useStore((s) => s.basket);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (basket.length > 0) setGone(true);
  }, [basket.length]);
  if (phase !== "explore" || panel || gone) return null;
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
      <div className="vn-frame px-5 py-3 text-center">
        <p className="f-display text-xl text-[#f6e9ef]">“Everything here is clickable. Start with the mirror.”</p>
        <p className="f-pixel text-[8px] text-[var(--blush)] mt-1">
          <span className="[@media(pointer:coarse)]:hidden">HOVER TO INSPECT · CLICK TO OPEN · DOOR = FULL PORTFOLIO</span>
          <span className="hidden [@media(pointer:coarse)]:inline">SWIPE ← → TO LOOK AROUND · TAP TO OPEN</span>
        </p>
      </div>
    </motion.div>
  );
}

function Toast() {
  const toast = useStore((s) => s.toast);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => store.set({ toast: null }), 3200);
    return () => clearTimeout(id);
  }, [toast]);
  return (
    <AnimatePresence>
      {toast && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed top-16 left-1/2 -translate-x-1/2 z-50 term-frame px-4 py-2.5">
          <p className="f-mono text-sm text-[var(--phosphor)]">{toast}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Ghosts() {
  const ghosts = useStore((s) => s.ghosts);
  if (!ghosts) return null;
  return (
    <div className="fixed inset-0 z-20 pointer-events-none overflow-hidden">
      {Array.from({ length: 7 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute f-pixel text-2xl"
          style={{ left: `${8 + i * 13}%`, top: "100%", color: ["#ffb3d1", "#9fffb0", "#ffcf8a", "#8fb4ff"][i % 4], textShadow: "0 0 12px currentColor" }}
          animate={{ y: [0, -window.innerHeight - 120], x: [0, 30, -30, 0] }}
          transition={{ duration: 6 + i * 0.7, delay: i * 0.4, ease: "linear" }}
        >
          ᗣ
        </motion.div>
      ))}
    </div>
  );
}

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

function useEasterEggs() {
  useEffect(() => {
    console.log(
      "%cWelcome, explorer.%c\nYou've officially inspected the grocery store.\nNow let's inspect the code → https://github.com/maryamirshad04\n\nKeys: [L] lights  ·  ↑↑↓↓←→←→BA  for a surprise",
      "font: 20px serif; color:#9fffb0; background:#0a0d0b; padding:6px 10px;",
      "color:#b9c4b5; font: 12px monospace;"
    );
    let seq = [];
    const k = (e) => {
      if (e.target.closest?.("input,textarea")) return;
      seq = [...seq, e.key].slice(-KONAMI.length);
      if (seq.join() === KONAMI.join()) {
        store.set({ ghosts: true, toast: "ᗣ ᗣ ᗣ  the night shift has arrived" });
        sfx.start();
        setTimeout(() => store.set({ ghosts: false }), 9000);
      }
      if ((e.key === "l" || e.key === "L") && store.get().phase !== "site") {
        store.set({ lightsOff: true });
        sfx.glitch();
        setTimeout(() => store.set({ lightsOff: false }), 1800);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
}

function HUD() {
  const phase = useStore((s) => s.phase);
  const sound = useStore((s) => s.sound);
  const night = useStore((s) => s.night);
  const basket = useStore((s) => s.basket);
  if (phase === "boot") return null;
  const toggleSound = () => {
    const v = !sound;
    store.set({ sound: v });
    setAmbience(v);
    if (v) sfx.blip();
  };
  return (
    <div className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-3 sm:px-5 py-3 pointer-events-none">
      <div className="pointer-events-auto flex items-center gap-3">
        <span className="f-pixel text-[10px] phosphor-text hidden sm:inline">MARYAM&apos;S CORNER</span>
        <span className="f-mono text-[11px] text-[var(--mute)] hidden md:inline">· aisle {phase === "walk" ? "04" : "end"}</span>
      </div>
      <div className="pointer-events-auto flex flex-wrap justify-end items-center gap-1.5 sm:gap-2 max-w-full">
        <button onClick={toggleSound} className="hud-btn" aria-label="Toggle sound" title="Sound">
          {sound ? "♪ ON" : "♪ OFF"}
        </button>
        <button onClick={() => (sfx.blip(), store.set({ night: !night }))} className="hud-btn" aria-label="Toggle day and night" title="Day / night">
          {night ? "☾" : "☀"}<span className="hidden sm:inline">{night ? " NIGHT" : " DAY"}</span>
        </button>
        <button
          className="hud-btn"
          title="Your cart: everything you've inspected"
          aria-label={`Open your cart, ${basket.length} items`}
          onClick={() => (sfx.blip(), store.get().phase === "explore" ? openPanel("basket", null, null) : store.set({ toast: "Reach the end of the aisle first, then check your cart." }))}
        >
          🛒 {basket.length}
        </button>
        {phase === "walk" && (
          <button className="hud-btn" onClick={() => store.set({ progress: 0.995 })}>
            SKIP<span className="hidden sm:inline"> WALK</span>
          </button>
        )}
        <button className="hud-btn !border-[var(--phosphor)] !text-[var(--phosphor)]" onClick={() => enterSite("#about")}>
          <span className="hidden sm:inline">PORTFOLIO</span><span className="sm:hidden">SITE</span> ↓
        </button>
      </div>
      <style jsx>{`
        :global(.hud-btn) {
          font-family: var(--font-pixel), monospace;
          font-size: 9px;
          letter-spacing: 0.06em;
          padding: 0.55rem 0.65rem;
          border: 1px solid var(--line);
          background: rgba(10, 13, 11, 0.72);
          color: var(--ink-2);
          backdrop-filter: blur(4px);
          cursor: pointer;
        }
        :global(.hud-btn:hover) {
          color: var(--phosphor);
          border-color: var(--phosphor);
        }
      `}</style>
    </div>
  );
}

export default function StoreUI() {
  useEasterEggs();
  const phase = useStore((s) => s.phase);
  return (
    <>
      {phase !== "site" && (
        <>
          <HUD />
          <WalkDialog />
          <ExploreHint />
          <Tooltip />
          <Panels />
        </>
      )}
      <Toast />
      <Ghosts />
    </>
  );
}
