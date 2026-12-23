"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS } from "@/lib/content";
import BrowserFrame from "../ui/BrowserFrame";
import Poster from "../ui/Poster";
import { SectionHead } from "./Site";
import { reveal } from "./About";

const FILTERS = [
  ["all", "All"],
  ["ui", "Web & UI"],
  ["design", "Brand-led"],
  ["game", "Games"],
  ["ml", "Model training"],
  ["software", "Software"],
];

function Featured({ p, flip }) {
  return (
    <motion.article {...reveal} className={`grid grid-cols-[minmax(0,1fr)] gap-6 lg:gap-10 items-start ${flip ? "lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]"}`}>
      <div className={`${flip ? "lg:order-2" : ""}`}>
        <div className="flex gap-4 items-start">
          <Poster project={p} className="w-24 sm:w-28 shrink-0 shadow-xl rotate-[-2deg]" width={300} />
          <div>
            <p className="eyebrow">{p.kicker}</p>
            <h3 className="f-display text-5xl leading-none mt-2">{p.title}</h3>
            {p.live && <p className="f-pixel text-[9px] text-[var(--phosphor)] mt-3">● LIVE: SCROLL AND CLICK IT →</p>}
          </div>
        </div>
        <p className="mt-5 text-[var(--ink-2)] leading-relaxed">{p.summary}</p>
        <p className="mt-3 f-mono text-xs text-[var(--sodium)]">role: {p.role}</p>
        <ul className="mt-4 space-y-1.5">
          {p.highlights.map((h) => (
            <li key={h} className="text-sm text-[var(--ink-2)]">
              <span className="text-[var(--phosphor)]">▸</span> {h}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {p.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-5">
          {p.live && (
            <a className="btn" href={p.live} target="_blank" rel="noreferrer">
              Visit ↗
            </a>
          )}
          {p.repo && (
            <a className="btn btn-ghost" href={p.repo} target="_blank" rel="noreferrer">
              Source ↗
            </a>
          )}
        </div>
      </div>
      <BrowserFrame project={p} height={560} className={flip ? "lg:order-1" : ""} />
    </motion.article>
  );
}

export default function Work() {
  const [f, setF] = useState("all");
  const list = PROJECTS.filter((p) => !p.hideInWork && (f === "all" || p.category.includes(f)));
  const featured = list.filter((p) => p.live || p.pages.length);
  const rest = list.filter((p) => !(p.live || p.pages.length));
  return (
    <section id="work" className="border-t border-[var(--line)] scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
        <SectionHead aisle="03" id="work" kicker="web & ui · the real thing" title={<>Websites you can <em className="text-[var(--phosphor)]">actually scroll.</em></>}>
          No slideshows of screenshots. Live projects run right here: scroll them, click around. Mobile-first apps open in a phone, and
          anything that isn&apos;t deployed has full-length screens that scroll like the real site.
        </SectionHead>

        <div className="flex flex-wrap gap-2 mb-12">
          {FILTERS.map(([k, l]) => (
            <button key={k} onClick={() => setF(k)} className={`chip !text-[12px] !px-3 !py-1.5 ${f === k ? "!bg-[var(--phosphor)] !text-black !border-[var(--phosphor)]" : "hover:!text-[var(--ink)]"}`}>
              {l}
            </button>
          ))}
        </div>

        <div className="space-y-24">
          {featured.map((p, i) => (
            <Featured key={p.id} p={p} flip={i % 2 === 1} />
          ))}
        </div>

        {rest.length > 0 && (
          <div className="mt-24">
            <h3 className="eyebrow mb-5">more on the shelf</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {rest.map((p) => (
                <motion.a key={p.id} {...reveal} href={p.live || p.repo} target="_blank" rel="noreferrer" className="term-frame rounded-md p-5 group hover:border-[var(--phosphor)] transition block">
                  <p className="f-mono text-[11px] text-[var(--mute)] flex justify-between gap-2">
                    <span>{p.kicker}</span>
                    {p.repo && !p.repo.includes("/maryamirshad04/") && <span className="f-pixel text-[7px] text-[var(--sodium)]">COLLAB</span>}
                  </p>
                  <p className="f-display text-3xl mt-1 group-hover:text-[var(--phosphor)] transition">{p.title}</p>
                  <p className="text-sm text-[var(--ink-2)] mt-2 leading-relaxed">{p.summary}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {p.tags.slice(0, 4).map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
