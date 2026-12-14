"use client";
import { motion } from "framer-motion";
import { STACK } from "@/lib/content";
import Icon from "./icons";
import { SectionHead } from "./Site";
import { reveal } from "./About";

const ICONS = { Design: "palette", "Illustration & motion": "brush", Frontend: "laptop", Backend: "grid", Habits: "mug" };

export default function Stack() {
  return (
    <section id="stack" className="border-t border-[var(--line)] scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
        <SectionHead aisle="06" id="stack" kicker="stack · what's in the basket" title={<>Tools of the <em className="text-[var(--phosphor)]">trade.</em></>} />
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-3">
          {STACK.map((g, i) => (
            <motion.div key={g.kind} {...reveal} transition={{ ...reveal.transition, delay: i * 0.05 }} className="term-frame rounded-md p-5">
              <div className="flex items-center gap-2 text-[var(--phosphor)]">
                <Icon name={ICONS[g.kind] || "sparkle"} size={20} />
                <p className="eyebrow">{g.kind}</p>
              </div>
              <ul className="mt-4 space-y-1.5">
                {g.items.map((it) => (
                  <li key={it} className="text-sm text-[var(--ink-2)] flex gap-2">
                    <span className="text-[var(--mute)]">·</span>
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
