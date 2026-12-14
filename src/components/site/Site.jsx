"use client";
import { useEffect, useState } from "react";
import { enterStore } from "@/lib/store";
import { CREDITS, PROFILE } from "@/lib/content";
import Icon from "./icons";
import About from "./About";
import Design from "./Design";
import Work from "./Work";
import Gallery from "./Gallery";
import Motion from "./Motion";
import Stack from "./Stack";
import Contact from "./Contact";

export const NAV = [
  ["about", "About"],
  ["design", "Design"],
  ["work", "Web & UI"],
  ["illustration", "Illustration"],
  ["motion", "Motion"],
  ["stack", "Stack"],
  ["contact", "Contact"],
];

export function SectionHead({ aisle, id, title, kicker, children }) {
  return (
    <header className="mb-10 md:mb-14 grid md:grid-cols-[1fr_minmax(0,420px)] gap-6 items-end">
      <div>
        <p className="eyebrow flex items-center gap-2">
          <span className="inline-block bg-[var(--phosphor)] text-black px-1.5 py-1">AISLE {aisle}</span>
          <span>{kicker}</span>
        </p>
        <h2 id={`${id}-title`} className="f-display text-5xl md:text-7xl leading-[0.92] mt-4">
          {title}
        </h2>
      </div>
      {children && <div className="text-[var(--ink-2)] leading-relaxed md:pb-2">{children}</div>}
    </header>
  );
}

function Nav() {
  const [active, setActive] = useState("");
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  return (
    <nav
      className={`fixed top-0 inset-x-0 z-30 transition-transform duration-300 ${shown ? "translate-y-0" : "-translate-y-full"}`}
      aria-label="Sections"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-3">
        <div className="term-frame rounded-md flex items-center gap-2 px-3 py-2 backdrop-blur">
          <a href="#about" className="f-pixel text-[10px] phosphor-text whitespace-nowrap mr-2">
            M·C
          </a>
          <div className="flex-1 flex gap-1 overflow-x-auto no-scrollbar">
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={`f-mono text-[12px] px-2.5 py-1.5 rounded whitespace-nowrap transition ${active === id ? "bg-[var(--phosphor)] text-black" : "text-[var(--ink-2)] hover:text-[var(--ink)]"}`}
              >
                {label}
              </a>
            ))}
          </div>
          <button onClick={enterStore} className="hidden sm:inline-flex items-center gap-1.5 f-mono text-[12px] text-[var(--phosphor)] px-2 whitespace-nowrap" title="Back into the store">
            <Icon name="cart" size={16} /> store
          </button>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[var(--line)] mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="f-display text-4xl">Thanks for shopping.</p>
          <p className="text-[var(--ink-2)] mt-2">Designed, illustrated and built by {PROFILE.name}.</p>
          <button onClick={enterStore} className="btn btn-ghost mt-5">
            <Icon name="cart" size={14} /> Back into the store
          </button>
        </div>
        {/* CC BY 4.0 requires attribution; kept as a tiny collapsed note. */}
        <details className="f-mono text-[11px] text-[var(--mute)] max-w-md">
          <summary className="cursor-pointer hover:text-[var(--ink-2)]">credits</summary>
          <p className="mt-2 leading-relaxed">
            3D models (CC BY 4.0, modified): {CREDITS.map(([m, a]) => `“${m}” by ${a}`).join(", ")}. Sketchfab.
          </p>
        </details>
      </div>
    </footer>
  );
}

export default function Site() {
  return (
    <div className="relative bg-[var(--bg)]">
      <Nav />
      <main>
        <About />
        <Design />
        <Work />
        <Gallery />
        <Motion />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
