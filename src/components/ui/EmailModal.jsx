"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "@/lib/content";
import { sendMessage } from "@/lib/mail";

// Pixel "compose" window. Opened via openEmail() from lib/mail.
export default function EmailModal() {
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const first = useRef(null);

  useEffect(() => {
    const on = (e) => {
      setSubject(e.detail?.subject || "Hello from your portfolio");
      setStatus("");
      setOpen(true);
    };
    // capture phase: Esc closes only this pop-up, not the store panel beneath
    const esc = (e) => {
      if (e.key !== "Escape" || !openRef.current) return;
      e.stopImmediatePropagation();
      setOpen(false);
    };
    window.addEventListener("mc:email", on);
    window.addEventListener("keydown", esc, true);
    return () => {
      window.removeEventListener("mc:email", on);
      window.removeEventListener("keydown", esc, true);
    };
  }, []);
  const openRef = useRef(false);
  openRef.current = open;
  useEffect(() => {
    if (open) setTimeout(() => first.current?.focus(), 50);
  }, [open]);

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendMessage({ ...form, subject: `Portfolio: ${subject}` });
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };
  const field =
    "w-full bg-black/50 border border-[var(--line)] focus:border-[var(--phosphor)] outline-none px-3 py-2.5 text-[var(--ink)] placeholder:text-[var(--mute)]";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="email"
          className="fixed inset-0 z-[80] grid place-items-center bg-black/70 backdrop-blur-[2px] p-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <motion.form
            onSubmit={submit}
            initial={{ scaleY: 0.02, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ scaleY: 0.02, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="vn-frame box-border w-[min(560px,calc(100vw-28px))] max-h-[calc(100dvh-28px)] overflow-y-auto p-4 sm:p-6"
            role="dialog"
            aria-label="Send Maryam an email"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="eyebrow break-all">new message · to {PROFILE.email}</p>
                <h2 className="f-display text-3xl mt-1">Write to Maryam</h2>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="shrink-0 f-pixel text-[10px] border border-[var(--line)] px-2 py-1.5 hover:text-[var(--phosphor)]">
                ESC ✕
              </button>
            </div>
            {status === "sent" ? (
              <div className="py-10 text-center">
                <p className="f-pixel phosphor-text text-sm">MESSAGE SENT ✓</p>
                <p className="mt-3 text-[var(--ink-2)]">Thanks! I&apos;ll get back to you soon.</p>
                <button type="button" className="btn mt-6" onClick={() => setOpen(false)}>
                  Close
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <p className="f-mono text-xs text-[var(--mute)]">subject: {subject}</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input ref={first} name="name" required placeholder="Your name" value={form.name} onChange={set} className={field} aria-label="Your name" />
                  <input name="email" type="email" required placeholder="you@company.com" value={form.email} onChange={set} className={field} aria-label="Your email" />
                </div>
                <textarea name="message" required rows={6} placeholder="Say hello, or tell me about the role…" value={form.message} onChange={set} className={field} aria-label="Message" />
                <div className="flex flex-wrap items-center gap-3">
                  <button className="btn" disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Send ↗"}
                  </button>
                  {status === "error" && (
                    <p className="f-mono text-sm text-[var(--tomato)]">
                      Didn&apos;t send.{" "}
                      <a className="underline" href={`mailto:${PROFILE.email}`}>
                        Use your mail app
                      </a>
                      ?
                    </p>
                  )}
                </div>
              </div>
            )}
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
