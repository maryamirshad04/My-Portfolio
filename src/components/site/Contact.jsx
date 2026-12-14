"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/lib/content";
import Icon from "./icons";
import { SectionHead } from "./Site";
import { reveal } from "./About";
import { sendMessage, openEmail } from "@/lib/mail";


function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendMessage(form);
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };
  const field = "w-full bg-black/40 border border-[var(--line)] focus:border-[var(--phosphor)] outline-none px-3 py-2.5 text-[var(--ink)] placeholder:text-[var(--mute)]";
  return (
    <form onSubmit={submit} className="term-frame rounded-md p-5 space-y-3">
      <p className="eyebrow">send a message</p>
      <div className="grid sm:grid-cols-2 gap-3">
        <input name="name" required placeholder="Your name" value={form.name} onChange={set} className={field} aria-label="Name" />
        <input name="email" type="email" required placeholder="you@company.com" value={form.email} onChange={set} className={field} aria-label="Email" />
      </div>
      <textarea name="message" required rows={5} placeholder="Tell me about the role, the brand, the deadline…" value={form.message} onChange={set} className={field} aria-label="Message" />
      <div className="flex items-center gap-3">
        <button className="btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send it ↗"}
        </button>
        {status === "sent" && <p className="f-mono text-sm text-[var(--phosphor)]">Got it. I&apos;ll reply soon.</p>}
        {status === "error" && <p className="f-mono text-sm text-[var(--tomato)]">Didn&apos;t send. Email me directly?</p>}
      </div>
    </form>
  );
}

function Guestbook() {
  const [notes, setNotes] = useState([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [remote, setRemote] = useState(false);
  useEffect(() => {
    fetch("/api/guestbook")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (d.offline) return Promise.reject();
        setRemote(true);
        setNotes(d.notes || []);
      })
      .catch(() => {
        try {
          setNotes(JSON.parse(localStorage.getItem("mc-guestbook") || "[]"));
        } catch {}
      });
  }, []);
  const add = async (e) => {
    e.preventDefault();
    const note = { name: name.trim().slice(0, 40) || "a visitor", text: text.trim().slice(0, 180), at: Date.now() };
    if (!note.text) return;
    setNotes((n) => [note, ...n].slice(0, 30));
    setText("");
    if (remote) fetch("/api/guestbook", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(note) }).catch(() => {});
    else localStorage.setItem("mc-guestbook", JSON.stringify([note, ...notes].slice(0, 30)));
  };
  return (
    <div className="term-frame rounded-md p-5 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "repeating-linear-gradient(transparent 0 27px, var(--phosphor) 27px 28px)" }} />
      <div className="relative flex items-center justify-between">
        <p className="eyebrow">visitor log</p>
        <p className="f-pixel text-[8px] text-[var(--mute)]">{notes.length.toString().padStart(3, "0")} ENTRIES</p>
      </div>
      <form onSubmit={add} className="relative mt-3 flex flex-col gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="name (optional)" className="bg-black/40 border border-[var(--line)] focus:border-[var(--phosphor)] outline-none px-3 py-2 text-[var(--ink)] placeholder:text-[var(--mute)]" aria-label="Your name" />
        <div className="flex gap-2">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="leave a note on your way out…" className="flex-1 min-w-0 bg-black/40 border border-[var(--line)] focus:border-[var(--phosphor)] outline-none px-3 py-2 text-[var(--ink)] placeholder:text-[var(--mute)]" aria-label="Your note" />
          <button className="btn !px-3 !py-2">Sign</button>
        </div>
      </form>
      <ul className="relative mt-4 space-y-3 max-h-56 overflow-y-auto nice-scroll pr-1">
        {notes.length === 0 && <li className="f-mono text-sm text-[var(--mute)]">&gt; no entries yet. be the first to sign<span className="blink">_</span></li>}
        {notes.map((n) => (
          <li key={n.at} className="text-[15px] leading-snug border-l-2 border-[var(--phosphor-dim)] pl-3">
            <span className="text-[var(--ink)]">“{n.text}”</span>
            <span className="block f-mono text-[11px] text-[var(--mute)] mt-0.5">— {n.name} · {new Date(n.at).toLocaleDateString()}</span>
          </li>
        ))}
      </ul>
      {!remote && <p className="relative f-mono text-[10px] text-[var(--mute)] mt-3">saved on this device</p>}
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="border-t border-[var(--line)] scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
        <SectionHead aisle="07" id="contact" kicker="contact · the checkout" title={<>Let&apos;s make something <em className="text-[var(--phosphor)]">on-brand.</em></>}>
          Hiring for brand, marketing or product design? Or need visuals that engineering can ship as-is? I&apos;d love to hear about it.
        </SectionHead>
        <div className="grid lg:grid-cols-[1fr_1.2fr_1fr] gap-4 items-start">
          <motion.div {...reveal} className="space-y-2">
            <button onClick={() => openEmail("Hello from your portfolio")} className="w-full text-left term-frame rounded-md p-4 flex items-center gap-3 hover:border-[var(--phosphor)] transition">
              <Icon name="mail" className="text-[var(--phosphor)]" />
              <span className="text-sm break-all">{PROFILE.email}</span>
            </button>
            <a href={PROFILE.resume} download="Maryam-Irshad-Resume.pdf" className="term-frame rounded-md p-4 flex items-center justify-between hover:border-[var(--phosphor)] transition">
              <span>Resume (PDF)</span>
              <span className="f-pixel text-[10px] text-[var(--phosphor)]">↓</span>
            </a>
            {[
              ["LinkedIn", PROFILE.links.linkedin],
              ["GitHub", PROFILE.links.github],
              ["Instagram · @amarumm_", PROFILE.links.instagram],
              ["Art room", PROFILE.links.artRoom],
            ].map(([l, u]) => (
              <a key={l} href={u} target="_blank" rel="noreferrer" className="term-frame rounded-md p-4 flex items-center justify-between hover:border-[var(--phosphor)] transition">
                <span>{l}</span>
                <Icon name="arrow" size={18} className="text-[var(--phosphor)]" />
              </a>
            ))}
          </motion.div>
          <motion.div {...reveal}>
            <ContactForm />
          </motion.div>
          <motion.div {...reveal}>
            <Guestbook />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
