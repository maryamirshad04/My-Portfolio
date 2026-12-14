"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import PixelHands from "./PixelHands";
import { motion, AnimatePresence } from "framer-motion";
import { store, useStore } from "@/lib/store";
import { sfx, setAmbience } from "@/lib/sfx";

const QUOTES = [
  { code: "0x00T1ME", title: "chronos.sys", text: "Time is an illusion that helps things make sense.", pos: "left-[5%] top-[8%] sm:left-[8%] sm:top-[10%]", rot: -1.2 },
  { code: "0xMEM0RY", title: "self.dll", text: "What is a person if not memories?", pos: "right-[5%] top-[30%] sm:right-[9%] sm:top-[16%]", rot: 1 },
  { code: "0x1000000", title: "identity.exe", text: "And I am a million different people.", pos: "left-[8%] bottom-[10%] sm:left-[22%] sm:bottom-[11%]", rot: -0.6 },
];
const INTRO_MS = 3000; // hands take this long to meet (if the store has loaded)
const CHAR_MS = 22;

// Typewriter text with a blinking block cursor.
function Typed({ text, onDone }) {
  const [n, setN] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    // driven by the clock, not by tick count, so a busy main thread
    // (the store loading in the background) can't slow the typing down
    const t0 = performance.now();
    const id = setInterval(() => {
      const k = Math.min(text.length, Math.floor((performance.now() - t0) / CHAR_MS));
      setN(k);
      if (k >= text.length) {
        clearInterval(id);
        if (!done.current && onDone) {
          done.current = true;
          onDone();
        }
      }
    }, CHAR_MS);
    return () => clearInterval(id);
  }, [text, onDone]);
  return (
    <span>
      {text.slice(0, n)}
      <span className="blink">█</span>
    </span>
  );
}

// A small retro system-error dialog, phosphor green.
function ErrorBox({ q, active, onDone }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleY: 0.05, filter: "brightness(3)" }}
      animate={{ opacity: active ? 1 : 0.38, scaleY: 1, filter: "brightness(1)" }}
      transition={{ duration: 0.28, ease: "easeOut", opacity: { duration: 0.8 } }}
      className={`absolute ${q.pos} w-[78vw] max-w-[330px] border border-[var(--phosphor)] bg-[rgba(4,14,8,0.88)] shadow-[0_0_24px_rgba(110,255,150,0.18),4px_4px_0_rgba(110,255,150,0.25)]`}
      style={{ rotate: q.rot }}
    >
      <div className="flex items-center justify-between bg-[var(--phosphor)] text-black px-2 py-1 f-pixel text-[8px] tracking-wider">
        <span>⚠ {q.title}</span>
        <span>✕</span>
      </div>
      <div className="flex gap-3 p-3">
        <span className="f-pixel phosphor-text text-lg leading-none mt-0.5">!</span>
        <div className="min-w-0">
          <p className="f-pixel text-[7px] text-[var(--mute)] mb-1.5">FATAL EXCEPTION {q.code}</p>
          <p className="f-pixel phosphor-text text-[9px] sm:text-[10px] leading-[1.9]">
            <Typed text={q.text} onDone={onDone} />
          </p>
        </div>
      </div>
      <div className="flex justify-end gap-2 px-3 pb-3 f-pixel text-[7px]">
        <span className="border border-[var(--phosphor)] px-2 py-1 phosphor-text">IGNORE</span>
        <span className="border border-[var(--phosphor-dim,rgba(110,255,150,.4))] px-2 py-1 text-[var(--mute)]">REMEMBER</span>
      </div>
    </motion.div>
  );
}

export default function BootScreen({ onSkip }) {
  const loadProgress = useStore((s) => s.loadProgress);
  const sceneReady = useStore((s) => s.sceneReady);
  const [stage, setStage] = useState("intro"); // intro -> title
  const [leaving, setLeaving] = useState(false);
  const [quote, setQuote] = useState(0);
  const t0 = useRef(0);
  const live = useRef({ loadProgress: 0, sceneReady: false });
  live.current = { loadProgress, sceneReady };

  // hands meet when BOTH the intro time has passed and the store has loaded;
  // until the store is ready they hover just short of touching.
  const getIntroP = useCallback((t) => {
    if (!t0.current) t0.current = t;
    const timeP = (t - t0.current) / INTRO_MS;
    const { loadProgress: lp, sceneReady: ready } = live.current;
    const loadP = ready ? 1 : Math.min(0.93, 0.2 + lp * 0.75);
    return Math.min(timeP, loadP);
  }, []);
  const touched = useCallback(() => 1, []);

  // move to the title shortly after the fingertips touch
  useEffect(() => {
    if (stage !== "intro") return;
    let raf;
    const tick = (t) => {
      if (getIntroP(t) >= 1 && quoteRef.current >= QUOTES.length) {
        setTimeout(() => setStage("title"), 450);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [stage, getIntroP]);
  const quoteRef = useRef(0);
  quoteRef.current = quote;
  const nextQuote = useCallback(() => setTimeout(() => setQuote((q) => q + 1), 160), []);

  const start = (withSound) => {
    if (leaving) return;
    store.set({ sound: withSound });
    if (withSound) {
      setAmbience(true);
      sfx.start();
    }
    setLeaving(true);
    setTimeout(() => store.set({ phase: "walk" }), 700);
  };

  // keyboard: Enter / Space = start
  useEffect(() => {
    const k = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (stage === "intro") setStage("title");
        else if (sceneReady) start(false);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  const pct = Math.round(loadProgress * 100);

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          key="boot"
          className="fixed inset-0 z-50 bg-black overflow-hidden select-none"
          exit={{ opacity: 0, scaleY: 0.004, filter: "brightness(3)" }}
          transition={{ duration: 0.6, ease: [0.7, 0, 0.84, 0] }}
          onClick={() => stage === "intro" && setStage("title")}
        >
          {stage === "intro" ? (
            <motion.div key="intro" className="absolute inset-0" exit={{ opacity: 0 }}>
              {QUOTES.map((q, i) =>
                quote >= i ? <ErrorBox key={i} q={q} active={quote === i || i === QUOTES.length - 1} onDone={quote === i ? nextQuote : undefined} /> : null
              )}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[38vh] sm:h-[46vh]">
                <PixelHands getP={getIntroP} />
              </div>
              <div className="absolute bottom-6 inset-x-0 flex justify-between px-6 f-pixel text-[9px] text-[var(--mute)]">
                <span>{sceneReady ? "READY" : `LOADING ${pct}%`}</span>
                <span>CLICK TO SKIP</span>
              </div>
            </motion.div>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.9 }}
                className="relative text-center"
              >
                <div className="relative inline-block phosphor-lines px-2">
                  <h1 className="f-display phosphor-text text-6xl sm:text-8xl leading-[0.9] tracking-tight">
                    A Day in
                    <br />
                    <em>My World</em>
                  </h1>
                </div>
                <p className="f-pixel phosphor-text mt-6 text-[10px] sm:text-xs tracking-[0.5em]">MARYAM&apos;S CORNER</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="w-full max-w-4xl h-32 sm:h-44 mt-4"
              >
                <PixelHands getP={touched} particles={false} />
              </motion.div>

              <div className="mt-4 flex flex-col items-center gap-4">
                {sceneReady ? (
                  <>
                    <p className="f-pixel phosphor-text text-xs blink">PRESS START</p>
                    <div className="flex flex-wrap justify-center gap-3">
                      <button className="btn" onClick={() => start(true)} autoFocus>
                        ▶ Start with sound
                      </button>
                      <button className="btn btn-ghost" onClick={() => start(false)}>
                        Start muted
                      </button>
                    </div>
                  </>
                ) : (
                  <p className="f-pixel phosphor-text text-[10px]">LOADING STORE {pct}%</p>
                )}
                <button onClick={onSkip} className="f-mono text-xs text-[var(--mute)] hover:text-[var(--phosphor)] link-u mt-1">
                  skip the store → classic portfolio
                </button>
              </div>
            </div>
          )}
          <div className="crt-scan" />
          <div className="crt-vignette" />
          <div className="crt-noise" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
