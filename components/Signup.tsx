"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";

type State = { kind: "idle" | "sending" | "ok" | "err"; text: string };

export default function Signup() {
  const [state, setState] = useState<State>({ kind: "idle", text: "" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return setState({ kind: "err", text: "Please enter your name and a valid email." });
    }

    setState({ kind: "sending", text: "" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) throw new Error(((await res.json().catch(() => null)) as { error?: string } | null)?.error);
      form.reset();
      setState({ kind: "ok", text: "" });
    } catch (err) {
      setState({ kind: "err", text: err instanceof Error && err.message ? err.message : "Something went wrong. Please try again." });
    }
  }

  return (
    <section className="section tinted" id="signup">
      <Reveal className="wrap narrow center">
        <p className="eyebrow">Stay tuned</p>
        <h2>Get exclusive early access</h2>
        <p>Leave your details and we will let you know the moment we launch. No spam, and you can unsubscribe at any time.</p>

        <AnimatePresence mode="wait">
          {state.kind === "ok" ? (
            <motion.div key="done" className="thanks" role="status" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <svg viewBox="0 0 52 52" width="64" height="64" aria-hidden="true">
                <motion.circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                <motion.path d="M14 27l8 8 16-17" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.4 }} />
              </svg>
              <h3>You&rsquo;re on the list.</h3>
              <p>Thank you! We will be in touch when we launch.</p>
            </motion.div>
          ) : (
            <motion.form key="form" className="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0, y: -10 }}>
              <label>Name
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label>Email
                <input type="email" name="email" autoComplete="email" required />
              </label>
              <button className="btn" type="submit" disabled={state.kind === "sending"}>
                {state.kind === "sending" ? "Sending…" : "Stay tuned"}
              </button>
              <p className="msg err" role="alert">{state.kind === "err" ? state.text : ""}</p>
            </motion.form>
          )}
        </AnimatePresence>
      </Reveal>
    </section>
  );
}
