"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/config";
import Reveal from "./Reveal";

export default function HowItWorks() {
  const reduce = useReducedMotion();
  return (
    <section className="section" id="how">
      <div className="wrap">
        <Reveal className="center">
          <p className="eyebrow">How it works</p>
          <h2>Range stops being a planning problem</h2>
        </Reveal>

        <div className="steps">
          <motion.div
            className="steps-line"
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          />
          {site.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.15} className="step">
              <div className={`step-no tone-${i % 4}`} aria-hidden="true">{s.icon}</div>
              <div>
                <small>Step {i + 1}</small>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
