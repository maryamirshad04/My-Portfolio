"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore, closePanel, openPanel, enterSite, store } from "@/lib/store";
import { sfx } from "@/lib/sfx";
import { PROFILE, PROJECTS, ARTWORKS, CLIPS, EDUCATION, EXPERIENCE, BEST_WORK, MODEL_WORK, COSMIC, INSTAGRAM } from "@/lib/content";
import BrowserFrame from "./BrowserFrame";
import Poster from "./Poster";
import { openEmail } from "@/lib/mail";

function Shell({ title, eyebrow, children, wide = false, vn = false }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && (sfx.back(), closePanel());
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <motion.aside
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
      className={`fixed z-40 pointer-events-auto
        left-2 right-2 bottom-2 max-h-[62vh]
        md:left-auto md:bottom-auto md:top-16 md:right-5 md:max-h-[calc(100vh-6rem)]
        ${wide ? "md:w-[min(1100px,calc(100vw-2.5rem))]" : "md:w-[440px]"}
        ${vn ? "vn-frame" : "term-frame rounded-md"} flex flex-col`}
      role="dialog"
      aria-label={title}
    >
      <header className="flex items-start justify-between gap-4 px-5 pt-4 pb-3 border-b border-[var(--line)]">
        <div>
          {eyebrow && <p className="eyebrow mb-1.5">{eyebrow}</p>}
          <h2 className="f-display text-3xl leading-none">{title}</h2>
        </div>
        <button
          onClick={() => {
            sfx.back();
            closePanel();
          }}
          className="f-pixel text-[10px] text-[var(--ink-2)] hover:text-[var(--phosphor)] border border-[var(--line)] px-2 py-1.5"
          aria-label="Close"
        >
          ESC ✕
        </button>
      </header>
      <div className="overflow-y-auto nice-scroll px-5 py-4">{children}</div>
    </motion.aside>
  );
}

// ---- Mirror: the professional introduction -------------------------------
function MirrorPanel() {
  return (
    <Shell title={PROFILE.name} eyebrow="reflection · identity card" vn>
      <div className="flex gap-4 items-start">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PROFILE.photo} alt={PROFILE.name} className="w-24 h-32 object-cover object-top border-2 border-[var(--phosphor)]" />
        <div>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {PROFILE.roles.map((r) => (
              <span key={r} className="chip">
                {r}
              </span>
            ))}
          </div>
          <h3 className="f-display text-2xl phosphor-text leading-tight">{PROFILE.greeting}</h3>
        </div>
      </div>
      {PROFILE.bio.map((p, i) => (
        <p key={i} className={`mt-4 leading-relaxed text-[15px] ${i === 0 ? "text-[var(--ink)]" : "text-[var(--ink-2)]"}`}>
          {p}
        </p>
      ))}
      <div className="mt-5 flex flex-wrap gap-2">
        <a className="btn" href={PROFILE.resume} download="Maryam-Irshad-Resume.pdf">
          Download resume ↓
        </a>
        <button className="btn btn-ghost" onClick={() => openEmail("Hello from the mirror")}>
          Email
        </button>
        <a className="btn btn-ghost" href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="btn btn-ghost" href={PROFILE.links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </Shell>
  );
}

// ---- Sign + mug: about -----------------------------------------------------
function AboutPanel({ variant }) {
  const mug = variant === "mug";
  return (
    <Shell title={mug ? "About me" : "Maryam's Corner"} eyebrow={mug ? "coffee mug · caffeine & curiosity" : "the shop · est. 2023"}>
      {mug ? (
        <p className="text-[var(--ink-2)] leading-relaxed">
          Coffee, a sketchbook and a slightly-too-ambitious idea is how most of my projects start. I like work where taste matters:
          picking the right type, the right shade of green, the right amount of weird.
        </p>
      ) : (
        <p className="text-[var(--ink-2)] leading-relaxed">
          This store is my portfolio: a small, slightly eerie place where everyday ideas get collected and turned into brands,
          illustrations, motion and software. Every object here opens a different shelf of my work.
        </p>
      )}
      <h3 className="eyebrow mt-6 mb-2">education</h3>
      <ul className="space-y-2">
        {EDUCATION.map((e) => (
          <li key={e.what} className="border-l-2 border-[var(--phosphor-dim)] pl-3">
            <p className="f-mono text-[11px] text-[var(--mute)]">{e.when}</p>
            <p>{e.what}</p>
            <p className="text-sm text-[var(--ink-2)]">{e.where}</p>
          </li>
        ))}
      </ul>
      <h3 className="eyebrow mt-6 mb-2">experience</h3>
      <ul className="space-y-3">
        {EXPERIENCE.map((e) => (
          <li key={e.org} className="border-l-2 border-[var(--blush)] pl-3">
            <p className="f-mono text-[11px] text-[var(--mute)]">{e.when}</p>
            <p>
              {e.role} · <span className="text-[var(--sodium)]">{e.org}</span>
            </p>
          </li>
        ))}
      </ul>
      <button className="btn mt-6" onClick={() => enterSite("#about")}>
        Full story →
      </button>
    </Shell>
  );
}

// ---- CCTV: animation feed --------------------------------------------------
function CCTVPanel() {
  const [i, setI] = useState(0);
  const [booting, setBooting] = useState(true);
  const [now, setNow] = useState("");
  const vid = useRef(null);
  useEffect(() => {
    sfx.glitch();
    const id = setTimeout(() => setBooting(false), 900);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setNow(`${d.toISOString().slice(0, 10)}  ${d.toTimeString().slice(0, 8)}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const change = (n) => {
    sfx.glitch();
    setBooting(true);
    setI((n + CLIPS.length) % CLIPS.length);
    setTimeout(() => setBooting(false), 450);
  };
  const c = CLIPS[i];
  return (
    <Shell title="CAM 02 · Motion" eyebrow="cctv · animation & motion feed" wide>
      <div className="grid md:grid-cols-[1fr_260px] gap-4">
        <div className="relative bg-black aspect-square md:aspect-auto md:h-[min(62vh,560px)] overflow-hidden border border-[var(--line)]">
          <video
            ref={vid}
            key={c.src}
            src={c.src}
            poster={c.thumb}
            autoPlay
            muted
            playsInline
            loop
            preload="metadata"
            className="absolute inset-0 w-full h-full object-contain"
            style={{ filter: "contrast(1.05) saturate(0.9)" }}
          />
          <div className="crt-scan" />
          <div className="crt-vignette" />
          {booting && <div className="absolute inset-0 bg-black crt-noise !opacity-60 !inset-0" />}
          <div className="absolute top-3 left-3 f-pixel text-[10px] text-white/90 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 blink" /> REC
          </div>
          <div className="absolute top-3 right-3 f-pixel text-[10px] text-white/80">CAM 0{(i % 8) + 1}</div>
          <div className="absolute bottom-3 left-3 f-pixel text-[9px] text-white/80">{now}</div>
          <div className="absolute bottom-3 right-3 f-pixel text-[9px] text-white/80">
            {i + 1}/{CLIPS.length}
          </div>
        </div>
        <div>
          <p className="eyebrow">now playing</p>
          <h3 className="f-display text-2xl mt-1">{c.title}</h3>
          <p className="text-sm text-[var(--ink-2)] mt-1">{c.note}</p>
          <div className="flex gap-2 mt-3">
            <button className="btn btn-ghost !px-3" onClick={() => change(i - 1)}>
              ◀ prev
            </button>
            <button className="btn btn-ghost !px-3" onClick={() => change(i + 1)}>
              next ▶
            </button>
          </div>
          <div className="grid grid-cols-4 gap-1.5 mt-4">
            {CLIPS.map((x, j) => (
              <button key={x.id} onClick={() => change(j)} className={`relative aspect-square overflow-hidden border ${j === i ? "border-[var(--phosphor)]" : "border-transparent opacity-60 hover:opacity-100"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.thumb} alt={x.title} className="w-full h-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
          <button className="btn mt-4" onClick={() => enterSite("#motion")}>
            All motion work →
          </button>
        </div>
      </div>
    </Shell>
  );
}

// ---- Polaroids: illustration gallery --------------------------------------
function GalleryPanel({ data }) {
  const [i, setI] = useState(data?.index || 0);
  const a = ARTWORKS[i];
  useEffect(() => {
    const k = (e) => {
      if (e.key === "ArrowRight") setI((n) => (n + 1) % ARTWORKS.length);
      if (e.key === "ArrowLeft") setI((n) => (n - 1 + ARTWORKS.length) % ARTWORKS.length);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <Shell title={a.title} eyebrow={`cork board · ${a.tag}`} wide>
      <div className="grid md:grid-cols-[1fr_240px] gap-5">
        <div className="relative bg-[#f1ece0] p-3 pb-10 shadow-2xl rotate-[-0.6deg] mx-auto max-w-full">
          <AnimatePresence mode="wait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img
              key={a.src}
              src={a.src}
              alt={a.title}
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              className="max-h-[60vh] w-auto mx-auto block"
            />
          </AnimatePresence>
          <p className="absolute bottom-2 left-0 right-0 text-center f-display text-xl text-[#3a2c10]">{a.title}</p>
        </div>
        <div>
          <p className="text-[var(--ink-2)]">{a.note}</p>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {ARTWORKS.map((x, j) => (
              <button key={x.id} onClick={() => setI(j)} className={`aspect-square overflow-hidden border-2 ${j === i ? "border-[var(--phosphor)]" : "border-transparent opacity-60 hover:opacity-100"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.sm} alt={x.title} className="w-full h-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <button className="btn" onClick={() => enterSite("#illustration")}>
              Full gallery →
            </button>
            <a className="btn btn-ghost" href={PROFILE.links.artRoom} target="_blank" rel="noreferrer">
              Art room ↗
            </a>
          </div>
        </div>
      </div>
    </Shell>
  );
}

// ---- Posters: one project, with its real site --------------------------------
export function ProjectBody({ project }) {
  return (
    <div className="grid lg:grid-cols-[230px_1fr] gap-5">
      <div className="hidden lg:block">
        <Poster project={project} className="shadow-2xl" width={460} />
      </div>
      <div className="min-w-0">
        <p className="text-[var(--ink)] leading-relaxed">{project.summary}</p>
        <p className="mt-2 f-mono text-xs text-[var(--sodium)]">my role: {project.role}</p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {project.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        {project.highlights?.length > 0 && (
          <ul className="mt-3 grid sm:grid-cols-3 gap-2">
            {project.highlights.map((h) => (
              <li key={h} className="text-xs text-[var(--ink-2)] border border-[var(--line)] px-2.5 py-2">
                <span className="text-[var(--phosphor)]">▸</span> {h}
              </li>
            ))}
          </ul>
        )}
        <BrowserFrame project={project} height={420} className="mt-4" />
        <div className="flex flex-wrap gap-2 mt-4">
          {project.live && (
            <a className="btn" href={project.live} target="_blank" rel="noreferrer">
              Visit live ↗
            </a>
          )}
          {project.repo && (
            <a className="btn btn-ghost" href={project.repo} target="_blank" rel="noreferrer">
              Source ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectPanel({ data }) {
  const project = PROJECTS.find((p) => p.id === data?.id) || PROJECTS[0];
  const others = ["envguard", "hypewall", "eventease"].filter((id) => id !== project.id);
  return (
    <Shell title={project.title} eyebrow={`now showing · ${project.kicker}`} wide>
      <ProjectBody project={project} />
      <div className="mt-5 pt-4 border-t border-[var(--line)] flex flex-wrap items-center gap-2">
        <span className="eyebrow mr-2">also showing</span>
        {others.map((id) => (
          <button key={id} className="chip hover:!text-[var(--phosphor)] hover:!border-[var(--phosphor)]" onClick={() => openPanel("project", { id }, "posters")}>
            {PROJECTS.find((p) => p.id === id).title}
          </button>
        ))}
      </div>
    </Shell>
  );
}

// ---- Laptop: software shelf --------------------------------------------------
function LaptopPanel() {
  return (
    <Shell title="Software" eyebrow="laptop · home to countless commits">
      <ul className="space-y-2">
        {PROJECTS.map((p) => (
          <li key={p.id}>
            <button
              onClick={() => openPanel("project", { id: p.id }, "posters")}
              className="w-full text-left border border-[var(--line)] hover:border-[var(--phosphor)] hover:bg-[rgba(159,255,176,0.04)] px-3 py-2.5 transition"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium">{p.title}</span>
                {p.live && <span className="f-pixel text-[8px] text-[var(--phosphor)]">● LIVE</span>}
              </div>
              <p className="text-xs text-[var(--ink-2)] mt-0.5">{p.kicker}</p>
            </button>
          </li>
        ))}
      </ul>
      <button className="btn mt-5" onClick={() => enterSite("#work")}>
        All projects →
      </button>
    </Shell>
  );
}

// ---- Controller: games & playful web apps --------------------------------
function ControllerPanel() {
  const ids = ["levelwithme", "buildyournumber", "raazdan"];
  const [cur, setCur] = useState(ids[0]);
  const p = PROJECTS.find((x) => x.id === cur);
  return (
    <Shell title="Player 2" eyebrow="game controller · games & play" wide>
      <div className="flex flex-wrap gap-2 mb-4">
        {ids.map((id, i) => {
          const q = PROJECTS.find((x) => x.id === id);
          return (
            <button
              key={id}
              onClick={() => (sfx.blip(), setCur(id))}
              className={`f-pixel text-[9px] px-3 py-2 border ${cur === id ? "bg-[var(--phosphor)] text-black border-[var(--phosphor)]" : "border-[var(--line)] text-[var(--ink-2)] hover:text-[var(--phosphor)]"}`}
            >
              {i + 1}P · {q.title}
            </button>
          );
        })}
      </div>
      <ProjectBody key={cur} project={p} />
    </Shell>
  );
}

const linkOf = (p) => p.live || p.repo;
const isCollab = (p) => p.repo && !p.repo.includes("/maryamirshad04/");

// ---- Kitten: GitHub + best work ---------------------------------------------
function KittenPanel() {
  const [gh, setGh] = useState(null);
  useEffect(() => {
    const user = PROFILE.links.github.split("/").pop();
    fetch(`https://api.github.com/users/${user}`)
      .then((r) => (r.ok ? r.json() : null))
      .then(setGh)
      .catch(() => {});
  }, []);
  const work = BEST_WORK.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
  return (
    <Shell title="GitHub" eyebrow="octo-kitten · the good stuff">
      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          ["public repos", gh?.public_repos],
          ["shipped picks", work.length],
          ["coding since", gh?.created_at?.slice(0, 4)],
        ].map(([k, v]) => (
          <div key={k} className="border border-[var(--line)] py-3">
            <p className="f-display text-3xl text-[var(--phosphor)]">{v ?? "…"}</p>
            <p className="f-mono text-[11px] text-[var(--mute)]">{k}</p>
          </div>
        ))}
      </div>
      <p className="eyebrow mt-5 mb-1">best work · hand-picked by the kitten</p>
      <p className="f-mono text-[11px] text-[var(--mute)] mb-3">collab = built with teammates, hosted on their repo</p>
      <ol className="space-y-1">
        {work.map((p, i) => (
          <li key={p.id}>
            <a
              href={linkOf(p)}
              target="_blank"
              rel="noreferrer"
              className="group flex items-baseline gap-3 py-1.5 border-b border-dashed border-[var(--line)] hover:text-[var(--phosphor)]"
            >
              <span className="f-pixel text-[8px] text-[var(--mute)] w-5">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 min-w-0">
                <span className="font-medium">{p.title}</span>
                <span className="block text-xs text-[var(--ink-2)] truncate">{p.kicker}</span>
              </span>
              {isCollab(p) && <span className="f-pixel text-[7px] text-[var(--sodium)] border border-[var(--sodium)]/40 px-1.5 py-0.5">COLLAB</span>}
              {p.live && <span className="f-pixel text-[7px] text-[var(--phosphor)]">● LIVE</span>}
            </a>
          </li>
        ))}
      </ol>
      <a className="btn mt-5" href={PROFILE.links.github} target="_blank" rel="noreferrer">
        Visit profile ↗
      </a>
    </Shell>
  );
}

// ---- Cactus: model training ------------------------------------------------
function PlantPanel() {
  const models = MODEL_WORK.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
  return (
    <Shell title="Model nursery" eyebrow="cactus · things I trained">
      <p className="text-[var(--ink-2)] leading-relaxed">
        Slow-growing, a little prickly, worth it. These projects have a trained model at their core: I prepared the data, trained and evaluated
        the model, then gave it an interface people can use.
      </p>
      <ul className="mt-4 space-y-3">
        {models.map((p) => (
          <li key={p.id} className="border-l-2 border-[var(--phosphor-dim)] pl-3">
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-medium text-[var(--ink)]">▸ {p.title}</p>
              {isCollab(p) && <span className="f-pixel text-[7px] text-[var(--sodium)]">COLLAB</span>}
            </div>
            <p className="text-sm text-[var(--ink-2)] mt-0.5">{p.summary}</p>
            <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
              {p.tags.slice(0, 4).map((t) => (
                <span key={t} className="f-mono text-[10px] text-[var(--mute)]">#{t.toLowerCase().replace(/\s+/g, "")}</span>
              ))}
              {linkOf(p) && (
                <a href={linkOf(p)} target="_blank" rel="noreferrer" className="ml-auto f-mono text-[11px] text-[var(--phosphor)] link-u">
                  {p.live ? "live" : "source"} ↗
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

// ---- Sketchbook: Cosmic Us campaign + Instagram ------------------------------
function SketchbookPanel() {
  const [i, setI] = useState(0);
  return (
    <Shell title="Sketchbook" eyebrow="posters, stories & reels" wide>
      <div className="grid lg:grid-cols-[1fr_300px] gap-6">
        <div className="min-w-0">
          <p className="eyebrow">{COSMIC.client}</p>
          <h3 className="f-display text-3xl mt-1">“{COSMIC.title}” story series</h3>
          <p className="text-sm text-[var(--ink-2)] mt-2 leading-relaxed max-w-2xl">{COSMIC.note}</p>
          <div className="mt-4 flex gap-3 overflow-x-auto nice-scroll pb-3 snap-x">
            {COSMIC.stories.map((st, k) => (
              <button
                key={st.src}
                onClick={() => setI(k)}
                className={`relative shrink-0 w-[118px] aspect-[9/16] snap-start overflow-hidden border-2 transition ${i === k ? "border-[var(--phosphor)]" : "border-transparent opacity-80 hover:opacity-100"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={st.src} alt={`${COSMIC.title}, frame ${k + 1}: ${st.line}`} className="w-full h-full object-cover" loading="lazy" />
                <span className="absolute left-1.5 top-1.5 f-pixel text-[7px] bg-black/70 text-[var(--phosphor)] px-1 py-0.5">
                  {String(k + 1).padStart(2, "0")} {st.beat.toUpperCase()}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center">
          <div className="relative w-[220px] aspect-[9/16] rounded-[26px] border-[6px] border-[#0b0f0c] shadow-[0_0_0_1px_var(--line),0_20px_50px_rgba(0,0,0,.6)] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={COSMIC.stories[i].src} alt={COSMIC.stories[i].line} className="w-full h-full object-cover" />
            <div className="absolute top-2 inset-x-2 flex gap-1">
              {COSMIC.stories.map((_, k) => (
                <span key={k} className={`h-[3px] flex-1 rounded ${k <= i ? "bg-white" : "bg-white/30"}`} />
              ))}
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <button className="btn btn-ghost !px-3" onClick={() => setI((k) => (k + COSMIC.stories.length - 1) % COSMIC.stories.length)} aria-label="Previous story">←</button>
            <button className="btn btn-ghost !px-3" onClick={() => setI((k) => (k + 1) % COSMIC.stories.length)} aria-label="Next story">→</button>
          </div>
        </div>
      </div>
      <div className="mt-6 grid sm:grid-cols-[1.2fr_1fr_1fr_1fr] gap-2">
        <a href={INSTAGRAM.url} target="_blank" rel="noreferrer" className="border border-[var(--line)] hover:border-[var(--phosphor)] p-3 transition">
          <p className="eyebrow">instagram</p>
          <p className="f-display text-2xl mt-1">{INSTAGRAM.handle}</p>
          <p className="f-mono text-[11px] text-[var(--mute)]">{INSTAGRAM.followers} followers · art & animated reels ↗</p>
        </a>
        {INSTAGRAM.stats.map((st) => (
          <div key={st.label} className="border border-[var(--line)] p-3">
            <p className="f-display text-3xl text-[var(--phosphor)]">{st.value}</p>
            <p className="f-mono text-[11px] text-[var(--mute)] leading-snug">{st.label}</p>
          </div>
        ))}
      </div>
      <button className="btn mt-5" onClick={() => enterSite("#design")}>
        Open the design aisle →
      </button>
    </Shell>
  );
}

// ---- Cart: what you've picked up so far ------------------------------------
const SHELF = {
  mirror: "Convex mirror · intro",
  sign: "Store sign · about",
  mug: "Coffee mug · about me",
  cctv: "CCTV tapes · animation",
  polaroids: "Polaroids · illustration",
  project: "Movie posters · projects",
  laptop: "Laptop · software",
  controller: "Controller · games",
  kitten: "Octo-kitten · GitHub",
  plant: "Cactus · model training",
  sketchbook: "Sketchbook · design work",
  caffeine: "Caffeine (required)",
  cat: "A moment with Pixel",
};
function BasketPanel() {
  const basket = useStore((s) => s.basket).filter((id) => SHELF[id]);
  const left = Object.keys(SHELF).filter((id) => !basket.includes(id) && id !== "cat" && id !== "caffeine");
  const now = new Date();
  return (
    <Shell title="Your cart" eyebrow="receipt · maryam's corner">
      <div className="f-mono text-[13px] bg-[#e9efe4] text-[#17201a] p-4 shadow-inner" style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - 8px),95% 100%,90% calc(100% - 8px),85% 100%,80% calc(100% - 8px),75% 100%,70% calc(100% - 8px),65% 100%,60% calc(100% - 8px),55% 100%,50% calc(100% - 8px),45% 100%,40% calc(100% - 8px),35% 100%,30% calc(100% - 8px),25% 100%,20% calc(100% - 8px),15% 100%,10% calc(100% - 8px),5% 100%,0 calc(100% - 8px))" }}>
        <p className="text-center font-medium">MARYAM&apos;S CORNER</p>
        <p className="text-center text-[11px]">open late · ideas & code</p>
        <p className="text-center text-[11px]">{now.toLocaleDateString()} {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
        <p className="my-2 border-t border-dashed border-[#17201a66]" />
        {basket.length === 0 && <p className="text-center py-3">cart is empty.<br />click things on the wall!</p>}
        {basket.map((id) => (
          <p key={id} className="flex justify-between gap-2">
            <span>{SHELF[id]}</span>
            <span>1×</span>
          </p>
        ))}
        <p className="my-2 border-t border-dashed border-[#17201a66]" />
        <p className="flex justify-between font-medium">
          <span>ITEMS</span>
          <span>{basket.length}</span>
        </p>
        <p className="flex justify-between">
          <span>TOTAL</span>
          <span>$0.00 · curiosity</span>
        </p>
        <p className="text-center text-[11px] mt-3">thank you for shopping ✦</p>
      </div>
      {left.length > 0 && (
        <>
          <p className="eyebrow mt-5 mb-2">still on the shelf</p>
          <div className="flex flex-wrap gap-1.5">
            {left.map((id) => (
              <button key={id} className="chip hover:!text-[var(--phosphor)] hover:!border-[var(--phosphor)]" onClick={() => openPanel(id === "project" ? "project" : id, id === "project" ? { id: "envguard" } : null, id === "project" ? "posters" : id)}>
                {SHELF[id].split(" · ")[0]}
              </button>
            ))}
          </div>
        </>
      )}
      <button className="btn mt-5" onClick={() => enterSite("#about")}>
        Checkout → full portfolio
      </button>
    </Shell>
  );
}

const MAP = {
  mirror: MirrorPanel,
  sign: () => <AboutPanel variant="sign" />,
  mug: () => <AboutPanel variant="mug" />,
  cctv: CCTVPanel,
  polaroids: GalleryPanel,
  project: ProjectPanel,
  laptop: LaptopPanel,
  controller: ControllerPanel,
  kitten: KittenPanel,
  plant: PlantPanel,
  sketchbook: SketchbookPanel,
  basket: BasketPanel,
};

export default function Panels() {
  const panel = useStore((s) => s.panel);
  const Comp = panel ? MAP[panel.type] : null;
  return (
    <AnimatePresence mode="wait">
      {Comp && <Comp key={`${panel.type}-${JSON.stringify(panel.data)}`} data={panel.data} />}
    </AnimatePresence>
  );
}

export { store };
