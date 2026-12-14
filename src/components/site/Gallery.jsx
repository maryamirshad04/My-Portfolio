"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ARTWORKS, PROFILE } from "@/lib/content";
import { SectionHead } from "./Site";
import { reveal } from "./About";

export default function Gallery() {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((n) => (n + 1) % ARTWORKS.length);
      if (e.key === "ArrowLeft") setOpen((n) => (n - 1 + ARTWORKS.length) % ARTWORKS.length);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <section id="illustration" className="border-t border-[var(--line)] scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
        <SectionHead aisle="04" id="illustration" kicker="illustration · from the cork board" title={<>Illustration &amp; <em className="text-[var(--sodium)]">painting.</em></>}>
          Moody pieces about places, memory and music. This is where my sense of colour and composition comes from.{" "}
          <a href={PROFILE.links.artRoom} target="_blank" rel="noreferrer" className="text-[var(--phosphor)] link-u">
            Visit the full art room ↗
          </a>
        </SectionHead>

        <div className="columns-2 md:columns-3 gap-4 [column-fill:_balance]">
          {ARTWORKS.map((a, i) => (
            <motion.button key={a.id} {...reveal}
              transition={{ ...reveal.transition, delay: (i % 3) * 0.05 }}
              onClick={() => setOpen(i)}
              className="group relative mb-4 block w-full break-inside-avoid bg-[#f1ece0] p-2 pb-9 text-left shadow-xl hover:-translate-y-1 hover:rotate-[-0.6deg] transition-transform"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.src} alt={a.title} className="w-full h-auto block" loading="lazy" decoding="async" />
              <span className="absolute bottom-2 left-3 f-display text-lg text-[#2b2116]">{a.title}</span>
              <span className="absolute bottom-2.5 right-3 f-mono text-[10px] text-[#2b2116]/60">{a.tag}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/90 grid place-items-center p-4" onClick={() => setOpen(null)}>
            <motion.figure key={open} initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ARTWORKS[open].src} alt={ARTWORKS[open].title} className="max-h-[78vh] w-auto mx-auto" />
              <figcaption className="text-center mt-4">
                <p className="f-display text-3xl">{ARTWORKS[open].title}</p>
                <p className="text-[var(--ink-2)]">{ARTWORKS[open].note}</p>
                <p className="f-mono text-xs text-[var(--mute)] mt-2">← → to browse · esc to close</p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
