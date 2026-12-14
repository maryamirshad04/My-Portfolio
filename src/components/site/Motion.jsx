"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { CLIPS, WEB_TOYS } from "@/lib/content";
import BrowserFrame from "../ui/BrowserFrame";
import { SectionHead } from "./Site";
import { reveal } from "./About";

function Clip({ c, i, onOpen }) {
  const v = useRef(null);
  return (
    <motion.button
      {...reveal}
      transition={{ ...reveal.transition, delay: (i % 5) * 0.04 }}
      onMouseEnter={() => v.current?.play().catch(() => {})}
      onMouseLeave={() => v.current?.pause()}
      onClick={() => onOpen(i)}
      className="group relative aspect-square overflow-hidden bg-black border border-[var(--line)] text-left"
    >
      <video ref={v} src={c.src} poster={c.thumb} muted loop playsInline preload="none" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      <div className="absolute bottom-0 inset-x-0 p-3">
        <p className="f-display text-xl leading-tight">{c.title}</p>
        <p className="text-[11px] text-[var(--ink-2)] line-clamp-1">{c.note}</p>
      </div>
      <span className="absolute top-2 left-2 f-pixel text-[8px] text-white/80 flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> CAM {String(i + 1).padStart(2, "0")}
      </span>
    </motion.button>
  );
}

export default function Motion() {
  const [open, setOpen] = useState(null);
  const [toy, setToy] = useState(0);
  return (
    <section id="motion" className="border-t border-[var(--line)] scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
        <SectionHead aisle="05" id="motion" kicker="motion · from the cctv feed" title={<>Things that <em className="text-[var(--blush)]">move.</em></>}>
          Animated illustrations and motion experiments, plus small interactive web pieces. Hover a tile to play it.
        </SectionHead>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {CLIPS.map((c, i) => (
            <Clip key={c.id} c={c} i={i} onOpen={setOpen} />
          ))}
        </div>

        <motion.div {...reveal} className="mt-20 grid lg:grid-cols-[280px_1fr] gap-6">
          <div>
            <h3 className="f-display text-4xl">Interactive web pieces</h3>
            <p className="text-[var(--ink-2)] mt-2 text-sm leading-relaxed">Small animated sites I made as gifts and experiments. They&apos;re live, so play with them.</p>
            <div className="mt-4 space-y-1.5">
              {WEB_TOYS.map((t, i) => (
                <button key={t.url} onClick={() => setToy(i)} className={`w-full text-left px-3 py-2.5 border transition ${toy === i ? "border-[var(--phosphor)] bg-[rgba(159,255,176,0.05)]" : "border-[var(--line)] hover:border-[var(--ink-2)]"}`}>
                  <p className="text-sm">{t.title}</p>
                  <p className="text-[11px] text-[var(--mute)]">{t.note}</p>
                </button>
              ))}
            </div>
          </div>
          <BrowserFrame key={toy} project={{ id: "toy", title: WEB_TOYS[toy].title, live: WEB_TOYS[toy].url, pages: [], repo: WEB_TOYS[toy].url, mobile: WEB_TOYS[toy].mobile }} height={520} />
        </motion.div>
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 grid place-items-center p-4" onClick={() => setOpen(null)}>
          <div className="relative w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <video key={CLIPS[open].src} src={CLIPS[open].src} poster={CLIPS[open].thumb} autoPlay controls playsInline className="w-full max-h-[75vh] bg-black" />
            <div className="flex items-center justify-between mt-3">
              <div>
                <p className="f-display text-2xl">{CLIPS[open].title}</p>
                <p className="text-sm text-[var(--ink-2)]">{CLIPS[open].note}</p>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-ghost !px-3" onClick={() => setOpen((open - 1 + CLIPS.length) % CLIPS.length)}>
                  ◀
                </button>
                <button className="btn btn-ghost !px-3" onClick={() => setOpen((open + 1) % CLIPS.length)}>
                  ▶
                </button>
                <button className="btn !px-3" onClick={() => setOpen(null)}>
                  ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
