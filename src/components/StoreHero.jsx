"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { store, useStore, enterSite, enterStore } from "@/lib/store";
import BootScreen from "./boot/BootScreen";
import StoreUI from "./ui/StoreUI";

// The 3D chunk (three + r3f + scene) is split out and starts downloading
// immediately, while the boot screen keeps the visitor busy.
const Experience = dynamic(() => import("./three/Experience"), { ssr: false, loading: () => null });

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

export default function StoreHero() {
  const phase = useStore((s) => s.phase);
  const [fontsReady, setFontsReady] = useState(false);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    const ok = supportsWebGL();
    setWebgl(ok);
    // returning visitors / no WebGL / ?skip → straight to the portfolio
    const params = new URLSearchParams(window.location.search);
    (document.fonts?.ready || Promise.resolve()).then(() => setFontsReady(true));
    if (!ok || params.has("skip") || window.location.hash) {
      store.set({ phase: "site" });
      return;
    }
    window.scrollTo(0, 0);
    // ?explore → skip boot + walk, land in front of the wall (handy for sharing)
    if (params.has("explore")) store.set({ phase: "explore", progress: 1 });
  }, []);

  useEffect(() => {
    if (phase === "site") document.body.classList.remove("locked");
    else document.body.classList.add("locked");
  }, [phase]);

  return (
    <section id="store" className="relative h-[100svh] w-full overflow-hidden bg-black" aria-label="Interactive 3D grocery store">
      {webgl && fontsReady && <Experience />}
      <div className="crt-scan opacity-40" />
      <div className="crt-vignette" />
      {phase === "boot" && <BootScreen onSkip={() => enterSite("#about")} />}
      <StoreUI />
      {phase === "site" && (
        <div className="absolute inset-0 z-10 grid place-items-center bg-black/40">
          <div className="text-center px-6">
            <p className="eyebrow">maryam&apos;s corner · open late</p>
            <h1 className="f-display text-5xl sm:text-7xl mt-3 leading-[0.95]">
              Maryam Irshad
              <br />
              <em className="text-[var(--phosphor)]">designer, illustrator, developer</em>
            </h1>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {webgl && (
                <button className="btn" onClick={enterStore}>
                  ↻ Walk into the store
                </button>
              )}
              <a className="btn btn-ghost" href="#about">
                Scroll the portfolio ↓
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
