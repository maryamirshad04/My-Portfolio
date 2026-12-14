"use client";
import { useEffect, useState } from "react";
import { drawPoster } from "@/lib/textures";

// The same generated poster used on the 3D wall, as an <img> for HTML layouts.
export default function Poster({ project, className = "", width = 600 }) {
  const [src, setSrc] = useState(null);
  useEffect(() => {
    let alive = true;
    const go = () => alive && setSrc(drawPoster(project, width, width * 1.5).toDataURL("image/webp", 0.85));
    if (document.fonts?.ready) document.fonts.ready.then(go);
    else go();
    return () => {
      alive = false;
    };
  }, [project, width]);
  return (
    <div className={`relative aspect-[2/3] bg-[var(--panel)] overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src && <img src={src} alt={`${project.title} poster`} className="absolute inset-0 w-full h-full object-cover" />}
    </div>
  );
}
