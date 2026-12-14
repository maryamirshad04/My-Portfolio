"use client";
import { motion } from "framer-motion";
import { PROFILE, EDUCATION, EXPERIENCE } from "@/lib/content";
import Icon from "./icons";
import { SectionHead } from "./Site";
import { openEmail } from "@/lib/mail";

// What I bring, mapped to the work a brand/marketing designer actually does.
const OFFER = [
  { icon: "slides", title: "Social, blog & marketing graphics", text: "Story series, posts and launch visuals, like the Policy Craft campaign I designed for Cosmic Us." },
  { icon: "grid", title: "Brand & design systems", text: "Tokens, type scales, components and the rules that keep them consistent. I also build them in code, so they actually ship." },
  { icon: "brush", title: "Illustration, animation & decks", text: "Hand-drawn illustration and animated reels (one reached 455K views), plus decks that tell one story." },
  { icon: "sparkle", title: "A bridge to engineering", text: "I speak Figma, React and Python. Handoffs come with real specs, and I can open the PR (or train the model) myself." },
];

export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
};

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-28 pb-24 scroll-mt-16">
      <SectionHead aisle="01" id="about" kicker="about · the shopkeeper" title={<>Hello, wanderer!<br /><em className="text-[var(--phosphor)]">Make yourself at home.</em></>}>
        {PROFILE.tagline}
      </SectionHead>

      <div className="grid lg:grid-cols-[320px_1fr] gap-10 lg:gap-14">
        <motion.figure {...reveal} className="relative bg-[#f1ece0] p-3 pb-12 rotate-[-1.5deg] shadow-2xl w-[260px] sm:w-[300px] mx-auto lg:mx-0 h-fit">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PROFILE.photo} alt={PROFILE.name} className="w-full aspect-[4/5] object-cover object-top" />
          <figcaption className="absolute bottom-3 inset-x-0 text-center f-display text-2xl text-[#2b2116]">the real one ✦</figcaption>
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#e8dcb8]/80 rotate-2" />
        </motion.figure>

        <div>
          <motion.div {...reveal} className="space-y-4 text-lg leading-relaxed text-[var(--ink-2)] max-w-3xl">
            {PROFILE.bio.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </motion.div>

          <motion.h3 {...reveal} className="eyebrow mt-12 mb-4">
            what i bring to a design team
          </motion.h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {OFFER.map((o, i) => (
              <motion.div key={o.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="term-frame rounded-md p-5 group hover:border-[var(--phosphor)] transition">
                <Icon name={o.icon} className="text-[var(--phosphor)]" />
                <p className="mt-3 font-medium text-[var(--ink)]">{o.title}</p>
                <p className="mt-1.5 text-sm text-[var(--ink-2)] leading-relaxed">{o.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <motion.div {...reveal}>
              <h3 className="eyebrow mb-4">experience</h3>
              <ol className="relative border-l border-[var(--line)] space-y-6">
                {EXPERIENCE.map((e) => (
                  <li key={e.org} className="pl-5 relative">
                    <span className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] bg-[var(--sodium)]" />
                    <p className="f-mono text-[11px] text-[var(--mute)]">{e.when}</p>
                    <p className="text-[var(--ink)]">
                      {e.role} · <span className="text-[var(--sodium)]">{e.org}</span>
                    </p>
                    <ul className="mt-1 text-sm text-[var(--ink-2)] space-y-0.5">
                      {e.points.map((p) => (
                        <li key={p}>— {p}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </motion.div>
            <motion.div {...reveal}>
              <h3 className="eyebrow mb-4">education</h3>
              <ol className="relative border-l border-[var(--line)] space-y-6">
                {EDUCATION.map((e) => (
                  <li key={e.what} className="pl-5 relative">
                    <span className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] bg-[var(--phosphor)]" />
                    <p className="f-mono text-[11px] text-[var(--mute)]">{e.when}</p>
                    <p className="text-[var(--ink)]">{e.what}</p>
                    <p className="text-sm text-[var(--ink-2)]">{e.where}</p>
                  </li>
                ))}
              </ol>
              <div className="flex flex-wrap gap-2 mt-8">
                <a className="btn" href={PROFILE.resume} download="Maryam-Irshad-Resume.pdf">
                  Download resume ↓
                </a>
                <button className="btn btn-ghost" onClick={() => openEmail("Hello from your portfolio")}>
                  <Icon name="mail" size={14} /> Email
                </button>
                <a className="btn btn-ghost" href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
