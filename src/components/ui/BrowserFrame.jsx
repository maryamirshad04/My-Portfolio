"use client";
import { useEffect, useRef, useState } from "react";

// A real, scrollable website inside a little browser window.
// - live projects: the actual deployed site in an iframe (scroll, click, use it)
// - otherwise: stitched full-page screens that scroll natively like a page
// A phone-sized live preview for mobile-first web apps (e.g. Raazdan).
// The iframe renders at a real 390x844 viewport and is scaled to fit.
export function PhoneFrame({ url, title, height = 560, className = "" }) {
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const wrap = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { rootMargin: "200px" });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);
  const W = 390;
  const H = 844;
  const bezel = 12;
  const scale = (height - bezel * 2) / H;
  return (
    <div ref={wrap} className={`flex flex-col items-center gap-2 ${className}`}>
      <div
        className="relative rounded-[34px] bg-[#0b0f0c] border border-[var(--line)] shadow-[0_0_0_2px_#000,0_20px_60px_rgba(0,0,0,.6),0_0_30px_rgba(110,255,150,.08)]"
        style={{ width: W * scale + bezel * 2, height, padding: bezel }}
      >
        <div className="absolute top-[18px] left-1/2 -translate-x-1/2 w-20 h-4 rounded-full bg-black z-10" />
        <div className="relative w-full h-full overflow-hidden rounded-[24px] bg-black">
          {!loaded && <p className="absolute inset-0 grid place-items-center f-pixel text-[9px] phosphor-text blink">CONNECTING…</p>}
          {inView && (
            <iframe
              src={url}
              title={title}
              onLoad={() => setLoaded(true)}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              referrerPolicy="no-referrer"
              className="absolute top-0 left-0 bg-white origin-top-left"
              style={{ width: W, height: H, transform: `scale(${scale})` }}
            />
          )}
        </div>
      </div>
      <a href={url} target="_blank" rel="noreferrer" className="f-mono text-[11px] text-[var(--phosphor)] link-u">
        {url.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗
      </a>
    </div>
  );
}

export default function BrowserFrame(props) {
  const { project, height = 520, className = "" } = props;
  if (project.mobile && project.live) return <PhoneFrame url={project.live} title={`${project.title} live app`} height={height} className={className} />;
  return <DesktopFrame {...props} />;
}

function DesktopFrame({ project, height = 520, defaultMode, className = "" }) {
  const hasLive = !!project.live;
  const hasPages = project.pages?.length > 0;
  const [mode, setMode] = useState(defaultMode || (hasLive ? "live" : "pages"));
  const [page, setPage] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const wrap = useRef(null);
  const scroller = useRef(null);

  // only boot the iframe when the frame is actually on screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { rootMargin: "200px" });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [page, mode]);

  const url = mode === "live" ? project.live : `${project.id}.app/${(project.pages[page]?.label || "").toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div ref={wrap} className={`term-frame rounded-md overflow-hidden flex flex-col ${className}`} style={{ height }}>
      {/* chrome */}
      <div className="flex items-center gap-2 px-3 py-2 bg-[#0d120e] border-b border-[var(--line)]">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff6b5b]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#ffcf8a]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#9fffb0]" />
        </div>
        <div className="flex-1 min-w-0 f-mono text-[11px] text-[var(--ink-2)] bg-black/40 rounded px-2 py-1 truncate">
          {mode === "live" ? "🔒 " : "◌ "}
          {url}
        </div>
        {hasLive && hasPages && (
          <div className="flex text-[10px] f-pixel">
            {["live", "pages"].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-2 py-1 border border-[var(--line)] ${mode === m ? "bg-[var(--phosphor)] text-black" : "text-[var(--phosphor)]"}`}
              >
                {m === "live" ? "LIVE" : "SCREENS"}
              </button>
            ))}
          </div>
        )}
        {mode === "live" && (
          <a href={project.live} target="_blank" rel="noreferrer" className="f-mono text-[11px] text-[var(--phosphor)] link-u whitespace-nowrap">
            open ↗
          </a>
        )}
      </div>

      {/* page tabs for screen mode */}
      {mode === "pages" && hasPages && project.pages.length > 1 && (
        <div className="flex gap-1 px-2 py-1.5 bg-[#0b0f0c] border-b border-[var(--line)] overflow-x-auto no-scrollbar">
          {project.pages.map((p, i) => (
            <button
              key={p.label}
              onClick={() => setPage(i)}
              className={`f-mono text-[11px] px-2.5 py-1 rounded-t whitespace-nowrap ${i === page ? "bg-[var(--panel-2)] text-[var(--ink)]" : "text-[var(--mute)] hover:text-[var(--ink)]"}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      <div className="relative flex-1 bg-black">
        {mode === "live" ? (
          <>
            {!loaded && (
              <div className="absolute inset-0 grid place-items-center">
                <p className="f-pixel text-[10px] phosphor-text blink">CONNECTING…</p>
              </div>
            )}
            {inView && (
              <iframe
                src={project.live}
                title={`${project.title} live site`}
                className="absolute inset-0 w-full h-full bg-white"
                loading="lazy"
                onLoad={() => setLoaded(true)}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                referrerPolicy="no-referrer"
              />
            )}
          </>
        ) : hasPages ? (
          <div ref={scroller} className="absolute inset-0 overflow-y-auto nice-scroll">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.pages[page].src} alt={`${project.title}: ${project.pages[page].label}`} className="w-full h-auto block" loading="lazy" decoding="async" />
            <div className="f-pixel text-[9px] text-center text-[var(--mute)] py-4">END OF PAGE · SCROLL UP ↑</div>
          </div>
        ) : (
          <div className="absolute inset-0 grid place-items-center text-center p-6">
            <div>
              <p className="f-pixel text-[10px] text-[var(--mute)] mb-3">NO PREVIEW ON THIS SHELF YET</p>
              {project.repo && (
                <a className="btn btn-ghost" href={project.repo} target="_blank" rel="noreferrer">
                  View source ↗
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
