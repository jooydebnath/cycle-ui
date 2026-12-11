"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/config";
import Reveal from "./Reveal";

export default function Audiences() {
  const reduce = useReducedMotion();
  return (
    <section className="section tinted-blue" id="built-for">
      <div className="wrap">
        <Reveal className="center">
          <p className="eyebrow">Built for</p>
          <h2>Power to the people, by the people</h2>
        </Reveal>
        <div className="grid">
          {site.audiences.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.12}>
              <motion.article className="card" whileHover={reduce ? undefined : { y: -8 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                <div className={`ico tone-${(i + 1) % 4}`} aria-hidden="true">{a.icon}</div>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
